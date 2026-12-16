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
- Hébergement statique sur GitHub Pages, sans composant serveur.
- Le CSV d'OurAirports couvre le monde entier : 12,8 Mo, soit 3,9 Mo compressés. Il est servi avec
  `access-control-allow-origin: *` et `cache-control: max-age=600`.
- OpenFreeMap ne demande ni clé ni inscription, mais il est fourni « en l'état », sans garantie.

## Goals / Non-Goals

**Goals:**
- Garder le calcul carburant identique, à résultat égal, après la migration en projet de build.
- Aucun composant serveur et aucune clé d'API.
- Ne télécharger le CSV mondial qu'une fois par jour au plus, grâce au cache local.

**Non-Goals:**
- Pas de framework UI (React, Vue…) : le DOM existant et `compute()` suffisent.
- Pas de routeur : un seul écran.
- Pas de persistance du vol saisi, au-delà du thème déjà stocké.
- Pas de couche aéronautique ni de tracé de route via des points tournants.

## Decisions

**D1. Vite comme outil de build, JavaScript sans framework.**
Vite sert les modules ES en développement et produit un `dist/` statique publiable sur GitHub
Pages. Il intègre MapLibre depuis npm, ce qui évite de dépendre d'un CDN. Alternative écartée :
des fichiers statiques sans build, avec MapLibre chargé depuis un CDN. C'est plus simple, mais on
ajoute une dépendance réseau de plus et on perd le découpage en modules testables.

**D2. MapLibre GL JS avec le style OpenFreeMap « liberty ».**
OpenFreeMap fournit des tuiles vectorielles OpenStreetMap et des styles MapLibre prêts à l'emploi,
sans clé (`https://tiles.openfreemap.org/styles/liberty`). Les styles contiennent déjà
l'attribution OpenStreetMap. Alternatives écartées :
- tuiles raster OSM (`tile.openstreetmap.org`) : l'usage intensif par une appli est interdit sans
  accord, et les en-têtes Referer et User-Agent sont exigés ;
- Plan IGN : sans clé, mais la configuration vectorielle actuelle n'est pas vérifiée et le service
  ne couvre que la France ;
- CARTO et MapTiler : clé exposée dans le navigateur, filigrane ou logo imposés.

MapLibre facilitera aussi l'ajout futur d'une couche aéronautique (voir Open Questions).

**D3. Pas de composant serveur.**
Les deux sources externes (OpenFreeMap et OurAirports) s'utilisent sans clé, directement depuis le
navigateur. Le relais Cloudflare Worker de la version précédente de ce design n'est plus
nécessaire.

**D4. Base d'aérodromes téléchargée à l'ouverture, avec un cache local d'un jour.**
Au démarrage :
1. Si le cache local (`localStorage`) contient une liste France datée de moins de 24 h, elle est
   utilisée sans appel réseau.
2. Sinon, l'application télécharge `https://davidmegginson.github.io/ourairports-data/airports.csv`,
   le lit, ne garde que les lignes avec `iso_country = FR` et un code OACI, puis stocke
   `{ date, aerodromes: { "LFXX": [lat, lon, "Nom"] } }` dans le cache. Le code OACI est lu dans
   `gps_code`, à défaut dans `icao_code`, et doit faire 4 lettres. OurAirports ne remplit
   `icao_code` que pour environ 200 aérodromes français, alors que `gps_code` reprend le code OACI
   dès qu'il existe : c'est le cas d'environ 440 terrains, dont LFFK et LFPZ. Les codes locaux
   comme `LF51` sont exclus.
3. Si le téléchargement échoue, l'application utilise le cache même s'il a plus de 24 h. Sans
   cache, la base est déclarée indisponible (voir la spec `referentiel-aerodromes`).

Le CSV contient des champs entre guillemets avec des virgules (dans les noms), donc il faut un
découpage respectant les guillemets, et pas un simple `split(",")`. La fonction de lecture est
pure et testable sans réseau. Le calcul carburant ne dépend pas de ce chargement : `compute()` est
relancé quand la base devient disponible.

