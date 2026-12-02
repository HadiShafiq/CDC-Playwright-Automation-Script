# Flow run ct-circular-cq-revise-reject_20261202-112934

| | |
|---|---|
| Flow | ct-circular-cq-revise-reject — Treasury Circular (PP) CQ: create → revise → resubmit → reject |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-02T11:29:34+08:00 / 2026-12-02T11:30:59+08:00 |
| Documents | TC CQ260000000000690 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-301 Contract administrator creates a Treasury Circular (PP) for a central contract and submits it | VERIFIED | CQ_SUBMITTED | TC CQ260000000000690 | account of KAT-040 |   |
| 2 | CT-303 Reviewer sends the central contract circular back for revision (Review Circular Contract → Revise) | VERIFIED | CQ_REVISE |  | Katalon default account of the step |   |
| 3 | CT-304 Contract administrator resubmits the revised circular (Revise Circular Contract → Submit) | VERIFIED | CQ_RESUBMITTED |  | Katalon default account of the step |   |
| 4 | CT-305 Reviewer rejects the resubmitted circular (Review Circular Contract → Reject) | VERIFIED | CQ_REJECTED |  | Katalon default account of the step |   |

## Application messages per step

**CT-301** attempt 2026-12-02T11:29:43+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-cq-revise-reject\01_CT-301\2026-12-02_112935`
- info: Treasury Circular (PP) - Central Contract CQ260000000000690 is successfully submitted to Central Contract Circular Approver.

**CT-303** attempt 2026-12-02T11:30:14+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-cq-revise-reject\02_CT-303\2026-12-02_112935`
- info: Treasury Circular (PP) - Central Contract CQ260000000000690 is sent for revision.

**CT-304** attempt 2026-12-02T11:30:32+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-cq-revise-reject\03_CT-304\2026-12-02_112935`
- info: Treasury Circular (PP) - Central Contract CQ260000000000690 is successfully submitted to Central Contract Circular Approver.

**CT-305** attempt 2026-12-02T11:30:46+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-cq-revise-reject\04_CT-305\2026-12-02_112935`
- info: Treasury Circular (PP) - Central Contract CQ260000000000690 is rejected.

