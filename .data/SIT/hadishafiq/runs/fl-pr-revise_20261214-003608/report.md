# Flow run fl-pr-revise_20261214-003608

| | |
|---|---|
| Flow | fl-pr-revise — PR submitted → Revise (40015) → resubmit (40020) → approve (40100 → 40300) |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-14T00:36:08+08:00 / 2026-12-14T00:48:39+08:00 |
| Documents | RN RN260000000005123, PR PR260000000005469 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-028 Add to Cart (Services) and submit Request Note | VERIFIED | RN_SUBMITTED | RN RN260000000005123 | Katalon default account of the step |   |
| 2 | KAT-032 Approve Request Note (Compare / Add to Cart) | VERIFIED | RN_APPROVED | RN RN260000000005123 | officer 690127065209: BPM task "Review Direct Purchase" of RN260000000005123 is ASSIGNED to 690127065209 (SIT WFTASK) |   |
| 3 | KAT-046 Submit Purchase Request from an approved Request Note | VERIFIED | PR_SUBMITTED | PR PR260000000005469 | officer 710527085562: BPM task "Submit PR" of RN260000000005123 is ASSIGNED to 710527085562 (SIT WFTASK) |   |
| 4 | PR-REVISE Approver sends the Purchase Request back for revision (Revise) | COMPLETED-UNVERIFIED | PR_REVISION_REQUESTED | PR PR260000000005469 | officer 690127065209: BPM task "Review PR" of PR260000000005469 is ASSIGNED to 690127065209 (SIT WFTASK) |   |
| 5 | PR-RESUBMIT Requisitioner submits the revised Purchase Request | COMPLETED-UNVERIFIED (2 attempts) | PR_REVISION_SUBMITTED | PR PR260000000005469 | officer 710527085562: BPM task "Revise PR" of PR260000000005469 is ASSIGNED to 710527085562 (SIT WFTASK) |   |
| 6 | KAT-047 Approve Purchase Request (sent to iGFMAS) | VERIFIED | PR_APPROVED | PR PR260000000005469 | officer 690127065209: BPM task "Review PR" of PR260000000005469 is ASSIGNED to 690127065209 (SIT WFTASK) |   |

## Application messages per step

**KAT-028** attempt 2026-12-14T00:36:11+08:00 → verified · evidence `evidence\SIT\FLOW\fl-pr-revise\01_KAT-028\2026-12-14_003609`
- info: Request Note RN260000000005123 is successfully submitted.

**KAT-032** attempt 2026-12-14T00:38:03+08:00 → verified · evidence `evidence\SIT\FLOW\fl-pr-revise\02_KAT-032\2026-12-14_003609`
- info: Request Note RN260000000005123 is approved.

**KAT-046** attempt 2026-12-14T00:43:56+08:00 → verified · evidence `evidence\SIT\FLOW\fl-pr-revise\03_KAT-046\2026-12-14_003609`
- info: Selected Charge Line Items updated.
- info: Purchase Request PR260000000005469 is successfully submitted.

**PR-REVISE** attempt 2026-12-14T00:45:10+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\fl-pr-revise\04_PR-REVISE\2026-12-14_003609`
- info: Purchase Request PR260000000005469 is sent for revision.

**PR-RESUBMIT** attempt 2026-12-14T00:45:27+08:00 → failed · evidence `evidence\SIT\FLOW\fl-pr-revise\05_PR-RESUBMIT\2026-12-14_003609`
- error: Please declare the submission of Purchase Request/ Contract Request for approval. (ERR-745071)

**PR-RESUBMIT** attempt 2026-12-14T00:46:58+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\fl-pr-revise\05_PR-RESUBMIT\2026-12-14_004649`
- info: Purchase Request PR260000000005469 is successfully submitted.

**KAT-047** attempt 2026-12-14T00:47:18+08:00 → verified · evidence `evidence\SIT\FLOW\fl-pr-revise\06_KAT-047\2026-12-14_004649`
- info: Purchase Request PR260000000005469 is approved and has been sent to iGFMAS for verification. Please click Alert/Notification to review the status and print the Purchase Order document.

