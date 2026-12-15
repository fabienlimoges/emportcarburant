# Backlog

Remarques et idées à traiter plus tard, chacune par un change dédié. Une entrée par point : le
constat, où il se trouve, la spec concernée et l'état. Une entrée traitée est supprimée et
remplacée par le nom du change qui l'a prise en charge.

## Verdict comparé au total non arrondi

- **Constat** : le verdict compare la quantité à bord au total non arrondi, mais affiche l'emport
  arrondi au litre supérieur et la quantité à bord arrondie au litre. Observé le 2026-12-15 : avec
  49,6 L à bord pour un total de 49,x L, l'appli affiche « ✅ OK — emport suffisant (50 L à bord ≥
  50 L requis) », alors que 49,6 L est inférieur aux 50 L affichés comme requis. Sans effet avec une
  quantité entière.
- **Où** : `src/main.js:235`
- **Spec** : `indicateurs-pilote` (Verdict d'emport)
- **État** : à décider

## Vitesse sol sous 60 kt utilisée dans le calcul

- **Constat** : une vitesse sol inférieure à 60 kt est signalée en erreur, mais le calcul continue
  avec cette valeur.
- **Où** : `src/main.js:56`, `src/main.js:151`
- **Spec** : `trajet/saisie-etapes` (Contrôle de la vitesse sol)
- **État** : à décider (exclure du calcul, ou garder un simple avertissement)

## Portée de la réinitialisation

- **Constat** : la réinitialisation vide les vitesses sol alors qu'elles sont pré-remplies à
  l'ouverture (95, 100, 90 kt), et ne remet pas à leur valeur par défaut la marge CDB, le choix
  jour/nuit ni la quantité à bord.
- **Où** : `src/main.js:258-267`
- **Spec** : `divers/edition-vol` (Effet de la réinitialisation)
- **État** : à décider

## Étapes non enchaînées

- **Constat** : le départ d'une étape n'est pas repris de l'arrivée de l'étape précédente ; le
  pilote ressaisit chaque code.
- **Spec** : `trajet/saisie-etapes` (Étapes indépendantes)
- **État** : idée d'évolution

## Impression sans la carte ni les étapes

- **Constat** : l'impression ne garde que le bilan et les indicateurs pilote ; la carte et le
  détail des étapes, utiles au briefing, n'y figurent pas.
- **Où** : `src/style.css:113`
- **Spec** : `divers/edition-vol` (Impression du bilan)
- **État** : idée d'évolution

## Distance saisie plus courte que la distance directe

- **Constat** : aucun contrôle quand le pilote saisit une distance inférieure à la distance
  directe entre les deux aérodromes.
- **Spec** : `trajet/distance-indicative`
- **Origine** : change `carte-trajet-spa` (design, Open Questions)
- **État** : à spécifier

## Couche aéronautique sur la carte

- **Constat** : la carte n'affiche qu'un fond OpenStreetMap, sans espaces ni zones aéronautiques.
- **Spec** : `trajet/carte`
- **Pistes** : OpenAIP (clé API, relais à prévoir) ou SCAN OACI de l'IGN
- **Origine** : change `carte-trajet-spa` (design, Open Questions)
- **État** : idée d'évolution

## Tests navigateur automatisés (Playwright)

- **Constat** : les scénarios des specs sont vérifiés à la main dans l'application (change
  `specs-existant`, tâches 1.x). Rien ne protège contre une régression ; `npm test` ne couvre que
  le référentiel d'aérodromes et le calcul de distance.
- **Piste** : rejouer les scénarios avec Playwright (nouvelle dépendance de développement), un
  test par scénario, lancé par `npm test` ou un script dédié, et dans le workflow GitHub Actions
  avant le déploiement. Prévoir de bouchonner OurAirports et le fond de carte pour ne pas dépendre
  du réseau.
- **Spec** : toutes
- **État** : idée d'évolution
