# Flow run ct-admin-designation-reject_20261129-122509

| | |
|---|---|
| Flow | ct-admin-designation-reject — Designation of another contract administrator rejected (RA 59350) |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-11-29T12:25:09+08:00 / 2026-11-29T12:29:04+08:00 |
| Documents | CT CT260000000002301 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-241 Contract Administrator requests the designation of another contract administrator (submit) | VERIFIED | RA_SUBMITTED |  | account of KAT-040 |   |
| 2 | CT-246 Contract Approver rejects the contract administrator designation (Reject) | VERIFIED (2 attempts) | RA_59350 |  | officer 690127065209: BPM task "Review RA" of CT260000000002301 is ASSIGNED to 690127065209 (SIT WFTASK) |   |

## Application messages per step

**CT-241** attempt 2026-11-29T12:25:19+08:00 → verified · evidence `evidence\SIT\FLOW\ct-admin-designation-reject\01_CT-241\2026-11-29_122510`
- info: Contract Administrator Designation Application for CT260000000002301 has been submitted by Harun Din.

**CT-246** attempt 2026-11-29T12:25:43+08:00 → failed · evidence `evidence\SIT\FLOW\ct-admin-designation-reject\02_CT-246\2026-11-29_122510`

**CT-246** attempt 2026-11-29T12:28:38+08:00 → verified · evidence `evidence\SIT\FLOW\ct-admin-designation-reject\02_CT-246\2026-11-29_122753`
- info: Contract Administrator Designation Application for CT260000000002301 has been rejected.

