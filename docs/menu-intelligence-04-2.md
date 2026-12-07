# Traguardo 04.2 — Dish Intelligence Card

Integrated into Menu Engineering's existing dish detail. Imports Recipe Manager JSON locally; exact stable ID, name and category match required. Archive validates IDs, ingredient shape and subrecipe graph, including cycles, with iterative traversal. Direct ingredients grouped as declared/proposed/unknown; direct subrecipes listed separately, never presented as complete ingredient list. Source and method reproduced without inference or translation. No allergen determination; explicit link to allergen matrix. Five editable unapproved observation fields (technique, sensory, origin, service, evidence), retained during dish/language changes, cleared on new analysis or archive changes. Explicit JSON draft export for external preservation; import of draft itself not implemented. No public transfer or approval workflow yet. Existing economic data unaffected. IT/ES/EN UI, original source language retained. Archive limits 20 MB, 5000 recipes, 100000 ingredients, 50000 edges. No dependencies or network.

## Prior gate repair
Commit 54acc650 failed npm run check in all 3 workflows because 3 TypeScript test callback parameters had implicit any (TS7006). Added explicit structural annotations. New CI pending; do not claim gate passed before results.

## QA
Direct JS checks performed including 5000-node graph. Added unit and browser tests to existing suites. Human acceptance and measured UI performance pending. Next: vocabulary and storytelling using only reviewed culinary facts (issue #38).
