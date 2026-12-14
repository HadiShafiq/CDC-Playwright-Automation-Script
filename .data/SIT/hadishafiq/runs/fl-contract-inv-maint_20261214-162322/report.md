# Flow run fl-contract-inv-maint_20261214-162322

| | |
|---|---|
| Flow | fl-contract-inv-maint — Contract: invoice update and cancel |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-14T16:23:22+08:00 / 2026-12-14T16:23:27+08:00 |
| Documents | CT CT260000000002351 |

**Waiting for:** KAT-057 needs a Letter of Acceptance (LA) and this run has none. Run the earlier steps, or start with --input LA=<number>.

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
| 10 | KAT-063 Supplier creates the contract invoice | not run |  |  |  |   |
| 11 | FL-111 Supplier updates the invoice (Fulfilment Maintenance) | not run |  |  |  |   |
| 12 | FL-112 FL Approver approves the invoice modification | not run |  |  |  |   |
| 13 | FL-113 Supplier cancels the invoice | not run |  |  |  |   |
| 14 | FL-114 FL Approver approves the invoice cancellation | not run |  |  |  |   |

## Application messages per step

