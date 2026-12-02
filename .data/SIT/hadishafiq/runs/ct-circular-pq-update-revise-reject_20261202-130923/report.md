# Flow run ct-circular-pq-update-revise-reject_20261202-130923

| | |
|---|---|
| Flow | ct-circular-pq-update-revise-reject — Treasury Circular (PP) PQ update → revise → resubmit → reject |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **FAILED** |
| Started / updated | 2026-12-02T13:09:23+08:00 / 2026-12-02T13:15:53+08:00 |
| Documents | TC CQ260000000000692 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-406 Contract administrator updates an approved central panel contract circular (Treasury Circular (PP) Maintenance → Update → Submit) | VERIFIED | PQ_UPDATE_SUBMITTED |  | Katalon default account of the step |   |
| 2 | CT-407 Reviewer sends the circular update back for revision (Review Circular Contract → Revise) | FAILED (2 attempts) |  |  | Katalon default account of the step | APPLICATION_VALIDATION (medium): the application showed ERR-100022: Remarks is mandatory. (ERR-100022) <br>PQ Revise: still 58140 (Remarks is mandatory. (ERR-100022)) |
| 3 | CT-408 Contract administrator resubmits the revised circular update | not run |  |  |  |   |
| 4 | CT-409 Reviewer rejects the resubmitted circular update | not run |  |  |  |   |

## Application messages per step

**CT-406** attempt 2026-12-02T13:09:30+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-pq-update-revise-reject\01_CT-406\2026-12-02_130924`
- info: Treasury Circular (PP) - Central Panel Contract CQ260000000000692 is successfully submitted to Panel Circular Approver.

**CT-407** attempt 2026-12-02T13:09:54+08:00 → failed · evidence `evidence\SIT\FLOW\ct-circular-pq-update-revise-reject\02_CT-407\2026-12-02_130924`
- error: Remarks is mandatory. (ERR-100022)

**CT-407** attempt 2026-12-02T13:13:30+08:00 → failed · evidence `evidence\SIT\FLOW\ct-circular-pq-update-revise-reject\02_CT-407\2026-12-02_131325`
- error: Remarks is mandatory. (ERR-100022)

