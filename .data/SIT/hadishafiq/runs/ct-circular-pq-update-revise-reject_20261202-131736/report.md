# Flow run ct-circular-pq-update-revise-reject_20261202-131736

| | |
|---|---|
| Flow | ct-circular-pq-update-revise-reject — Treasury Circular (PP) PQ update → revise → resubmit → reject |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-02T13:17:36+08:00 / 2026-12-02T13:18:26+08:00 |
| Documents | TC CQ260000000000692 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-406 Contract administrator updates an approved central panel contract circular (Treasury Circular (PP) Maintenance → Update → Submit) | not run |  |  |  |   |
| 2 | CT-407 Reviewer sends the circular update back for revision (Review Circular Contract → Revise) | VERIFIED | PQ_UPDATE_REVISE |  | Katalon default account of the step |   |
| 3 | CT-408 Contract administrator resubmits the revised circular update | VERIFIED | PQ_UPDATE_RESUBMITTED |  | Katalon default account of the step |   |
| 4 | CT-409 Reviewer rejects the resubmitted circular update | VERIFIED | PQ_UPDATE_REJECTED |  | Katalon default account of the step |   |

## Application messages per step

**CT-407** attempt 2026-12-02T13:17:43+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-pq-update-revise-reject\02_CT-407\2026-12-02_131736`
- info: Treasury Circular (PP) - Central Panel Contract CQ260000000000692 is sent for revise.

**CT-408** attempt 2026-12-02T13:18:00+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-pq-update-revise-reject\03_CT-408\2026-12-02_131736`
- info: Treasury Circular (PP) - Central Panel Contract CQ260000000000692 is successfully submitted to Panel Circular Approver.

**CT-409** attempt 2026-12-02T13:18:15+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-pq-update-revise-reject\04_CT-409\2026-12-02_131736`
- info: Treasury Circular (PP) - Central Panel Contract CQ260000000000692 is rejected.

