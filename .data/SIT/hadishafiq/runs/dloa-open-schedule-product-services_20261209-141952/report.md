# Flow run dloa-open-schedule-product-services_20261209-141952

| | |
|---|---|
| Flow | dloa-open-schedule-product-services — Direct LOA Open Open Direct LOA Agreement_Periodic (As And When or Schedule) - Product Plus Service → supplier → DO verify |
| Module | direct-loa |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-09T14:19:52+08:00 / 2026-12-09T14:23:45+08:00 |
| Documents | - |

**Waiting for:** KAT-016 failed in an earlier attempt (UNKNOWN (low): no rule matched; read the error, screenshot and trace). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run dloa-open-schedule-product-services_20261209-141952 --step KAT-016

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-016 Create Direct LOA: Open Open Direct LOA Agreement_Periodic (As And When or Schedule) - Product Plus Service | FAILED |  |  | Katalon default account of the step | UNKNOWN (low): no rule matched; read the error, screenshot and trace <br>PROBE: stopped before Save/Submit (SubmitAction=Probe); nothing saved |
| 2 | LA-APPROVE Approve the Direct LOA (only when SIT asks for approval) | not run |  |  |  |   |
| 3 | KAT-009 Supplier acknowledges Direct LOA - Global (product + services) | not run |  |  |  |   |
| 4 | KAT-010 Desk Officer verifies the LOA | not run |  |  |  |   |

## Application messages per step

**KAT-016** attempt 2026-12-09T14:19:56+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-open-schedule-product-services\01_KAT-016\2026-12-09_141952`

