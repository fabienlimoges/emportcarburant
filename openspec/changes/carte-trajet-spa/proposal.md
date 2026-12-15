# Proposal

## Why

Aujourd'hui, les codes OACI des étapes ne sont que du texte et les distances sont saisies à la main.
Rien ne permet de repérer une faute de frappe sur un code ni une distance incohérente, et l'outil ne
sert pas de support pour le briefing avec l'instructeur. Une carte du trajet prévu, avec une première
distance calculée à partir des coordonnées, couvre ces trois besoins : contrôle visuel, support de
briefing et aide à la saisie.

## What Changes

- **BREAKING** : l'outil n'est plus une page HTML autonome copiable sur un poste. Il devient une
  SPA installable, construite avec un outil de build et hébergée sur GitHub Pages. Elle demande un
  accès réseau pour la carte.
- Ajout d'une base d'aérodromes français ayant un code OACI, avec leurs coordonnées. Elle est
  extraite d'OurAirports (domaine public) et intégrée à l'application lors de la construction.
- Ajout d'une carte qui affiche les aérodromes saisis, les trois étapes et la branche de diversion,
  sur un fond aéronautique OpenAIP.
- Ajout d'un relais côté serveur qui garde la clé API OpenAIP confidentielle et met les tuiles en
  cache.
- Pré-remplissage de la distance de chaque étape et de la diversion avec la distance directe
  (orthodromique), à titre indicatif. Le pilote peut la remplacer par sa propre valeur, et la
  distance directe reste affichée à côté du champ.
- Ajout d'un manifest web pour l'installation sur l'écran d'accueil (icône, plein écran). Pas de
  service worker ni de mode hors ligne.
- Le calcul carburant (forfaits, aléas, suppléments étape 3, bilan, verdict) reste inchangé.

Hors périmètre : points tournants et distance qui en tient compte, mode hors ligne, aérodromes sans
code OACI.

## Capabilities

### New Capabilities
- `referentiel-aerodromes` : base des aérodromes français ayant un code OACI, avec leurs coordonnées,
  et recherche d'un aérodrome par son code.
- `carte-trajet` : affichage sur une carte aéronautique des aérodromes, des étapes et de la branche
  de diversion, mis à jour au fil de la saisie, avec l'attribution des sources.
- `distance-indicative` : calcul de la distance directe entre deux aérodromes, pré-remplissage du
  champ distance, remplacement par le pilote et retour à la valeur calculée.
- `application-installable` : installation de l'application sur l'écran d'accueil d'une tablette ou
  d'un ordinateur.

### Modified Capabilities
<!-- Aucune : le projet n'a pas encore de spec. -->

## Impact

- `emport-carburant.html` est découpé en projet de build (HTML, CSS, JS). Sa logique de calcul est
  reprise telle quelle. `index.html` (redirection) est remplacé par le point d'entrée de la SPA.
- Nouvelles dépendances : un outil de build et une bibliothèque de carte vectorielle.
- Nouveau composant hors du navigateur : le relais de tuiles, avec la clé API OpenAIP stockée
  en secret.
- Nouvelle étape de build : extraction des aérodromes français depuis le CSV d'OurAirports.
- Données OpenAIP sous licence CC BY-NC 4.0 : usage non commercial seulement, avec un lien
  d'attribution vers openaip.net.
- Le README est à mettre à jour : utilisation, déploiement, configuration de la flotte.
