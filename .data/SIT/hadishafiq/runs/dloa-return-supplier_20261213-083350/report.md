# Flow run dloa-return-supplier_20261213-083350

| | |
|---|---|
| Flow | dloa-return-supplier — PR LOA at 62505 → back to the supplier (62520) → supplier accepts again (62505) → verified (62506) |
| Module | direct-loa |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **FAILED** |
| Started / updated | 2026-12-13T08:33:50+08:00 / 2026-12-13T08:40:34+08:00 |
| Documents | LA LA260000000004377 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | LA-RETURN-SUPPLIER Desk Officer sends the accepted PR LOA back to the supplier (Supplier Action) | COMPLETED-UNVERIFIED (3 attempts) | LA_RETURNED_TO_SUPPLIER |  | officer 710527085562: BPM task "Verify LOA" of LA260000000004377 is ASSIGNED to 710527085562 (SIT WFTASK) |   |
| 2 | KAT-026 Supplier accepts the LOA (DP-LOA route) | FAILED (2 attempts) |  |  | account of KAT-022 | LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT) <br>locator.click: Timeout 30000ms exceeded. |
| 3 | KAT-027 Desk Officer verifies the LOA (DP-LOA route) | not run |  |  |  |   |

## Application messages per step

**LA-RETURN-SUPPLIER** attempt 2026-12-13T08:33:59+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-return-supplier\01_LA-RETURN-SUPPLIER\2026-12-13_083351`

**LA-RETURN-SUPPLIER** attempt 2026-12-13T08:35:08+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-return-supplier\01_LA-RETURN-SUPPLIER\2026-12-13_083503`

**LA-RETURN-SUPPLIER** attempt 2026-12-13T08:36:32+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\dloa-return-supplier\01_LA-RETURN-SUPPLIER\2026-12-13_083628`
- info: Letter of Acceptance LA260000000004377 for Request Note RN260000000005116 has been sent to Basic FL ROC (registration with SSM as ROC) 3 for update.

**KAT-026** attempt 2026-12-13T08:37:33+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-return-supplier\02_KAT-026\2026-12-13_083628`

**KAT-026** attempt 2026-12-13T08:39:39+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-return-supplier\02_KAT-026\2026-12-13_083931`

