# Flow run fl-sd-probe_20261214-163622

| | |
|---|---|
| Flow | fl-sd-probe — Contract order partly delivered → read the Stop Delivery Instruction form |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **FAILED** |
| Started / updated | 2026-12-14T16:36:22+08:00 / 2026-12-14T16:36:55+08:00 |
| Documents | LA LA260000000004286, CT CT260000000002351, CO CO260000000007049 |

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
| 10 | SD-PROBE Supplier opens the Stop Delivery Instruction form (read-only probe) | FAILED |  |  | account of KAT-059 | UNKNOWN (low): no rule matched; read the error, screenshot and trace <br>"Contract Order" not in "Document Type"; options: - Select One - / Credit Note / Debit Note / Delivery Order / Fulfilment Received Note / Invoice / Purchase Order / Stop Delivery Instruction |

## Application messages per step

**SD-PROBE** attempt 2026-12-14T16:36:33+08:00 → failed · evidence `evidence\SIT\FLOW\fl-sd-probe\10_SD-PROBE\2026-12-14_163622`

