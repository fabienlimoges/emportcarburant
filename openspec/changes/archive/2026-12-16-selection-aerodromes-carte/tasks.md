# Tasks

## 1. Vue initiale configurable

- [x] 1.1 Ajouter dans `src/geo.js` une fonction pure qui renvoie le cadre (sud-ouest, nord-est)
  d'un centre et d'un rayon en km, et vérifier avec un test `node --test` que le cadre de Montpellier
  à 100 km couvre ±0,9° de latitude et une demi-largeur en longitude plus grande, corrigée par
  cos(latitude)
- [x] 1.2 Ajouter dans `src/main.js` le bloc « À MODIFIER ICI » du terrain du club (centre et rayon,
  Montpellier et 100 km), le passer à `createRouteMap` et ouvrir la carte sur ce cadre avec
  `fitBounds`. Vérifier avec `npm run dev`, en largeur mobile et en largeur ordinateur, que la carte
  s'ouvre centrée sur Montpellier et montre environ 100 km autour
- [x] 1.3 Exposer `home()` sur la carte et l'appeler à la réinitialisation du vol. Vérifier que,
  après avoir zoomé sur un trajet, « Réinitialiser » efface le trajet et ramène la vue initiale
- [x] 1.4 Documenter le réglage de la vue initiale dans le README, à côté de la configuration de la
  flotte, et vérifier que la modification décrite change bien la vue à l'ouverture

## 2. Aérodromes de la base sur la carte

- [x] 2.1 Ajouter dans `src/map.js` une source et deux couches (cercle discret, code en étiquette,
  chevauchements masqués) sous les couches du trajet, et une fonction pour les alimenter avec la
  base. L'appeler à la fin du chargement de la base. Vérifier avec `npm run dev` que les aérodromes
  autour de Montpellier s'affichent, que les codes se masquent en dézoomant et que les points du
  trajet restent au-dessus
- [x] 2.2 Vérifier qu'avec la base indisponible (cache vidé et requête OurAirports bloquée dans les
  outils du navigateur), la carte n'affiche que le trajet et que l'application reste utilisable

## 3. Construction du trajet par clic

- [x] 3.1 Écouter le clic dans `src/map.js` : chercher les aérodromes dans un carré d'environ 20 px
  autour du point touché, retenir le plus proche à l'écran et appeler `onAerodromeClick(code)`.
  Vérifier dans le navigateur qu'un clic à quelques pixels d'un point le retient, et qu'un clic loin
  de tout aérodrome n'appelle pas le rappel
- [x] 3.2 Dans `src/main.js`, choisir le premier champ dont le code n'est pas connu (De 1, Vers 1,
  De 2, Vers 2, De 3, Vers 3, dégagement), y écrire le code puis déclencher `input` et `change` sur
  ce champ. Ne rien faire si tous sont connus. Vérifier dans le navigateur les scénarios de
  `trajet/carte` : tour en quatre clics (LFMT, LFNG, LFTW, LFMV), code inconnu considéré comme
  vide, formulaire plein sans effet
- [x] 3.3 Ajouter le drapeau `fit` à `update()` et le mettre à faux pendant le traitement d'un clic.
  Vérifier qu'après un déplacement de la carte un clic ne bouge pas la vue, et qu'un changement
  d'arrivée tapé au clavier recadre toujours sur le trajet
- [x] 3.4 Vérifier que le chaînage au clavier est inchangé : scénarios « Départ repris de l'arrivée
  précédente » et « Vol en boucle » de `trajet/saisie-etapes`, et `npm test` au vert

## 4. Retours après essai : terrain du club, pointeur, retrait

- [x] 4.1 Remplacer la vue par défaut par le terrain du club LFNG (code, latitude, longitude) et un
  rayon de 50 km, et mettre à jour le README. Vérifier que la carte s'ouvre centrée sur LFNG
- [x] 4.2 Dessiner le terrain du club dans une couche dédiée, mise en évidence et jamais masquée, et
  le retirer de la couche de la base. Vérifier en dézoomant jusqu'à la France entière que LFNG reste
  affiché alors que des codes voisins disparaissent
- [x] 4.3 Passer le pointeur en doigt au survol des aérodromes (base et terrain du club). Vérifier
  dans le navigateur que le pointeur change sur un aérodrome et redevient la main ailleurs
- [x] 4.4 Retirer un aérodrome déjà saisi par un clic : remettre à « LF » tous les champs qui le
  contiennent, même formulaire plein. Vérifier les scénarios de « Retrait par clic » de
  `trajet/carte`, et que l'ajout et le chaînage restent inchangés

## Workflow follow-up

- Archiver le change une fois les tâches faites et la version publiée vérifiée.
