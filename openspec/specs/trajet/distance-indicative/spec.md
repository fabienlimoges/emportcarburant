# trajet/distance-indicative Specification

## Purpose

Propose une première distance pour chaque étape et pour la diversion, calculée en ligne directe
entre les aérodromes, que le pilote peut remplacer par sa propre valeur.

## Requirements

### Requirement: Calcul de la distance directe
Le système SHALL calculer la distance orthodromique en milles nautiques, arrondie à l'unité, entre
les deux aérodromes connus de chaque étape et de la diversion. La diversion part de l'arrivée de
l'étape 3.

#### Scenario: Étape aux deux aérodromes connus
- **WHEN** les aérodromes de départ et d'arrivée d'une étape sont connus
- **THEN** le système calcule la distance directe entre eux, en NM arrondis

#### Scenario: Aérodrome manquant
- **WHEN** l'un des deux aérodromes d'une étape est inconnu ou incomplet
- **THEN** aucune distance directe n'est calculée pour cette étape

### Requirement: Affichage permanent de la distance directe
Lorsqu'elle est calculée, la distance directe SHALL être affichée à côté du champ distance, que le
champ soit pré-rempli ou saisi par le pilote.

#### Scenario: Distance remplacée par le pilote
- **WHEN** le pilote a saisi sa propre distance et que la distance directe est de 42 NM
- **THEN** l'indication « direct : 42 NM » reste visible à côté du champ

### Requirement: Pré-remplissage indicatif
Tant que le pilote ne l'a pas modifié, le champ distance SHALL recevoir la distance directe, et
MUST être vidé quand elle n'est plus calculable. Cette valeur sert au calcul carburant comme une
saisie.

#### Scenario: Saisie des aérodromes
- **WHEN** le champ n'a pas été modifié par le pilote et que les deux aérodromes deviennent connus
- **THEN** le champ contient la distance directe et le bilan carburant en tient compte

#### Scenario: Aérodrome effacé
- **WHEN** le champ n'a pas été modifié par le pilote et que l'un des aérodromes devient inconnu
- **THEN** le champ est vidé

### Requirement: Remplacement par le pilote
Dès que le pilote saisit une valeur dans un champ distance, cette valeur MUST NOT être écrasée par
le calcul, même si les aérodromes changent.

#### Scenario: Changement d'aérodrome après saisie
- **WHEN** le pilote a saisi 58 NM puis modifie l'aérodrome d'arrivée de l'étape
- **THEN** le champ conserve 58 NM et la distance directe affichée est mise à jour

### Requirement: Retour à la distance calculée
Lorsque le pilote a remplacé la distance et qu'une distance directe existe, le système SHALL
proposer une action qui remet la distance directe dans le champ et réactive le pré-remplissage.

#### Scenario: Retour au calcul
- **WHEN** le pilote utilise l'action de retour au calcul sur un champ qu'il avait modifié
- **THEN** le champ reprend la distance directe et suit à nouveau les changements d'aérodromes

### Requirement: Réinitialisation du mode de saisie
La réinitialisation du vol SHALL remettre tous les champs distance en pré-remplissage indicatif.

#### Scenario: Réinitialisation après saisies manuelles
- **WHEN** le pilote réinitialise le vol après avoir remplacé des distances
- **THEN** tous les champs distance sont de nouveau pré-remplis par le calcul
