# Flow run qt-supplier-finalization_20261229-093944

| | |
|---|---|
| Flow | qt-supplier-finalization — QT at Pending Recommendation (60023) to Supplier Finalization signed off (SF 62213) |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq-w1 |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-29T09:39:44+08:00 / 2026-12-29T09:47:29+08:00 |
| Documents | QT QT260000000005189 |

**Waiting for:** QT-016 failed in an earlier attempt (LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT)). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-supplier-finalization_20261229-093944 --step QT-016

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-016 Supplier Finalization: consolidate report, FC meeting, finalize, endorse, sign off | FAILED |  |  | Katalon default account of the step | LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT) <br>locator.waitFor: Timeout 20000ms exceeded. |

## Application messages per step

**QT-016** attempt 2026-12-29T09:39:51+08:00 → failed · evidence `evidence\SIT\FLOW\qt-supplier-finalization\01_QT-016\2026-12-29_093944_hadishafiq-w1`
- info: Quotation/Tender QT260000000005189 is successfully saved.
- info: Desk Officer recommendation for Quotation/Tender QT260000000005189 has been submitted successfully.
- info: Quotation/Tender QT260000000005189 has been successfully saved.
- info: Quotation/Tender QT260000000005189 is successfully submitted.
- info: Meeting details and Authorized Authority for Quotation/Tender QT260000000005189 has been submitted successfully.
- info: Supplier Finalization QT260000000005189 is successfully saved.

