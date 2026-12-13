# Flow run dloa-cancel-reject_20261213-094708

| | |
|---|---|
| Flow | dloa-cancel-reject — PR LOA → cancellation requested (62521) → approver rejects (62523 → back to 62500) |
| Module | direct-loa |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **FAILED** |
| Started / updated | 2026-12-13T09:47:08+08:00 / 2026-12-13T09:48:52+08:00 |
| Documents | LA LA260000000004378 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | LA-CANCEL-REQUEST LOA officer cancels the PR LOA from Direct Purchase Maintenance (Option > Cancel) | FAILED (2 attempts) |  |  | officer 710527085562 (given for this run) | APPLICATION_VALIDATION (medium): the application showed ERR-100022: Attachment is mandatory. (ERR-100022) <br>Cancel of LA260000000004378 not confirmed: Attachment is mandatory. (ERR-100022) / Attachment is mandatory. (ERR-100022) |
| 2 | LA-CANCEL-REJECT LOA approver rejects the cancellation request | not run |  |  |  |   |

## Application messages per step

**LA-CANCEL-REQUEST** attempt 2026-12-13T09:47:15+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-cancel-reject\01_LA-CANCEL-REQUEST\2026-12-13_094709`
- error: Attachment is mandatory. (ERR-100022)

**LA-CANCEL-REQUEST** attempt 2026-12-13T09:48:35+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-cancel-reject\01_LA-CANCEL-REQUEST\2026-12-13_094832`
- error: Attachment is mandatory. (ERR-100022)

