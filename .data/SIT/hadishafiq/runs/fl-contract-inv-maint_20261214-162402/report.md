# Flow run fl-contract-inv-maint_20261214-162402

| | |
|---|---|
| Flow | fl-contract-inv-maint — Contract: invoice update and cancel |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-14T16:24:02+08:00 / 2026-12-14T16:33:47+08:00 |
| Documents | LA LA260000000004286, CT CT260000000002351, CR CR260000000006652, CO CO260000000007049, DO 01400K003S2600007, FN FN260000000006207 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | GATE CT_LOOKUP | done by hadishafiq (--input) 2026-12-14T16:24:09+08:00 | | LA LA260000000004286 | | |
| 2 | KAT-057 Prepare Contract Request from a contract | VERIFIED | CR_SUBMITTED | CR CR260000000006652 | Katalon default account of the step |   |
| 3 | KAT-058 Approve Contract Request (sent to iGFMAS) | VERIFIED (2 attempts) | CR_APPROVED | CR CR260000000006652 | Katalon default account of the step |   |
| 4 | GATE CO_LOOKUP | done by SIT database (automatic lookup) 2026-12-14T16:30:35+08:00 | | CO CO260000000007049 | | |
| 5 | KAT-059 Supplier acknowledges the Contract Order | VERIFIED | CO_ACKNOWLEDGED | CO CO260000000007049 | account of KAT-008 |   |
| 6 | KAT-060 Supplier submits delivery against the Contract Order | COMPLETED-UNVERIFIED | DELIVERY_SUBMITTED |  | account of KAT-008 |   |
| 7 | GATE DO_LOOKUP | done by SIT database (automatic lookup) 2026-12-14T16:32:11+08:00 | | DO 01400K003S2600007 | | |
| 8 | KAT-061 Receiving Officer acknowledges the contract Delivery Order (FRN) | VERIFIED | FRN_CREATED | FN FN260000000006207 | officer 831221115096: BPM task "Create FRN" of 01400K003S2600007 is ASSIGNED to 831221115096 (SIT WFTASK) |   |
| 9 | KAT-062 Acknowledge Officer approves the contract FRN | VERIFIED | FRN_APPROVED |  | officer 180220145443: BPM task "Approve FRN" of FN260000000006207 is ASSIGNED to 180220145443 (SIT WFTASK) |   |
| 10 | KAT-063 Supplier creates the contract invoice | not run |  |  |  |   |
| 11 | FL-111 Supplier updates the invoice (Fulfilment Maintenance) | not run |  |  |  |   |
| 12 | FL-112 FL Approver approves the invoice modification | not run |  |  |  |   |
| 13 | FL-113 Supplier cancels the invoice | not run |  |  |  |   |
| 14 | FL-114 FL Approver approves the invoice cancellation | not run |  |  |  |   |

## Application messages per step

**KAT-057** attempt 2026-12-14T16:24:11+08:00 → verified · evidence `evidence\SIT\FLOW\fl-contract-inv-maint\02_KAT-057\2026-12-14_162403`
- info: Selected Charge Line Items updated.
- info: Contract Request CR260000000006652 is successfully submitted.

**KAT-058** attempt 2026-12-14T16:25:56+08:00 → failed · evidence `evidence\SIT\FLOW\fl-contract-inv-maint\03_KAT-058\2026-12-14_162403`

**KAT-058** attempt 2026-12-14T16:29:06+08:00 → verified · evidence `evidence\SIT\FLOW\fl-contract-inv-maint\03_KAT-058\2026-12-14_162856`
- info: Contract Request CR260000000006652 is approved and has been sent to iGFMAS for verification. Please click Alert/Notification to review the status and print the Purchase Order document.

**KAT-059** attempt 2026-12-14T16:30:37+08:00 → verified · evidence `evidence\SIT\FLOW\fl-contract-inv-maint\05_KAT-059\2026-12-14_162856`
- info: Purchase Order CO260000000007049 is acknowledged.

**KAT-060** attempt 2026-12-14T16:31:22+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\fl-contract-inv-maint\06_KAT-060\2026-12-14_162856`
- info: Delivery Order DO-CO260000000007049 is successfully submitted for acknowledgment. View Delivery Order

**KAT-061** attempt 2026-12-14T16:32:13+08:00 → verified · evidence `evidence\SIT\FLOW\fl-contract-inv-maint\08_KAT-061\2026-12-14_162856`
- info: Fulfilment Received Note for Products / Services FN260000000006207 is successfully submitted for approval.

**KAT-062** attempt 2026-12-14T16:33:05+08:00 → verified · evidence `evidence\SIT\FLOW\fl-contract-inv-maint\09_KAT-062\2026-12-14_162856`
- info: Fulfilment Received Note for Products / Services FN260000000006207 is acknowledged and has been sent for posting at iGFMAS. Please click Alert/Notification to print the Fulfilment Received Note/Service and CoGSTR (if any).

