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

### Requirement: Vue initiale configurable
À l'ouverture, la carte SHALL montrer la zone définie par le terrain du club et un rayon en km autour
de lui, quelle que soit la taille de l'écran. Le terrain (code, latitude, longitude) et le rayon
SHALL être réglables dans la configuration de l'application, sans changer d'autre code. Par défaut,
le terrain est LFNG (Montpellier - Candillargues) et le rayon 50 km.

#### Scenario: Ouverture avec la configuration par défaut
- **WHEN** l'utilisateur ouvre l'application avec la configuration par défaut
- **THEN** la carte est centrée sur LFNG et montre au moins 50 km autour, sur téléphone comme sur
  ordinateur

#### Scenario: Configuration modifiée
- **WHEN** le terrain est réglé sur LFBO (Toulouse) et le rayon sur 30 km
- **THEN** à l'ouverture, la carte est centrée sur LFBO et montre au moins 30 km autour

### Requirement: Terrain du club toujours affiché
Le point et le code du terrain du club SHALL rester affichés à toutes les échelles, mis en évidence
par rapport aux autres aérodromes. Ils MUST NOT être masqués quand des codes se chevauchent.

#### Scenario: Carte dézoomée
- **WHEN** l'utilisateur dézoome jusqu'à voir toute la France
- **THEN** le point et le code de LFNG restent affichés, alors que des codes voisins sont masqués

### Requirement: Affichage des aérodromes de la base
Quand la base d'aérodromes est disponible, la carte SHALL afficher chaque aérodrome de la base avec
son code. Les codes qui se chevauchent MUST être masqués, sauf celui du terrain du club. Les
aérodromes du trajet SHALL rester visibles au-dessus des autres, avec leur style propre. Sur un
ordinateur, le pointeur SHALL prendre la forme d'un doigt au survol d'un aérodrome.

#### Scenario: Base chargée
- **WHEN** la base d'aérodromes est chargée
- **THEN** la carte affiche les aérodromes de la base, y compris ceux qui ne sont pas dans le trajet

#### Scenario: Survol d'un aérodrome
- **WHEN** l'utilisateur passe la souris sur un aérodrome
- **THEN** le pointeur prend la forme d'un doigt, et reprend sa forme habituelle hors des aérodromes

#### Scenario: Base indisponible
- **WHEN** la base d'aérodromes est indisponible
- **THEN** la carte n'affiche que les éléments du trajet, et un clic sur la carte ne modifie aucun
  champ

### Requirement: Remplissage par clic
Un clic sur un aérodrome absent des champs aérodrome SHALL inscrire son code dans le premier champ
aérodrome dont le code n'est pas connu de la base, dans l'ordre De 1, Vers 1, De 2, Vers 2, De 3,
Vers 3, puis terrain de dégagement. Le champ rempli SHALL être traité comme une saisie validée au
clavier : recalcul, vérification du code et chaînage des étapes.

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

### Requirement: Retrait par clic
Un clic sur un aérodrome déjà présent dans un ou plusieurs champs aérodrome SHALL remettre chacun de
ces champs à « LF », y compris quand tous les champs sont remplis. Le retrait MUST NOT modifier les
autres champs. Une étape ne peut donc pas aller d'un aérodrome à lui-même par des clics.

#### Scenario: Reclic sur l'arrivée qui vient d'être ajoutée
- **WHEN** l'étape 1 part de LFMT et l'utilisateur clique deux fois de suite sur LFNG
- **THEN** le premier clic remplit Vers 1 et De 2 avec LFNG, le second les remet à « LF »

#### Scenario: Reclic sur le terrain de départ
- **WHEN** De 1 et Vers 3 contiennent LFMT et l'utilisateur clique sur LFMT
- **THEN** De 1 et Vers 3 contiennent « LF », et le clic suivant sur un aérodrome remplit De 1

#### Scenario: Remplacement d'une escale dans un formulaire plein
- **WHEN** tous les champs sont remplis, l'étape 1 va de LFMT à LFNG, et l'utilisateur clique sur
  LFNG puis sur LFMU
- **THEN** l'étape 1 va de LFMT à LFMU et l'étape 2 part de LFMU

### Requirement: Formulaire plein
Quand tous les champs aérodrome (De et Vers des trois étapes, terrain de dégagement) contiennent un
code connu de la base, un clic sur un aérodrome absent de ces champs MUST NOT modifier aucun champ.

#### Scenario: Clic sur un formulaire plein
- **WHEN** tous les champs aérodrome contiennent un code connu et l'utilisateur clique sur un
  aérodrome qui n'est dans aucun d'eux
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
