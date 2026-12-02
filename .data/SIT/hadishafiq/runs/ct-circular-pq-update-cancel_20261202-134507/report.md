# Flow run ct-circular-pq-update-cancel_20261202-134507

| | |
|---|---|
| Flow | ct-circular-pq-update-cancel — Treasury Circular (PP) PQ update draft → cancel |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-02T13:45:07+08:00 / 2026-12-02T13:48:37+08:00 |
| Documents | TC CQ260000000000695 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-411 Contract administrator saves a circular update as a draft (Maintenance → Update → Save) | VERIFIED (2 attempts) | PQ_UPDATE_DRAFT |  | Katalon default account of the step |   |
| 2 | CT-413 Contract administrator cancels the draft circular update (Submit Circular Contract → Cancel) | VERIFIED | PQ_UPDATE_CANCELLED |  | Katalon default account of the step |   |

## Application messages per step

**CT-411** attempt 2026-12-02T13:45:21+08:00 → failed · evidence `evidence\SIT\FLOW\ct-circular-pq-update-cancel\01_CT-411\2026-12-02_134508`

**CT-411** attempt 2026-12-02T13:47:51+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-pq-update-cancel\01_CT-411\2026-12-02_134738`
- info: Treasury Circular (PP) - Central Panel Contract CQ260000000000695 is saved.

**CT-413** attempt 2026-12-02T13:48:13+08:00 → verified · evidence `evidence\SIT\FLOW\ct-circular-pq-update-cancel\02_CT-413\2026-12-02_134738`
- info: Treasury Circular (PP) - Central Panel Contract CQ260000000000695 is cancelled.

