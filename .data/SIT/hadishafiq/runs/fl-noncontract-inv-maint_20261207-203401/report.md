# Flow run fl-noncontract-inv-maint_20261207-203401

| | |
|---|---|
| Flow | fl-noncontract-inv-maint — Non-contract: invoice update and cancel (Fulfilment Maintenance) |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-07T20:34:01+08:00 / 2026-12-07T20:34:55+08:00 |
| Documents | PO PO260000000007601, IN 01309H005M2600434, RN RN260000000005103 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-046 Submit Purchase Request from an approved Request Note | not run |  |  |  |   |
| 2 | KAT-047 Approve Purchase Request (sent to iGFMAS) | not run |  |  |  |   |
| 3 | GATE PO_LOOKUP | waiting | |  | | |
| 4 | KAT-048 Supplier acknowledges the Purchase Order | not run |  |  |  |   |
| 5 | KAT-049 Supplier submits delivery (Pending Delivery List) | not run |  |  |  |   |
| 6 | GATE DO_LOOKUP | waiting | |  | | |
| 7 | KAT-050 Receiving Officer acknowledges the Delivery Order (creates FRN) | not run |  |  |  |   |
| 8 | KAT-051 Acknowledge Officer approves the FRN | not run |  |  |  |   |
| 9 | KAT-054 Supplier creates the invoice | not run |  |  |  |   |
| 10 | FL-111 Supplier updates the invoice (Fulfilment Maintenance) | not run |  |  |  |   |
| 11 | FL-112 FL Approver approves the invoice modification | not run |  |  |  |   |
| 12 | FL-113 Supplier cancels the invoice | VERIFIED | INVOICE_CANCEL_REQUESTED |  | account of KAT-035 (given for this run) |   |
| 13 | FL-114 FL Approver approves the invoice cancellation | VERIFIED | INVOICE_CANCELLED |  | officer 690127065209: BPM task "Review Cancel Invoice" of 01309H005M2600434 is ASSIGNED to 690127065209 (SIT WFTASK) |   |

## Application messages per step

**FL-113** attempt 2026-12-07T20:34:11+08:00 → verified · evidence `evidence\SIT\FLOW\fl-noncontract-inv-maint\12_FL-113\2026-12-07_203401`
- info: Invoice Cancellation IN-PO260000000007601 has been sent for approval.

**FL-114** attempt 2026-12-07T20:34:32+08:00 → verified · evidence `evidence\SIT\FLOW\fl-noncontract-inv-maint\13_FL-114\2026-12-07_203401`
- info: Invoice IN-PO260000000007601 has been cancelled.

