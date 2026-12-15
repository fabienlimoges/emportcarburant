# carburant/consommation-etape Specification

## Purpose

Calcule pour chaque étape le temps total et le carburant nécessaire, à partir de la distance, de la
vitesse sol, des forfaits roulage et intégration, de la consommation de l'avion et des aléas.

## Requirements

### Requirement: Temps d'une étape
Le temps d'une étape SHALL être la somme d'un forfait roulage de 5 min, du temps de vol (distance /
vitesse sol × 60, en minutes) et d'un forfait intégration de 10 min. Sans vitesse sol positive, le
temps de vol SHALL valoir 0 min. Les forfaits SHALL être rappelés dans les paramètres généraux.

#### Scenario: Étape de 100 NM à 100 kt
- **WHEN** une étape fait 100 NM à 100 kt
- **THEN** son temps total vaut 75 min (5 + 60 + 10)

### Requirement: Carburant d'une étape
Le carburant de base d'une étape SHALL valoir temps total / 60 × consommation horaire. Les aléas SHALL
valoir le carburant de base × le pourcentage d'aléas de l'étape. Le carburant de l'étape SHALL être la
somme des deux.

#### Scenario: Étape de 75 min sur F-BUPS avec 10 % d'aléas
- **WHEN** une étape dure 75 min sur F-BUPS (32 L/h) avec 10 % d'aléas
- **THEN** le carburant de base vaut 40,0 L, les aléas 4,0 L et le carburant de l'étape 44,0 L

### Requirement: Présentation d'une étape
Chaque étape SHALL afficher son temps total et son carburant, une barre de temps répartie en roulage,
vol et intégration avec une légende en minutes et en litres, et la ligne « Conso … + aléas … % (…) =
… ». Les volumes SHALL être affichés au dixième de litre avec une virgule décimale.

#### Scenario: Détail affiché
- **WHEN** une étape dure 75 min pour 44,0 L sur F-BUPS avec 10 % d'aléas
- **THEN** l'en-tête de l'étape affiche « 75 min · 44,0 L »
- **AND** la ligne de détail affiche « Conso 40,0 L + aléas 10 % (4,0 L) = 44,0 L »
