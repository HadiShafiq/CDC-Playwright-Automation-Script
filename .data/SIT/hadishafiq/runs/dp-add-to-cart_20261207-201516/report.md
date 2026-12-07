# Flow run dp-add-to-cart_20261207-201516

| | |
|---|---|
| Flow | dp-add-to-cart — DP Add to Cart (Services) to Purchase Request approval |
| Module | dp |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-07T20:15:16+08:00 / 2026-12-07T20:25:47+08:00 |
| Documents | RN RN260000000005103, PR PR260000000005459, PO PO260000000007601 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-028 Add to Cart (Services) and submit Request Note | VERIFIED | RN_SUBMITTED | RN RN260000000005103 | Katalon default account of the step |   |
| 2 | KAT-032 Approve Request Note (Compare / Add to Cart) | VERIFIED | RN_APPROVED | RN RN260000000005103 | officer 690127065209: BPM task "Review Direct Purchase" of RN260000000005103 is ASSIGNED to 690127065209 (SIT WFTASK) |   |
| 3 | KAT-046 Submit Purchase Request from an approved Request Note | VERIFIED | PR_SUBMITTED | PR PR260000000005459 | officer 710527085562: BPM task "Submit PR" of RN260000000005103 is ASSIGNED to 710527085562 (SIT WFTASK) |   |
| 4 | KAT-047 Approve Purchase Request (sent to iGFMAS) | VERIFIED | PR_APPROVED | PR PR260000000005459 | officer 690127065209: BPM task "Review PR" of PR260000000005459 is ASSIGNED to 690127065209 (SIT WFTASK) |   |
| 5 | GATE PO_LOOKUP | done by SIT database (automatic lookup) 2026-12-07T20:25:47+08:00 | | PO PO260000000007601 | | |

## Application messages per step

**KAT-028** attempt 2026-12-07T20:15:22+08:00 → verified · evidence `evidence\SIT\FLOW\dp-add-to-cart\01_KAT-028\2026-12-07_201517`
- info: Request Note RN260000000005103 is successfully submitted.

**KAT-032** attempt 2026-12-07T20:16:58+08:00 → verified · evidence `evidence\SIT\FLOW\dp-add-to-cart\02_KAT-032\2026-12-07_201517`
- info: Request Note RN260000000005103 is approved.

**KAT-046** attempt 2026-12-07T20:22:45+08:00 → verified · evidence `evidence\SIT\FLOW\dp-add-to-cart\03_KAT-046\2026-12-07_201517`
- info: Selected Charge Line Items updated.
- info: Purchase Request PR260000000005459 is successfully submitted.

**KAT-047** attempt 2026-12-07T20:24:13+08:00 → verified · evidence `evidence\SIT\FLOW\dp-add-to-cart\04_KAT-047\2026-12-07_201517`
- info: Purchase Request PR260000000005459 is approved and has been sent to iGFMAS for verification. Please click Alert/Notification to review the status and print the Purchase Order document.

