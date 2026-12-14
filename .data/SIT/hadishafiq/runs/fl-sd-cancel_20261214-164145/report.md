# Flow run fl-sd-cancel_20261214-164145

| | |
|---|---|
| Flow | fl-sd-cancel — Contract order partly delivered → Stop Delivery saved (47000) → cancelled (47900) |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-14T16:41:45+08:00 / 2026-12-14T16:44:13+08:00 |
| Documents | LA LA260000000004286, CT CT260000000002351, CO CO260000000007049 |

**Waiting for:** SD-SAVE failed in an earlier attempt (LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT)). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run fl-sd-cancel_20261214-164145 --step SD-SAVE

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
| 10 | SD-SAVE Supplier saves a Stop Delivery Instruction (Save, not submitted) | FAILED |  |  | account of KAT-008 | LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT) <br>locator.fill: Timeout 30000ms exceeded. |
| 11 | SD-CANCEL Supplier cancels the saved Stop Delivery Instruction | not run |  |  |  |   |

## Application messages per step

**SD-SAVE** attempt 2026-12-14T16:41:57+08:00 → failed · evidence `evidence\SIT\FLOW\fl-sd-cancel\10_SD-SAVE\2026-12-14_164145`

