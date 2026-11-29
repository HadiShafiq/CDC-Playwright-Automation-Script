# Flow run ct-suspension-reject_20261129-110200

| | |
|---|---|
| Flow | ct-suspension-reject — Contract suspension rejected (53250) |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-11-29T11:02:00+08:00 / 2026-11-29T11:02:55+08:00 |
| Documents | CT CT260000000002308 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-201 Contract Administrator suspends part of the contract (Suspend Contract → submit) | VERIFIED | FS_SUBMITTED |  | account of KAT-040 |   |
| 2 | CT-206 Contract Approver rejects the suspension (Review FS → Reject) | VERIFIED | FS_53250 |  | officer 690127065209: BPM task "Review FS" of CT260000000002308 is ASSIGNED to 690127065209 (SIT WFTASK) |   |

## Application messages per step

**CT-201** attempt 2026-11-29T11:02:11+08:00 → verified · evidence `evidence\SIT\FLOW\ct-suspension-reject\01_CT-201\2026-11-29_110201`
- info: Contract Suspension/Activation CT260000000002308 is successfully submitted to Contract Approver.

**CT-206** attempt 2026-11-29T11:02:38+08:00 → verified · evidence `evidence\SIT\FLOW\ct-suspension-reject\02_CT-206\2026-11-29_110201`
- info: Contract Suspension/Activation CT260000000002308 is rejected.

