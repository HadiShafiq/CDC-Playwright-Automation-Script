# Flow run dloa-from-dp-rn_20261213-075431

| | |
|---|---|
| Flow | dloa-from-dp-rn — Direct LOA from a DP Simple Quote (Services, Schedule): SQ → RN → LOA → supplier → DO verify |
| Module | direct-loa |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-13T07:54:31+08:00 / 2026-12-13T08:27:46+08:00 |
| Documents | SQ SQ260000000002413, RN RN260000000005116, LA LA260000000004377 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-021 Create Simple Quote - Services | VERIFIED | SQ_SUBMITTED | SQ SQ260000000002413 | Katalon default account of the step |   |
| 2 | GATE SQ_START_SQL | done by hadishafiq via automatic SQL (user permission) 2026-12-13T08:01:30+08:00 | |  | | |
| 3 | KAT-022 Supplier responds to the Simple Quote (prices every line) | VERIFIED | SQ_SUPPLIER_RESPONDED | SQ SQ260000000002413 | Katalon default account of the step |   |
| 4 | GATE SQ_END_SQL | done by hadishafiq via automatic SQL (user permission) 2026-12-13T08:16:30+08:00 | |  | | |
| 5 | KAT-023 Prepare Request Note from a closed Simple Quote | VERIFIED | RN_SUBMITTED | RN RN260000000005116 | account of KAT-021 |   |
| 6 | KAT-024 Approve Request Note (SQ route) | VERIFIED (3 attempts) | RN_APPROVED | RN RN260000000005116 | officer 690127065209: BPM task "Review Direct Purchase" of RN260000000005116 is ASSIGNED to 690127065209 (SIT WFTASK) |   |
| 7 | KAT-025 Prepare LOA from an approved Request Note (DP-LOA route) | VERIFIED | LA_SUBMITTED | LA LA260000000004377 | officer 710527085562: BPM task "Prepare LOA" of RN260000000005116 is ASSIGNED to 710527085562 (SIT WFTASK) |   |
| 8 | LA-APPROVE Approve the Direct LOA (only when SIT asks for approval) | not run |  |  |  |   |
| 9 | KAT-026 Supplier accepts the LOA (DP-LOA route) | not run |  |  |  |   |
| 10 | KAT-027 Desk Officer verifies the LOA (DP-LOA route) | not run |  |  |  |   |

## Application messages per step

**KAT-021** attempt 2026-12-13T07:54:38+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-from-dp-rn\01_KAT-021\2026-12-13_075432`
- error: Maximum period allowed is not more than 3.00 days. (ERR-760430)
- error: Maximum period allowed is not more than 3 days. (ERR-760430)
- info: Simple Quote SQ260000000002413 is successfully submitted.

**KAT-022** attempt 2026-12-13T08:01:31+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-from-dp-rn\03_KAT-022\2026-12-13_075432`
- info: Simple Quote SQ260000000002413 is successfully submitted.

**KAT-023** attempt 2026-12-13T08:16:31+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-from-dp-rn\05_KAT-023\2026-12-13_075432`
- info: Request Note RN260000000005116 is successfully submitted.

**KAT-024** attempt 2026-12-13T08:17:55+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-from-dp-rn\06_KAT-024\2026-12-13_075432`

**KAT-024** attempt 2026-12-13T08:20:15+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-from-dp-rn\06_KAT-024\2026-12-13_082007`

**KAT-024** attempt 2026-12-13T08:26:15+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-from-dp-rn\06_KAT-024\2026-12-13_082608`
- info: Request Note RN260000000005116 is approved.

**KAT-025** attempt 2026-12-13T08:26:52+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-from-dp-rn\07_KAT-025\2026-12-13_082608`
- info: Letter of Acceptance (LOA) LA260000000004377 is submitted successfully.

