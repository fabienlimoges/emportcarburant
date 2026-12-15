# flotte Specification

## Purpose

Permet de choisir l'avion du vol parmi la flotte du club et fournit au calcul ses caractéristiques
issues du manuel de vol : consommation horaire, carburant inutilisable et capacité des réservoirs.

## Requirements

### Requirement: Choix de l'avion
Le système SHALL proposer dans le champ « Avion » les immatriculations de la flotte du club, définie
dans l'application, et SHALL sélectionner le premier avion de la flotte à l'ouverture.

#### Scenario: Ouverture de l'application
- **WHEN** l'application s'ouvre
- **THEN** le champ « Avion » liste F-GGXD, F-HAAC, F-HFNG, F-BUPS et F-BXEQ
- **AND** F-GGXD est sélectionné

### Requirement: Caractéristiques de l'avion
Le système SHALL afficher en lecture seule la consommation horaire (L/h), le carburant inutilisable
(L) et la capacité des réservoirs (L) de l'avion sélectionné, et SHALL utiliser ces valeurs dans tous
les calculs.

#### Scenario: Changement d'avion
- **WHEN** le pilote sélectionne F-HFNG
- **THEN** le système affiche 23 L/h, 6 L inutilisables et 146 L de capacité
- **AND** tous les résultats sont recalculés avec ces valeurs
