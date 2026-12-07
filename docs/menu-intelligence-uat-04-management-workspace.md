# UAT-04 — Management Workspace

UAT-03 gate: full site PASS, UX/release FAIL at locale grouping assertion (expected 2.100, actual 2100,00 EUR). Corrected assertion permits both valid grouping representations. No numerical engine changes.

Five primary work areas: Overview (start or KPI/priority), Sales (period/category, quantities, prices), Costs (ingredient cost/reference), Dish analysis (economic profile, vocabulary, training, menu design, full table and scenario), Reports (Office and PDF). One state/session, no copy between sales and costs. Native buttons and aria-pressed, disabled results/report navigation until recalculation. Edits invalidate calculated results. Excel import opens Sales; completed calculation returns Overview. Explicit Full view retained for teaching and diagnostics. Technical exports in collapsed report section. Existing browser tests now explicitly use Full view for cross-area checks; new independent operator path test exercises the five views. No new dependencies, no persistence beyond existing export, one category at a time. New browser/CI and visual human acceptance pending. No production merge before gates.

Follow-up: reopening Excel import is explicit even after an analysis already exists; current data are not replaced without confirmation. Successful import displays its status in the active sales area. Added regression assertion.
