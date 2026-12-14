# Flow run fl-contract-do-maint_20261214-120650

| | |
|---|---|
| Flow | fl-contract-do-maint — Contract: DO update and cancel (Fulfilment Maintenance, P2 Contract Order) |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-14T12:06:50+08:00 / 2026-12-14T12:09:19+08:00 |
| Documents | CT CT260000000002351, CR CR260000000006649, CO CO260000000007048 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | GATE CT_LOOKUP | waiting | |  | | |
| 2 | KAT-057 Prepare Contract Request from a contract | not run |  |  |  |   |
| 3 | KAT-058 Approve Contract Request (sent to iGFMAS) | not run |  |  |  |   |
| 4 | GATE CO_LOOKUP | waiting | |  | | |
| 5 | KAT-059 Supplier acknowledges the Contract Order | VERIFIED | CO_ACKNOWLEDGED | CO CO260000000007048 | account of KAT-008 |   |
| 6 | KAT-060 Supplier submits delivery against the Contract Order | COMPLETED-UNVERIFIED | DELIVERY_SUBMITTED |  | account of KAT-008 |   |
| 7 | GATE DO_LOOKUP | waiting | |  | | |
| 8 | FL-101 Supplier updates the Delivery Order (Fulfilment Maintenance) | not run |  |  |  |   |
| 9 | FL-102 FL Approver approves the DO modification | not run |  |  |  |   |
| 10 | FL-103 Supplier cancels the Delivery Order | not run |  |  |  |   |
| 11 | FL-104 FL Approver approves the DO cancellation | not run |  |  |  |   |

## Application messages per step

**KAT-059** attempt 2026-12-14T12:07:30+08:00 → verified · evidence `evidence\SIT\FLOW\fl-contract-do-maint\05_KAT-059\2026-12-14_120650`
- info: Purchase Order CO260000000007048 is acknowledged.

**KAT-060** attempt 2026-12-14T12:08:21+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\fl-contract-do-maint\06_KAT-060\2026-12-14_120650`
- info: Delivery Order DO-CO260000000007048 is successfully submitted for acknowledgment. View Delivery Order

