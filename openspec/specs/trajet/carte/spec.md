# trajet/carte Specification

## Purpose

Représente le trajet prévu sur une carte pour contrôler visuellement la saisie et servir de support
au briefing, et permet de construire ce trajet en choisissant les aérodromes sur la carte.

## Requirements

### Requirement: Fond de carte
La carte SHALL afficher un fond de carte routier et topographique couvrant la France, sans couche
aéronautique.

#### Scenario: Ouverture de l'application
- **WHEN** l'utilisateur ouvre l'application avec un accès réseau
- **THEN** la carte affiche le fond de carte sur la France

### Requirement: Tracé des étapes
La carte SHALL afficher un point pour chaque aérodrome connu saisi et un segment pour chaque étape
dont les deux aérodromes sont connus, avec le numéro de l'étape.

#### Scenario: Trajet complet
- **WHEN** les trois étapes ont des aérodromes de départ et d'arrivée connus
- **THEN** la carte affiche les aérodromes et trois segments numérotés 1, 2 et 3

#### Scenario: Étape incomplète
- **WHEN** l'aérodrome d'arrivée de l'étape 2 est inconnu ou incomplet
- **THEN** le segment de l'étape 2 n'est pas tracé et les autres étapes restent affichées

### Requirement: Tracé de la diversion
La carte SHALL afficher la branche de diversion, de l'arrivée de l'étape 3 vers l'aérodrome de
diversion, avec un style distinct des étapes.

#### Scenario: Diversion saisie
- **WHEN** l'arrivée de l'étape 3 et l'aérodrome de diversion sont connus
- **THEN** la carte affiche un segment de diversion visuellement distinct des étapes

### Requirement: Mise à jour pendant la saisie
La carte SHALL se mettre à jour sans action supplémentaire dès qu'un code aérodrome change, et
cadrer l'ensemble des aérodromes connus du trajet.

#### Scenario: Changement de destination
- **WHEN** l'utilisateur modifie l'aérodrome d'arrivée d'une étape
- **THEN** la carte déplace le point et le segment, et recadre pour montrer tout le trajet

#### Scenario: Réinitialisation
- **WHEN** l'utilisateur réinitialise le vol
- **THEN** la carte ne montre plus aucun point ni segment

### Requirement: Attribution des sources
La carte MUST afficher l'attribution « © OpenStreetMap » des données du fond de carte.

#### Scenario: Affichage de la carte
- **WHEN** la carte est affichée
- **THEN** la mention « © OpenStreetMap » est visible

### Requirement: Calcul indépendant de la carte
L'indisponibilité du fond de carte MUST NOT empêcher le calcul carburant ni le calcul des
distances indicatives.

#### Scenario: Service de fond de carte en panne
- **WHEN** les tuiles du fond de carte ne peuvent pas être chargées et que la base d'aérodromes est
  disponible
- **THEN** le bilan carburant et les distances indicatives restent calculés
