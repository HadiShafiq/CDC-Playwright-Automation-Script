# Flow run qt-wip-60206_20261223-145752

| | |
|---|---|
| Flow | qt-wip-60206 — WIP: stop at CMT 60206 Pending Finalization Committee Formation |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq-w1 |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-23T14:57:52+08:00 / 2026-12-23T15:04:03+08:00 |
| Documents | QT QT260000000005051 |

**Waiting for:** QT-WIP-60206 failed in an earlier attempt (UNKNOWN (low): no rule matched; read the error, screenshot and trace). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-wip-60206_20261223-145752 --step QT-WIP-60206

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-WIP-60206 Stop at Pending Finalization Committee Formation | FAILED |  |  | Katalon default account of the step | UNKNOWN (low): no rule matched; read the error, screenshot and trace <br>sit-db: query failed: ERROR: ORA-12571: TNS:packet writer failure |

## Application messages per step

**QT-WIP-60206** attempt 2026-12-23T14:58:00+08:00 → failed · evidence `evidence\SIT\FLOW\qt-wip-60206\01_QT-WIP-60206\2026-12-23_145753_hadishafiq-w1`
- info: Quotation/Tender QT260000000005051 has been successfully saved.
- info: Quotation/Tender QT260000000005051 is successfully submitted.
- info: Meeting details and Authorized Authority for Quotation/Tender QT260000000005051 has been submitted successfully.
- info: Supplier Finalization QT260000000005051 is successfully saved.
- info: Supplier Finalization QT260000000005051 is successfully finalized and submitted.
- info: Supplier Finalization QT260000000005051 is successfully endorsed.
- info: Supplier Finalization QT260000000005051 is successfully signed off.

