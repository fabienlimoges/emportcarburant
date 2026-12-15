# carburant/supplements-etape-3 Specification

## Purpose

Calcule les quantités ajoutées une seule fois au titre de l'étape 3 : diversion vers le terrain de
dégagement, réserve finale réglementaire, marge du commandant de bord et carburant inutilisable.

## Requirements

### Requirement: Carburant de diversion
Le temps de diversion SHALL valoir distance de diversion / vitesse sol de diversion × 60, en minutes,
ou 0 min sans vitesse sol positive. Le carburant de diversion SHALL valoir ce temps / 60 ×
consommation horaire, sans forfait ni aléas.

#### Scenario: Diversion de 30 NM à 90 kt sur F-BUPS
- **WHEN** la diversion fait 30 NM à 90 kt sur F-BUPS (32 L/h)
- **THEN** le temps de diversion vaut 20 min et le carburant de diversion 10,7 L

### Requirement: Réserve finale jour ou nuit
Le pilote SHALL choisir entre jour (réserve finale de 30 min) et nuit (45 min), jour par défaut. Le
carburant de réserve finale SHALL valoir cette durée / 60 × consommation horaire.

#### Scenario: Vol de nuit sur F-BUPS
- **WHEN** le pilote choisit « Nuit » sur F-BUPS (32 L/h)
- **THEN** la réserve finale vaut 45 min et 24,0 L

### Requirement: Marge du commandant de bord
Le pilote SHALL saisir une marge CDB en minutes, 15 min par défaut. Son carburant SHALL valoir cette
durée / 60 × consommation horaire.

#### Scenario: Marge par défaut sur F-BUPS
- **WHEN** la marge CDB vaut 15 min sur F-BUPS (32 L/h)
- **THEN** le carburant de marge vaut 8,0 L

### Requirement: Total des suppléments
Le système SHALL afficher une barre de temps répartie en diversion, réserve finale et marge CDB, leur
total en minutes et en litres, le carburant inutilisable de l'avion, et la ligne « Total suppléments
étape 3 : … + inutilisable … = … ».

#### Scenario: Suppléments sur F-BUPS
- **WHEN** sur F-BUPS la diversion vaut 10,7 L, la réserve de jour 16,0 L et la marge 8,0 L
- **THEN** le total des suppléments affiche « 65 min · 34,7 L »
- **AND** la ligne de total affiche 34,7 L + inutilisable 10,0 L = 44,7 L
