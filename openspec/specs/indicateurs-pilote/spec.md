# indicateurs-pilote Specification

## Purpose

Confronte la quantité réellement mise dans l'avion au bilan d'emport : carburant utilisable,
autonomie, durée maximale du vol et verdict indiquant si l'emport est suffisant.

## Requirements

### Requirement: Quantité à bord
Le pilote SHALL saisir la quantité réellement mise dans l'avion, en litres, 110 L par défaut.

#### Scenario: Valeur par défaut
- **WHEN** l'application s'ouvre
- **THEN** la quantité à bord vaut 110 L

### Requirement: Carburant utilisable et autonomie
Le carburant utilisable SHALL valoir la quantité à bord moins le carburant inutilisable, sans
descendre sous 0 L. L'autonomie SHALL valoir le carburant utilisable / consommation horaire, affichée
au format « h hmm ».

#### Scenario: 110 L à bord sur F-GGXD
- **WHEN** 110 L sont à bord de F-GGXD (25 L/h, 10 L inutilisables)
- **THEN** le carburant utilisable affiché est 100,0 L et l'autonomie « 4 h 00 »

### Requirement: Durée maximale du vol
La durée maximale du vol SHALL valoir (carburant utilisable − carburant de réserve finale, sans
descendre sous 0) / consommation horaire, affichée au format « h hmm ».

#### Scenario: Vol de jour sur F-GGXD
- **WHEN** 100 L sont utilisables sur F-GGXD (25 L/h) avec la réserve de jour (30 min, 12,5 L)
- **THEN** la durée maximale du vol affichée est « 3 h 30 »

### Requirement: Verdict de capacité
Si la quantité à bord dépasse la capacité des réservoirs, le verdict SHALL être négatif et le
signaler. Sinon, si l'emport requis dépasse la capacité, le verdict SHALL être négatif et indiquer
que le vol est impossible en l'état. Ces contrôles priment sur la comparaison à l'emport requis.

#### Scenario: Quantité à bord supérieure à la capacité
- **WHEN** 120 L sont saisis à bord de F-GGXD (110 L de capacité)
- **THEN** le verdict est négatif et indique que la quantité saisie dépasse la capacité du F-GGXD

#### Scenario: Emport requis supérieur à la capacité
- **WHEN** l'emport requis vaut 130 L sur F-GGXD (110 L de capacité)
- **THEN** le verdict est négatif et indique que le vol est impossible en l'état

### Requirement: Verdict d'emport
Dans les limites de capacité, le verdict SHALL être positif si la quantité à bord est supérieure ou
égale à la somme non arrondie du bilan, en rappelant la quantité à bord et l'emport requis arrondi.
Sinon il SHALL être négatif et indiquer le manque, arrondi au litre supérieur.

#### Scenario: Emport suffisant
- **WHEN** 110 L sont à bord et la somme du bilan vaut 98,3 L
- **THEN** le verdict est positif et affiche « 110 L à bord ≥ 99 L requis »

#### Scenario: Emport insuffisant
- **WHEN** 90 L sont à bord et la somme du bilan vaut 98,3 L
- **THEN** le verdict est négatif et indique un manque de 9 L
