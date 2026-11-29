# Flow run ct-notification-reject_20261129-121353

| | |
|---|---|
| Flow | ct-notification-reject — Notification setting change rejected (54950) |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-11-29T12:13:53+08:00 / 2026-11-29T12:14:46+08:00 |
| Documents | CT CT260000000002301 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-231 Contract Administrator changes the notification setting (Notification Setting → submit) | VERIFIED | NT_SUBMITTED |  | account of KAT-040 |   |
| 2 | CT-236 Contract Approver rejects the notification setting (Reject) | VERIFIED | NT_54950 |  | officer 690127065209: BPM task "Review FA" of CT260000000002301 is ASSIGNED to 690127065209 (SIT WFTASK) |   |

## Application messages per step

**CT-231** attempt 2026-11-29T12:14:04+08:00 → verified · evidence `evidence\SIT\FLOW\ct-notification-reject\01_CT-231\2026-11-29_121354`
- info: Notification Setting CT260000000002301 is successfully submitted to Contract Approver.

**CT-236** attempt 2026-11-29T12:14:30+08:00 → verified · evidence `evidence\SIT\FLOW\ct-notification-reject\02_CT-236\2026-11-29_121354`
- info: Notification Setting CT260000000002301 is rejected.

