# Flow run ct-fu-revise_20261202-155358

| | |
|---|---|
| Flow | ct-fu-revise — Fulfilment details update: submit → revise → resubmit → approve (54050 → 54100 → 54150 → 54200) |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-02T15:53:58+08:00 / 2026-12-02T15:56:26+08:00 |
| Documents | CT CT260000000002301 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-131 Contract Administrator submits the fulfilment details update: supplemental performance bond after an extension (Fulfilment Details Update → Submit) | COMPLETED-UNVERIFIED | FU_SUBMITTED |  | account of KAT-040 |   |
| 2 | CT-133 Contract Approver sends the fulfilment details update back for revision (Revise) | COMPLETED-UNVERIFIED | FU_REVISE |  | officer 690127065209: BPM task "Review FA" of CT260000000002301 is ASSIGNED to 690127065209 (SIT WFTASK) |   |
| 3 | CT-134 Contract Administrator resubmits the revised fulfilment details update (Submit) | COMPLETED-UNVERIFIED | FU_RESUBMITTED |  | account of KAT-040 |   |
| 4 | CT-135 Contract Approver approves the revised fulfilment details update (Approve) | COMPLETED-UNVERIFIED | FU_REVISED_APPROVED |  | officer 690127065209: BPM task "Review FA" of CT260000000002301 is ASSIGNED to 690127065209 (SIT WFTASK) |   |

## Application messages per step

**CT-131** attempt 2026-12-02T15:54:06+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\ct-fu-revise\01_CT-131\2026-12-02_155359`
- info: Fulfilment Details Update CT260000000002301 is successfully submitted to Contract Approver.

**CT-133** attempt 2026-12-02T15:54:49+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\ct-fu-revise\02_CT-133\2026-12-02_155359`
- info: Fulfilment Details Update CT260000000002301 is sent for revision.

**CT-134** attempt 2026-12-02T15:55:21+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\ct-fu-revise\03_CT-134\2026-12-02_155359`
- info: Fulfilment Details Update CT260000000002301 is successfully submitted to Contract Approver.

**CT-135** attempt 2026-12-02T15:55:59+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\ct-fu-revise\04_CT-135\2026-12-02_155359`
- info: Fulfilment Details Update CT260000000002301 is approved.

