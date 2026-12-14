# Flow run fl-contract-do-maint_20261214-124403

| | |
|---|---|
| Flow | fl-contract-do-maint — Contract: DO update and cancel (Fulfilment Maintenance, P2 Contract Order) |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **FAILED** |
| Started / updated | 2026-12-14T12:44:03+08:00 / 2026-12-14T12:49:12+08:00 |
| Documents | CT CT260000000002351, CR CR260000000006649, CO CO260000000007048, DO 01400K003S2600006 |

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
| 8 | FL-101 Supplier updates the Delivery Order (Fulfilment Maintenance) | not run |  |  |  |   |
| 9 | FL-102 FL Approver approves the DO modification | not run |  |  |  |   |
| 10 | FL-103 Supplier cancels the Delivery Order | FAILED (2 attempts) |  |  | account of KAT-048 | UNKNOWN (low): no rule matched; read the error, screenshot and trace <br>Login as NURULAINMOF failed: still on the SSO page (wrong password, or the account is not active yet) |
| 11 | FL-104 FL Approver approves the DO cancellation | not run |  |  |  |   |

## Application messages per step

**FL-103** attempt 2026-12-14T12:44:15+08:00 → failed · evidence `evidence\SIT\FLOW\fl-contract-do-maint\10_FL-103\2026-12-14_124404`

**FL-103** attempt 2026-12-14T12:47:05+08:00 → failed · evidence `evidence\SIT\FLOW\fl-contract-do-maint\10_FL-103\2026-12-14_124657`

