# Traguardo 04.1 — Menu Performance Dashboard

Integrated into existing Menu Engineering Dashboard, preserving calculation engine, exports, review and Profit Simulator. Internal-only. Added read-only summary, loss indicators, class counts, top 5 positive total contributions, up to 3 transparent review priorities, dish detail by stable ID, IT/ES/EN. No data changes; invalidated on source edits. No new dependencies. Priorities are hypotheses, not recommendations to remove dishes or increase prices. Total margin is ingredient-only and existing analysis uses binary numeric arithmetic; cross-module exact accounting not claimed.

Next 04.2/04.3: issue #38, attach recipe identity and provenance using stable IDs; no invented ingredients, sensory properties, allergens or storytelling. Current card explicitly labels communication as not yet implemented. No fake navigation or public menu transfer.

QA: direct JS assertions during authoring; added test suite and browser cases; new CI, end-to-end benchmark and human/device acceptance pending. Do not merge before release gate.
