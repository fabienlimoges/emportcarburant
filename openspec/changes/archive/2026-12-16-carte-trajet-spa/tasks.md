# Tasks

## 1. Migration en projet Vite (comportement inchangé)

- [x] 1.1 Initialiser un projet Vite sans framework (`package.json`, `vite.config.js`, `index.html`
  point d'entrée) et vérifier que `npm run dev` et `npm run build` produisent `dist/`
- [x] 1.2 Reprendre le HTML, le CSS et le JS de `emport-carburant.html` dans le projet, sans changer
  le comportement, et vérifier sur trois vols de référence que le bilan, le verdict et les
  indicateurs sont identiques à ceux de l'ancienne page
- [x] 1.3 Ajouter un workflow GitHub Actions qui construit et publie `dist/` sur GitHub Pages, et
  vérifier que l'application publiée s'ouvre
- [x] 1.4 Remplacer `emport-carburant.html` par une redirection vers la racine, et vérifier qu'un
  ancien favori aboutit sur l'application

## 2. Application installable

- [ ] 2.1 Ajouter `manifest.webmanifest`, les icônes et les balises iOS (`apple-touch-icon`,
  `apple-mobile-web-app-capable`), sans service worker, et vérifier sur iPad qu'« Sur l'écran
  d'accueil » donne une icône qui s'ouvre sans barre d'adresse
- [x] 2.2 Mettre à jour le README (installation, développement, déploiement, configuration de la
  flotte) et vérifier que les commandes documentées fonctionnent telles qu'écrites

## 3. Base d'aérodromes

- [x] 3.1 Écrire la fonction pure qui lit le CSV d'OurAirports (champs entre guillemets contenant
  des virgules) et ne garde que `iso_country = FR` avec un code OACI (`gps_code`, à défaut
  `icao_code`, 4 lettres). Vérifier avec un
  test `node --test` sur un extrait de CSV : nom entre guillemets avec virgule, ligne sans code
  OACI exclue, ligne hors de France exclue
- [x] 3.2 Implémenter le chargement à l'ouverture avec le cache local d'un jour et le repli sur la
  copie expirée en cas d'échec. Vérifier dans les outils du navigateur : premier chargement
  (requête vers le CSV), réouverture (aucune requête), réseau coupé avec copie (base utilisée),
  et que LFPG, LFFK et LFPZ sont présents
- [x] 3.3 Afficher l'indicateur de chargement et le message « base d'aérodromes indisponible »
  quand aucune copie n'existe, puis vérifier, réseau coupé et cache vidé, que le message
  s'affiche et que le bilan reste calculé
- [x] 3.4 Ajouter la recherche par code et le signalement « Aérodrome inconnu » sur les champs De,
  Vers et Diversion, sur le modèle de `checkGs`, sans signalement tant que la base n'est pas
  disponible. Vérifier LFZZ (en erreur), LFP (pas d'erreur), LFPG (pas d'erreur) et des codes
  saisis avant la fin du chargement
- [x] 3.5 Documenter dans le README la source OurAirports, le cache d'un jour et l'absence de
  garantie des données

## 4. Distance indicative

- [x] 4.1 Écrire la fonction haversine en NM avec un test `node --test` (par exemple LFPG–LFPO, à
  comparer avec une valeur de référence, et une distance nulle pour deux codes identiques), puis
  vérifier que le test passe
- [x] 4.2 Implémenter les modes `auto` et `manuel` des champs distance (étapes et diversion), la
  suppression des valeurs par défaut en dur et l'affichage « direct : N NM ». Vérifier les
  scénarios de la spec `trajet/distance-indicative` (pré-remplissage, vidage, valeur manuelle
  conservée après un changement d'aérodrome)
- [x] 4.3 Ajouter l'action de retour au calcul et la remise en mode `auto` lors de la
  réinitialisation, puis vérifier les scénarios correspondants de la spec

## 5. Carte du trajet

- [x] 5.1 Intégrer MapLibre avec le style OpenFreeMap « liberty » et vérifier que la carte
  s'affiche sur la France avec la mention « © OpenStreetMap »
- [x] 5.2 Appeler `updateMap()` depuis `compute()` : points, segments numérotés, diversion en
  pointillés et recadrage sur le trajet. Vérifier les scénarios de la spec `trajet/carte`
  (trajet complet, étape incomplète, changement de destination, réinitialisation)
- [x] 5.3 Vérifier qu'en bloquant `tiles.openfreemap.org` dans les outils du navigateur, le bilan
  carburant et les distances indicatives restent calculés

## 6. Vérification d'ensemble

- [ ] 6.1 Sur iPad et sur un PC du club, saisir un vol complet en trois étapes avec diversion et
  vérifier la carte, les distances, les signalements, le bilan et l'installation

## Workflow follow-up

- TODO (reporté, voir design.md, Open Questions) : spécifier le comportement quand la distance
  saisie est plus courte que la distance directe, dans un change à part.
- TODO (reporté, voir design.md, Open Questions) : ajouter une couche aéronautique (OpenAIP ou
  SCAN OACI de l'IGN), dans un change à part.
- Archiver le change une fois la vérification d'ensemble faite.
