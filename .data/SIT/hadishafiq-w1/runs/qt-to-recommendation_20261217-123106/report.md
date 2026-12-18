# Flow run qt-to-recommendation_20261217-123106

| | |
|---|---|
| Flow | qt-to-recommendation — Quotation / Tender (2 Tier, BPK) to Pending Recommendation |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq-w1 |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-17T12:31:06+08:00 / 2026-12-17T12:44:50+08:00 |
| Documents | QT QT260000000004887 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-001 Create the Quotation / Tender draft (General Information, Save) | VERIFIED | QT_DRAFT | QT QT260000000004887 | Katalon default account of the step |   |
| 2 | QT-002 Complete the QT tabs and Submit | VERIFIED | QT_SUBMITTED |  | officer 881204115188: BPM task "Submit Quotation Tender" of QT260000000004887 is ASSIGNED to 881204115188 (SIT WFTASK) |   |
| 3 | QT-003 Approve the QT and its committee formation | VERIFIED | QT_APPROVED |  | officer 580401035583: BPM task "Approve Committee" of QT260000000004887 is ASSIGNED to 580401035583 (SIT WFTASK) |   |
| 4 | QT-004 Prepare the specification | VERIFIED | SPEC_PREPARED |  | officer 810626015517: BPM task "Finalize Scoring" of QT260000000004887 is ASSIGNED to 810626015517 (SIT WFTASK) |   |
| 5 | QT-005 Every Specification Committee member endorses | VERIFIED | SPEC_ENDORSED |  | officer 770614135921 (QT role user from ngep-runner's SIT presets; BPM did not name a single assignee) |   |
| 6 | QT-006 Specification Committee chair signs off | VERIFIED | SPEC_SIGNED_OFF |  | officer 711105085487: BPM task "SignOff Scoring" of QT260000000004887 is ASSIGNED to 711105085487 (SIT WFTASK) |   |
| 7 | QT-007 Prepare the QT documents and submit | VERIFIED (2 attempts) | DOCS_PREPARED |  | officer 881204115188: BPM task "Prepare QT Schedule" of QT260000000004887 is ASSIGNED to 881204115188 (SIT WFTASK) |   |
| 8 | QT-008 BPK approves | not run |  |  |  |   |
| 9 | QT-009 Approve the documents for publication | not run |  |  |  |   |
| 10 | QT-010 Publish the notice | not run |  |  |  |   |
| 11 | QT-011 Suppliers submit proposals; the QT closes | not run |  |  |  |   |
| 12 | QT-012 Opening committee formed and approved | not run |  |  |  |   |
| 13 | QT-013 Opening committee: compliance verification, endorse, sign off | not run |  |  |  |   |
| 14 | QT-014 Technical evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |
| 15 | QT-015 Financial evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |

## Application messages per step

**QT-001** attempt 2026-12-17T12:31:14+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\01_QT-001\2026-12-17_123107_hadishafiq-w1`
- info: Quotation/Tender QT260000000004887 has been successfully saved. Further action needs to be taken through Task List.

**QT-002** attempt 2026-12-17T12:31:50+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\02_QT-002\2026-12-17_123107_hadishafiq-w1`
- info: Quotation/Tender QT260000000004887 has been successfully saved.
- info: Quotation/Tender QT260000000004887 is successfully submitted.

**QT-003** attempt 2026-12-17T12:33:21+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\03_QT-003\2026-12-17_123107_hadishafiq-w1`
- info: Quotation/Tender QT260000000004887 is approved.

**QT-004** attempt 2026-12-17T12:33:53+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\04_QT-004\2026-12-17_123107_hadishafiq-w1`
- info: Specification Details for QT260000000004887 is successfully saved.
- info: Template Specification is successfully saved.
- info: Scores is successfully saved.
- info: Specification Details for QT260000000004887 is successfully saved.
- info: Specification, Checklist and Scoring For QT260000000004887 is successfully submitted.

**QT-005** attempt 2026-12-17T12:37:20+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\05_QT-005\2026-12-17_123107_hadishafiq-w1`
- info: Specification, Checklist and Scoring For QT260000000004887 is successfully endorsed.

**QT-006** attempt 2026-12-17T12:38:26+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\06_QT-006\2026-12-17_123107_hadishafiq-w1`
- info: Specification, Checklist and Scoring For QT260000000004887 is successfully signed off.

**QT-007** attempt 2026-12-17T12:39:13+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation\07_QT-007\2026-12-17_123107_hadishafiq-w1`

**QT-007** attempt 2026-12-17T12:42:30+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\07_QT-007\2026-12-17_124220_hadishafiq-w1`
- info: Quotation/Tender QT260000000004887 has been successfully saved.
- info: Quotation/Tender QT260000000004887 is successfully submitted.

