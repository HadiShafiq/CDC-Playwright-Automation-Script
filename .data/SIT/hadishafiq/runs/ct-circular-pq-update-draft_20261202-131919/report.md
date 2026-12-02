# Flow run ct-circular-pq-update-draft_20261202-131919

| | |
|---|---|
| Flow | ct-circular-pq-update-draft — Treasury Circular (PP) PQ update draft → submit → revise → resubmit → reject |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-02T13:19:19+08:00 / 2026-12-02T13:24:10+08:00 |
| Documents | TC CQ260000000000692 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-411 Contract administrator saves a circular update as a draft (Maintenance → Update → Save) | VERIFIED (2 attempts) | PQ_UPDATE_DRAFT |  | Katalon default account of the step |   |
| 2 | CT-412 Contract administrator submits the draft circular update (Submit Circular Contract → Submit) | VERIFIED | PQ_DRAFT_UPDATE_SUBMITTED |  | Katalon default account of the step |   |
| 3 | CT-407 Reviewer sends the circular update back for revision (Review Circular Contract → Revise) | VERIFIED | PQ_UPDATE_REVISE |  | Katalon default account of the step |   |
| 4 | CT-408 Contract administrator resubmits the revised circular update | VERIFIED | PQ_UPDATE_RESUBMITTED |  | Katalon default account of the step |   |
| 5 | CT-409 Reviewer rejects the resubmitted circular update | VERIFIED | PQ_UPDATE_REJECTED |  | Katalon default account of the step |   |

## Application messages per step

**CT-411** attempt 2026-12-02T13:19:24+08:00 → failed · evidence `evidence\SIT\FLOW\ct-circular-pq-update-draft\01_CT-411\2026-12-02_131920`
- error: Record has already been updated by other user. Please retrieve the information again (ERR-100048)

**CT-411** attempt 2026-12-02T13:23:01+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-pq-update-draft\01_CT-411\2026-12-02_132252`
- info: Treasury Circular (PP) - Central Panel Contract CQ260000000000692 is saved.

**CT-412** attempt 2026-12-02T13:23:22+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-pq-update-draft\02_CT-412\2026-12-02_132252`
- info: Treasury Circular (PP) - Central Panel Contract CQ260000000000692 is successfully submitted to Panel Circular Approver.

**CT-407** attempt 2026-12-02T13:23:34+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-pq-update-draft\03_CT-407\2026-12-02_132252`
- info: Treasury Circular (PP) - Central Panel Contract CQ260000000000692 is sent for revise.

**CT-408** attempt 2026-12-02T13:23:46+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-pq-update-draft\04_CT-408\2026-12-02_132252`
- info: Treasury Circular (PP) - Central Panel Contract CQ260000000000692 is successfully submitted to Panel Circular Approver.

**CT-409** attempt 2026-12-02T13:23:59+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-pq-update-draft\05_CT-409\2026-12-02_132252`
- info: Treasury Circular (PP) - Central Panel Contract CQ260000000000692 is rejected.

