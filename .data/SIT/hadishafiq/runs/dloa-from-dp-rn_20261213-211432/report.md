# Flow run dloa-from-dp-rn_20261213-211432

| | |
|---|---|
| Flow | dloa-from-dp-rn — Direct LOA from a DP Simple Quote (Services, Schedule): SQ → RN → LOA → supplier → DO verify |
| Module | direct-loa |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-13T21:14:32+08:00 / 2026-12-13T21:17:24+08:00 |
| Documents | SQ SQ260000000002415 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-021 Create Simple Quote - Services | VERIFIED | SQ_SUBMITTED | SQ SQ260000000002415 | Katalon default account of the step |   |
| 2 | GATE SQ_START_SQL | waiting | |  | | |
| 3 | KAT-022 Supplier responds to the Simple Quote (prices every line) | not run |  |  |  |   |
| 4 | GATE SQ_END_SQL | waiting | |  | | |
| 5 | KAT-023 Prepare Request Note from a closed Simple Quote | not run |  |  |  |   |
| 6 | KAT-024 Approve Request Note (SQ route) | not run |  |  |  |   |
| 7 | KAT-025 Prepare LOA from an approved Request Note (DP-LOA route) | not run |  |  |  |   |
| 8 | LA-APPROVE Approve the Direct LOA (only when SIT asks for approval) | not run |  |  |  |   |
| 9 | KAT-026 Supplier accepts the LOA (DP-LOA route) | not run |  |  |  |   |
| 10 | KAT-027 Desk Officer verifies the LOA (DP-LOA route) | not run |  |  |  |   |

## Application messages per step

**KAT-021** attempt 2026-12-13T21:14:39+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-from-dp-rn\01_KAT-021\2026-12-13_211433`
- error: Maximum period allowed is not more than 3.00 days. (ERR-760430)
- info: Simple Quote SQ260000000002415 is saved. Please proceed to task list.

