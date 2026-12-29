# Spécifications — Emport carburant

> Document généré par `npm run specs:doc` depuis `openspec/specs/`. Ne pas l'éditer :
> les specs se modifient par un change OpenSpec.

## 1. Flotte

### Purpose

Lets the pilot choose the aircraft of the flight among the club fleet, and provides the calculation with
its characteristics from the flight manual: hourly consumption, unusable fuel and tank capacity.

### Requirements

#### Requirement: FLEET-001 Club fleet listed
The system SHALL list the aircraft of the club fleet with their registration number.

#### Requirement: FLEET-002 Default aircraft
When the application opens, the system SHALL select the first aircraft of the club fleet.

#### Requirement: FLEET-003 Aircraft characteristics displayed
When the pilot selects an aircraft, the system SHALL display its hourly consumption, its unusable fuel and
its tank capacity as read-only values.

#### Requirement: FLEET-004 Results recalculated
When the pilot selects an aircraft, the system SHALL recalculate every result with the characteristics of
that aircraft.

## 2. Trajet

### 2.1 Saisie des étapes

#### Purpose

Décrit la saisie du vol : trois étapes avec leurs aérodromes, distance, vitesse sol et aléas, et un
plan de diversion vers un terrain de dégagement.

#### Requirements

##### Requirement: Champs d'une étape
Chacune des trois étapes SHALL comporter les champs De, Vers, Distance (NM), Vitesse sol (kt) et
Aléas (%). À l'ouverture, De et Vers SHALL valoir « LF », la vitesse sol SHALL valoir 95, 100 et 90 kt
pour les étapes 1, 2 et 3, et les aléas 10 %.

##### Requirement: Codes aérodrome en majuscules
Les champs aérodrome (De, Vers, terrain de dégagement) SHALL convertir la saisie en majuscules au fil
de la frappe.

##### Requirement: Intitulé d'une étape
L'en-tête de chaque étape SHALL afficher « départ → arrivée », où un code qui ne fait pas exactement
4 caractères est remplacé par « ? ».

##### Requirement: Contrôle de la vitesse sol
Un champ vitesse sol (étapes et diversion) dont la valeur est inférieure à 60 kt SHALL être signalé en
erreur avec l'info-bulle « Vitesse sol invalide : minimum 60 kt ». Un champ vide MUST NOT être signalé.
La valeur saisie SHALL être utilisée telle quelle dans le calcul.

##### Requirement: Plan de diversion
Le plan de diversion SHALL comporter le terrain de dégagement, la distance de diversion (NM) et la
vitesse sol de diversion (kt). À l'ouverture, le terrain SHALL valoir « LF » et la vitesse sol 90 kt.
La diversion part de l'arrivée de l'étape 3.

##### Requirement: Recalcul immédiat
Toute modification d'un champ de saisie SHALL recalculer immédiatement l'ensemble des résultats, sans
bouton de validation.

##### Requirement: Départ repris de l'arrivée précédente
Quand le champ Vers de l'étape 1 ou 2 est validé, le champ De de l'étape suivante SHALL prendre la
même valeur, en écrasant son contenu. Un champ est validé par le pilote au clavier (perte de focus
après modification, ou touche Entrée) ou quand il est rempli par un clic sur la carte. La recopie
MUST NOT avoir lieu à chaque frappe. Une modification du champ De de l'étape 2 ou 3 MUST NOT
modifier l'étape précédente.

##### Requirement: Vol en boucle
Quand le champ De de l'étape 1 est validé, au clavier ou par un clic sur la carte, le champ Vers de
l'étape 3 SHALL prendre la même valeur, en écrasant son contenu : le vol revient à son terrain de
départ. Une modification du champ Vers de l'étape 3 MUST NOT modifier l'étape 1.

### 2.2 Distance indicative

#### Purpose

Propose une première distance pour chaque étape et pour la diversion, calculée en ligne directe
entre les aérodromes, que le pilote peut remplacer par sa propre valeur.

#### Requirements

##### Requirement: Calcul de la distance directe
Le système SHALL calculer la distance orthodromique en milles nautiques, arrondie à l'unité, entre
les deux aérodromes connus de chaque étape et de la diversion. La diversion part de l'arrivée de
l'étape 3.

##### Requirement: Affichage permanent de la distance directe
Lorsqu'elle est calculée, la distance directe SHALL être affichée à côté du champ distance, que le
champ soit pré-rempli ou saisi par le pilote.

##### Requirement: Pré-remplissage indicatif
Tant que le pilote ne l'a pas modifié, le champ distance SHALL recevoir la distance directe, et
MUST être vidé quand elle n'est plus calculable. Cette valeur sert au calcul carburant comme une
saisie.

