# Flow run ct-ft-draft-cancel_20261214-020239

| | |
|---|---|
| Flow | ct-ft-draft-cancel — Termination: draft → cancel (52000 → 52350) |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **FAILED** |
| Started / updated | 2026-12-14T02:02:39+08:00 / 2026-12-14T02:09:07+08:00 |
| Documents | CT CT260000000002351 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-DRAFT-FT Contract Administrator saves a Termination draft (Save, nothing submitted) | FAILED (2 attempts) |  |  | account of KAT-040 | UNKNOWN (low): no rule matched; read the error, screenshot and trace <br>CT260000000002351 FT save: none (expected 52000): Termination Decision is mandatory. / Termination Decision is mandatory. |
| 2 | CT-DRAFT-FT-CANCEL Contract Administrator cancels the Termination draft (Cancel) | not run |  |  |  |   |

## Application messages per step

**CT-DRAFT-FT** attempt 2026-12-14T02:02:44+08:00 → failed · evidence `evidence\SIT\FLOW\ct-ft-draft-cancel\01_CT-DRAFT-FT\2026-12-14_020240`
- error: Termination Decision is mandatory.

**CT-DRAFT-FT** attempt 2026-12-14T02:06:29+08:00 → failed · evidence `evidence\SIT\FLOW\ct-ft-draft-cancel\01_CT-DRAFT-FT\2026-12-14_020621`
- error: Termination Decision is mandatory.

