# Proposal

## Why

Le départ d'une étape n'est pas repris de l'arrivée de l'étape précédente : le pilote ressaisit
chaque code (backlog « Étapes non enchaînées »). Le vol type du club est une boucle en trois étapes
qui revient au terrain de départ ; l'arrivée de l'étape 3 est donc aussi une ressaisie.

## What Changes

- Quand le pilote valide le champ Vers de l'étape 1 (resp. 2), le champ De de l'étape 2 (resp. 3)
  prend la même valeur.
- Quand le pilote valide le champ De de l'étape 1, le champ Vers de l'étape 3 prend la même valeur
  (vol en boucle).
- « Valider » = événement `change` du navigateur : perte de focus après modification, ou touche
  Entrée. Pas de recopie à chaque frappe, pour ne pas écraser le champ cible avec un code partiel.
- La valeur recopiée écrase toujours le contenu du champ cible ; le pilote peut ensuite le modifier
  librement (aucune recopie en sens inverse).
- La recopie déclenche le recalcul (distance indicative, carte, bilan) comme une saisie manuelle.

## Capabilities

### New Capabilities

Aucune.

### Modified Capabilities

- `trajet/saisie-etapes` : l'exigence « Étapes indépendantes » est remplacée par « Enchaînement des
  étapes » (recopie arrivée → départ suivant, et départ de l'étape 1 → arrivée de l'étape 3).

## Impact

- `src/main.js` : un écouteur `change` sur les champs `.leg-de` / `.leg-to`, puis `compute()`.
- `openspec/backlog.md` : l'entrée « Étapes non enchaînées » est remplacée par le nom du change.
- Aucune dépendance ajoutée ; la réinitialisation (`divers/edition-vol`) reste inchangée.
