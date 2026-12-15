# Flow run dloa-schedule-product-services_20261215-122348

| | |
|---|---|
| Flow | dloa-schedule-product-services — Direct LOA Direct LOA Agreement_Periodic (As And When or Schedule) - Product Plus Service → supplier → DO verify |
| Module | direct-loa |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-15T12:23:48+08:00 / 2026-12-15T12:37:43+08:00 |
| Documents | - |

**Waiting for:** KAT-006 failed in an earlier attempt (APPLICATION_VALIDATION (medium): the application showed ERR-760512: No. is mandatory.). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run dloa-schedule-product-services_20261215-122348 --step KAT-006

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-006 Create Direct LOA: Direct LOA Agreement_Periodic (As And When or Schedule) - Product Plus Service | FAILED |  |  | officer 520107000001 (given for this run) | APPLICATION_VALIDATION (medium): the application showed ERR-760512: No. is mandatory. <br>❌ LOA number not found. Message was:  |
| 2 | LA-APPROVE Approve the Direct LOA (only when SIT asks for approval) | not run |  |  |  |   |
| 3 | KAT-009 Supplier acknowledges Direct LOA - Global (product + services) | not run |  |  |  |   |
| 4 | KAT-010 Desk Officer verifies the LOA | not run |  |  |  |   |

## Application messages per step

**KAT-006** attempt 2026-12-15T12:24:04+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-schedule-product-services\01_KAT-006\2026-12-15_122349`
- info: Agency are fully responsibility in procurement for items which is only subject to PK 7/WP Item (exceptional from government procurement procedures).
- error: No. is mandatory.
- error: There are no active Contract Administrators in the selected Agency. Please ensure there is at least one (1) active Contract Administrator in the Profile Management module for the selected Agency. (ERR-760512)

