# Flow run dloa-schedule-product-services_20261209-155513

| | |
|---|---|
| Flow | dloa-schedule-product-services — Direct LOA Direct LOA Agreement_Periodic (As And When or Schedule) - Product Plus Service → supplier → DO verify |
| Module | direct-loa |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-09T15:55:13+08:00 / 2026-12-09T16:03:30+08:00 |
| Documents | LA LA260000000004320 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-006 Create Direct LOA: Direct LOA Agreement_Periodic (As And When or Schedule) - Product Plus Service | VERIFIED | LA_SUBMITTED | LA LA260000000004320 | officer 881204115188 (given for this run) |   |
| 2 | LA-APPROVE Approve the Direct LOA (only when SIT asks for approval) | not run |  |  |  |   |
| 3 | KAT-009 Supplier acknowledges Direct LOA - Global (product + services) | VERIFIED (2 attempts) | LA_ACKNOWLEDGED | LA LA260000000004320 | account of KAT-030 (given for this run) |   |
| 4 | KAT-010 Desk Officer verifies the LOA | not run |  |  |  |   |

## Application messages per step

**KAT-006** attempt 2026-12-09T15:55:20+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-schedule-product-services\01_KAT-006\2026-12-09_155514`
- info: Agency are fully responsibility in procurement for items which is only subject to PK 7/WP Item (exceptional from government procurement procedures).
- error: No. is mandatory.
- info: Letter of Acceptance (LOA) LA260000000004320 is successfully submitted.

**KAT-009** attempt 2026-12-09T15:58:43+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-schedule-product-services\03_KAT-009\2026-12-09_155514`

**KAT-009** attempt 2026-12-09T16:00:54+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-schedule-product-services\03_KAT-009\2026-12-09_160045`
- info: Letter of Acceptance (LOA) LA260000000004320 is acknowledged.

