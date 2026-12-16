# Spec Delta

## ADDED Requirements

### Requirement: Vue initiale configurable
À l'ouverture, la carte SHALL montrer la zone définie par un point de centrage et un rayon en km,
quelle que soit la taille de l'écran. Ce point et ce rayon SHALL être réglables dans la configuration
de l'application, sans changer d'autre code. Par défaut, le centre est Montpellier et le rayon
100 km.

#### Scenario: Ouverture avec la configuration par défaut
- **WHEN** l'utilisateur ouvre l'application avec la configuration par défaut
- **THEN** la carte est centrée sur Montpellier et montre au moins 100 km autour, sur téléphone
  comme sur ordinateur

#### Scenario: Configuration modifiée
- **WHEN** le centre est réglé sur Toulouse et le rayon sur 50 km
- **THEN** à l'ouverture, la carte est centrée sur Toulouse et montre au moins 50 km autour

### Requirement: Affichage des aérodromes de la base
Quand la base d'aérodromes est disponible, la carte SHALL afficher chaque aérodrome de la base avec
son code. Les codes qui se chevauchent MUST être masqués. Les aérodromes du trajet SHALL rester
visibles au-dessus des autres, avec leur style propre.

#### Scenario: Base chargée
- **WHEN** la base d'aérodromes est chargée
- **THEN** la carte affiche les aérodromes de la base, y compris ceux qui ne sont pas dans le trajet

#### Scenario: Base indisponible
- **WHEN** la base d'aérodromes est indisponible
- **THEN** la carte n'affiche que les éléments du trajet, et un clic sur la carte ne modifie aucun
  champ

### Requirement: Remplissage par clic
Un clic sur un aérodrome SHALL inscrire son code dans le premier champ aérodrome dont le code n'est
pas connu de la base, dans l'ordre De 1, Vers 1, De 2, Vers 2, De 3, Vers 3, puis terrain de
dégagement. Le champ rempli SHALL être traité comme une saisie validée au clavier : recalcul,
vérification du code et chaînage des étapes.

#### Scenario: Formulaire à l'ouverture
- **WHEN** les champs aérodrome contiennent « LF » et l'utilisateur clique sur LFMT
- **THEN** le champ De de l'étape 1 contient LFMT
- **AND** le champ Vers de l'étape 3 contient LFMT (vol en boucle)

#### Scenario: Construction d'un tour en quatre clics
- **WHEN** le formulaire est à l'ouverture et l'utilisateur clique successivement sur LFMT, LFNG,
  LFTW puis LFMV
- **THEN** l'étape 1 va de LFMT à LFNG, l'étape 2 de LFNG à LFTW, l'étape 3 de LFTW à LFMT
- **AND** le terrain de dégagement contient LFMV

#### Scenario: Code inconnu considéré comme vide
- **WHEN** le champ De de l'étape 1 contient LFMT, le champ Vers de l'étape 1 contient LFZZ, absent de
  la base, et l'utilisateur clique sur LFNG
- **THEN** le champ Vers de l'étape 1 contient LFNG

### Requirement: Formulaire plein
Quand tous les champs aérodrome (De et Vers des trois étapes, terrain de dégagement) contiennent un
code connu de la base, un clic sur un aérodrome MUST NOT modifier aucun champ.

#### Scenario: Clic sur un formulaire plein
- **WHEN** tous les champs aérodrome contiennent un code connu et l'utilisateur clique sur un
  aérodrome
- **THEN** aucun champ n'est modifié et les résultats sont inchangés

### Requirement: Tolérance au clic
Un clic SHALL retenir l'aérodrome de la base le plus proche du point touché, dans une zone d'environ
20 pixels autour de ce point. Un clic sans aérodrome dans cette zone MUST NOT modifier aucun champ.

#### Scenario: Clic à côté d'un aérodrome
- **WHEN** l'utilisateur touche la carte à 8 pixels du point de LFMT, sans autre aérodrome plus proche
- **THEN** LFMT est retenu

#### Scenario: Deux aérodromes proches
- **WHEN** deux aérodromes sont dans la zone du clic
- **THEN** le plus proche du point touché est retenu

#### Scenario: Clic loin de tout aérodrome
- **WHEN** l'utilisateur clique sur une zone de la carte sans aérodrome à proximité
- **THEN** aucun champ n'est modifié

## MODIFIED Requirements

### Requirement: Mise à jour pendant la saisie
La carte SHALL se mettre à jour sans action supplémentaire dès qu'un code aérodrome change. Quand la
liste des aérodromes du trajet change par une saisie au clavier, la carte SHALL cadrer l'ensemble
des aérodromes connus du trajet. Quand elle change par un clic sur la carte, la carte MUST NOT
recadrer. Après une réinitialisation du vol, la carte SHALL revenir à la vue initiale.

#### Scenario: Changement de destination
- **WHEN** l'utilisateur modifie au clavier l'aérodrome d'arrivée d'une étape
- **THEN** la carte déplace le point et le segment, et recadre pour montrer tout le trajet

#### Scenario: Aérodrome ajouté par un clic
- **WHEN** l'utilisateur a déplacé ou zoomé la carte, puis clique sur un aérodrome qui s'ajoute au
  trajet
- **THEN** le point et le segment apparaissent, et la vue de la carte reste inchangée

#### Scenario: Réinitialisation
- **WHEN** l'utilisateur réinitialise le vol
- **THEN** la carte ne montre plus aucun point ni segment du trajet
- **AND** la carte revient à la vue initiale
