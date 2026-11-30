# Flow run ct-circular-cq_20261130-133209

| | |
|---|---|
| Flow | ct-circular-cq — Treasury Circular (PP) central contract created and approved (CQ 58025) |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-11-30T13:32:09+08:00 / 2026-11-30T13:36:32+08:00 |
| Documents | TC CQ260000000000687 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-301 Contract administrator creates a Treasury Circular (PP) for a central contract and submits it | VERIFIED (3 attempts) | CQ_SUBMITTED | TC CQ260000000000687 | account of KAT-040 |   |
| 2 | CT-302 Reviewer approves the central contract circular (Review Circular Contract → Approve) | VERIFIED | CQ_APPROVED |  | Katalon default account of the step |   |

## Application messages per step

**CT-301** attempt 2026-11-30T13:32:18+08:00 → failed · evidence `evidence\SIT\FLOW\ct-circular-cq\01_CT-301\2026-11-30_133210`

**CT-301** attempt 2026-11-30T13:33:28+08:00 → failed · evidence `evidence\SIT\FLOW\ct-circular-cq\01_CT-301\2026-11-30_133319`
- error: Approver is mandatory for document submission. Please select at least one approver. (ERR-750010)

**CT-301** attempt 2026-11-30T13:35:49+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-cq\01_CT-301\2026-11-30_133540`
- info: Treasury Circular (PP) - Central Contract CQ260000000000687 is successfully submitted to Central Contract Circular Approver.

**CT-302** attempt 2026-11-30T13:36:18+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-cq\02_CT-302\2026-11-30_133540`
- info: Treasury Circular (PP) - Central Contract CQ260000000000687 is approved.

