# Spec Delta

## Purpose

Fournit les coordonnées et le nom des aérodromes français ayant un code OACI, pour placer les étapes
sur la carte et calculer les distances indicatives.

## ADDED Requirements

### Requirement: Base des aérodromes français avec code OACI
Le système SHALL disposer d'une base contenant, pour chaque aérodrome français ayant un code OACI,
son code, sa latitude, sa longitude et son nom. Les aérodromes sans code OACI MUST en être exclus.

#### Scenario: Aérodrome OACI présent
- **WHEN** l'utilisateur saisit le code d'un aérodrome français ayant un code OACI (par exemple LFPG)
- **THEN** le système retrouve ses coordonnées et son nom

#### Scenario: Terrain sans code OACI absent
- **WHEN** un terrain français n'a pas de code OACI dans la source
- **THEN** il ne figure pas dans la base

### Requirement: Recherche sans réseau
La recherche d'un aérodrome par son code MUST fonctionner sans appel réseau au moment de la saisie.

#### Scenario: Fournisseur de carte indisponible
- **WHEN** le service de carte est inaccessible et que l'utilisateur saisit un code connu
- **THEN** le système retrouve tout de même l'aérodrome

### Requirement: Signalement d'un code inconnu
Un champ aérodrome (De, Vers, Diversion) contenant 4 caractères absents de la base SHALL être
signalé en erreur, avec le message « Aérodrome inconnu ». Un code de moins de 4 caractères MUST NOT
être signalé.

#### Scenario: Code complet inconnu
- **WHEN** l'utilisateur saisit LFZZ, absent de la base
- **THEN** le champ est signalé en erreur avec le message « Aérodrome inconnu »

#### Scenario: Code en cours de frappe
- **WHEN** le champ contient LFP
- **THEN** le champ n'est pas signalé en erreur

#### Scenario: Correction du code
- **WHEN** l'utilisateur remplace un code inconnu par un code connu
- **THEN** le signalement d'erreur disparaît
