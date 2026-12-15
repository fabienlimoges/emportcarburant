# Tasks

## 1. Vérification des specs contre l'application

- [x] 1.1 Dérouler dans l'application locale (`npm run dev`) les scénarios de `flotte` et
  `trajet/saisie-etapes`, et vérifier que chaque résultat attendu est observé.
- [x] 1.2 Dérouler les scénarios de `carburant/consommation-etape`, `carburant/supplements-etape-3` et
  `carburant/bilan-emport`, et vérifier les valeurs affichées au dixième de litre près.
- [x] 1.3 Dérouler les scénarios de `indicateurs-pilote`, y compris les quatre cas de verdict, et
  vérifier les messages affichés.
- [x] 1.4 Dérouler les scénarios de `divers/edition-vol` (réinitialisation, aperçu d'impression) et
  `divers/theme` (bascule, réouverture), et vérifier le résultat observé.
- [x] 1.5 Pour tout écart entre une spec et l'application, corriger la spec (on décrit l'existant) et
  noter l'écart dans `openspec/backlog.md` s'il mérite une décision ; vérifier ensuite que
  `openspec validate specs-existant --strict` passe.

## Workflow follow-up

- Archiver le change avec `/openspec-archive-change specs-existant` pour créer les specs globales.
