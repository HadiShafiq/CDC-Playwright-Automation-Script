# Flow run fl-noncontract_20261214-012713

| | |
|---|---|
| Flow | fl-noncontract — Non-contract fulfilment: PR → PO → delivery → FRN → invoice → payment |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-14T01:27:13+08:00 / 2026-12-14T01:29:48+08:00 |
| Documents | PR PR260000000005469, PO PO260000000007608, DO 01309H005M2600508, FN FN260000000006204 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-046 Submit Purchase Request from an approved Request Note | not run |  |  |  |   |
| 2 | KAT-047 Approve Purchase Request (sent to iGFMAS) | not run |  |  |  |   |
| 3 | GATE PO_LOOKUP | done by SIT database (automatic lookup) 2026-12-14T01:27:20+08:00 | | PO PO260000000007608 | | |
| 4 | KAT-048 Supplier acknowledges the Purchase Order | VERIFIED | PO_ACKNOWLEDGED | PO PO260000000007608 | account of KAT-035 (nurulainmof) — self-heal: the open BPM task "Acknowledge PO" is assigned to nurulainmof, 880801029878, not to NURULAINMOF |   |
| 5 | KAT-049 Supplier submits delivery (Pending Delivery List) | COMPLETED-UNVERIFIED | DELIVERY_SUBMITTED |  | account of KAT-048 |   |
| 6 | GATE DO_LOOKUP | done by SIT database (automatic lookup) 2026-12-14T01:28:57+08:00 | | DO 01309H005M2600508 | | |
| 7 | KAT-050 Receiving Officer acknowledges the Delivery Order (creates FRN) | VERIFIED | FRN_CREATED | FN FN260000000006204 | Katalon default account of the step |   |
| 8 | KAT-051 Acknowledge Officer approves the FRN | not run |  |  |  |   |
| 9 | KAT-054 Supplier creates the invoice | not run |  |  |  |   |
| 10 | KAT-055 Payment match (non-contract) | not run |  |  |  |   |

## Application messages per step

**KAT-048** attempt 2026-12-14T01:27:21+08:00 → verified · evidence `evidence\SIT\FLOW\fl-noncontract\04_KAT-048\2026-12-14_012713`
- info: Purchase Order PO260000000007608 is acknowledged.

**KAT-049** attempt 2026-12-14T01:28:06+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\fl-noncontract\05_KAT-049\2026-12-14_012713`
- info: Delivery Order DO-PO260000000007608 is successfully submitted for acknowledgment. View Delivery Order

**KAT-050** attempt 2026-12-14T01:28:58+08:00 → verified · evidence `evidence\SIT\FLOW\fl-noncontract\07_KAT-050\2026-12-14_012713`
- info: Fulfilment Received Note for Products / Services FN260000000006204 is successfully submitted for approval.