Alternatives écartées :
- extraction lors du build vers un JSON versionné : données figées entre deux déploiements ;
- téléchargement à chaque ouverture sans cache : 3,9 Mo à chaque lancement, et aucun aérodrome si
  OurAirports est injoignable.

**D5. Distance directe par la formule de haversine, en milles nautiques.**
Rayon terrestre moyen de 3440,065 NM, résultat arrondi au mille. C'est une fonction pure, testable
seule. La précision suffit largement pour des étapes de moins de 200 NM.

**D6. Mode de chaque champ distance.**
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

**D7. Signalement des codes inconnus, sur le modèle de `checkGs`.**
Un code de 4 caractères absent de la base reçoit la classe `invalid` et l'info-bulle « Aérodrome
inconnu ». Un code incomplet (moins de 4 caractères) n'est pas signalé, pour rester cohérent avec
le comportement actuel pendant la frappe. Aucun code n'est signalé tant que la base n'est pas
chargée, ou si elle est indisponible.

**D8. Mise à jour de la carte dans `compute()`.**
`compute()` calcule déjà les étapes : il transmet en plus la liste des segments, chacun avec ses
deux codes connus, à une fonction `updateMap()`. Cette fonction met à jour une source GeoJSON
(points et lignes) et ajuste le cadrage sur l'emprise du trajet quand celle-ci change. La diversion
est tracée en pointillés.

**D9. Manifest web sans service worker.**
On ajoute un `manifest.webmanifest` (nom, icônes, `display: standalone`, couleurs du thème) et les
balises `apple-touch-icon` et `apple-mobile-web-app-capable` pour iOS. Pas de service worker : le
mode hors ligne n'est pas demandé, et un cache applicatif compliquerait la diffusion des mises à
jour.

## Risks / Trade-offs

- [OpenFreeMap fourni « en l'état », un seul opérateur] → En cas de panne, le calcul et les
  distances restent disponibles. Le style se change par une seule URL : CARTO ou Plan IGN
  pourraient le remplacer.
- [OurAirports indisponible ou format du CSV modifié] → Le cache local prend le relais. Sans cache,
  un message indique que la base est indisponible, et la saisie manuelle des distances reste
  possible.
- [Premier lancement lent sur réseau mobile (3,9 Mo)] → Une fois par jour au plus grâce au cache, et
  un indicateur de chargement est affiché.
- [Taille du cache] → Seule la liste France filtrée est stockée (quelques dizaines de Ko), bien en
  dessous des limites de `localStorage`.
- [Données OurAirports sans garantie] → La distance est présentée comme indicative, et le pilote
  reste responsable. Le README le rappelle.
- [Fin de la page copiable hors ligne sur les postes du club] → Rupture assumée (BREAKING dans la
  proposition). La version tableur existe toujours en secours.
- [Distance directe plus courte que la route réelle] → Elle est affichée à titre indicatif et
  modifiable, et le mode manuel n'est jamais écrasé.

## Migration Plan

1. Créer le projet Vite et y reprendre le HTML, le CSS et le JS de `emport-carburant.html` sans
   changer le comportement. Vérifier que le bilan est identique sur quelques vols de référence.
2. Ajouter le chargement de la base d'aérodromes, la distance indicative et les signalements.
3. Ajouter la carte.
4. Publier sur GitHub Pages au moyen d'un workflow GitHub Actions qui construit `dist/`.
   L'ancienne URL `emport-carburant.html` redirige vers la racine, pour ne pas casser les favoris
   ni les raccourcis déjà installés.
5. Retour arrière : republier le commit précédent sur GitHub Pages.

## Open Questions

- **TODO : distance saisie plus courte que la distance directe.** Pour l'instant, aucun traitement
  particulier : la distance directe affichée à côté du champ suffit. Le comportement est à spécifier
  plus tard, par exemple un champ en erreur sur le modèle de `checkGs`, et fera l'objet d'un change
  à part.
- **TODO : couche aéronautique.** Deux pistes pour un change ultérieur :
  - OpenAIP : licence CC BY-NC 4.0, clé à garder confidentielle, donc un relais serveur
    nécessaire ;
  - SCAN OACI de l'IGN : inscription requise, licence d'usage final « professionnel ou
    associatif », conditions d'accès à vérifier.
