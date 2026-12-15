# Proposal

## Why

OpenSpec a été introduit alors que l'outil existait déjà : le cœur métier (flotte, saisie des étapes,
calcul carburant, bilan, indicateurs pilote) n'est décrit par aucune spec. Les prochains changes
doivent pouvoir s'appuyer sur des specs qui disent ce que fait l'outil aujourd'hui.

## What Changes

- Rétro-documentation du comportement actuel, tel quel, sans modification du code.
- Les écarts ou comportements discutables relevés pendant la lecture du code ne sont pas corrigés :
  ils sont consignés dans `openspec/backlog.md` pour de futurs changes.

## Capabilities

### New Capabilities

- `flotte` : choix de l'avion parmi la flotte du club et affichage de ses caractéristiques.
- `trajet/saisie-etapes` : saisie des trois étapes (aérodromes, distance, vitesse sol, aléas) et du
  terrain de dégagement.
- `carburant/consommation-etape` : temps et carburant de chaque étape, forfaits roulage et intégration,
  aléas.
- `carburant/supplements-etape-3` : diversion, réserve finale jour/nuit, marge CDB et carburant
  inutilisable, comptés au titre de l'étape 3.
- `carburant/bilan-emport` : emport réglementaire au parking et minimum à bord au départ de l'étape 3.
- `indicateurs-pilote` : quantité réellement embarquée, carburant utilisable, autonomie, durée
  maximale du vol et verdict.
- `divers/edition-vol` : réinitialisation du vol avec confirmation et impression du bilan.
- `divers/theme` : thème d'affichage clair ou sombre, mémorisé sur l'appareil.

### Modified Capabilities

Aucune.

## Impact

- Aucun changement de code ni de comportement.
- Nouveau fichier `openspec/backlog.md` pour les remarques à traiter plus tard.
