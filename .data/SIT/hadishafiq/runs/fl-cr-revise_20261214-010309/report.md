# Flow run fl-cr-revise_20261214-010309

| | |
|---|---|
| Flow | fl-cr-revise — Contract Request → Revise (40515) → resubmit (40520) → approve (40800) |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-14T01:03:09+08:00 / 2026-12-14T01:06:45+08:00 |
| Documents | LA LA260000000004286, CR CR260000000006649 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | GATE CT_LOOKUP | done by hadishafiq (--input) 2026-12-14T01:03:15+08:00 | | LA LA260000000004286 | | |
| 2 | KAT-057 Prepare Contract Request from a contract | VERIFIED | CR_SUBMITTED | CR CR260000000006649 | Katalon default account of the step |   |
| 3 | CR-REVISE Approver sends the Contract Request back for revision (Revise) | COMPLETED-UNVERIFIED | CR_REVISION_REQUESTED | CR CR260000000006649 | officer 690127065209: BPM task "Review CR" of CR260000000006649 is ASSIGNED to 690127065209 (SIT WFTASK) |   |
| 4 | CR-RESUBMIT Requisitioner submits the revised Contract Request | COMPLETED-UNVERIFIED | CR_REVISION_SUBMITTED | CR CR260000000006649 | officer 710527085562: BPM task "Revise CR" of CR260000000006649 is ASSIGNED to 710527085562 (SIT WFTASK) |   |
| 5 | KAT-058 Approve Contract Request (sent to iGFMAS) | VERIFIED | CR_APPROVED | CR CR260000000006649 | Katalon default account of the step |   |

## Application messages per step

**KAT-057** attempt 2026-12-14T01:03:16+08:00 → verified · evidence `evidence\SIT\FLOW\fl-cr-revise\02_KAT-057\2026-12-14_010309`
- info: Selected Charge Line Items updated.
- info: Contract Request CR260000000006649 is successfully submitted.

**CR-REVISE** attempt 2026-12-14T01:04:56+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\fl-cr-revise\03_CR-REVISE\2026-12-14_010309`
- info: Contract Request CR260000000006649 is sent for revision.

**CR-RESUBMIT** attempt 2026-12-14T01:05:13+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\fl-cr-revise\04_CR-RESUBMIT\2026-12-14_010309`
- info: Contract Request CR260000000006649 is successfully submitted.

**KAT-058** attempt 2026-12-14T01:05:35+08:00 → verified · evidence `evidence\SIT\FLOW\fl-cr-revise\05_KAT-058\2026-12-14_010309`
- info: Contract Request CR260000000006649 is approved and has been sent to iGFMAS for verification. Please click Alert/Notification to review the status and print the Purchase Order document.

