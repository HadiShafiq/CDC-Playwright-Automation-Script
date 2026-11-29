# Flow run ct-admin-removal-reject_20261129-123428

| | |
|---|---|
| Flow | ct-admin-removal-reject — Removal of the designated contract administrator rejected (XA 59360) |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-11-29T12:34:28+08:00 / 2026-11-29T12:35:30+08:00 |
| Documents | CT CT260000000002301 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-243 Designated contract administrator requests removal of the designation (submit) | VERIFIED | XA_SUBMITTED |  | Katalon default account of the step |   |
| 2 | CT-247 Contract Approver rejects the removal of the designation (Reject) | VERIFIED | XA_59360 |  | officer 690127065209: BPM task "Review RA" of CT260000000002301 is ASSIGNED to 690127065209 (SIT WFTASK) |   |

## Application messages per step

**CT-243** attempt 2026-11-29T12:34:40+08:00 → verified · evidence `evidence\SIT\FLOW\ct-admin-removal-reject\01_CT-243\2026-11-29_123429`
- info: Contract Administrator Designation Cancellation Application for CT260000000002301 has been submitted by Adi Firdaus.

**CT-247** attempt 2026-11-29T12:35:03+08:00 → verified · evidence `evidence\SIT\FLOW\ct-admin-removal-reject\02_CT-247\2026-11-29_123429`
- info: Contract Administrator Designation Cancellation Application for CT260000000002301 has been rejected.

