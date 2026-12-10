# Flow run dloa-schedule-services_20261210-185658

| | |
|---|---|
| Flow | dloa-schedule-services — Direct LOA Direct LOA Agreement_Periodic (As And When or Schedule) - Service → supplier → DO verify |
| Module | direct-loa |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-10T18:56:58+08:00 / 2026-12-10T18:59:55+08:00 |
| Documents | - |

**Waiting for:** KAT-005 failed in an earlier attempt (UNKNOWN (low): no rule matched; read the error, screenshot and trace). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run dloa-schedule-services_20261210-185658 --step KAT-005

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-005 Create Direct LOA: Direct LOA Agreement_Periodic (As And When or Schedule) - Service | FAILED |  |  | officer 881204115188 (given for this run) | UNKNOWN (low): no rule matched; read the error, screenshot and trace <br>Agreement No: Neither popup nor upload icon available |
| 2 | LA-APPROVE Approve the Direct LOA (only when SIT asks for approval) | not run |  |  |  |   |
| 3 | KAT-008 Supplier acknowledges Direct LOA - Services | not run |  |  |  |   |
| 4 | KAT-010 Desk Officer verifies the LOA | not run |  |  |  |   |

## Application messages per step

**KAT-005** attempt 2026-12-10T18:57:01+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-schedule-services\01_KAT-005\2026-12-10_185659`
- info: Agency are fully responsibility in procurement for items which is only subject to PK 7/WP Item (exceptional from government procurement procedures).

