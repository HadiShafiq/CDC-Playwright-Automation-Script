# Flow run qt-supplier-finalization_20261228-153054

| | |
|---|---|
| Flow | qt-supplier-finalization — QT at Pending Recommendation (60023) to Supplier Finalization signed off (SF 62213) |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq-w2 |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-28T15:30:54+08:00 / 2026-12-28T15:34:55+08:00 |
| Documents | QT QT260000000005083 |

**Waiting for:** QT-016 failed in an earlier attempt (APPLICATION_VALIDATION (medium): the application showed ERR-760280: At least 1 member to represent JKR have to attend committee meeting (ERR-760280)). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-supplier-finalization_20261228-153054 --step QT-016

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-016 Supplier Finalization: consolidate report, FC meeting, finalize, endorse, sign off | FAILED |  |  | Katalon default account of the step | APPLICATION_VALIDATION (medium): the application showed ERR-760280: At least 1 member to represent JKR have to attend committee meeting (ERR-760280) <br>Finalize FC Selection submit: At least 1 member to represent JKR have to attend committee meeting (ERR-760280) |

## Application messages per step

**QT-016** attempt 2026-12-28T15:30:59+08:00 → failed · evidence `evidence\SIT\FLOW\qt-supplier-finalization\01_QT-016\2026-12-28_153054_hadishafiq-w2`
- info: Quotation/Tender QT260000000005083 is successfully saved.
- info: Desk Officer recommendation for Quotation/Tender QT260000000005083 has been submitted successfully.
- info: Quotation/Tender QT260000000005083 has been successfully saved.
- info: Quotation/Tender QT260000000005083 is successfully submitted.
- info: Meeting details and Authorized Authority for Quotation/Tender QT260000000005083 has been submitted successfully.
- info: Supplier Finalization QT260000000005083 is successfully saved.
- error: At least 1 member to represent JKR have to attend committee meeting (ERR-760280)

