# Flow run dloa-schedule-product_20261215-124459

| | |
|---|---|
| Flow | dloa-schedule-product — Direct LOA Direct LOA Agreement_Periodic (As And When or Schedule) - Product → supplier → DO verify |
| Module | direct-loa |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-15T12:44:59+08:00 / 2026-12-15T12:58:31+08:00 |
| Documents | - |

**Waiting for:** KAT-004 failed in an earlier attempt (UNKNOWN (low): no rule matched; read the error, screenshot and trace). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run dloa-schedule-product_20261215-124459 --step KAT-004

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-004 Create Direct LOA: Direct LOA Agreement_Periodic (As And When or Schedule) - Product | FAILED |  |  | officer 520107000001 (given for this run) | UNKNOWN (low): no rule matched; read the error, screenshot and trace <br>❌ Dropdown failed (stale/DOM refresh): Direct LOA/1. Direct LOA Requistioner/General infomation Tab/Dropdown Contract Type |
| 2 | LA-APPROVE Approve the Direct LOA (only when SIT asks for approval) | not run |  |  |  |   |
| 3 | KAT-007 Supplier acknowledges Direct LOA - Product | not run |  |  |  |   |
| 4 | KAT-010 Desk Officer verifies the LOA | not run |  |  |  |   |

## Application messages per step

**KAT-004** attempt 2026-12-15T12:45:02+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-schedule-product\01_KAT-004\2026-12-15_124459`
- info: Agency are fully responsibility in procurement for items which is only subject to PK 7/WP Item (exceptional from government procurement procedures).

