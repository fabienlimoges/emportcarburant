# Design

## Context

Voir proposal.md (Why) pour la motivation.

Point de départ : `emport-carburant.html`, un fichier unique sans dépendance. Le calcul se fait dans
`compute()`, relancé à chaque événement `input`. Les codes aérodromes ne sont vérifiés que sur leur
longueur (4 caractères). Les distances sont saisies à la main. Les champs « De » et « Vers » sont
pré-remplis avec « LF ». La diversion part implicitement de la destination de l'étape 3 et n'a qu'un
champ « Vers » (`divTo`). La vitesse sol invalide est déjà signalée par la classe CSS `invalid` et
une info-bulle (`checkGs`), ce qui donne un modèle de signalement d'erreur réutilisable.

Contraintes :
- Clé API OpenAIP obligatoire, à garder confidentielle d'après leur documentation.
- Licence OpenAIP CC BY-NC 4.0, avec attribution.
- Quotas de requêtes OpenAIP sur les tuiles.
- Hébergement statique sur GitHub Pages.

## Goals / Non-Goals

**Goals:**
- Garder le calcul carburant identique, à résultat égal, après la migration en projet de build.
- Pas de backend applicatif. Le seul composant serveur est le relais de tuiles, sans état.
- Une base d'aérodromes embarquée, pour qu'aucune recherche par code ne dépende du réseau.

**Non-Goals:**
- Pas de framework UI (React, Vue…) : le DOM existant et `compute()` suffisent.
- Pas de routeur : un seul écran.
- Pas de persistance du vol saisi, au-delà du thème déjà stocké.
- Pas de tracé de route via des points tournants.

## Decisions

**D1. Vite comme outil de build, JavaScript sans framework.**
Vite sert les modules ES en développement et produit un `dist/` statique publiable sur GitHub
Pages. Alternative écartée : garder un fichier unique avec la bibliothèque de carte copiée dedans.
Ça devient illisible, et l'extraction des aérodromes demande de toute façon une étape de build.

**D2. MapLibre GL JS pour la carte.**
OpenAIP fournit un style MapLibre prêt à l'emploi (`/styles/openaip-default-style.json`), des tuiles
vectorielles (`openaip`, `basemap`) et les polices et sprites associés. MapLibre affiche donc
directement un rendu proche d'une carte aéronautique. Alternative écartée : Leaflet avec la couche
PNG `openaip` posée sur des tuiles OpenStreetMap. Le rendu est moins net, et les règles d'usage des
tuiles OSM découragent ce type d'utilisation.

**D3. Fond de carte entièrement OpenAIP.**
Le style par défaut s'appuie sur la couche `basemap` d'OpenAIP. On n'a qu'un fournisseur, qu'une
clé et qu'une attribution à gérer.

**D4. Relais de tuiles sur un Cloudflare Worker.**
Le Worker reçoit les requêtes `/styles/*`, `/data/*` et les polices et sprites, puis les transmet à
`api.tiles.openaip.net` en ajoutant l'en-tête `x-openaip-api-key`, lu depuis un secret. Il réécrit
les URL du style pour qu'elles pointent vers le relais et met les réponses en cache (Cache API,
`Cache-Control` long). Il n'accepte que l'origine de l'application (contrôle de l'`Origin` et
CORS). Alternatives écartées :
- clé exposée dans le navigateur : contraire à la documentation OpenAIP ;
- backend dédié : surdimensionné pour un relais sans état.

**D5. Base d'aérodromes extraite au build.**
Un script Node télécharge `airports.csv` depuis le dépôt GitHub d'OurAirports, ne garde que les
lignes avec `iso_country = FR` et un `icao_code` non vide, et écrit un JSON compact
`{ "LFXX": [lat, lon, "Nom"] }` importé par l'application. Le JSON généré est versionné, pour que le
build reste reproductible sans réseau. Le script se relance à la main pour rafraîchir les données.
Alternatives écartées :
- télécharger le CSV de 12,8 Mo à chaque chargement ;
- interroger l'API Core d'OpenAIP : il faudrait la clé pour chaque recherche.

**D6. Distance directe par la formule de haversine, en milles nautiques.**
Rayon terrestre moyen de 3440,065 NM, résultat arrondi au mille. C'est une fonction pure, testable
seule. La précision suffit largement pour des étapes de moins de 200 NM.

