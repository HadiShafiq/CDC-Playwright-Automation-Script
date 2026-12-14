# Flow run fl-contract-inv-maint_20261214-124023

| | |
|---|---|
| Flow | fl-contract-inv-maint — Contract: invoice update and cancel |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-14T12:40:23+08:00 / 2026-12-14T12:42:20+08:00 |
| Documents | CT CT260000000002351, CR CR260000000006649, CO CO260000000007048, DO 01400K003S2600006, FN FN260000000006206 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | GATE CT_LOOKUP | waiting | |  | | |
| 2 | KAT-057 Prepare Contract Request from a contract | not run |  |  |  |   |
| 3 | KAT-058 Approve Contract Request (sent to iGFMAS) | not run |  |  |  |   |
| 4 | GATE CO_LOOKUP | waiting | |  | | |
| 5 | KAT-059 Supplier acknowledges the Contract Order | not run |  |  |  |   |
| 6 | KAT-060 Supplier submits delivery against the Contract Order | COMPLETED-UNVERIFIED | DELIVERY_SUBMITTED |  | account of KAT-008 |   |
| 7 | GATE DO_LOOKUP | done by SIT database (automatic lookup) 2026-12-14T12:41:30+08:00 | | DO 01400K003S2600006 | | |
| 8 | KAT-061 Receiving Officer acknowledges the contract Delivery Order (FRN) | VERIFIED | FRN_CREATED | FN FN260000000006206 | officer 831221115096: BPM task "Create FRN" of 01400K003S2600006 is ASSIGNED to 831221115096 (SIT WFTASK) |   |
| 9 | KAT-062 Acknowledge Officer approves the contract FRN | not run |  |  |  |   |
| 10 | KAT-063 Supplier creates the contract invoice | not run |  |  |  |   |
| 11 | FL-111 Supplier updates the invoice (Fulfilment Maintenance) | not run |  |  |  |   |
| 12 | FL-112 FL Approver approves the invoice modification | not run |  |  |  |   |
| 13 | FL-113 Supplier cancels the invoice | not run |  |  |  |   |
| 14 | FL-114 FL Approver approves the invoice cancellation | not run |  |  |  |   |

## Application messages per step

**KAT-060** attempt 2026-12-14T12:40:32+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\fl-contract-inv-maint\06_KAT-060\2026-12-14_124023`
- info: Delivery Order DO-CO260000000007048-2 is successfully submitted for acknowledgment. View Delivery Order

**KAT-061** attempt 2026-12-14T12:41:32+08:00 → verified · evidence `evidence\SIT\FLOW\fl-contract-inv-maint\08_KAT-061\2026-12-14_124023`
- info: Fulfilment Received Note for Products / Services FN260000000006206 is successfully submitted for approval.

