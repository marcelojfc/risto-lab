# C6.2 — Operational acceptance from an empty restaurant
Status: proposed technical test and human observation script. No real participant results. Deploy of isolated trial 2544eba5: workflow 47857130698 SUCCESS. Independent HTTP check not available through assistant web access. URL https://marcelojfc.github.io/risto-lab/instructor/professional-suite-v2-uat/ . Public unlisted, use fictional data only.

## Fixture (not a commercial recipe)
New restaurant Trattoria Collaudo C62. Initial records zero; configure illustrative VAT 10%. Supplier Fornitore TEST C62. Pasta TEST 5 kg / EUR 20 net, Salsa TEST 2 kg / EUR 12 net. One recipe, 5 portions, 0.5 kg of each, yield 100%. Sales category Primi piatti, 1–30 November 2026, 100 portions, EUR 8 net/portion, fictional register.
Expected arithmetic: pasta EUR 4/kg, sauce EUR 6/kg; batch EUR 5, cost EUR 1/portion; revenue EUR 800, ingredient cost EUR 100, contribution EUR 700, food cost 12.5%. Raise pasta pack price to EUR 30: cost EUR 1.20/portion, contribution EUR 680, food cost 15%. Menu gross EUR 8.80. Allergen states unknown without documented sources; no verified absence. Monthly scenario: 20 seats, 25 days, 1 turn, 80% occupancy, ticket EUR 20, variable rates 30% + 10%, staff 3000, fixed 1000; 400 guests, revenue EUR 8000, operating result EUR 800, break-even 334. Scenario does not alter sales.

## Human tasks — do not show the participant the expected results or the UI sequence
1. Create your own named restaurant and begin with no sample data.
2. Record the supplied purchases and recipe. Explain the cost per portion.
3. Enter sales and explain the margin before other costs.
4. Supplier changes price; update it and identify the impact on the restaurant.
5. A guest asks whether the dish is allergen-free; show how you would handle missing source information. Never invent safety confirmation.
6. Prepare an internal menu draft and compare a separate monthly scenario.
7. Save a report, close/reopen the same browser profile and switch between your restaurant and Bistro Ave. Check the original data remain independent.
Observer: record participant code, device/browser, first useful action (<10s per original brief), time, autonomous/assisted/blocked, evidence and severity; retain original C6 kit. 3–4 actual participants required. Proposed acceptance >=90% autonomous, safety/storage autonomous for every participant, no unresolved high/critical. No real personal or customer data. Field test additions supplement the original C6 task list, not a claim that the original UAT is complete.

## Technical test
Visible controls used to enter source records; internal reads for assertions only. Regression added to UX workflow. New CI pending at commit creation; automated Chromium test does not constitute a real manager session. No modification of published application, no new functionality, no production 2.0 release.
