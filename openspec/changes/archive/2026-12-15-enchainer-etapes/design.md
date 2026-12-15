# Design

## Context

Les champs aérodrome des étapes sont des `<input class="txt leg-de|leg-to">` dans des cartes
`.leg[data-leg="0|1|2"]` (`index.html:63-96`). Un écouteur `input` global met la saisie en majuscules
puis appelle `compute()` (`src/main.js:251-256`), qui recalcule distances indicatives, carte et bilan.
Une valeur affectée par script ne déclenche aucun événement.

## Goals / Non-Goals

**Goals:** recopie arrivée → départ suivant et départ étape 1 → arrivée étape 3, sans écrire dans un
champ pendant que le pilote tape.

**Non-Goals:** recopie en sens inverse ; mémoriser qu'un champ a été « saisi à la main » (choix
utilisateur : la recopie écrase toujours) ; nombre d'étapes variable.

## Decisions

- **Événement `change` plutôt que `blur` ou `input`.** `change` part à la perte de focus *seulement
  si la valeur a changé*, et aussi sur Entrée : traverser un champ au clavier (Tab) sans le modifier
  n'écrase donc rien chez le voisin. `input` recopierait des codes partiels (« L », « LF », « LFO »)
  à chaque frappe ; `blur` recopierait même sans modification.
- **Un seul écouteur délégué sur `document`**, à côté des écouteurs existants : sur un `.leg-to` des
  étapes 0 et 1, écrire dans le `.leg-de` de l'étape `i+1` ; sur le `.leg-de` de l'étape 0, écrire
  dans le `.leg-to` de l'étape 2 ; puis `compute()`. La valeur est déjà en majuscules (l'écouteur
  `input` passe avant).
- **Pas de cascade.** L'affectation par script ne déclenche pas `change` : le De de l'étape 2 rempli
  automatiquement ne propage rien (il n'a de toute façon pas de cible). Pas de risque de boucle
  infinie malgré la règle « vol en boucle ».
- **Valeur recopiée telle quelle**, même incomplète : si le pilote valide « LFO », le champ cible
  reçoit « LFO » et son en-tête affiche « ? », comme pour une saisie directe. Corriger l'arrivée
  re-propage la bonne valeur.

## Risks / Trade-offs

- [Le pilote saisit un départ d'étape 2 différent (repositionnement), puis corrige l'arrivée de
  l'étape 1 : son départ est écrasé] → choix assumé (prévisibilité) ; il suffit de le ressaisir.
- [Sur mobile, `change` part à la fermeture du clavier ou au passage au champ suivant] → même
  comportement que la perte de focus, attendu.
