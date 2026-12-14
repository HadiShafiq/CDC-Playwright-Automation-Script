# Flow run fl-sd-reject_20261214-165240

| | |
|---|---|
| Flow | fl-sd-reject — Contract order partly delivered → Stop Delivery submitted (47005) → rejected (47810) |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-14T16:52:40+08:00 / 2026-12-14T16:54:33+08:00 |
| Documents | LA LA260000000004286, CT CT260000000002351, CO CO260000000007049, SD SD260000000003402 |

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
| 10 | SD-SUBMIT Supplier submits a Stop Delivery Instruction (Stop Fulfilment → Sign) | COMPLETED-UNVERIFIED | SD_SUBMITTED | SD SD260000000003402 | account of KAT-008 |   |
| 11 | SD-REJECT Approver rejects the Stop Delivery Instruction | COMPLETED-UNVERIFIED | SD_REJECTED | SD SD260000000003402 | officer 690127065209: BPM task "Review SD" of SD260000000003402 is ASSIGNED to 690127065209 (SIT WFTASK) |   |

## Application messages per step

**SD-SUBMIT** attempt 2026-12-14T16:52:49+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\fl-sd-reject\10_SD-SUBMIT\2026-12-14_165240`
- info: Stop Delivery Instruction SD260000000003402 is successfully submitted.

**SD-REJECT** attempt 2026-12-14T16:53:20+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\fl-sd-reject\11_SD-REJECT\2026-12-14_165240`
- info: Stop Delivery Instruction SD260000000003402 is rejected.

