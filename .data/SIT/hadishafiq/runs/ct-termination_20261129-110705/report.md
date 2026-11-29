# Flow run ct-termination_20261129-110705

| | |
|---|---|
| Flow | ct-termination — Contract termination with one revision to letter printing (52200) and completion (52250) |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-11-29T11:07:05+08:00 / 2026-11-29T11:25:56+08:00 |
| Documents | CT CT260000000002293 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-211 Contract Administrator terminates the contract (Termination → submit) | VERIFIED (5 attempts) | FT_SUBMITTED |  | account of KAT-040 |   |
| 2 | CT-214 Contract Approver sends the termination back for revision (Review FT → Revise) | VERIFIED | FT_52100 |  | officer 690127065209: BPM task "Review FT" of CT260000000002293 is ASSIGNED to 690127065209 (SIT WFTASK) |   |
| 3 | CT-215 Contract Administrator resubmits the revised termination (Revise FT → Submit) | VERIFIED | FT_52150 |  | account of KAT-040 |   |
| 4 | CT-216 Contract Approver approves the termination (Review FT → Approve) | VERIFIED | FT_52200 |  | officer 690127065209: BPM task "Review FT" of CT260000000002293 is ASSIGNED to 690127065209 (SIT WFTASK) |   |
| 5 | CT-213 Contract Administrator records the termination notice delivery (Print And Update FT) | VERIFIED | FT_COMPLETED |  | account of KAT-040 |   |

## Application messages per step

**CT-211** attempt 2026-11-29T11:07:15+08:00 → failed · evidence `evidence\SIT\FLOW\ct-termination\01_CT-211\2026-11-29_110706`
- error: File Reference No. is mandatory. (ERR-100061)

**CT-211** attempt 2026-11-29T11:10:48+08:00 → failed · evidence `evidence\SIT\FLOW\ct-termination\01_CT-211\2026-11-29_111039`
- error: Copy Of Mutual Termination Agreement is mandatory. (ERR-100022)

**CT-211** attempt 2026-11-29T11:14:31+08:00 → failed · evidence `evidence\SIT\FLOW\ct-termination\01_CT-211\2026-11-29_111421`
- error: Upload notice is mandatory. (ERR-100022)

**CT-211** attempt 2026-11-29T11:18:13+08:00 → failed · evidence `evidence\SIT\FLOW\ct-termination\01_CT-211\2026-11-29_111803`
- error: Upload notice is mandatory. (ERR-100022)

**CT-211** attempt 2026-11-29T11:21:51+08:00 → verified · evidence `evidence\SIT\FLOW\ct-termination\01_CT-211\2026-11-29_112142`
- info: Contract Termination for CT260000000002293 is successfully submitted to Ministry Contract Approver.

**CT-214** attempt 2026-11-29T11:22:21+08:00 → verified · evidence `evidence\SIT\FLOW\ct-termination\02_CT-214\2026-11-29_112142`
- info: Contract Termination CT260000000002293 is sent for revision.

**CT-215** attempt 2026-11-29T11:22:38+08:00 → verified · evidence `evidence\SIT\FLOW\ct-termination\03_CT-215\2026-11-29_112142`
- info: Contract Termination for CT260000000002293 is successfully submitted to Ministry Contract Approver.

**CT-216** attempt 2026-11-29T11:23:28+08:00 → verified · evidence `evidence\SIT\FLOW\ct-termination\04_CT-216\2026-11-29_112142`
- info: Contract Termination for CT260000000002293 is approved.

**CT-213** attempt 2026-11-29T11:25:40+08:00 → verified · evidence `evidence\SIT\FLOW\ct-termination\05_CT-213\2026-11-29_112529`
- info: Contract Termination for CT260000000002293 is successfully submitted to Ministry Contract Approver.

