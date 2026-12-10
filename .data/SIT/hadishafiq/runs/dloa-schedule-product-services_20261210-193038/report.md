# Flow run dloa-schedule-product-services_20261210-193038

| | |
|---|---|
| Flow | dloa-schedule-product-services — Direct LOA Direct LOA Agreement_Periodic (As And When or Schedule) - Product Plus Service → supplier → DO verify |
| Module | direct-loa |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-10T19:30:38+08:00 / 2026-12-10T19:33:42+08:00 |
| Documents | - |

**Waiting for:** KAT-006 failed in an earlier attempt (LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT)). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run dloa-schedule-product-services_20261210-193038 --step KAT-006

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-006 Create Direct LOA: Direct LOA Agreement_Periodic (As And When or Schedule) - Product Plus Service | FAILED |  |  | officer 881204115188 (given for this run) | LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT) <br>locator.click: Timeout 30000ms exceeded. |
| 2 | LA-APPROVE Approve the Direct LOA (only when SIT asks for approval) | not run |  |  |  |   |
| 3 | KAT-009 Supplier acknowledges Direct LOA - Global (product + services) | not run |  |  |  |   |
| 4 | KAT-010 Desk Officer verifies the LOA | not run |  |  |  |   |

## Application messages per step

**KAT-006** attempt 2026-12-10T19:30:44+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-schedule-product-services\01_KAT-006\2026-12-10_193039`
- info: Agency are fully responsibility in procurement for items which is only subject to PK 7/WP Item (exceptional from government procurement procedures).

