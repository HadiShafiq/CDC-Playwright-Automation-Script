# Flow run fl-pr-reject_20261214-004859

| | |
|---|---|
| Flow | fl-pr-reject — PR submitted → approver rejects (40310) |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-14T00:48:59+08:00 / 2026-12-14T00:58:01+08:00 |
| Documents | RN RN260000000005124, PR PR260000000005470 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-028 Add to Cart (Services) and submit Request Note | VERIFIED | RN_SUBMITTED | RN RN260000000005124 | Katalon default account of the step |   |
| 2 | KAT-032 Approve Request Note (Compare / Add to Cart) | VERIFIED | RN_APPROVED | RN RN260000000005124 | officer 690127065209: BPM task "Review Direct Purchase" of RN260000000005124 is ASSIGNED to 690127065209 (SIT WFTASK) |   |
| 3 | KAT-046 Submit Purchase Request from an approved Request Note | VERIFIED | PR_SUBMITTED | PR PR260000000005470 | officer 710527085562: BPM task "Submit PR" of RN260000000005124 is ASSIGNED to 710527085562 (SIT WFTASK) |   |
| 4 | PR-REJECT Approver rejects the Purchase Request (Reject) | COMPLETED-UNVERIFIED | PR_REJECTED | PR PR260000000005470 | officer 690127065209: BPM task "Review PR" of PR260000000005470 is ASSIGNED to 690127065209 (SIT WFTASK) |   |

## Application messages per step

**KAT-028** attempt 2026-12-14T00:49:03+08:00 → verified · evidence `evidence\SIT\FLOW\fl-pr-reject\01_KAT-028\2026-12-14_004900`
- info: Request Note RN260000000005124 is successfully submitted.

**KAT-032** attempt 2026-12-14T00:50:46+08:00 → verified · evidence `evidence\SIT\FLOW\fl-pr-reject\02_KAT-032\2026-12-14_004900`
- info: Request Note RN260000000005124 is approved.

**KAT-046** attempt 2026-12-14T00:56:29+08:00 → verified · evidence `evidence\SIT\FLOW\fl-pr-reject\03_KAT-046\2026-12-14_004900`
- info: Selected Charge Line Items updated.
- info: Purchase Request PR260000000005470 is successfully submitted.

**PR-REJECT** attempt 2026-12-14T00:57:45+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\fl-pr-reject\04_PR-REJECT\2026-12-14_004900`
- info: Purchase Request PR260000000005470 is rejected.

