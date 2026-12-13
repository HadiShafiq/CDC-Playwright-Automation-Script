# Flow run dp-add-to-cart_20261214-013659

| | |
|---|---|
| Flow | dp-add-to-cart — DP Add to Cart (Services) to Purchase Request approval |
| Module | dp |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-14T01:36:59+08:00 / 2026-12-14T01:57:25+08:00 |
| Documents | RN RN260000000005125, PR PR260000000005471 |

**Waiting for:** KAT-047 failed in an earlier attempt (BUSINESS_ASSERTION (high): the step finished but the SIT database status is not the expected one). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run dp-add-to-cart_20261214-013659 --step KAT-047

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-028 Add to Cart (Services) and submit Request Note | VERIFIED | RN_SUBMITTED | RN RN260000000005125 | Katalon default account of the step |   |
| 2 | KAT-032 Approve Request Note (Compare / Add to Cart) | VERIFIED | RN_APPROVED | RN RN260000000005125 | officer 690127065209: BPM task "Review Direct Purchase" of RN260000000005125 is ASSIGNED to 690127065209 (SIT WFTASK) |   |
| 3 | KAT-046 Submit Purchase Request from an approved Request Note | VERIFIED | PR_SUBMITTED | PR PR260000000005471 | officer 710527085562: BPM task "Submit PR" of RN260000000005125 is ASSIGNED to 710527085562 (SIT WFTASK) |   |
| 4 | KAT-047 Approve Purchase Request (sent to iGFMAS) | FAILED |  | PR PR260000000005471 | officer 690127065209: BPM task "Review PR" of PR260000000005471 is ASSIGNED to 690127065209 (SIT WFTASK) | BUSINESS_ASSERTION (high): the step finished but the SIT database status is not the expected one <br>Expected outcome not in the database for KAT-047: PR260000000005471 is at 40110 Pending PR Review from iGFMAS, expected 40300 Purchase Request Approved (PR_APPROVED) |
| 5 | GATE PO_LOOKUP | waiting | |  | | |

## Application messages per step

**KAT-028** attempt 2026-12-14T01:37:03+08:00 → verified · evidence `evidence\SIT\FLOW\dp-add-to-cart\01_KAT-028\2026-12-14_013700`
- info: Request Note RN260000000005125 is successfully submitted.

**KAT-032** attempt 2026-12-14T01:38:34+08:00 → verified · evidence `evidence\SIT\FLOW\dp-add-to-cart\02_KAT-032\2026-12-14_013700`
- info: Request Note RN260000000005125 is approved.

**KAT-046** attempt 2026-12-14T01:44:17+08:00 → verified · evidence `evidence\SIT\FLOW\dp-add-to-cart\03_KAT-046\2026-12-14_013700`
- info: Selected Charge Line Items updated.
- info: Purchase Request PR260000000005471 is successfully submitted.

**KAT-047** attempt 2026-12-14T01:45:32+08:00 → failed · evidence `evidence\SIT\FLOW\dp-add-to-cart\04_KAT-047\2026-12-14_013700`
- info: Purchase Request PR260000000005471 is approved and has been sent to iGFMAS for verification. Please click Alert/Notification to review the status and print the Purchase Order document.

