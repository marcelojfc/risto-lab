# Menu Profit Intelligence — increment 01

Extends the existing Menu Engineering Dashboard, not a second application. Baseline classification and existing export unchanged. A single-dish scenario changes net price, ingredient cost and integer portions, while other items remain fixed. Category contribution delta is the difference of the two dish contributions. Minimum volume is defined only for strictly positive baseline contribution and scenario unit contribution; result is rounded upward to whole portions and capped by supported input range. Calculations use existing EUR number semantics (no tax/financial accounting claims). Scenario does not mutate baseline, is always a simulation, and is invalidated on source edits. UI IT/ES/EN. No dependencies or network calls added.

## Release gate
- Unit and browser tests added to existing suites. Full CI and device/human validation pending at authoring.
- Performance target (not measured): scenario update p95 <= 100 ms on a documented reference device with a 500-item analysis, no horizontal overflow at 360 px, no external requests for scenario computation.
- Follow-up: measure baseline and new implementation, scenario comparison across multiple dishes and category cannibalization, provenance-aware POS CSV import, scenario export, costs beyond ingredients, accessibility audit. No automatic pricing or deletion decisions.
