# Flow run fl-cr-revise_20261214-005931

| | |
|---|---|
| Flow | fl-cr-revise — Contract Request → Revise (40515) → resubmit (40520) → approve (40800) |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-14T00:59:31+08:00 / 2026-12-14T01:02:01+08:00 |
| Documents | LA LA260000000004233 |

**Waiting for:** KAT-057 failed in an earlier attempt (LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT)). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run fl-cr-revise_20261214-005931 --step KAT-057

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | GATE CT_LOOKUP | done by hadishafiq (--input) 2026-12-14T00:59:38+08:00 | | LA LA260000000004233 | | |
| 2 | KAT-057 Prepare Contract Request from a contract | FAILED |  |  | Katalon default account of the step | LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT) <br>locator.fill: Timeout 30000ms exceeded. |
| 3 | CR-REVISE Approver sends the Contract Request back for revision (Revise) | not run |  |  |  |   |
| 4 | CR-RESUBMIT Requisitioner submits the revised Contract Request | not run |  |  |  |   |
| 5 | KAT-058 Approve Contract Request (sent to iGFMAS) | not run |  |  |  |   |

## Application messages per step

**KAT-057** attempt 2026-12-14T00:59:39+08:00 → failed · evidence `evidence\SIT\FLOW\fl-cr-revise\02_KAT-057\2026-12-14_005932`

