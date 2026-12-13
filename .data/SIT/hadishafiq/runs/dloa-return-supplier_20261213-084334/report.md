# Flow run dloa-return-supplier_20261213-084334

| | |
|---|---|
| Flow | dloa-return-supplier — PR LOA at 62505 → back to the supplier (62520) → supplier re-submits (62505) → verified (62506) |
| Module | direct-loa |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-13T08:43:34+08:00 / 2026-12-13T08:46:39+08:00 |
| Documents | LA LA260000000004377 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | LA-RETURN-SUPPLIER Desk Officer sends the accepted PR LOA back to the supplier (Supplier Action) | not run |  |  |  |   |
| 2 | LA-SUPPLIER-RESUBMIT Supplier re-submits the LOA sent back to it (Re-Submit) | VERIFIED | LA_RESUBMITTED_BY_SUPPLIER |  | account of KAT-022 | UNKNOWN (low): no rule matched; read the error, screenshot and trace <br>Re-Submit on LA260000000004377 not confirmed: Letter of Acceptance LA260000000004377 for Request Note RN260000000005116 has been updated by Basic FL ROC (registration with SSM as ROC) 3. |
| 3 | KAT-027 Desk Officer verifies the LOA (DP-LOA route) | VERIFIED | LA_VERIFIED | LA LA260000000004377 | officer 710527085562: BPM task "Verify LOA" of LA260000000004377 is ASSIGNED to 710527085562 (SIT WFTASK) |   |

## Application messages per step

**LA-SUPPLIER-RESUBMIT** attempt 2026-12-13T08:43:43+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-return-supplier\02_LA-SUPPLIER-RESUBMIT\2026-12-13_084335`
- info: Letter of Acceptance LA260000000004377 for Request Note RN260000000005116 has been updated by Basic FL ROC (registration with SSM as ROC) 3.

**KAT-027** attempt 2026-12-13T08:45:05+08:00 → verified · evidence `evidence\SIT\FLOW\dloa-return-supplier\03_KAT-027\2026-12-13_084500`
- info: Letter of Acceptance (LOA) LA260000000004377 is completed.

