# trajet/saisie-etapes Specification

## Purpose

Décrit la saisie du vol : trois étapes avec leurs aérodromes, distance, vitesse sol et aléas, et un
plan de diversion vers un terrain de dégagement.

## Requirements

### Requirement: Champs d'une étape
Chacune des trois étapes SHALL comporter les champs De, Vers, Distance (NM), Vitesse sol (kt) et
Aléas (%). À l'ouverture, De et Vers SHALL valoir « LF », la vitesse sol SHALL valoir 95, 100 et 90 kt
pour les étapes 1, 2 et 3, et les aléas 10 %.

#### Scenario: Valeurs à l'ouverture
- **WHEN** l'application s'ouvre
- **THEN** les champs De et Vers des trois étapes contiennent « LF »
- **AND** les vitesses sol valent 95, 100 et 90 kt et les aléas 10 %

### Requirement: Étapes indépendantes
Les champs d'une étape MUST NOT être remplis à partir d'une autre étape : le départ d'une étape n'est
pas repris de l'arrivée de l'étape précédente.

#### Scenario: Arrivée de l'étape 1 saisie
- **WHEN** le pilote saisit LFOB dans le champ Vers de l'étape 1
- **THEN** le champ De de l'étape 2 reste inchangé

### Requirement: Codes aérodrome en majuscules
Les champs aérodrome (De, Vers, terrain de dégagement) SHALL convertir la saisie en majuscules au fil
de la frappe.

#### Scenario: Saisie en minuscules
- **WHEN** le pilote tape « lfpn » dans un champ aérodrome
- **THEN** le champ contient « LFPN »

### Requirement: Intitulé d'une étape
L'en-tête de chaque étape SHALL afficher « départ → arrivée », où un code qui ne fait pas exactement
4 caractères est remplacé par « ? ».

#### Scenario: Code incomplet
- **WHEN** l'étape 1 va de LFPN vers « LFO »
- **THEN** l'en-tête de l'étape 1 affiche « LFPN → ? »

### Requirement: Contrôle de la vitesse sol
Un champ vitesse sol (étapes et diversion) dont la valeur est inférieure à 60 kt SHALL être signalé en
erreur avec l'info-bulle « Vitesse sol invalide : minimum 60 kt ». Un champ vide MUST NOT être signalé.
La valeur saisie SHALL être utilisée telle quelle dans le calcul.

#### Scenario: Vitesse sol trop faible
- **WHEN** le pilote saisit 50 dans la vitesse sol de l'étape 2
- **THEN** le champ est signalé en erreur
- **AND** le calcul de l'étape 2 utilise 50 kt

#### Scenario: Vitesse sol vide
- **WHEN** le champ vitesse sol de l'étape 2 est vide
- **THEN** le champ n'est pas signalé en erreur
- **AND** le temps de vol de l'étape 2 vaut 0 min

### Requirement: Plan de diversion
Le plan de diversion SHALL comporter le terrain de dégagement, la distance de diversion (NM) et la
vitesse sol de diversion (kt). À l'ouverture, le terrain SHALL valoir « LF » et la vitesse sol 90 kt.
La diversion part de l'arrivée de l'étape 3.

#### Scenario: Valeurs de diversion à l'ouverture
- **WHEN** l'application s'ouvre
- **THEN** le terrain de dégagement contient « LF » et la vitesse sol de diversion vaut 90 kt

### Requirement: Recalcul immédiat
Toute modification d'un champ de saisie SHALL recalculer immédiatement l'ensemble des résultats, sans
bouton de validation.

#### Scenario: Modification d'une distance
- **WHEN** le pilote modifie la distance de l'étape 1
- **THEN** le carburant de l'étape 1, le bilan et le verdict sont mis à jour sans autre action
