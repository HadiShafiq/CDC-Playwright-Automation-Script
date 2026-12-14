# Flow run fl-sd-cancel_20261214-165124

| | |
|---|---|
| Flow | fl-sd-cancel — Contract order partly delivered → Stop Delivery saved (47000) → cancelled (47900) |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-14T16:51:24+08:00 / 2026-12-14T16:52:27+08:00 |
| Documents | LA LA260000000004286, CT CT260000000002351, CO CO260000000007049, SD SD260000000003401 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | GATE CT_LOOKUP | waiting | |  | | |
| 2 | KAT-057 Prepare Contract Request from a contract | not run |  |  |  |   |
| 3 | KAT-058 Approve Contract Request (sent to iGFMAS) | not run |  |  |  |   |
| 4 | GATE CO_LOOKUP | waiting | |  | | |
| 5 | KAT-059 Supplier acknowledges the Contract Order | not run |  |  |  |   |
| 6 | KAT-060 Supplier submits delivery against the Contract Order | not run |  |  |  |   |
| 7 | GATE DO_LOOKUP | waiting | |  | | |
| 8 | KAT-061 Receiving Officer acknowledges the contract Delivery Order (FRN) | not run |  |  |  |   |
| 9 | KAT-062 Acknowledge Officer approves the contract FRN | not run |  |  |  |   |
| 10 | SD-SAVE Supplier saves a Stop Delivery Instruction (Save, not submitted) | COMPLETED-UNVERIFIED | SD_SAVED | SD SD260000000003401 | account of KAT-008 |   |
| 11 | SD-CANCEL Supplier cancels the saved Stop Delivery Instruction | COMPLETED-UNVERIFIED | SD_CANCELLED | SD SD260000000003401 | account of KAT-008 |   |

## Application messages per step

**SD-SAVE** attempt 2026-12-14T16:51:36+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\fl-sd-cancel\10_SD-SAVE\2026-12-14_165125`
- info: Stop Delivery Instruction SD260000000003401 is successfully saved.

**SD-CANCEL** attempt 2026-12-14T16:52:06+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\fl-sd-cancel\11_SD-CANCEL\2026-12-14_165125`
- info: Stop Delivery Instruction SD260000000003401 is cancelled.

