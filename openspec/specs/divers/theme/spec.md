# divers/theme Specification

## Purpose

Permet d'afficher l'application en thème clair ou sombre selon les conditions d'utilisation, et de
retrouver ce choix à l'ouverture suivante sur le même appareil.

## Requirements

### Requirement: Bascule clair / sombre
L'application SHALL s'afficher en thème clair par défaut. Un bouton SHALL basculer entre les thèmes
clair et sombre, et son libellé SHALL indiquer le thème vers lequel il bascule (« Sombre » ou
« Clair »).

#### Scenario: Passage en thème sombre
- **WHEN** le pilote clique sur « Sombre » en thème clair
- **THEN** l'application passe en thème sombre et le bouton affiche « Clair »

### Requirement: Mémorisation du thème
Le thème choisi SHALL être mémorisé sur l'appareil et appliqué à l'ouverture suivante.

#### Scenario: Réouverture après choix du thème sombre
- **WHEN** le pilote a choisi le thème sombre puis rouvre l'application sur le même appareil
- **THEN** l'application s'ouvre en thème sombre
