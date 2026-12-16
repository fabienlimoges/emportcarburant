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

### Requirement: Départ repris de l'arrivée précédente
Quand le champ Vers de l'étape 1 ou 2 est validé, le champ De de l'étape suivante SHALL prendre la
même valeur, en écrasant son contenu. Un champ est validé par le pilote au clavier (perte de focus
après modification, ou touche Entrée) ou quand il est rempli par un clic sur la carte. La recopie
MUST NOT avoir lieu à chaque frappe. Une modification du champ De de l'étape 2 ou 3 MUST NOT
modifier l'étape précédente.

#### Scenario: Arrivée de l'étape 1 validée
- **WHEN** le pilote saisit LFOB dans le champ Vers de l'étape 1 puis quitte le champ
- **THEN** le champ De de l'étape 2 contient LFOB
- **AND** l'en-tête, la distance indicative et la carte de l'étape 2 sont mis à jour

#### Scenario: Arrivée de l'étape 1 remplie depuis la carte
- **WHEN** le champ Vers de l'étape 1 est rempli avec LFOB par un clic sur la carte
- **THEN** le champ De de l'étape 2 contient LFOB

#### Scenario: Départ suivant déjà saisi
- **WHEN** le champ De de l'étape 3 contient LFAQ et le pilote valide LFOJ dans le champ Vers de
  l'étape 2
- **THEN** le champ De de l'étape 3 contient LFOJ

#### Scenario: Pendant la frappe
- **WHEN** le pilote a tapé « LFO » dans le champ Vers de l'étape 1 sans quitter le champ
- **THEN** le champ De de l'étape 2 est inchangé

#### Scenario: Départ modifié ensuite
- **WHEN** le champ De de l'étape 2 a été rempli avec LFOB, puis le pilote y saisit LFOP et quitte
  le champ
- **THEN** le champ Vers de l'étape 1 contient toujours LFOB

### Requirement: Vol en boucle
Quand le champ De de l'étape 1 est validé, au clavier ou par un clic sur la carte, le champ Vers de
l'étape 3 SHALL prendre la même valeur, en écrasant son contenu : le vol revient à son terrain de
départ. Une modification du champ Vers de l'étape 3 MUST NOT modifier l'étape 1.

#### Scenario: Départ de l'étape 1 validé
- **WHEN** le pilote saisit LFPN dans le champ De de l'étape 1 puis quitte le champ
- **THEN** le champ Vers de l'étape 3 contient LFPN
- **AND** la distance indicative de l'étape 3 et celle de la diversion sont recalculées

#### Scenario: Départ de l'étape 1 rempli depuis la carte
- **WHEN** le champ De de l'étape 1 est rempli avec LFPN par un clic sur la carte
- **THEN** le champ Vers de l'étape 3 contient LFPN

#### Scenario: Arrivée de l'étape 3 modifiée ensuite
- **WHEN** le pilote saisit LFPT dans le champ Vers de l'étape 3 puis quitte le champ
- **THEN** le champ De de l'étape 1 est inchangé
