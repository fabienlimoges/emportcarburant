# Proposal

## Why

Aujourd'hui, la carte ne sert qu'à contrôler la saisie : les aérodromes s'y affichent une fois leur
code OACI tapé dans le formulaire. Pour préparer un vol, le pilote doit donc connaître ou chercher
les codes des terrains autour de lui. Afficher tous les aérodromes de la base sur la carte et
permettre de les choisir d'un clic rend la construction du trajet plus rapide, surtout sur tablette
ou téléphone, sans retaper de code.

## What Changes

- La carte affiche tous les aérodromes de la base, avec leur code. Les codes qui se chevauchent sont
  masqués, et les aérodromes du trajet restent mis en évidence au-dessus des autres.
- Un clic sur un aérodrome remplit le premier champ aérodrome dont le code n'est pas connu, dans
  l'ordre De 1, Vers 1, De 2, Vers 2, De 3, Vers 3, puis terrain de dégagement. Quand tous ces champs
  contiennent un code connu, le clic n'a aucun effet. Le clic retient l'aérodrome le plus proche, avec
  une tolérance de quelques pixels autour du point touché, pour rester utilisable au doigt.
- Le chaînage des étapes (arrivée reprise comme départ suivant, départ de l'étape 1 repris comme
  arrivée de l'étape 3) s'applique quelle que soit la manière de remplir un champ : au clavier à la
  validation du champ, à la carte au clic.
- La vue initiale de la carte est centrée sur un point et un rayon configurables (Montpellier,
  100 km par défaut), dans le code, comme la flotte du club. La carte revient à cette vue après une
  réinitialisation du vol.
- Un aérodrome ajouté par un clic ne recadre pas la carte : la vue reste celle que l'utilisateur a
  choisie. Le recadrage sur le trajet reste fait pour la saisie au clavier.

Hors périmètre :
- retrait ou remplacement d'un aérodrome du trajet par un clic : les corrections se font au clavier ;
- choix de l'aérodrome quand plusieurs sont proches du point touché (pas de menu ni de confirmation) ;
- réglage de la vue initiale depuis l'interface.

## Capabilities

### New Capabilities
<!-- Aucune. -->

### Modified Capabilities
- `trajet/carte` : affichage des aérodromes de la base et construction du trajet par clic (ordre de
  remplissage, formulaire plein, tolérance au clic), vue initiale configurable, retour à cette vue
  après une réinitialisation, pas de recadrage quand un aérodrome est ajouté par un clic.
- `trajet/saisie-etapes` : le départ repris de l'arrivée précédente et le vol en boucle s'appliquent
  aussi quand le champ est rempli depuis la carte.

## Impact

- `src/map.js` : couche des aérodromes de la base, écoute du clic, vue initiale, recadrage
  conditionnel.
- `src/main.js` : chaînage sorti de l'écouteur `change` pour être réutilisé par le clic, choix du
  champ à remplir, bloc de configuration de la vue initiale, réinitialisation de la vue.
- Aucune nouvelle dépendance : la base d'aérodromes et MapLibre sont déjà là.
- README : documenter le réglage de la vue initiale.
