# Menu Profit Intelligence — QA increment 02

## Precision
Reproduced decimal artefact: baseline EUR 0.30; scenario price 0.30 and cost 0.20, 3 portions. Previous core computed a preservation volume of 4; exact decimal scenario core returns 3 and zero delta. Inputs are interpreted as their canonical JS decimal string, without rounding imported costs to cents. Internal BigInt arithmetic; external numbers remain compatible. Category baseline is inherited from existing analysis (binary arithmetic); cross-module accounting-grade precision is not claimed. A nonfinite food-cost percentage is unavailable, never displayed as Infinity.

## Performance
Cached locale formatters in scenario panel. Reproducible core benchmark: `node scripts/benchmark-menu-profit.mjs` (500 items, last-item lookup, 1000 warmups, 10000 timed calls, Node performance.now). Browser end-to-end p95 <=100ms target remains pending on documented reference device. Core-only sandbox timing cannot establish browser performance. No new dependencies.

## Interoperability audit (source inspection)
| Handoff | Contract | Status |
|---|---|---|
| Recipe Manager -> Supplier Manager / Food Cost | ristolab.recipe-archive/1, stable recipe IDs | File contract present |
| Supplier Manager -> Food Cost | ristolab.supplier-links/1, EUR net, ingredient index and name, product ID | Adapter validates links, date/source and recomputes |
| Food Cost -> Menu Engineering | ristolab.cost-run/1, recomputed per-portion cost, net price, category, provenance | Present; unknown volume remains null; no automatic sales feed |
| Menu Engineering -> Profit Simulator | in-memory analyzed category | Present; scenario is isolated and invalidates on edits |
| Menu Engineering -> Menu Design | ristolab.menu-design/1 differs from ristolab.menu-engineering-report/1 | GAP: explicit reviewed bridge, stable IDs, approved gross prices/VAT and localized content; never transfer costs into public export or infer allergen approval |
| Menu Engineering -> Restaurant Simulator | ristolab.restaurant-scenario/1, covers/ticket/capacity/fixed and variable costs | GAP: portions are not guests; no automatic mapping without verified covers and period |
| Menu Engineering -> POS | no POS reconciliation contract in inspected files | GAP: mapped recipe IDs, refunds/voids, gross/net, period and category reconciliation |

Prior PR commit CI: all three workflows success, not human acceptance. Next: new commit CI, measured browser QA, operator acceptance. Scope excludes cross-module synchronization and changes to published main. No automatic decision or certification.
