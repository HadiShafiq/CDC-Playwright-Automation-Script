# Flow run dloa-schedule-services_20261216-120926

| | |
|---|---|
| Flow | dloa-schedule-services — Direct LOA Direct LOA Agreement_Periodic (As And When or Schedule) - Service → supplier → DO verify |
| Module | direct-loa |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-16T12:09:26+08:00 / 2026-12-16T12:18:15+08:00 |
| Documents | LA LA260000000004471 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-005 Create Direct LOA: Direct LOA Agreement_Periodic (As And When or Schedule) - Service | VERIFIED | LA_SUBMITTED | LA LA260000000004471 | officer 100000000021 (given for this run) |   |
| 2 | LA-APPROVE Approve the Direct LOA (only when SIT asks for approval) | not run |  |  |  |   |
| 3 | KAT-008 Supplier acknowledges Direct LOA - Services | VERIFIED (2 attempts) | LA_ACKNOWLEDGED | LA LA260000000004471 | account of KAT-030 (given for this run) |   |
| 4 | KAT-010 Desk Officer verifies the LOA | VERIFIED | LA_VERIFIED | LA LA260000000004471 | officer 100000000021 (given for this run) |   |

## Application messages per step

**KAT-005** attempt 2026-12-16T12:09:30+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-schedule-services\01_KAT-005\2026-12-16_120927`
- info: Agency are fully responsibility in procurement for items which is only subject to PK 7/WP Item (exceptional from government procurement procedures).
- info: Letter of Acceptance (LOA) LA260000000004471 is successfully submitted.

**KAT-008** attempt 2026-12-16T12:12:56+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-schedule-services\03_KAT-008\2026-12-16_120927`

**KAT-008** attempt 2026-12-16T12:15:14+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-schedule-services\03_KAT-008\2026-12-16_121503`
- info: Letter of Acceptance (LOA) LA260000000004471 is acknowledged.

**KAT-010** attempt 2026-12-16T12:16:25+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-schedule-services\04_KAT-010\2026-12-16_121503`
- info: Letter of Acceptance (LOA) LA260000000004471 is completed.

