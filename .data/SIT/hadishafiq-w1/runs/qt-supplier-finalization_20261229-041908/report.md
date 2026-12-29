# Flow run qt-supplier-finalization_20261229-041908

| | |
|---|---|
| Flow | qt-supplier-finalization — QT at Pending Recommendation (60023) to Supplier Finalization signed off (SF 62213) |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq-w1 |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-29T04:19:08+08:00 / 2026-12-29T04:26:59+08:00 |
| Documents | QT QT260000000005167 |

**Waiting for:** QT-016 failed in an earlier attempt (ENVIRONMENT (medium): network/VPN or server problem). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-supplier-finalization_20261229-041908 --step QT-016

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-016 Supplier Finalization: consolidate report, FC meeting, finalize, endorse, sign off | FAILED |  |  | Katalon default account of the step | ENVIRONMENT (medium): network/VPN or server problem <br>page.goto: Timeout 60000ms exceeded. |

## Application messages per step

**QT-016** attempt 2026-12-29T04:19:15+08:00 → failed · evidence `evidence\SIT\FLOW\qt-supplier-finalization\01_QT-016\2026-12-29_041909_hadishafiq-w1`
- info: Quotation/Tender QT260000000005167 is successfully saved.
- info: Desk Officer recommendation for Quotation/Tender QT260000000005167 has been submitted successfully.
- info: Quotation/Tender QT260000000005167 has been successfully saved.
- info: Quotation/Tender QT260000000005167 is successfully submitted.
- info: Meeting details and Authorized Authority for Quotation/Tender QT260000000005167 has been submitted successfully.
- info: Supplier Finalization QT260000000005167 is successfully saved.
- info: Supplier Finalization QT260000000005167 is successfully finalized and submitted.
- info: Supplier Finalization QT260000000005167 is successfully endorsed.

