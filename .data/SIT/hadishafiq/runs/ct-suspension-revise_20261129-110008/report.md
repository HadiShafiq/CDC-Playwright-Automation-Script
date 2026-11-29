# Flow run ct-suspension-revise_20261129-110008

| | |
|---|---|
| Flow | ct-suspension-revise — Contract suspension sent back for revision, resubmitted and approved (53100 → 53150 → 53200) |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-11-29T11:00:08+08:00 / 2026-11-29T11:01:41+08:00 |
| Documents | CT CT260000000002308 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-201 Contract Administrator suspends part of the contract (Suspend Contract → submit) | VERIFIED | FS_SUBMITTED |  | account of KAT-040 |   |
| 2 | CT-203 Contract Approver sends the suspension back for revision (Review FS → Revise) | VERIFIED | FS_53100 |  | officer 690127065209: BPM task "Review FS" of CT260000000002308 is ASSIGNED to 690127065209 (SIT WFTASK) |   |
| 3 | CT-204 Contract Administrator resubmits the revised suspension (Revise FS → Submit) | VERIFIED | FS_53150 |  | account of KAT-040 |   |
| 4 | CT-205 Contract Approver approves the revised suspension (Review FS → Approve) | VERIFIED | FS_53200 |  | officer 690127065209: BPM task "Review FS" of CT260000000002308 is ASSIGNED to 690127065209 (SIT WFTASK) |   |

## Application messages per step

**CT-201** attempt 2026-11-29T11:00:19+08:00 → verified · evidence `evidence\SIT\FLOW\ct-suspension-revise\01_CT-201\2026-11-29_110009`
- info: Contract Suspension/Activation CT260000000002308 is successfully submitted to Contract Approver.

**CT-203** attempt 2026-11-29T11:00:45+08:00 → verified · evidence `evidence\SIT\FLOW\ct-suspension-revise\02_CT-203\2026-11-29_110009`
- info: Contract Suspension/Activation CT260000000002308 is sent for revision.

**CT-204** attempt 2026-11-29T11:01:01+08:00 → verified · evidence `evidence\SIT\FLOW\ct-suspension-revise\03_CT-204\2026-11-29_110009`
- info: Contract Suspension/Activation CT260000000002308 is successfully submitted to Contract Approver.

**CT-205** attempt 2026-11-29T11:01:26+08:00 → verified · evidence `evidence\SIT\FLOW\ct-suspension-revise\04_CT-205\2026-11-29_110009`
- info: Contract Suspension/Activation CT260000000002308 is approved.

