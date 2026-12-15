# Flow run dloa-open-schedule-product_20261215-114139

| | |
|---|---|
| Flow | dloa-open-schedule-product — Direct LOA Open Open Direct LOA Agreement_Periodic (As And When or Schedule) - Product → supplier → DO verify |
| Module | direct-loa |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-15T11:41:39+08:00 / 2026-12-15T11:54:02+08:00 |
| Documents | - |

**Waiting for:** KAT-014 failed in an earlier attempt (APPLICATION_VALIDATION (medium): the application showed ERR-760512: No. is mandatory.). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run dloa-open-schedule-product_20261215-114139 --step KAT-014

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-014 Create Direct LOA: Open Open Direct LOA Agreement_Periodic (As And When or Schedule) - Product | FAILED |  |  | officer 520107000001 (given for this run) | APPLICATION_VALIDATION (medium): the application showed ERR-760512: No. is mandatory. <br>❌ LOA number not found. Message was:  |
| 2 | LA-APPROVE Approve the Direct LOA (only when SIT asks for approval) | not run |  |  |  |   |
| 3 | KAT-007 Supplier acknowledges Direct LOA - Product | not run |  |  |  |   |
| 4 | KAT-010 Desk Officer verifies the LOA | not run |  |  |  |   |

## Application messages per step

**KAT-014** attempt 2026-12-15T11:41:48+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-open-schedule-product\01_KAT-014\2026-12-15_114140`
- error: No. is mandatory.
- error: There are no active Contract Administrators in the selected Agency. Please ensure there is at least one (1) active Contract Administrator in the Profile Management module for the selected Agency. (ERR-760512)

