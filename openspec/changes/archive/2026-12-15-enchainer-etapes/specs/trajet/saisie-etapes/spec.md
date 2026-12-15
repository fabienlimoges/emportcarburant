# Spec Delta

## REMOVED Requirements

### Requirement: Étapes indépendantes
**Reason**: Le pilote ressaisissait chaque code ; les étapes sont désormais enchaînées.
**Migration**: Remplacée par les exigences « Départ repris de l'arrivée précédente » et « Vol en
boucle ».

## ADDED Requirements

### Requirement: Départ repris de l'arrivée précédente
Quand le pilote valide le champ Vers de l'étape 1 ou 2 (perte de focus après modification, ou touche
Entrée), le champ De de l'étape suivante SHALL prendre la même valeur, en écrasant son contenu. La
recopie MUST NOT avoir lieu à chaque frappe. Une modification du champ De de l'étape 2 ou 3 MUST NOT
modifier l'étape précédente.

#### Scenario: Arrivée de l'étape 1 validée
- **WHEN** le pilote saisit LFOB dans le champ Vers de l'étape 1 puis quitte le champ
- **THEN** le champ De de l'étape 2 contient LFOB
- **AND** l'en-tête, la distance indicative et la carte de l'étape 2 sont mis à jour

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
Quand le pilote valide le champ De de l'étape 1, le champ Vers de l'étape 3 SHALL prendre la même
valeur, en écrasant son contenu : le vol revient à son terrain de départ. Une modification du champ
Vers de l'étape 3 MUST NOT modifier l'étape 1.

#### Scenario: Départ de l'étape 1 validé
- **WHEN** le pilote saisit LFPN dans le champ De de l'étape 1 puis quitte le champ
- **THEN** le champ Vers de l'étape 3 contient LFPN
- **AND** la distance indicative de l'étape 3 et celle de la diversion sont recalculées

#### Scenario: Arrivée de l'étape 3 modifiée ensuite
- **WHEN** le pilote saisit LFPT dans le champ Vers de l'étape 3 puis quitte le champ
- **THEN** le champ De de l'étape 1 est inchangé