##### Requirement: Remplacement par le pilote
Dès que le pilote saisit une valeur dans un champ distance, cette valeur MUST NOT être écrasée par
le calcul, même si les aérodromes changent.

##### Requirement: Retour à la distance calculée
Lorsque le pilote a remplacé la distance et qu'une distance directe existe, le système SHALL
proposer une action qui remet la distance directe dans le champ et réactive le pré-remplissage.

##### Requirement: Réinitialisation du mode de saisie
La réinitialisation du vol SHALL remettre tous les champs distance en pré-remplissage indicatif.

### 2.3 Carte du trajet

#### Purpose

Représente le trajet prévu sur une carte pour contrôler visuellement la saisie et servir de support
au briefing, et permet de construire ce trajet en choisissant les aérodromes sur la carte.

#### Requirements

##### Requirement: Fond de carte
La carte SHALL afficher un fond de carte routier et topographique couvrant la France, sans couche
aéronautique.

##### Requirement: Tracé des étapes
La carte SHALL afficher un point pour chaque aérodrome connu saisi et un segment pour chaque étape
dont les deux aérodromes sont connus, avec le numéro de l'étape.

##### Requirement: Tracé de la diversion
La carte SHALL afficher la branche de diversion, de l'arrivée de l'étape 3 vers l'aérodrome de
diversion, avec un style distinct des étapes.

##### Requirement: Mise à jour pendant la saisie
La carte SHALL se mettre à jour sans action supplémentaire dès qu'un code aérodrome change. Quand la
liste des aérodromes du trajet change par une saisie au clavier, la carte SHALL cadrer l'ensemble
des aérodromes connus du trajet. Quand elle change par un clic sur la carte, la carte MUST NOT
recadrer. Après une réinitialisation du vol, la carte SHALL revenir à la vue initiale.

##### Requirement: Attribution des sources
La carte MUST afficher l'attribution « © OpenStreetMap » des données du fond de carte.

##### Requirement: Calcul indépendant de la carte
L'indisponibilité du fond de carte MUST NOT empêcher le calcul carburant ni le calcul des
distances indicatives.

##### Requirement: Vue initiale configurable
À l'ouverture, la carte SHALL montrer la zone définie par le terrain du club et un rayon en km autour
de lui, quelle que soit la taille de l'écran. Le terrain (code, latitude, longitude) et le rayon
SHALL être réglables dans la configuration de l'application, sans changer d'autre code. Par défaut,
le terrain est LFNG (Montpellier - Candillargues) et le rayon 50 km.

##### Requirement: Terrain du club toujours affiché
Le point et le code du terrain du club SHALL rester affichés à toutes les échelles, mis en évidence
par rapport aux autres aérodromes. Ils MUST NOT être masqués quand des codes se chevauchent.

##### Requirement: Affichage des aérodromes de la base
Quand la base d'aérodromes est disponible, la carte SHALL afficher chaque aérodrome de la base avec
son code. Les codes qui se chevauchent MUST être masqués, sauf celui du terrain du club. Les
aérodromes du trajet SHALL rester visibles au-dessus des autres, avec leur style propre. Sur un
ordinateur, le pointeur SHALL prendre la forme d'un doigt au survol d'un aérodrome.

##### Requirement: Remplissage par clic
Un clic sur un aérodrome absent des champs aérodrome SHALL inscrire son code dans le premier champ
aérodrome dont le code n'est pas connu de la base, dans l'ordre De 1, Vers 1, De 2, Vers 2, De 3,
Vers 3, puis terrain de dégagement. Le champ rempli SHALL être traité comme une saisie validée au
clavier : recalcul, vérification du code et chaînage des étapes.

##### Requirement: Retrait par clic
Un clic sur un aérodrome déjà présent dans un ou plusieurs champs aérodrome SHALL remettre chacun de
ces champs à « LF », y compris quand tous les champs sont remplis. Le retrait MUST NOT modifier les
autres champs. Une étape ne peut donc pas aller d'un aérodrome à lui-même par des clics.

##### Requirement: Formulaire plein
Quand tous les champs aérodrome (De et Vers des trois étapes, terrain de dégagement) contiennent un
code connu de la base, un clic sur un aérodrome absent de ces champs MUST NOT modifier aucun champ.

##### Requirement: Tolérance au clic
Un clic SHALL retenir l'aérodrome de la base le plus proche du point touché, dans une zone d'environ
20 pixels autour de ce point. Un clic sans aérodrome dans cette zone MUST NOT modifier aucun champ.

## 3. Carburant

