# Flow run dloa-schedule-services_20261215-151512

| | |
|---|---|
| Flow | dloa-schedule-services — Direct LOA Direct LOA Agreement_Periodic (As And When or Schedule) - Service → supplier → DO verify |
| Module | direct-loa |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-15T15:15:12+08:00 / 2026-12-15T15:23:52+08:00 |
| Documents | LA LA260000000004435 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-005 Create Direct LOA: Direct LOA Agreement_Periodic (As And When or Schedule) - Service | VERIFIED | LA_SUBMITTED | LA LA260000000004435 | officer 520107000001 (given for this run) |   |
| 2 | LA-APPROVE Approve the Direct LOA (only when SIT asks for approval) | not run |  |  |  |   |
| 3 | KAT-008 Supplier acknowledges Direct LOA - Services | VERIFIED (2 attempts) | LA_ACKNOWLEDGED | LA LA260000000004435 | account of KAT-030 (given for this run) |   |
| 4 | KAT-010 Desk Officer verifies the LOA | VERIFIED | LA_VERIFIED | LA LA260000000004435 | officer 520107000001 (given for this run) |   |

## Application messages per step

**KAT-005** attempt 2026-12-15T15:15:15+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-schedule-services\01_KAT-005\2026-12-15_151512`
- info: Agency are fully responsibility in procurement for items which is only subject to PK 7/WP Item (exceptional from government procurement procedures).
- info: Letter of Acceptance (LOA) LA260000000004435 is successfully submitted.

**KAT-008** attempt 2026-12-15T15:18:07+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-schedule-services\03_KAT-008\2026-12-15_151512`

**KAT-008** attempt 2026-12-15T15:20:37+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-schedule-services\03_KAT-008\2026-12-15_152025`
- info: Letter of Acceptance (LOA) LA260000000004435 is acknowledged.

**KAT-010** attempt 2026-12-15T15:22:07+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-schedule-services\04_KAT-010\2026-12-15_152025`
- info: Letter of Acceptance (LOA) LA260000000004435 is completed.

