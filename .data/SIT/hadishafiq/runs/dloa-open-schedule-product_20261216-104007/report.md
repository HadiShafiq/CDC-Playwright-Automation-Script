# Flow run dloa-open-schedule-product_20261216-104007

| | |
|---|---|
| Flow | dloa-open-schedule-product — Direct LOA Open Open Direct LOA Agreement_Periodic (As And When or Schedule) - Product → supplier → DO verify |
| Module | direct-loa |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-16T10:40:07+08:00 / 2026-12-16T10:49:35+08:00 |
| Documents | LA LA260000000004455 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-014 Create Direct LOA: Open Open Direct LOA Agreement_Periodic (As And When or Schedule) - Product | VERIFIED | LA_SUBMITTED | LA LA260000000004455 | officer 100000000021 (given for this run) |   |
| 2 | LA-APPROVE Approve the Direct LOA (only when SIT asks for approval) | not run |  |  |  |   |
| 3 | KAT-007 Supplier acknowledges Direct LOA - Product | VERIFIED (2 attempts) | LA_ACKNOWLEDGED | LA LA260000000004455 | account of KAT-030 (given for this run) |   |
| 4 | KAT-010 Desk Officer verifies the LOA | VERIFIED | LA_VERIFIED | LA LA260000000004455 | officer 100000000021 (given for this run) |   |

## Application messages per step

**KAT-014** attempt 2026-12-16T10:40:13+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-open-schedule-product\01_KAT-014\2026-12-16_104007`
- info: Letter of Acceptance (LOA) LA260000000004455 is successfully submitted.

**KAT-007** attempt 2026-12-16T10:42:48+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-open-schedule-product\03_KAT-007\2026-12-16_104007`

**KAT-007** attempt 2026-12-16T10:45:10+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-open-schedule-product\03_KAT-007\2026-12-16_104457`
- info: Letter of Acceptance (LOA) LA260000000004455 is acknowledged.

**KAT-010** attempt 2026-12-16T10:47:45+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-open-schedule-product\04_KAT-010\2026-12-16_104457`
- info: Letter of Acceptance (LOA) LA260000000004455 is completed.

