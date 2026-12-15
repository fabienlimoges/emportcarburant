# Tasks

## 1. Enchaînement des étapes

- [x] 1.1 Ajouter dans `src/main.js` un écouteur `change` délégué (voir design) : `.leg-to` des
  étapes 1 et 2 → `.leg-de` de l'étape suivante, `.leg-de` de l'étape 1 → `.leg-to` de l'étape 3,
  puis `compute()`. Vérifier que `npm run build` passe
- [x] 1.2 Vérifier dans l'application (`npm run dev`) chaque scénario de
  `specs/trajet/saisie-etapes/spec.md` : arrivée de l'étape 1 validée (en-tête, distance et carte de
  l'étape 2 à jour), départ suivant déjà saisi écrasé, rien pendant la frappe, départ modifié ensuite
  sans effet en arrière, départ de l'étape 1 recopié en arrivée de l'étape 3 (distance étape 3 et
  diversion recalculées), arrivée de l'étape 3 modifiée sans effet sur l'étape 1
- [x] 1.3 Vérifier que Tab à travers les champs sans les modifier n'écrase rien, et que la
  réinitialisation remet toujours « LF » partout

## 2. Backlog

- [x] 2.1 Dans `openspec/backlog.md`, supprimer l'entrée « Étapes non enchaînées », et vérifier qu'il n'y reste plus de mention « Étapes indépendantes »

## Workflow follow-up

- Archiver le change, puis régénérer `docs/specs.md` avec `npm run specs:doc` et vérifier que
  « Étapes indépendantes » a disparu au profit des deux nouvelles exigences.
