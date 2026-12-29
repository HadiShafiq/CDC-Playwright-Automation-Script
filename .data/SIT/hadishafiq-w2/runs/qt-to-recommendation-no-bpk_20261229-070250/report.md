# Flow run qt-to-recommendation-no-bpk_20261229-070250

| | |
|---|---|
| Flow | qt-to-recommendation-no-bpk — Quotation / Tender without BPK to Pending Recommendation |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq-w2 |
| Language | EN |
| CR | - |
| Status | **FAILED** |
| Started / updated | 2026-12-29T07:02:50+08:00 / 2026-12-29T07:05:34+08:00 |
| Documents | QT QT260000000005176 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-001 Create the Quotation / Tender draft (General Information, Save) | not run |  |  |  |   |
| 2 | QT-002 Complete the QT tabs and Submit | not run |  |  |  |   |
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
| 14 | QT-015 Financial evaluation committee: evaluate, endorse, sign off | FAILED (2 attempts) |  |  | Katalon default account of the step | APPLICATION_VALIDATION (medium): the application showed ERR-100058: Report server is currently down. Please try again. (ERR-100058) <br>Report server is currently down. Please try again. (ERR-100058) |

## Application messages per step

**QT-015** attempt 2026-12-29T07:02:56+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\14_QT-015\2026-12-29_070250_hadishafiq-w2`
- info: Confirmation committee member and meeting schedule for QT260000000005176 is successfully submitted.
- info: Proposal Evaluation QT260000000005176 is successfully saved.
- info: Proposal Evaluation Compliance is successfully saved.
- info: Proposal Evaluation Scores is successfully saved.
- error: Report server is currently down. Please try again. (ERR-100058)

**QT-015** attempt 2026-12-29T07:05:04+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\14_QT-015\2026-12-29_070457_hadishafiq-w2`
- info: Proposal Evaluation QT260000000005176 is successfully saved.
- error: Report server is currently down. Please try again. (ERR-100058)

