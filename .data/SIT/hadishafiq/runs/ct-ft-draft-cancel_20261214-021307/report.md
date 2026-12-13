# Flow run ct-ft-draft-cancel_20261214-021307

| | |
|---|---|
| Flow | ct-ft-draft-cancel — Termination: draft → cancel (52000 → 52350) |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **FAILED** |
| Started / updated | 2026-12-14T02:13:07+08:00 / 2026-12-14T02:19:26+08:00 |
| Documents | CT CT260000000002351 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-DRAFT-FT Contract Administrator saves a Termination draft (Save, nothing submitted) | FAILED (2 attempts) |  |  | account of KAT-040 | APPLICATION_VALIDATION (medium): the application showed ERR-100022: Decision Date is mandatory. (ERR-100022) <br>CT260000000002351 FT save: none (expected 52000): Decision Date is mandatory. (ERR-100022) / Decision Date is mandatory. (ERR-100022) |
| 2 | CT-DRAFT-FT-CANCEL Contract Administrator cancels the Termination draft (Cancel) | not run |  |  |  |   |

## Application messages per step

**CT-DRAFT-FT** attempt 2026-12-14T02:13:14+08:00 → failed · evidence `evidence\SIT\FLOW\ct-ft-draft-cancel\01_CT-DRAFT-FT\2026-12-14_021307`
- error: Decision Date is mandatory. (ERR-100022)

**CT-DRAFT-FT** attempt 2026-12-14T02:16:55+08:00 → failed · evidence `evidence\SIT\FLOW\ct-ft-draft-cancel\01_CT-DRAFT-FT\2026-12-14_021651`
- error: Decision Date is mandatory. (ERR-100022)

