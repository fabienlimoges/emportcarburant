# carburant/bilan-emport Specification

## Purpose

Récapitule le carburant réglementaire à emporter au parking et le minimum à avoir à bord au départ
de l'étape 3, objectif de l'exercice de navigation (référence NCO.OP.125).

## Requirements

### Requirement: Détail du bilan
Le bilan SHALL lister le carburant de chacune des trois étapes, la diversion avec le code du terrain
de dégagement, la réserve finale avec sa durée, la marge CDB avec sa durée et le carburant
inutilisable. Un code de dégagement qui ne fait pas exactement 4 caractères SHALL être affiché « – ».

#### Scenario: Terrain de dégagement incomplet
- **WHEN** le terrain de dégagement contient « LF »
- **THEN** la ligne de diversion du bilan affiche « Diversion vers – »

### Requirement: Emport réglementaire au parking
L'emport réglementaire au parking SHALL valoir la somme du carburant des trois étapes, de la diversion,
de la réserve finale, de la marge CDB et du carburant inutilisable, arrondie au litre supérieur.

#### Scenario: Arrondi au litre supérieur
- **WHEN** la somme vaut 123,2 L
- **THEN** l'emport réglementaire affiché est « 124 L »

### Requirement: Minimum au départ de l'étape 3
Le système SHALL afficher le minimum réglementaire à bord au départ de l'étape 3 : carburant de
l'étape 3, plus diversion, réserve finale, marge CDB et carburant inutilisable, au dixième de litre.

#### Scenario: Minimum au départ de l'étape 3
- **WHEN** l'étape 3 vaut 30,0 L et les suppléments avec inutilisable 44,7 L
- **THEN** le minimum au départ de l'étape 3 affiché est « 74,7 L »
