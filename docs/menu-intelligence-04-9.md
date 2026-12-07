# Menu Intelligence 04.9 — Final audit and production decision
Repository: marcelojfc/risto-lab. PR #1. Baseline 6e0e731b: all three CI workflows success, release gate 47748763322: 41 passed, 1 skipped, 0 failed. Browser diagnostic p95 33.5ms, 500 dishes, 30 samples, Chrome headless. 

## Final corrections
- Handoff inputs persisted per dish across views, language and same-archive recalculation, included in workspace backup; older v1 backups remain readable. Restoring/recalculating revokes inclusion. Price/name/category edits and communication/culinary changes revoke inclusion; no automatic publication.
- Pairing edits revoke corresponding language's briefing pairing check, without deleting evidence or unrelated checks.
- Added populated-workspace axe test for five views and expanded view, selected WCAG rules, mobile viewport, and state regression. New gate pending. This does not certify WCAG compliance.
- No new features outside release fixes. No change to deployment workflow.

## Release checklist
1. Latest PR head and main verified; all three workflows must succeed on exact head; inspect skipped test and axe output.
2. Operator completes existing 04.8 acceptance, including real device, screen reader and linguistic/gastronomic review. No personal or customer data in repo.
3. Explicit GO from owner; no merge or deployment until then. Check GitHub Pages configuration and target URL before merge.
4. Record pre-release main SHA (49099839a6e3c20f5b75baaecc95d1096a4470c4 at audit start; recheck immediately before merge), final commit, timestamp, release gate and backup. Merge only tested PR, no force push. Existing deployment workflow runs on main push. Verify deploy success and smoke test official Pages URL: seven suite routes, demo, export and simulation block.
5. Rollback if regression: revert exact release merge/squash commit using normal PR against main, preserve unrelated commits, rerun gates and deploy; no reset/force-push. Preserve local user exports. Verify restored public build. If deploy fails, inspect logs and avoid claiming live release.
6. NO-GO if new tests fail or human acceptance incomplete. Manual checks pending; publication not performed.

Residual limits: local per-dish backup, original archive and economic session separate; no automatic whole-menu assembly; no accounting or regulatory certification; no full history beyond last archived assessment.