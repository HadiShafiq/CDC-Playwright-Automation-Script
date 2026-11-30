# Flow run ct-circular-cq-update-draft_20261130-160210

| | |
|---|---|
| Flow | ct-circular-cq-update-draft — Treasury Circular (PP) CQ update draft → submit → revise → resubmit → reject |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-11-30T16:02:10+08:00 / 2026-11-30T16:05:46+08:00 |
| Documents | TC CQ260000000000687 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-311 Contract administrator saves a circular update as a draft (Maintenance → Update → Save) | VERIFIED | CQ_UPDATE_DRAFT |  | Katalon default account of the step |   |
| 2 | CT-312 Contract administrator submits the draft circular update (Submit Circular Contract → Submit) | VERIFIED | CQ_DRAFT_UPDATE_SUBMITTED |  | Katalon default account of the step |   |
| 3 | CT-307 Reviewer sends the circular update back for revision (Review Circular Contract → Revise) | VERIFIED | CQ_UPDATE_REVISE |  | Katalon default account of the step |   |
| 4 | CT-308 Contract administrator resubmits the revised circular update | VERIFIED | CQ_UPDATE_RESUBMITTED |  | Katalon default account of the step |   |
| 5 | CT-309 Reviewer rejects the resubmitted circular update | VERIFIED | CQ_UPDATE_REJECTED |  | Katalon default account of the step |   |

## Application messages per step

**CT-311** attempt 2026-11-30T16:02:20+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-cq-update-draft\01_CT-311\2026-11-30_160211`
- info: Treasury Circular (PP) - Central Contract CQ260000000000687 is saved.

**CT-312** attempt 2026-11-30T16:04:31+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-cq-update-draft\02_CT-312\2026-11-30_160422`
- info: Treasury Circular (PP) - Central Contract CQ260000000000687 is successfully submitted to Central Contract Circular Approver.

**CT-307** attempt 2026-11-30T16:04:50+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-cq-update-draft\03_CT-307\2026-11-30_160422`
- info: Treasury Circular (PP) - Central Contract CQ260000000000687 is sent for revision.

**CT-308** attempt 2026-11-30T16:05:10+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-cq-update-draft\04_CT-308\2026-11-30_160422`
- info: Treasury Circular (PP) - Central Contract CQ260000000000687 is successfully submitted to Central Contract Circular Approver.

**CT-309** attempt 2026-11-30T16:05:28+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-cq-update-draft\05_CT-309\2026-11-30_160422`
- info: Treasury Circular (PP) - Central Contract CQ260000000000687 is rejected.

