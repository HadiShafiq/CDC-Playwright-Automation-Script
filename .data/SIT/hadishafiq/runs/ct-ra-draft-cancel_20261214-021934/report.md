# Flow run ct-ra-draft-cancel_20261214-021934

| | |
|---|---|
| Flow | ct-ra-draft-cancel — Request Designation of Contract Administrator: draft → cancel (59100 → 59400) |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **FAILED** |
| Started / updated | 2026-12-14T02:19:34+08:00 / 2026-12-14T02:25:56+08:00 |
| Documents | CT CT260000000002351 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-DRAFT-RA Contract Administrator saves a Request Designation of Contract Administrator draft (Save, nothing submitted) | FAILED (2 attempts) |  |  | account of KAT-040 | APPLICATION_VALIDATION (medium): the application showed ERR-750054: Please select at least one contract administrator. (ERR-750054) <br>CT260000000002351 RA save: none (expected 59100): Please select at least one contract administrator. (ERR-750054) / Please select at least one contract administrator. (ERR-750054) |
| 2 | CT-DRAFT-RA-CANCEL Contract Administrator cancels the Request Designation of Contract Administrator draft (Cancel) | not run |  |  |  |   |

## Application messages per step

**CT-DRAFT-RA** attempt 2026-12-14T02:19:41+08:00 → failed · evidence `evidence\SIT\FLOW\ct-ra-draft-cancel\01_CT-DRAFT-RA\2026-12-14_021934`
- error: Please select at least one contract administrator. (ERR-750054)

**CT-DRAFT-RA** attempt 2026-12-14T02:23:22+08:00 → failed · evidence `evidence\SIT\FLOW\ct-ra-draft-cancel\01_CT-DRAFT-RA\2026-12-14_022318`
- error: Please select at least one contract administrator. (ERR-750054)

