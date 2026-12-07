# Menu Intelligence RC 04.8 — Premium UX and acceptance

Repository: marcelojfc/risto-lab, PR #1. Baseline 1fe68fa7: 3 CI workflows success, release gate 47748268781: 40 browser tests pass, 1 skipped, 0 failures; browser p95 33.5ms, 500 dishes, 30 samples, Chrome headless. No claim of device certification.

## Increment A
White background, blue accent, six metric cards (including aggregate food cost %), 4 linked workflow steps, stronger contribution hierarchy. Dish workspace now opens in Gastronomy view, with Language, Sales/service, Training, Menu Design and Expanded view buttons. Native buttons, aria-pressed, aria-controls, hidden panels (removed from accessibility tree), keyboard activation; panel state stays per dish in memory across language changes and same-archive recalculation. Backup stays visible. Existing forms remain mounted, not recreated on view switch. No computation or approval changes. No new dependencies. Tests select expanded view where legacy scenarios require multiple areas. Added compact view keyboard/state/locale/responsive regression.

## Human acceptance — not executed
1. Manager: load synthetic category, identify KPIs and three priorities, simulate price/volume; explain margin I vs net profit.
2. Instructor: associate recipe, draft a presentation in IT/ES/EN, role-play and assess; inspect safety block and historical assessment.
3. Operator: export and restore dish workspace; check separate original archive; import handoff into Menu Design and verify simulated export blocked.
4. UX: physical 360/390px mobile, tablet and desktop, keyboard only, zoom 200%, screen reader; verify focus, text legibility, no clipping and no hidden focusable controls.
5. Language review: independent hospitality reviewer for IT/ES/EN; check terminology, register, dietary/allergen uncertainty, no promises without evidence.
6. Final acceptance: record operator, date, evidence, defects, GO/NO-GO. No personal data in public repo. No merge/deploy before approval.

Limits: view switch hides panels but does not reduce initial DOM construction. Expanded view remains available. New CI, screenshot/physical-device review and linguistic expert acceptance pending.