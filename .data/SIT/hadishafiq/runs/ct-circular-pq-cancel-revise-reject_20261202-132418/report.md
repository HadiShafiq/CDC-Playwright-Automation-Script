# Flow run ct-circular-pq-cancel-revise-reject_20261202-132418

| | |
|---|---|
| Flow | ct-circular-pq-cancel-revise-reject — Treasury Circular (PP) PQ cancellation → revise → resubmit → reject |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-02T13:24:18+08:00 / 2026-12-02T13:25:29+08:00 |
| Documents | TC CQ260000000000692 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-414 Contract administrator requests cancellation of the circular (Cancel Treasury Circular (PP) Request → Submit) | VERIFIED | PQ_CANCEL_REQUESTED |  | Katalon default account of the step |   |
| 2 | CT-415 Reviewer sends the cancellation back for revision | VERIFIED | PQ_CANCEL_REVISE |  | Katalon default account of the step |   |
| 3 | CT-416 Contract administrator resubmits the cancellation request | VERIFIED | PQ_CANCEL_RESUBMITTED |  | Katalon default account of the step |   |
| 4 | CT-417 Reviewer rejects the cancellation | VERIFIED | PQ_CANCEL_REJECTED |  | Katalon default account of the step |   |

## Application messages per step

**CT-414** attempt 2026-12-02T13:24:23+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-pq-cancel-revise-reject\01_CT-414\2026-12-02_132419`
- info: Application for Cancellation of Treasury Circular (PP) - Central Panel Contract CX260000000000263 is successfully submitted to Dahlia Omar.

**CT-415** attempt 2026-12-02T13:24:48+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-pq-cancel-revise-reject\02_CT-415\2026-12-02_132419`
- info: Application for Cancellation of Treasury Circular (PP) - Central Panel Contract CX260000000000263 is sent for revision.

**CT-416** attempt 2026-12-02T13:25:00+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-pq-cancel-revise-reject\03_CT-416\2026-12-02_132419`
- info: Application for Cancellation of Treasury Circular (PP) - Central Panel Contract CX260000000000263 is successfully submitted to Dahlia Omar.

**CT-417** attempt 2026-12-02T13:25:17+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-pq-cancel-revise-reject\04_CT-417\2026-12-02_132419`
- info: Application for Cancellation of Treasury Circular (PP) - Central Panel Contract CX260000000000263 is rejected.

