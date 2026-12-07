# Flow run fl-noncontract-partial-debit-note_20261207-202800

| | |
|---|---|
| Flow | fl-noncontract-partial-debit-note — Non-contract, partial delivery above the order: stop delivery, invoice, debit note approval |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-07T20:28:00+08:00 / 2026-12-07T20:32:07+08:00 |
| Documents | PO PO260000000007601, DO 01309H005M2600507, FN FN260000000006201, SD SD260000000003201 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-049 Supplier submits delivery (Pending Delivery List) | COMPLETED-UNVERIFIED | DELIVERY_SUBMITTED |  | account of KAT-048 |   |
| 2 | GATE DO_LOOKUP | done by SIT database (automatic lookup) 2026-12-07T20:28:50+08:00 | | DO 01309H005M2600507 | | |
| 3 | KAT-050 Receiving Officer acknowledges the Delivery Order (creates FRN) | VERIFIED | FRN_CREATED | FN FN260000000006201 | Katalon default account of the step |   |
| 4 | KAT-051 Acknowledge Officer approves the FRN | VERIFIED | FRN_APPROVED |  | officer 180220145443: BPM task "Approve FRN" of FN260000000006201 is ASSIGNED to 180220145443 (SIT WFTASK) |   |
| 5 | KAT-052 Supplier submits Stop Delivery Instruction for the undelivered balance | VERIFIED | SD_SUBMITTED | SD SD260000000003201 | account of KAT-048 |   |
| 6 | KAT-053 Approve Stop Delivery Instruction | VERIFIED | SD_APPROVED |  | officer 690127065209: BPM task "Review SD" of SD260000000003201 is ASSIGNED to 690127065209 (SIT WFTASK) |   |
| 7 | KAT-054 Supplier creates the invoice | COMPLETED-UNVERIFIED | INVOICE_CREATED |  | account of KAT-035 (nurulainmof) — self-heal: the open BPM task "Create Invoice" is assigned to nurulainmof, 880801029878, not to NURULAINMOF |   |
| 8 | GATE DN_LOOKUP | waiting | |  | | |
| 9 | KAT-056 Approve Debit Note | not run |  |  |  |   |
| 10 | KAT-055 Payment match (non-contract) | not run |  |  |  |   |

## Application messages per step

**KAT-049** attempt 2026-12-07T20:28:08+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\fl-noncontract-partial-debit-note\01_KAT-049\2026-12-07_202800`
- info: Delivery Order DO-PO260000000007601 is successfully submitted for acknowledgment. View Delivery Order

**KAT-050** attempt 2026-12-07T20:28:51+08:00 → verified · evidence `evidence\SIT\FLOW\fl-noncontract-partial-debit-note\03_KAT-050\2026-12-07_202800`
- info: Fulfilment Received Note for Products / Services FN260000000006201 is successfully submitted for approval.

**KAT-051** attempt 2026-12-07T20:29:38+08:00 → verified · evidence `evidence\SIT\FLOW\fl-noncontract-partial-debit-note\04_KAT-051\2026-12-07_202800`
- info: Fulfilment Received Note for Products / Services FN260000000006201 is acknowledged and has been sent for posting at iGFMAS. Please click Alert/Notification to print the Fulfilment Received Note/Service and CoGSTR (if any).

**KAT-052** attempt 2026-12-07T20:30:13+08:00 → verified · evidence `evidence\SIT\FLOW\fl-noncontract-partial-debit-note\05_KAT-052\2026-12-07_202800`
- info: Stop Delivery Instruction SD260000000003201 is successfully submitted.

**KAT-053** attempt 2026-12-07T20:30:55+08:00 → verified · evidence `evidence\SIT\FLOW\fl-noncontract-partial-debit-note\06_KAT-053\2026-12-07_202800`
- info: Stop Delivery Instruction SD260000000003201 is approved and has been sent to iGFMAS for acknowledgement. Tax Invoice must be issued by Supplier within thirty (30) days after the Stop Delivery Instruction is approved by the Government and acknowledged at iGFMAS.

**KAT-054** attempt 2026-12-07T20:31:30+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\fl-noncontract-partial-debit-note\07_KAT-054\2026-12-07_202800`
- info: Invoice IN-PO260000000007601 is successfully submitted.

