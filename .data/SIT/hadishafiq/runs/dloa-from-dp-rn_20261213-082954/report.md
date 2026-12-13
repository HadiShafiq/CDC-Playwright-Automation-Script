# Flow run dloa-from-dp-rn_20261213-082954

| | |
|---|---|
| Flow | dloa-from-dp-rn — Direct LOA from a DP Simple Quote (Services, Schedule): SQ → RN → LOA → supplier → DO verify |
| Module | direct-loa |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-13T08:29:54+08:00 / 2026-12-13T08:30:50+08:00 |
| Documents | LA LA260000000004377 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-021 Create Simple Quote - Services | not run |  |  |  |   |
| 2 | GATE SQ_START_SQL | waiting | |  | | |
| 3 | KAT-022 Supplier responds to the Simple Quote (prices every line) | not run |  |  |  |   |
| 4 | GATE SQ_END_SQL | waiting | |  | | |
| 5 | KAT-023 Prepare Request Note from a closed Simple Quote | not run |  |  |  |   |
| 6 | KAT-024 Approve Request Note (SQ route) | not run |  |  |  |   |
| 7 | KAT-025 Prepare LOA from an approved Request Note (DP-LOA route) | not run |  |  |  |   |
| 8 | LA-APPROVE Approve the Direct LOA (only when SIT asks for approval) | not run |  |  |  |   |
| 9 | KAT-026 Supplier accepts the LOA (DP-LOA route) | VERIFIED | LA_ACKNOWLEDGED | LA LA260000000004377 | account of KAT-022 |   |
| 10 | KAT-027 Desk Officer verifies the LOA (DP-LOA route) | not run |  |  |  |   |

## Application messages per step

**KAT-026** attempt 2026-12-13T08:30:00+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-from-dp-rn\09_KAT-026\2026-12-13_082954`
- info: Letter Of Acceptance LA260000000004377 is accepted successfully.

