# Flow run dloa-open-schedule-product-services_20261216-102526

| | |
|---|---|
| Flow | dloa-open-schedule-product-services — Direct LOA Open Open Direct LOA Agreement_Periodic (As And When or Schedule) - Product Plus Service → supplier → DO verify |
| Module | direct-loa |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-16T10:25:26+08:00 / 2026-12-16T10:27:35+08:00 |
| Documents | - |

**Waiting for:** KAT-016 failed in an earlier attempt (ENVIRONMENT (medium): network/VPN or server problem). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run dloa-open-schedule-product-services_20261216-102526 --step KAT-016

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-016 Create Direct LOA: Open Open Direct LOA Agreement_Periodic (As And When or Schedule) - Product Plus Service | FAILED |  |  | officer 100000000021 (given for this run) | ENVIRONMENT (medium): network/VPN or server problem <br>page.goto: Timeout 60000ms exceeded. |
| 2 | LA-APPROVE Approve the Direct LOA (only when SIT asks for approval) | not run |  |  |  |   |
| 3 | KAT-009 Supplier acknowledges Direct LOA - Global (product + services) | not run |  |  |  |   |
| 4 | KAT-010 Desk Officer verifies the LOA | not run |  |  |  |   |

## Application messages per step

**KAT-016** attempt 2026-12-16T10:25:29+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-open-schedule-product-services\01_KAT-016\2026-12-16_102527`

