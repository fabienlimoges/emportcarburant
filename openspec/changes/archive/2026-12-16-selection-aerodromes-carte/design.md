# Design

## Context

Voir proposal.md (Why) pour la motivation.

État actuel :
- `src/map.js` crée la carte avec une vue fixe sur la France (`center: [2.4, 46.6], zoom: 4.6`) et
  n'affiche que les aérodromes du trajet (sources `route-points`, `route-lines`). La carte n'écoute
  aucun clic. Elle recadre sur le trajet dès que la liste des codes du trajet change, avec un zoom
  maximal de 10, et ne bouge pas quand le trajet devient vide.
- `src/main.js` garde la base d'aérodromes (`{ "LFXX": [lat, lon, nom] }`), chargée de façon
  asynchrone. Le chaînage des étapes est fait par un écouteur de l'événement `change`. Une valeur
  écrite par le script ne déclenche aucun événement, donc pas de cascade.
- La réinitialisation remet les champs aérodrome à « LF ». Un champ est donc rarement vide au sens
  strict.
- La flotte est configurée dans un bloc « À MODIFIER ICI » de `main.js`.

## Goals / Non-Goals

**Goals:**
- Une seule logique de chaînage, que le champ soit rempli au clavier ou à la carte.
- Pas de nouvelle dépendance. La carte reste optionnelle : sans carte (pas de WebGL) ou sans base,
  le formulaire marche comme aujourd'hui.

**Non-Goals:**
- Pas de mise en cache ni de découpage de la couche des aérodromes : la base France tient dans une
  seule source GeoJSON.
- Pas de distinction visuelle par type de terrain (piste, taille).

## Decisions

**D1. Un clic simule une saisie au clavier.**
Le clic écrit le code dans le champ choisi, puis déclenche sur ce champ les événements `input` et
`change`. Les écouteurs existants font le reste : recalcul, vérification du code et chaînage. Comme
aujourd'hui, les valeurs écrites par le chaînage ne déclenchent pas d'événement, donc pas de
cascade. Alternative écartée : sortir le chaînage de l'écouteur `change` dans une fonction appelée
par les deux chemins. Le résultat est le même, mais le diff est plus gros et on crée un deuxième
point d'entrée qu'il faut garder aligné avec le premier.

**D2. Le champ à remplir est le premier, dans l'ordre fixe, dont le code n'est pas connu.**
L'ordre est De 1, Vers 1, De 2, Vers 2, De 3, Vers 3, puis terrain de dégagement. « Connu » veut
dire « présent dans la base » : c'est le même test que celui qui place les points sur la carte.
Comme le chaînage remplit De N+1 et Vers 3, un tour de trois étapes se fait en trois clics, plus un
pour le dégagement. Si aucun champ n'est inconnu, le clic ne fait rien.

**D3. Couche « aérodromes de la base » sous le trajet.**
`map.js` ajoute une source GeoJSON alimentée quand la base est chargée, avec un cercle discret et le
code en étiquette. Les étiquettes laissent MapLibre masquer celles qui se chevauchent
(`text-allow-overlap` à faux). Les couches du trajet sont ajoutées après et restent au-dessus, avec
le style actuel. Sans base, la source reste vide et aucun clic n'a d'effet.

**D4. Clic avec tolérance, aérodrome le plus proche retenu.**
Au clic, la carte cherche les aérodromes rendus dans un carré d'environ 20 px centré sur le point
touché (`queryRenderedFeatures` avec une zone), puis retient celui dont la position à l'écran est la
plus proche. `createRouteMap` reçoit un rappel `onAerodromeClick(code)`, et `main.js` décide du
champ à remplir. Alternative écartée : un cercle invisible plus grand sous chaque point. Quand deux
cercles se chevauchent, le terrain retenu dépend de l'ordre de dessin, pas de la distance.

**D5. Pas de recadrage pour un ajout à la carte.**
`update(route, { fit })` reçoit un drapeau. `main.js` le met à faux pendant le traitement d'un clic.
La clé du dernier cadrage est quand même mise à jour : une saisie au clavier ultérieure ne recadre
que si elle change la liste des aérodromes.

**D6. Vue initiale configurable par un centre et un rayon.**
Un bloc « À MODIFIER ICI », à côté de la flotte, définit le centre (latitude, longitude) et le rayon
en km. Par défaut, c'est LFNG, Montpellier - Candillargues (43,610298 N, 4,07028 E d'après la base),
et 50 km. Les coordonnées sont dans la configuration et non lues dans la base, car la carte s'ouvre
avant la fin du chargement de la base. La carte calcule le cadre
centre ± rayon (1° de latitude ≈ 111 km, longitude corrigée par cos(latitude)) et l'ajuste à la
taille du conteneur avec `fitBounds`. Le même rayon montre donc la même zone sur téléphone et sur
ordinateur. `createRouteMap` expose `home()`, que la réinitialisation appelle. Alternative écartée :
un niveau de zoom fixe, qui dépend de la taille de l'écran.

**D7. Retrait : un clic sur un code déjà saisi remet à « LF » tous les champs qui le contiennent.**
Le retrait ne fait que relancer le calcul, sans événement `change` : il n'y a rien à chaîner,
puisque tous les champs portant ce code sont déjà vidés. Le remplacement d'une escale se fait en deux
clics (retrait, puis ajout), sans logique dédiée : le remplissage du premier champ inconnu et le
chaînage s'en chargent. Alternative écartée : ignorer un clic sur l'aérodrome qui vient d'être
ajouté. Ça évite l'étape d'un point vers lui-même, mais ne permet pas de corriger à la carte.

**D8. Terrain du club : une couche dédiée, toujours affichée.**
Le terrain du club est retiré de la couche des aérodromes de la base (filtre sur son code) et
dessiné par une couche à part, avec un style mis en évidence et `text-allow-overlap`, pour ne jamais
être masqué. Quand il fait partie du trajet, les couches du trajet le recouvrent. Sans base d'aérodromes, il
reste affiché mais un clic dessus ne fait rien, comme pour le reste de la carte.

**D9. Pointeur en doigt au survol.**
Le curseur de la carte passe à `pointer` à l'entrée sur une couche d'aérodromes et revient à la
valeur par défaut de MapLibre (main ouverte) à la sortie.

## Risks / Trade-offs

- [Le clic remplit un champ hors de la vue du pilote, par exemple sur mobile où le formulaire est
  sous la carte] → le point apparaît sur la carte et l'intitulé de l'étape change. On ne fait pas
  défiler le formulaire.
- [Mauvais terrain retenu dans une zone dense] → un reclic sur ce terrain le retire.
- [Un trajet qui repasse par le même terrain, hors vol en boucle, ne se construit pas à la carte]
  → un reclic retire le terrain au lieu de l'ajouter une deuxième fois ; ce cas se saisit au
  clavier.
- [Le clic écrase De N+1 déjà saisi, à cause du chaînage] → même comportement qu'au clavier. Ça
  n'arrive que si les champs ont été remplis dans le désordre.
- [La base se charge après l'ouverture] → la couche est alimentée à la fin du chargement. Avant, la
  carte ne montre que le fond et les clics n'ont pas d'effet.
