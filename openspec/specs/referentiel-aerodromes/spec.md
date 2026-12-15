# referentiel-aerodromes Specification

## Purpose

Fournit les coordonnées et le nom des aérodromes français ayant un code OACI, pour placer les étapes
sur la carte et calculer les distances indicatives.

## Requirements

### Requirement: Base des aérodromes français avec code OACI
Le système SHALL disposer d'une base contenant, pour chaque aérodrome français ayant un code OACI,
son code, sa latitude, sa longitude et son nom. Les aérodromes sans code OACI MUST en être exclus.

#### Scenario: Aérodrome OACI présent
- **WHEN** l'utilisateur saisit le code d'un aérodrome français ayant un code OACI (par exemple LFPG)
- **THEN** le système retrouve ses coordonnées et son nom

#### Scenario: Terrain sans code OACI absent
- **WHEN** un terrain français n'a pas de code OACI dans la source
- **THEN** il ne figure pas dans la base

### Requirement: Chargement à l'ouverture avec cache d'un jour
Le système SHALL charger la base depuis la source à l'ouverture de l'application, sauf si une copie
locale de moins de 24 heures existe. Dans ce cas, il MUST l'utiliser sans appel réseau.

#### Scenario: Première ouverture
- **WHEN** l'utilisateur ouvre l'application sans copie locale de la base
- **THEN** la base est téléchargée, puis gardée en copie locale

#### Scenario: Réouverture dans la journée
- **WHEN** l'utilisateur rouvre l'application moins de 24 heures après le dernier chargement
- **THEN** la base est lue depuis la copie locale, sans téléchargement

#### Scenario: Copie locale expirée
- **WHEN** l'utilisateur ouvre l'application plus de 24 heures après le dernier chargement
- **THEN** la base est téléchargée de nouveau et la copie locale est remplacée

### Requirement: Repli en cas d'échec du chargement
Si le téléchargement échoue, le système SHALL utiliser la copie locale existante, quel que soit son
âge.

#### Scenario: Source injoignable avec copie ancienne
- **WHEN** le téléchargement échoue et qu'une copie locale de plus de 24 heures existe
- **THEN** le système utilise cette copie locale

### Requirement: Base indisponible
Sans base ni copie locale, le système SHALL afficher que la base d'aérodromes est indisponible, et
MUST NOT signaler de code inconnu. Le calcul carburant et la saisie manuelle des distances restent
possibles.

#### Scenario: Première ouverture sans réseau vers la source
- **WHEN** le téléchargement échoue et qu'aucune copie locale n'existe
- **THEN** un message indique que la base d'aérodromes est indisponible
- **AND** aucun champ aérodrome n'est signalé inconnu et le bilan carburant reste calculé

### Requirement: Signalement d'un code inconnu
Lorsque la base est disponible, un champ aérodrome (De, Vers, Diversion) contenant 4 caractères
absents de la base SHALL être signalé en erreur, avec le message « Aérodrome inconnu ». Un code de
moins de 4 caractères MUST NOT être signalé.

#### Scenario: Code complet inconnu
- **WHEN** l'utilisateur saisit LFZZ, absent de la base
- **THEN** le champ est signalé en erreur avec le message « Aérodrome inconnu »

#### Scenario: Code en cours de frappe
- **WHEN** le champ contient LFP
- **THEN** le champ n'est pas signalé en erreur

#### Scenario: Correction du code
- **WHEN** l'utilisateur remplace un code inconnu par un code connu
- **THEN** le signalement d'erreur disparaît

#### Scenario: Base chargée après la saisie
- **WHEN** l'utilisateur a saisi des codes avant la fin du chargement de la base
- **THEN** les codes sont vérifiés dès que la base est disponible
