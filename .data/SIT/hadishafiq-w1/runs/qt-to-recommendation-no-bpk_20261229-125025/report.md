# Flow run qt-to-recommendation-no-bpk_20261229-125025

| | |
|---|---|
| Flow | qt-to-recommendation-no-bpk — Quotation / Tender without BPK to Pending Recommendation |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq-w1 |
| Language | EN |
| CR | - |
| Status | **FAILED** |
| Started / updated | 2026-12-29T12:50:25+08:00 / 2026-12-29T12:53:13+08:00 |
| Documents | QT QT260000000005206 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-001 Create the Quotation / Tender draft (General Information, Save) | not run |  |  |  |   |
| 2 | QT-002 Complete the QT tabs and Submit | FAILED (2 attempts) |  |  | officer 520107000001: BPM task "Submit Quotation Tender" of QT260000000005206 is ASSIGNED to 520107000001 (SIT WFTASK) | APPLICATION_VALIDATION (medium): the application showed ERR-760457: Contract Type is mandatory. (ERR-760457) <br>Submit rejected: Contract Type is mandatory. (ERR-760457) |
| 3 | QT-003 Approve the QT and its committee formation | not run |  |  |  |   |
| 4 | QT-004 Prepare the specification | not run |  |  |  |   |
| 5 | QT-005 Every Specification Committee member endorses | not run |  |  |  |   |
| 6 | QT-006 Specification Committee chair signs off | not run |  |  |  |   |
| 7 | QT-107 Prepare the QT documents and submit (no BPK needed) | not run |  |  |  |   |
| 8 | QT-009 Approve the documents for publication | not run |  |  |  |   |
| 9 | QT-010 Publish the notice | not run |  |  |  |   |
| 10 | QT-011 Suppliers submit proposals; the QT closes | not run |  |  |  |   |
| 11 | QT-012 Opening committee formed and approved | not run |  |  |  |   |
| 12 | QT-013 Opening committee: compliance verification, endorse, sign off | not run |  |  |  |   |
| 13 | QT-014 Technical evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |
| 14 | QT-015 Financial evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |

## Application messages per step

**QT-002** attempt 2026-12-29T12:50:30+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\02_QT-002\2026-12-29_125026_hadishafiq-w1`
- info: Quotation/Tender QT260000000005206 has been successfully saved.
- error: Contract Type is mandatory. (ERR-760457)

**QT-002** attempt 2026-12-29T12:52:40+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\02_QT-002\2026-12-29_125232_hadishafiq-w1`
- info: Quotation/Tender QT260000000005206 has been successfully saved.
- error: Contract Type is mandatory. (ERR-760457)

