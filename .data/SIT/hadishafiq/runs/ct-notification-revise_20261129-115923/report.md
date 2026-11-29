# Flow run ct-notification-revise_20261129-115923

| | |
|---|---|
| Flow | ct-notification-revise — Notification setting revised, resubmitted and approved (54870 → 54880 → 54910) |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-11-29T11:59:23+08:00 / 2026-11-29T12:13:46+08:00 |
| Documents | CT CT260000000002301 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-231 Contract Administrator changes the notification setting (Notification Setting → submit) | VERIFIED | NT_SUBMITTED |  | account of KAT-040 |   |
| 2 | CT-233 Contract Approver sends the notification setting back for revision (Revise) | VERIFIED (4 attempts) | NT_54870 |  | officer 690127065209: BPM task "Review FA" of CT260000000002301 is ASSIGNED to 690127065209 (SIT WFTASK) |   |
| 3 | CT-234 Contract Administrator resubmits the revised notification setting (Submit) | VERIFIED | NT_54880 |  | account of KAT-040 |   |
| 4 | CT-235 Contract Approver approves the revised notification setting (Approve) | VERIFIED | NT_54910 |  | officer 690127065209: BPM task "Review FA" of CT260000000002301 is ASSIGNED to 690127065209 (SIT WFTASK) |   |

## Application messages per step

**CT-231** attempt 2026-11-29T11:59:33+08:00 → verified · evidence `evidence\SIT\FLOW\ct-notification-revise\01_CT-231\2026-11-29_115924`
- info: Notification Setting CT260000000002301 is successfully submitted to Contract Approver.

**CT-233** attempt 2026-11-29T11:59:57+08:00 → failed · evidence `evidence\SIT\FLOW\ct-notification-revise\02_CT-233\2026-11-29_115924`
- error: Remarks is mandatory. (ERR-100022)

**CT-233** attempt 2026-11-29T12:03:38+08:00 → failed · evidence `evidence\SIT\FLOW\ct-notification-revise\02_CT-233\2026-11-29_120323`
- error: Remarks is mandatory. (ERR-100022)

**CT-233** attempt 2026-11-29T12:09:20+08:00 → failed · evidence `evidence\SIT\FLOW\ct-notification-revise\02_CT-233\2026-11-29_120906`
- error: Remarks is mandatory. (ERR-100022)

**CT-233** attempt 2026-11-29T12:12:55+08:00 → verified · evidence `evidence\SIT\FLOW\ct-notification-revise\02_CT-233\2026-11-29_121240`
- info: Notification Setting CT260000000002301 is sent for revision.

**CT-234** attempt 2026-11-29T12:13:12+08:00 → verified · evidence `evidence\SIT\FLOW\ct-notification-revise\03_CT-234\2026-11-29_121240`
- info: Notification Setting CT260000000002301 is successfully submitted to Contract Approver.

**CT-235** attempt 2026-11-29T12:13:30+08:00 → verified · evidence `evidence\SIT\FLOW\ct-notification-revise\04_CT-235\2026-11-29_121240`
- info: Notification Setting CT260000000002301 is approved.