### 3.1 Consommation par étape

#### Purpose

Calcule pour chaque étape le temps total et le carburant nécessaire, à partir de la distance, de la
vitesse sol, des forfaits roulage et intégration, de la consommation de l'avion et des aléas.

#### Requirements

##### Requirement: Temps d'une étape
Le temps d'une étape SHALL être la somme d'un forfait roulage de 5 min, du temps de vol (distance /
vitesse sol × 60, en minutes) et d'un forfait intégration de 10 min. Sans vitesse sol positive, le
temps de vol SHALL valoir 0 min. Les forfaits SHALL être rappelés dans les paramètres généraux.

##### Requirement: Carburant d'une étape
Le carburant de base d'une étape SHALL valoir temps total / 60 × consommation horaire. Les aléas SHALL
valoir le carburant de base × le pourcentage d'aléas de l'étape. Le carburant de l'étape SHALL être la
somme des deux.

##### Requirement: Présentation d'une étape
Chaque étape SHALL afficher son temps total et son carburant, une barre de temps répartie en roulage,
vol et intégration avec une légende en minutes et en litres, et la ligne « Conso … + aléas … % (…) =
… ». Les volumes SHALL être affichés au dixième de litre avec une virgule décimale.

### 3.2 Suppléments de l'étape 3

#### Purpose

Calcule les quantités ajoutées une seule fois au titre de l'étape 3 : diversion vers le terrain de
dégagement, réserve finale réglementaire, marge du commandant de bord et carburant inutilisable.

#### Requirements

##### Requirement: Carburant de diversion
Le temps de diversion SHALL valoir distance de diversion / vitesse sol de diversion × 60, en minutes,
ou 0 min sans vitesse sol positive. Le carburant de diversion SHALL valoir ce temps / 60 ×
consommation horaire, sans forfait ni aléas.

##### Requirement: Réserve finale jour ou nuit
Le pilote SHALL choisir entre jour (réserve finale de 30 min) et nuit (45 min), jour par défaut. Le
carburant de réserve finale SHALL valoir cette durée / 60 × consommation horaire.

##### Requirement: Marge du commandant de bord
Le pilote SHALL saisir une marge CDB en minutes, 15 min par défaut. Son carburant SHALL valoir cette
durée / 60 × consommation horaire.

##### Requirement: Total des suppléments
Le système SHALL afficher une barre de temps répartie en diversion, réserve finale et marge CDB, leur
total en minutes et en litres, le carburant inutilisable de l'avion, et la ligne « Total suppléments
étape 3 : … + inutilisable … = … ».

### 3.3 Bilan d'emport

#### Purpose

Récapitule le carburant réglementaire à emporter au parking et le minimum à avoir à bord au départ
de l'étape 3, objectif de l'exercice de navigation (référence NCO.OP.125).

#### Requirements

##### Requirement: Détail du bilan
Le bilan SHALL lister le carburant de chacune des trois étapes, la diversion avec le code du terrain
de dégagement, la réserve finale avec sa durée, la marge CDB avec sa durée et le carburant
inutilisable. Un code de dégagement qui ne fait pas exactement 4 caractères SHALL être affiché « – ».

##### Requirement: Emport réglementaire au parking
L'emport réglementaire au parking SHALL valoir la somme du carburant des trois étapes, de la diversion,
de la réserve finale, de la marge CDB et du carburant inutilisable, arrondie au litre supérieur.

##### Requirement: Minimum au départ de l'étape 3
Le système SHALL afficher le minimum réglementaire à bord au départ de l'étape 3 : carburant de
l'étape 3, plus diversion, réserve finale, marge CDB et carburant inutilisable, au dixième de litre.

## 4. Indicateurs pilote

### Purpose

Confronte la quantité réellement mise dans l'avion au bilan d'emport : carburant utilisable,
autonomie, durée maximale du vol et verdict indiquant si l'emport est suffisant.

### Requirements

#### Requirement: Quantité à bord
Le pilote SHALL saisir la quantité réellement mise dans l'avion, en litres, 110 L par défaut.

#### Requirement: Carburant utilisable et autonomie
Le carburant utilisable SHALL valoir la quantité à bord moins le carburant inutilisable, sans
descendre sous 0 L. L'autonomie SHALL valoir le carburant utilisable / consommation horaire, affichée
au format « h hmm ».

#### Requirement: Durée maximale du vol
La durée maximale du vol SHALL valoir (carburant utilisable − carburant de réserve finale, sans
descendre sous 0) / consommation horaire, affichée au format « h hmm ».

