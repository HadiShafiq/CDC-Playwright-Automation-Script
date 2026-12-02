# Flow run ct-circular-pq-revise-reject_20261202-134145

| | |
|---|---|
| Flow | ct-circular-pq-revise-reject — Treasury Circular (PP) PQ: create → revise → resubmit → reject |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-02T13:41:45+08:00 / 2026-12-02T13:43:57+08:00 |
| Documents | TC CQ260000000000694 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-401 Contract administrator creates a Treasury Circular (PP) for a central panel contract and submits it | VERIFIED | PQ_SUBMITTED | TC CQ260000000000694 | account of KAT-040 |   |
| 2 | CT-403 Reviewer sends the central panel contract circular back for revision (Review Circular Contract → Revise) | VERIFIED | PQ_REVISE |  | Katalon default account of the step |   |
| 3 | CT-404 Contract administrator resubmits the revised circular (Revise Circular Contract → Submit) | VERIFIED | PQ_RESUBMITTED |  | Katalon default account of the step |   |
| 4 | CT-405 Reviewer rejects the resubmitted circular (Review Circular Contract → Reject) | VERIFIED | PQ_REJECTED |  | Katalon default account of the step |   |

## Application messages per step

**CT-401** attempt 2026-12-02T13:42:26+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-pq-revise-reject\01_CT-401\2026-12-02_134146`
- info: Treasury Circular (PP) - Central Panel Contract CQ260000000000694 is successfully submitted to Panel Circular Approver.

**CT-403** attempt 2026-12-02T13:43:09+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-pq-revise-reject\02_CT-403\2026-12-02_134146`
- info: Treasury Circular (PP) - Central Panel Contract CQ260000000000694 is sent for revise.

**CT-404** attempt 2026-12-02T13:43:23+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-pq-revise-reject\03_CT-404\2026-12-02_134146`
- info: Treasury Circular (PP) - Central Panel Contract CQ260000000000694 is successfully submitted to Panel Circular Approver.

**CT-405** attempt 2026-12-02T13:43:43+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-pq-revise-reject\04_CT-405\2026-12-02_134146`
- info: Treasury Circular (PP) - Central Panel Contract CQ260000000000694 is rejected.

