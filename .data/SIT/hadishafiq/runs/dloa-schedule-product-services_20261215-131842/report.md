# Flow run dloa-schedule-product-services_20261215-131842

| | |
|---|---|
| Flow | dloa-schedule-product-services — Direct LOA Direct LOA Agreement_Periodic (As And When or Schedule) - Product Plus Service → supplier → DO verify |
| Module | direct-loa |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-15T13:18:42+08:00 / 2026-12-15T13:27:49+08:00 |
| Documents | LA LA260000000004412 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-006 Create Direct LOA: Direct LOA Agreement_Periodic (As And When or Schedule) - Product Plus Service | VERIFIED | LA_SUBMITTED | LA LA260000000004412 | officer 520107000001 (given for this run) |   |
| 2 | LA-APPROVE Approve the Direct LOA (only when SIT asks for approval) | not run |  |  |  |   |
| 3 | KAT-009 Supplier acknowledges Direct LOA - Global (product + services) | VERIFIED (2 attempts) | LA_ACKNOWLEDGED | LA LA260000000004412 | account of KAT-030 (given for this run) |   |
| 4 | KAT-010 Desk Officer verifies the LOA | not run |  |  |  |   |

## Application messages per step

**KAT-006** attempt 2026-12-15T13:18:46+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-schedule-product-services\01_KAT-006\2026-12-15_131843`
- info: Agency are fully responsibility in procurement for items which is only subject to PK 7/WP Item (exceptional from government procurement procedures).
- error: No. is mandatory.
- info: Letter of Acceptance (LOA) LA260000000004412 is successfully submitted.

**KAT-009** attempt 2026-12-15T13:22:32+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-schedule-product-services\03_KAT-009\2026-12-15_131843`

**KAT-009** attempt 2026-12-15T13:24:59+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-schedule-product-services\03_KAT-009\2026-12-15_132447`
- info: Letter of Acceptance (LOA) LA260000000004412 is acknowledged.

