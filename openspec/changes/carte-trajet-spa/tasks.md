# Tasks

## 1. Migration en projet Vite (comportement inchangé)

- [ ] 1.1 Initialiser un projet Vite sans framework (`package.json`, `vite.config.js`, `index.html`
  point d'entrée) et vérifier que `npm run dev` et `npm run build` produisent `dist/`
- [ ] 1.2 Reprendre le HTML, le CSS et le JS de `emport-carburant.html` dans le projet, sans changer
  le comportement, et vérifier sur trois vols de référence que le bilan, le verdict et les
  indicateurs sont identiques à ceux de l'ancienne page
- [ ] 1.3 Ajouter un workflow GitHub Actions qui construit et publie `dist/` sur GitHub Pages, et
  vérifier que l'application publiée s'ouvre
- [ ] 1.4 Remplacer `emport-carburant.html` par une redirection vers la racine, et vérifier qu'un
  ancien favori aboutit sur l'application

## 2. Application installable

- [ ] 2.1 Ajouter `manifest.webmanifest`, les icônes et les balises iOS (`apple-touch-icon`,
  `apple-mobile-web-app-capable`), sans service worker, et vérifier sur iPad qu'« Sur l'écran
  d'accueil » donne une icône qui s'ouvre sans barre d'adresse
- [ ] 2.2 Mettre à jour le README (installation, développement, déploiement, configuration de la
  flotte) et vérifier que les commandes documentées fonctionnent telles qu'écrites

## 3. Base d'aérodromes

- [ ] 3.1 Écrire le script Node qui télécharge `airports.csv` d'OurAirports, filtre
  `iso_country = FR` avec un `icao_code` non vide et produit le JSON compact versionné.
  Vérifier que le JSON contient LFPG, LFFK et LFPZ et aucune entrée sans code OACI
- [ ] 3.2 Ajouter la fonction de recherche par code et le signalement « Aérodrome inconnu » sur les
  champs De, Vers et Diversion, sur le modèle de `checkGs`. Vérifier manuellement LFZZ (en
  erreur), LFP (pas d'erreur) et LFPG (pas d'erreur)
- [ ] 3.3 Documenter dans le README la commande de rafraîchissement des données et l'attribution
  OurAirports

## 4. Distance indicative

- [ ] 4.1 Écrire la fonction haversine en NM avec un test `node --test` (par exemple LFPG–LFPO, à
  comparer avec une valeur de référence, et une distance nulle pour deux codes identiques), puis
  vérifier que le test passe
- [ ] 4.2 Implémenter les modes `auto` et `manuel` des champs distance (étapes et diversion), la
  suppression des valeurs par défaut en dur et l'affichage « direct : N NM ». Vérifier les
  scénarios de la spec `distance-indicative` (pré-remplissage, vidage, valeur manuelle
  conservée après un changement d'aérodrome)
- [ ] 4.3 Ajouter l'action de retour au calcul et la remise en mode `auto` lors de la
  réinitialisation, puis vérifier les scénarios correspondants de la spec

## 5. Relais de tuiles OpenAIP

- [ ] 5.1 Créer le Cloudflare Worker (transmission vers `api.tiles.openaip.net` avec la clé lue
  depuis un secret, réécriture des URL du style, cache, filtrage sur l'origine) et vérifier avec
  `curl` qu'une tuile est renvoyée, que la clé n'apparaît dans aucune réponse et qu'une origine
  étrangère est refusée
- [ ] 5.2 Documenter dans le README le déploiement du Worker et la gestion du secret, puis vérifier
  que la procédure fonctionne depuis un poste vierge

## 6. Carte du trajet

- [ ] 6.1 Intégrer MapLibre avec le style OpenAIP servi par le relais et l'attribution OpenAIP et
  OurAirports, puis vérifier que la carte s'affiche sur la France avec le lien vers openaip.net
- [ ] 6.2 Appeler `updateMap()` depuis `compute()` : points, segments numérotés, diversion en
  pointillés et recadrage sur le trajet. Vérifier les scénarios de la spec `carte-trajet`
  (trajet complet, étape incomplète, changement de destination, réinitialisation)
- [ ] 6.3 Vérifier qu'en coupant le relais, le bilan carburant et les distances indicatives restent
  calculés

## 7. Vérification d'ensemble

- [ ] 7.1 Sur iPad et sur un PC du club, saisir un vol complet en trois étapes avec diversion et
  vérifier la carte, les distances, les signalements, le bilan et l'installation

## Workflow follow-up

- TODO (reporté, voir design.md, Open Questions) : spécifier le comportement quand la distance
  saisie est plus courte que la distance directe, dans un change à part.
- Archiver le change une fois la vérification d'ensemble faite.
