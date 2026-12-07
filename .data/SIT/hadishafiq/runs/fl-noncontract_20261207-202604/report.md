# Flow run fl-noncontract_20261207-202604

| | |
|---|---|
| Flow | fl-noncontract — Non-contract fulfilment: PR → PO → delivery → FRN → invoice → payment |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-07T20:26:04+08:00 / 2026-12-07T20:27:10+08:00 |
| Documents | PO PO260000000007601 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-046 Submit Purchase Request from an approved Request Note | not run |  |  |  |   |
| 2 | KAT-047 Approve Purchase Request (sent to iGFMAS) | not run |  |  |  |   |
| 3 | GATE PO_LOOKUP | waiting | |  | | |
| 4 | KAT-048 Supplier acknowledges the Purchase Order | VERIFIED | PO_ACKNOWLEDGED | PO PO260000000007601 | account of KAT-035 (nurulainmof) — self-heal: the open BPM task "Acknowledge PO" is assigned to nurulainmof, 880801029878, not to NURULAINMOF |   |
| 5 | KAT-049 Supplier submits delivery (Pending Delivery List) | not run |  |  |  |   |
| 6 | GATE DO_LOOKUP | waiting | |  | | |
| 7 | KAT-050 Receiving Officer acknowledges the Delivery Order (creates FRN) | not run |  |  |  |   |
| 8 | KAT-051 Acknowledge Officer approves the FRN | not run |  |  |  |   |
| 9 | KAT-054 Supplier creates the invoice | not run |  |  |  |   |
| 10 | KAT-055 Payment match (non-contract) | not run |  |  |  |   |

## Application messages per step

**KAT-048** attempt 2026-12-07T20:26:13+08:00 → verified · evidence `evidence\SIT\FLOW\fl-noncontract\04_KAT-048\2026-12-07_202605`
- info: Purchase Order PO260000000007601 is acknowledged.

