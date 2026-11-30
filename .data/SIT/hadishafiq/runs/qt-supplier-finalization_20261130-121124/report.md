# Flow run qt-supplier-finalization_20261130-121124

| | |
|---|---|
| Flow | qt-supplier-finalization — QT at Pending Recommendation (60023) to Supplier Finalization signed off (SF 62213) |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-11-30T12:11:24+08:00 / 2026-11-30T12:13:14+08:00 |
| Documents | QT QT260000000004618 |

**Waiting for:** QT-016 failed in an earlier attempt (UNKNOWN (low): no rule matched; read the error, screenshot and trace). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-supplier-finalization_20261130-121124 --step QT-016

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-016 Supplier Finalization: consolidate report, FC meeting, finalize, endorse, sign off | FAILED |  |  | Katalon default account of the step | UNKNOWN (low): no rule matched; read the error, screenshot and trace <br>Evaluation task "MOF Finalization" is not mapped yet |

## Application messages per step

**QT-016** attempt 2026-11-30T12:11:31+08:00 → failed · evidence `evidence\SIT\FLOW\qt-supplier-finalization\01_QT-016\2026-11-30_121125`
- info: Quotation/Tender QT260000000004618 is successfully saved.
- info: Desk Officer recommendation for Quotation/Tender QT260000000004618 has been submitted successfully.

