# Flow run dloa-open-schedule-product_20261216-100852

| | |
|---|---|
| Flow | dloa-open-schedule-product — Direct LOA Open Open Direct LOA Agreement_Periodic (As And When or Schedule) - Product → supplier → DO verify |
| Module | direct-loa |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-16T10:08:52+08:00 / 2026-12-16T10:11:07+08:00 |
| Documents | - |

**Waiting for:** KAT-014 failed in an earlier attempt (ENVIRONMENT (medium): network/VPN or server problem). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run dloa-open-schedule-product_20261216-100852 --step KAT-014

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-014 Create Direct LOA: Open Open Direct LOA Agreement_Periodic (As And When or Schedule) - Product | FAILED |  |  | officer 100000000021 (given for this run) | ENVIRONMENT (medium): network/VPN or server problem <br>page.goto: Timeout 60000ms exceeded. |
| 2 | LA-APPROVE Approve the Direct LOA (only when SIT asks for approval) | not run |  |  |  |   |
| 3 | KAT-007 Supplier acknowledges Direct LOA - Product | not run |  |  |  |   |
| 4 | KAT-010 Desk Officer verifies the LOA | not run |  |  |  |   |

## Application messages per step

**KAT-014** attempt 2026-12-16T10:09:00+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-open-schedule-product\01_KAT-014\2026-12-16_100853`

