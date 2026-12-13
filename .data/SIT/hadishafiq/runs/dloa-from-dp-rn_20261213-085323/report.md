# Flow run dloa-from-dp-rn_20261213-085323

| | |
|---|---|
| Flow | dloa-from-dp-rn — Direct LOA from a DP Simple Quote (Services, Schedule): SQ → RN → LOA → supplier → DO verify |
| Module | direct-loa |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **FAILED** |
| Started / updated | 2026-12-13T08:53:23+08:00 / 2026-12-13T09:36:36+08:00 |
| Documents | SQ SQ260000000002414 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-021 Create Simple Quote - Services | VERIFIED | SQ_SUBMITTED | SQ SQ260000000002414 | Katalon default account of the step |   |
| 2 | GATE SQ_START_SQL | done by hadishafiq via automatic SQL (user permission) 2026-12-13T09:16:30+08:00 | |  | | |
| 3 | KAT-022 Supplier responds to the Simple Quote (prices every line) | VERIFIED | SQ_SUPPLIER_RESPONDED | SQ SQ260000000002414 | Katalon default account of the step |   |
| 4 | GATE SQ_END_SQL | done by hadishafiq via automatic SQL (user permission) 2026-12-13T09:31:30+08:00 | |  | | |
| 5 | KAT-023 Prepare Request Note from a closed Simple Quote | FAILED (2 attempts) |  |  | account of KAT-021 | TEST_DATA (medium): the document is not in this account's task list (wrong account, not assigned yet, or already done) <br>SQ260000000002414 is not in this account's My Task (no result) |
| 6 | KAT-024 Approve Request Note (SQ route) | not run |  |  |  |   |
| 7 | KAT-025 Prepare LOA from an approved Request Note (DP-LOA route) | not run |  |  |  |   |
| 8 | LA-APPROVE Approve the Direct LOA (only when SIT asks for approval) | not run |  |  |  |   |
| 9 | KAT-026 Supplier accepts the LOA (DP-LOA route) | not run |  |  |  |   |
| 10 | KAT-027 Desk Officer verifies the LOA (DP-LOA route) | not run |  |  |  |   |

## Application messages per step

**KAT-021** attempt 2026-12-13T08:53:30+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-from-dp-rn\01_KAT-021\2026-12-13_085324`
- error: Maximum period allowed is not more than 3.00 days. (ERR-760430)
- error: Maximum period allowed is not more than 3 days. (ERR-760430)
- info: Simple Quote SQ260000000002414 is successfully submitted.

**KAT-022** attempt 2026-12-13T09:16:31+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-from-dp-rn\03_KAT-022\2026-12-13_085324`
- info: Simple Quote SQ260000000002414 is successfully submitted.

**KAT-023** attempt 2026-12-13T09:31:32+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-from-dp-rn\05_KAT-023\2026-12-13_085324`

**KAT-023** attempt 2026-12-13T09:35:28+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-from-dp-rn\05_KAT-023\2026-12-13_093524`

