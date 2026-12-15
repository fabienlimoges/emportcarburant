# divers/edition-vol Specification

## Purpose

Permet de repartir d'un vol vierge sans recharger l'application, et d'imprimer le bilan d'emport et
les indicateurs pilote pour le dossier de vol.

## Requirements

### Requirement: Confirmation de la réinitialisation
Le bouton « Réinitialiser le vol » SHALL demander confirmation dans une boîte de dialogue intégrée à
la page, avec les choix « Annuler » et « Réinitialiser ». Annuler ou cliquer hors de la boîte MUST
NOT modifier le vol.

#### Scenario: Réinitialisation annulée
- **WHEN** le pilote clique sur « Réinitialiser le vol » puis sur « Annuler »
- **THEN** tous les champs gardent leur valeur

### Requirement: Effet de la réinitialisation
Une fois confirmée, la réinitialisation SHALL remettre « LF » dans les champs De, Vers et terrain de
dégagement, vider les distances et les vitesses sol des étapes et de la diversion, et remettre les
aléas à 10 %. L'avion, la marge CDB, le choix jour/nuit et la quantité à bord MUST rester inchangés.

#### Scenario: Réinitialisation confirmée
- **WHEN** le pilote confirme la réinitialisation d'un vol saisi sur F-HFNG avec une marge de 20 min
- **THEN** les aérodromes valent « LF », les distances et vitesses sol sont vides, les aléas 10 %
- **AND** F-HFNG et la marge de 20 min sont conservés

### Requirement: Impression du bilan
Le bouton « Imprimer le bilan » SHALL ouvrir l'impression du navigateur. La page imprimée SHALL ne
contenir que le titre et ses lignes de référence (NCO.OP.125, objectif), le bilan d'emport et les
indicateurs pilote avec le verdict, sans boutons.

#### Scenario: Impression
- **WHEN** le pilote clique sur « Imprimer le bilan »
- **THEN** l'aperçu d'impression montre le titre, sa référence, le bilan et les indicateurs pilote
- **AND** la carte, les étapes et les boutons n'y figurent pas
