# Flow run ct-fu-reject_20261202-154538

| | |
|---|---|
| Flow | ct-fu-reject — Fulfilment details update: submit → reject (54250) |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-02T15:45:38+08:00 / 2026-12-02T15:53:46+08:00 |
| Documents | CT CT260000000002301 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-131 Contract Administrator submits the fulfilment details update: supplemental performance bond after an extension (Fulfilment Details Update → Submit) | COMPLETED-UNVERIFIED | FU_SUBMITTED |  | account of KAT-040 |   |
| 2 | CT-136 Contract Approver rejects the fulfilment details update (Reject) | COMPLETED-UNVERIFIED (3 attempts) | FU_REJECTED |  | officer 690127065209: BPM task "Review FA" of CT260000000002301 is ASSIGNED to 690127065209 (SIT WFTASK) |   |

## Application messages per step

**CT-131** attempt 2026-12-02T15:45:43+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\ct-fu-reject\01_CT-131\2026-12-02_154539`
- info: Fulfilment Details Update CT260000000002301 is successfully submitted to Contract Approver.

**CT-136** attempt 2026-12-02T15:48:12+08:00 → failed · evidence `evidence\SIT\FLOW\ct-fu-reject\02_CT-136\2026-12-02_154802`

**CT-136** attempt 2026-12-02T15:50:16+08:00 → failed · evidence `evidence\SIT\FLOW\ct-fu-reject\02_CT-136\2026-12-02_155008`

**CT-136** attempt 2026-12-02T15:53:24+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\ct-fu-reject\02_CT-136\2026-12-02_155310`
- info: Fulfilment Details Update CT260000000002301 is rejected.

