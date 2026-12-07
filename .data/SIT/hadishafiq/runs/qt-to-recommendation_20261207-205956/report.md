# Flow run qt-to-recommendation_20261207-205956

| | |
|---|---|
| Flow | qt-to-recommendation — Quotation / Tender (2 Tier, BPK) to Pending Recommendation |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **FAILED** |
| Started / updated | 2026-12-07T20:59:56+08:00 / 2026-12-07T21:03:36+08:00 |
| Documents | QT QT260000000004735 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-001 Create the Quotation / Tender draft (General Information, Save) | not run |  |  |  |   |
| 2 | QT-002 Complete the QT tabs and Submit | FAILED (2 attempts) |  |  | officer 511205010001: BPM task "Submit Quotation Tender" of QT260000000004735 is ASSIGNED to 511205010001 (SIT WFTASK) | ENVIRONMENT (medium): SIT server error ERR-000001 ("Error encountered processing your last request! Please try again later or contact our help desk. (ERR-000001)"): retry later; a defect candidate if it repeats on the same document <br>Tab "Supplier Qualification Criteria" did not open: Error encountered processing your last request! Please try again later or contact our help desk. (ERR-000001) |
| 3 | QT-003 Approve the QT and its committee formation | not run |  |  |  |   |
| 4 | QT-004 Prepare the specification | not run |  |  |  |   |
| 5 | QT-005 Every Specification Committee member endorses | not run |  |  |  |   |
| 6 | QT-006 Specification Committee chair signs off | not run |  |  |  |   |
| 7 | QT-007 Prepare the QT documents and submit | not run |  |  |  |   |
| 8 | QT-008 BPK approves | not run |  |  |  |   |
| 9 | QT-009 Approve the documents for publication | not run |  |  |  |   |
| 10 | QT-010 Publish the notice | not run |  |  |  |   |
| 11 | QT-011 Suppliers submit proposals; the QT closes | not run |  |  |  |   |
| 12 | QT-012 Opening committee formed and approved | not run |  |  |  |   |
| 13 | QT-013 Opening committee: compliance verification, endorse, sign off | not run |  |  |  |   |
| 14 | QT-014 Technical evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |
| 15 | QT-015 Financial evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |

## Application messages per step

**QT-002** attempt 2026-12-07T21:00:13+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation\02_QT-002\2026-12-07_205958`
- error: Error encountered processing your last request! Please try again later or contact our help desk. (ERR-000001)

**QT-002** attempt 2026-12-07T21:02:29+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation\02_QT-002\2026-12-07_210217`
- error: Error encountered processing your last request! Please try again later or contact our help desk. (ERR-000001)