#### Requirement: Verdict de capacité
Si la quantité à bord dépasse la capacité des réservoirs, le verdict SHALL être négatif et le
signaler. Sinon, si l'emport requis dépasse la capacité, le verdict SHALL être négatif et indiquer
que le vol est impossible en l'état. Ces contrôles priment sur la comparaison à l'emport requis.

#### Requirement: Verdict d'emport
Dans les limites de capacité, le verdict SHALL être positif si la quantité à bord est supérieure ou
égale à la somme non arrondie du bilan, en rappelant la quantité à bord et l'emport requis arrondi.
Sinon il SHALL être négatif et indiquer le manque, arrondi au litre supérieur.

## 5. Référentiel des aérodromes

### Purpose

Fournit les coordonnées et le nom des aérodromes français ayant un code OACI, pour placer les étapes
sur la carte et calculer les distances indicatives.

### Requirements

#### Requirement: Base des aérodromes français avec code OACI
Le système SHALL disposer d'une base contenant, pour chaque aérodrome français ayant un code OACI,
son code, sa latitude, sa longitude et son nom. Les aérodromes sans code OACI MUST en être exclus.

#### Requirement: Chargement à l'ouverture avec cache d'un jour
Le système SHALL charger la base depuis la source à l'ouverture de l'application, sauf si une copie
locale de moins de 24 heures existe. Dans ce cas, il MUST l'utiliser sans appel réseau.

#### Requirement: Repli en cas d'échec du chargement
Si le téléchargement échoue, le système SHALL utiliser la copie locale existante, quel que soit son
âge.

#### Requirement: Base indisponible
Sans base ni copie locale, le système SHALL afficher que la base d'aérodromes est indisponible, et
MUST NOT signaler de code inconnu. Le calcul carburant et la saisie manuelle des distances restent
possibles.

#### Requirement: Signalement d'un code inconnu
Lorsque la base est disponible, un champ aérodrome (De, Vers, Diversion) contenant 4 caractères
absents de la base SHALL être signalé en erreur, avec le message « Aérodrome inconnu ». Un code de
moins de 4 caractères MUST NOT être signalé.

## 6. Divers

### 6.1 Réinitialisation et impression

#### Purpose

Permet de repartir d'un vol vierge sans recharger l'application, et d'imprimer le bilan d'emport et
les indicateurs pilote pour le dossier de vol.

#### Requirements

##### Requirement: Confirmation de la réinitialisation
Le bouton « Réinitialiser le vol » SHALL demander confirmation dans une boîte de dialogue intégrée à
la page, avec les choix « Annuler » et « Réinitialiser ». Annuler ou cliquer hors de la boîte MUST
NOT modifier le vol.

##### Requirement: Effet de la réinitialisation
Une fois confirmée, la réinitialisation SHALL remettre « LF » dans les champs De, Vers et terrain de
dégagement, vider les distances et les vitesses sol des étapes et de la diversion, et remettre les
aléas à 10 %. L'avion, la marge CDB, le choix jour/nuit et la quantité à bord MUST rester inchangés.

##### Requirement: Impression du bilan
Le bouton « Imprimer le bilan » SHALL ouvrir l'impression du navigateur. La page imprimée SHALL ne
contenir que le titre et ses lignes de référence (NCO.OP.125, objectif), le bilan d'emport et les
indicateurs pilote avec le verdict, sans boutons.

### 6.2 Thème clair / sombre

#### Purpose

Permet d'afficher l'application en thème clair ou sombre selon les conditions d'utilisation, et de
retrouver ce choix à l'ouverture suivante sur le même appareil.

#### Requirements

##### Requirement: Bascule clair / sombre
L'application SHALL s'afficher en thème clair par défaut. Un bouton SHALL basculer entre les thèmes
clair et sombre, et son libellé SHALL indiquer le thème vers lequel il bascule (« Sombre » ou
« Clair »).

##### Requirement: Mémorisation du thème
Le thème choisi SHALL être mémorisé sur l'appareil et appliqué à l'ouverture suivante.

### 6.3 Application installable

#### Purpose

Permet d'installer l'outil sur l'écran d'accueil d'une tablette, d'un téléphone ou d'un ordinateur
et de l'ouvrir comme une application, sans barre de navigateur.

#### Requirements

##### Requirement: Installation sur l'écran d'accueil
L'application SHALL pouvoir être ajoutée à l'écran d'accueil avec son propre nom et sa propre icône.

##### Requirement: Ouverture en plein écran
Lancée depuis l'écran d'accueil, l'application SHALL s'ouvrir sans l'interface du navigateur.

##### Requirement: Accès par l'ancienne adresse
L'ancienne adresse `emport-carburant.html` MUST rediriger vers l'application.