**D7. Mode de chaque champ distance.**
Chaque champ distance (trois étapes et la diversion) est en mode `auto` ou `manuel`, conservé dans un
attribut `data-` du champ :
- **auto** : le champ reçoit la distance directe dès que les deux codes sont connus. Il est vidé si
  l'un des codes devient inconnu ou incomplet.
- **manuel** : on y passe dès que l'utilisateur tape dans le champ. La valeur n'est plus jamais
  écrasée.
- Un bouton près du champ, visible en mode manuel quand la distance directe existe, ramène le champ
  en mode `auto`.
- Dans les deux modes, la distance directe est affichée à côté du champ (« direct : 42 NM »).
- La réinitialisation remet tous les champs distance en mode `auto`.
- Les valeurs par défaut en dur du HTML actuel (55, 48, 62, 25) sont supprimées : en mode `auto`,
  elles seraient incohérentes avec les codes « LF ».

**D8. Signalement des codes inconnus, sur le modèle de `checkGs`.**
Un code de 4 caractères absent de la base reçoit la classe `invalid` et l'info-bulle « Aérodrome
inconnu ». Un code incomplet (moins de 4 caractères) n'est pas signalé, pour rester cohérent avec
le comportement actuel pendant la frappe.

**D9. Mise à jour de la carte dans `compute()`.**
`compute()` calcule déjà les étapes : il transmet en plus la liste des segments, chacun avec ses
deux codes connus, à une fonction `updateMap()`. Cette fonction met à jour une source GeoJSON
(points et lignes) et ajuste le cadrage sur l'emprise du trajet quand celle-ci change. La diversion
est tracée en pointillés.

**D10. Manifest web sans service worker.**
On ajoute un `manifest.webmanifest` (nom, icônes, `display: standalone`, couleurs du thème) et les
balises `apple-touch-icon` et `apple-mobile-web-app-capable` pour iOS. Pas de service worker : le
mode hors ligne n'est pas demandé, et un cache applicatif compliquerait la diffusion des mises à
jour.

## Risks / Trade-offs

- [Licence CC BY-NC] → Usage limité à l'aéroclub, sans contrepartie financière. L'attribution
  OpenAIP et OurAirports est affichée sur la carte. À revoir si l'outil devient payant.
- [Quotas OpenAIP] → Cache dans le Worker. Le trafic d'un aéroclub reste faible.
- [Relais ouvert, utilisable par des tiers pour consommer notre quota] → Le Worker filtre sur
  l'origine. Il reste contournable hors navigateur, ce qui est acceptable vu l'enjeu, et la clé peut
  être révoquée et remplacée.
- [Panne d'OpenAIP ou du relais] → La carte reste vide, mais le calcul carburant et la distance
  indicative fonctionnent toujours, puisque la base est embarquée.
- [Données OurAirports sans garantie] → La distance est présentée comme indicative, et le pilote
  reste responsable. Le README le rappelle.
- [Fin de la page copiable hors ligne sur les postes du club] → Rupture assumée (BREAKING dans la
  proposition). La version tableur existe toujours en secours.
- [Distance directe plus courte que la route réelle] → Elle est affichée à titre indicatif et
  modifiable, et le mode manuel n'est jamais écrasé.

## Migration Plan

1. Créer le projet Vite et y reprendre le HTML, le CSS et le JS de `emport-carburant.html` sans
   changer le comportement. Vérifier que le bilan est identique sur quelques vols de référence.
2. Ajouter la base d'aérodromes, la distance indicative et les signalements.
3. Déployer le Worker avec son secret, puis ajouter la carte.
4. Publier sur GitHub Pages au moyen d'un workflow GitHub Actions qui construit `dist/`.
   L'ancienne URL `emport-carburant.html` redirige vers la racine, pour ne pas casser les favoris
   ni les raccourcis déjà installés.
5. Retour arrière : republier le commit précédent sur GitHub Pages. Le Worker peut rester en place
   sans effet.

## Open Questions

- **TODO : distance saisie plus courte que la distance directe.** Pour l'instant, aucun traitement
  particulier : la distance directe affichée à côté du champ suffit. Le comportement est à spécifier
  plus tard, par exemple un champ en erreur sur le modèle de `checkGs`, et fera l'objet d'un change
  à part.
