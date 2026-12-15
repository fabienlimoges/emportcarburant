# divers/application-installable Specification

## Purpose

Permet d'installer l'outil sur l'écran d'accueil d'une tablette, d'un téléphone ou d'un ordinateur
et de l'ouvrir comme une application, sans barre de navigateur.

## Requirements

### Requirement: Installation sur l'écran d'accueil
L'application SHALL pouvoir être ajoutée à l'écran d'accueil avec son propre nom et sa propre icône.

#### Scenario: Ajout depuis Safari sur iPad
- **WHEN** l'utilisateur choisit « Sur l'écran d'accueil » dans Safari
- **THEN** une icône de l'application apparaît avec le nom de l'outil

### Requirement: Ouverture en plein écran
Lancée depuis l'écran d'accueil, l'application SHALL s'ouvrir sans l'interface du navigateur.

#### Scenario: Lancement depuis l'icône
- **WHEN** l'utilisateur touche l'icône installée
- **THEN** l'application s'ouvre sans barre d'adresse

### Requirement: Accès par l'ancienne adresse
L'ancienne adresse `emport-carburant.html` MUST rediriger vers l'application.

#### Scenario: Favori existant
- **WHEN** l'utilisateur ouvre un favori pointant vers l'ancienne adresse
- **THEN** il arrive sur l'application
