# Emport carburant — Navigation 3 étapes (exercice PPL)

Outil d'aide à la préparation du bilan carburant pour la navigation en 3 étapes
de l'exercice PPL. L'objectif est de garantir l'emport réglementaire au départ
de la troisième étape. Une carte montre le trajet prévu, et la distance directe
entre aérodromes est proposée à titre indicatif.

**➡️ Application en ligne : https://fabienlimoges.github.io/emportcarburant/**

Installation sur iPad / iPhone : ouvrir l'URL dans Safari → Partager → « Sur
l'écran d'accueil ». L'application s'ouvre ensuite en plein écran avec sa propre
icône. Sur ordinateur (Chrome, Edge), utiliser « Installer l'application » dans
la barre d'adresse.

Un accès réseau est nécessaire : fond de carte et base d'aérodromes sont chargés
en ligne. L'ancienne adresse `emport-carburant.html` redirige vers l'application.

## Utilisation

- Champs encadrés = à remplir, le reste se calcule automatiquement.
- Forfaits fixes : roulage 5 min et intégration terrain d'arrivée 10 min par étape.
- Aléas en % de la conso, réglables étape par étape.
- Étape 3 : plan de diversion, marge CDB, réserve finale (30 min jour / 45 min nuit)
  et quantité inutilisable.
- Codes OACI : un code de 4 lettres absent de la base est signalé « Aérodrome
  inconnu ». Au survol, un code connu affiche le nom du terrain.
- Distances : dès que les deux aérodromes d'une étape sont connus, le champ
  distance reçoit la **distance directe** (orthodromie, en NM). Elle reste
  affichée sous le champ (« direct : N NM »). Saisir une autre valeur (route
  par points tournants) la remplace et n'est plus jamais écrasée ; le bouton
  « ↺ Distance calculée » remet la distance directe. La diversion part de
  l'arrivée de l'étape 3.

## Sources de données

- **Aérodromes** : [OurAirports](https://ourairports.com/data/) (domaine public,
  sans garantie d'exactitude). Le fichier mondial (`airports.csv`, ~4 Mo
  compressés) est téléchargé à l'ouverture, puis seuls les aérodromes français
  ayant un code OACI sont gardés en cache dans le navigateur pendant 24 h. Si le
  téléchargement échoue, la dernière copie est utilisée ; sans copie, un message
  l'indique et les distances se saisissent à la main.
- **Fond de carte** : [OpenFreeMap](https://openfreemap.org) (données
  © OpenStreetMap), sans clé ni couche aéronautique. Si la carte ne se charge
  pas, le calcul carburant et les distances restent disponibles.

## Développement

Prérequis : Node.js 22.

```bash
npm install
```

```bash
npm run dev
```

```bash
npm test
```

```bash
npm run build
```

`npm run dev` sert l'application sur http://localhost:5173. `npm test` lance les
tests (`node --test`, dossier `test/`). `npm run build` produit le site statique
dans `dist/`.

Organisation : `index.html` (page), `src/main.js` (calcul et interface),
`src/airports.js` (chargement de la base), `src/geo.js` (distance directe),
`src/map.js` (carte MapLibre), `public/` (manifest, icônes, redirection).

## Spécifications

Le comportement attendu est décrit avec [OpenSpec](https://github.com/Fission-AI/OpenSpec) :
specs par domaine dans `openspec/specs/`, évolutions en cours dans `openspec/changes/`,
idées à traiter dans `openspec/backlog.md`.

Toutes les specs se lisent en une page, publiée avec l'application :
https://fabienlimoges.github.io/emportcarburant/specs/

```bash
npm run specs:doc
```

Génère cette page dans `dist/specs/`, à lancer après `npm run build` : un ordre fixé, des sections
numérotées, sans les scénarios. L'ordre et les titres se règlent dans `scripts/specs-doc.js`
(`SECTIONS`) ; une spec absente de cette liste est ajoutée à la fin sous son identifiant.

```bash
npm run test:e2e -- flotte
```

Lance les scénarios des specs données en argument dans l'application, avec le Chrome installé. Seule `flotte` a
ses step definitions (`e2e/flotte.steps.js`) pour l'instant.

## Déploiement

Le workflow `.github/workflows/deploy.yml` teste, construit et publie `dist/` (application et specs)
sur GitHub Pages à chaque push sur `main` (ou à la main depuis l'onglet
Actions). Sur une pull request, il teste et construit sans publier.
Prérequis, une seule fois : dans les réglages du dépôt, **Pages →
Source → GitHub Actions**.

## Configurer la flotte

La flotte est codée en dur dans `src/main.js`, dans le bloc
`⚙️ FLOTTE DU CLUB` :

```javascript
const FLEET = [
  {immat:"F-GGXD", conso:25, inut:4, capa:110},
  ...
];
```

Pour chaque avion : immatriculation, consommation horaire (L/h), carburant
inutilisable (L) et capacité totale des réservoirs (L) — valeurs à reprendre
du manuel de vol. Pousser sur `main` publie la nouvelle flotte.

## Configurer la vue de la carte

La carte s'ouvre centrée sur le terrain du club, et y revient après « Réinitialiser le vol ». Ce
terrain est toujours affiché, mis en évidence. Il est codé en dur dans `src/main.js`, dans le bloc
`⚙️ CLUB HOME AIRFIELD` :

```javascript
const HOME = {code:"LFNG", lat:43.610298, lon:4.07028, radiusKm:50};
```

`code` OACI du terrain, `lat` et `lon` en degrés décimaux, `radiusKm` en kilomètres : la carte
montre au moins ce rayon autour du terrain sur son côté le plus court, donc davantage sur un écran
large.

## Construire le trajet sur la carte

La carte affiche les aérodromes de la base. Un clic sur l'un d'eux remplit le premier champ
aérodrome encore vide ou inconnu (De 1, Vers 1, De 2, Vers 2, De 3, Vers 3, puis dégagement), avec
le même chaînage qu'au clavier : un tour de trois étapes se fait en trois clics, plus un pour le
dégagement. Un clic sur un aérodrome déjà saisi le retire (ses champs repassent à « LF ») : le clic
suivant le remplace. Quand tous les champs sont remplis, un clic sur un autre aérodrome n'a pas
d'effet.

## Version tableur

`emport_carburant_ppl.xlsx` — version tableur (Numbers / Google Sheets),
antérieure à l'application ; l'application est l'outil de référence.

⚠️ Outil d'aide à la préparation — le commandant de bord reste responsable du
bilan carburant. Les distances directes sont indicatives.
