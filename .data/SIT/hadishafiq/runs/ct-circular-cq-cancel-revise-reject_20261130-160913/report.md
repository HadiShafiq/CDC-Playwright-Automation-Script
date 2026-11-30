# Flow run ct-circular-cq-cancel-revise-reject_20261130-160913

| | |
|---|---|
| Flow | ct-circular-cq-cancel-revise-reject — Treasury Circular (PP) CQ cancellation → revise → resubmit → reject |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-11-30T16:09:13+08:00 / 2026-11-30T16:25:33+08:00 |
| Documents | TC CQ260000000000687 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-314 Contract administrator requests cancellation of the circular (Cancel Treasury Circular (PP) Request → Submit) | VERIFIED (3 attempts) | CQ_CANCEL_REQUESTED |  | Katalon default account of the step |   |
| 2 | CT-315 Reviewer sends the cancellation back for revision | VERIFIED (2 attempts) | CQ_CANCEL_REVISE |  | Katalon default account of the step |   |
| 3 | CT-316 Contract administrator resubmits the cancellation request | VERIFIED | CQ_CANCEL_RESUBMITTED |  | Katalon default account of the step |   |
| 4 | CT-317 Reviewer rejects the cancellation | VERIFIED | CQ_CANCEL_REJECTED |  | Katalon default account of the step |   |

## Application messages per step

**CT-314** attempt 2026-11-30T16:09:25+08:00 → failed · evidence `evidence\SIT\FLOW\ct-circular-cq-cancel-revise-reject\01_CT-314\2026-11-30_160914`

**CT-314** attempt 2026-11-30T16:11:16+08:00 → failed · evidence `evidence\SIT\FLOW\ct-circular-cq-cancel-revise-reject\01_CT-314\2026-11-30_161107`

**CT-314** attempt 2026-11-30T16:12:05+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-cq-cancel-revise-reject\01_CT-314\2026-11-30_161201`
- info: Application for Cancellation of Treasury Circular (PP) - Central Contract CX260000000000261 is successfully submitted to Dahlia Omar.

**CT-315** attempt 2026-11-30T16:12:37+08:00 → failed · evidence `evidence\SIT\FLOW\ct-circular-cq-cancel-revise-reject\02_CT-315\2026-11-30_161201`

**CT-315** attempt 2026-11-30T16:24:48+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-cq-cancel-revise-reject\02_CT-315\2026-11-30_162439`
- info: Application for Cancellation of Treasury Circular (PP) - Central Contract CX260000000000261 is sent for revision.

**CT-316** attempt 2026-11-30T16:25:01+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-cq-cancel-revise-reject\03_CT-316\2026-11-30_162439`
- info: Application for Cancellation of Treasury Circular (PP) - Central Contract CX260000000000261 is successfully submitted to Dahlia Omar.

**CT-317** attempt 2026-11-30T16:25:18+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-cq-cancel-revise-reject\04_CT-317\2026-11-30_162439`
- info: Application for Cancellation of Treasury Circular (PP) - Central Contract CX260000000000261 is rejected.

