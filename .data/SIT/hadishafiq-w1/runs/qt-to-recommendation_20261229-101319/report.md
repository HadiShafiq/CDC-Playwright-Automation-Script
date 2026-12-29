# Flow run qt-to-recommendation_20261229-101319

| | |
|---|---|
| Flow | qt-to-recommendation — Quotation / Tender (2 Tier, BPK) to Pending Recommendation |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq-w1 |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-29T10:13:19+08:00 / 2026-12-29T10:20:29+08:00 |
| Documents | QT QT260000000005193 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-001 Create the Quotation / Tender draft (General Information, Save) | VERIFIED | QT_DRAFT | QT QT260000000005193 | Katalon default account of the step |   |
| 2 | QT-002 Complete the QT tabs and Submit | VERIFIED | QT_SUBMITTED |  | officer 520107000001: BPM task "Submit Quotation Tender" of QT260000000005193 is ASSIGNED to 520107000001 (SIT WFTASK) |   |
| 3 | QT-003 Approve the QT and its committee formation | VERIFIED | QT_APPROVED |  | officer 520107000003: BPM task "Approve Committee" of QT260000000005193 is ASSIGNED to 520107000003 (SIT WFTASK) |   |
| 4 | QT-004 Prepare the specification | VERIFIED | SPEC_PREPARED |  | officer 520107000005: BPM task "Finalize Scoring" of QT260000000005193 is ASSIGNED to 520107000005 (SIT WFTASK) |   |
| 5 | QT-005 Every Specification Committee member endorses | VERIFIED | SPEC_ENDORSED |  | officer 520107000006 (QT role user from ngep-runner's SIT presets; BPM did not name a single assignee) |   |
| 6 | QT-006 Specification Committee chair signs off | VERIFIED | SPEC_SIGNED_OFF |  | officer 520107000004: BPM task "SignOff Scoring" of QT260000000005193 is ASSIGNED to 520107000004 (SIT WFTASK) |   |
| 7 | QT-007 Prepare the QT documents and submit | VERIFIED | DOCS_PREPARED |  | officer 520107000001: BPM task "Prepare QT Schedule" of QT260000000005193 is ASSIGNED to 520107000001 (SIT WFTASK) |   |
| 8 | QT-008 BPK approves | not run |  |  |  |   |
| 9 | QT-009 Approve the documents for publication | not run |  |  |  |   |
| 10 | QT-010 Publish the notice | not run |  |  |  |   |
| 11 | QT-011 Suppliers submit proposals; the QT closes | not run |  |  |  |   |
| 12 | QT-012 Opening committee formed and approved | not run |  |  |  |   |
| 13 | QT-013 Opening committee: compliance verification, endorse, sign off | not run |  |  |  |   |
| 14 | QT-014 Technical evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |
| 15 | QT-015 Financial evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |

## Application messages per step

**QT-001** attempt 2026-12-29T10:13:25+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\01_QT-001\2026-12-29_101319_hadishafiq-w1`
- info: Quotation/Tender QT260000000005193 has been successfully saved. Further action needs to be taken through Task List.

**QT-002** attempt 2026-12-29T10:13:47+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\02_QT-002\2026-12-29_101319_hadishafiq-w1`
- info: Quotation/Tender QT260000000005193 has been successfully saved.
- info: Quotation/Tender QT260000000005193 is successfully submitted.

**QT-003** attempt 2026-12-29T10:14:52+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\03_QT-003\2026-12-29_101319_hadishafiq-w1`
- info: Quotation/Tender QT260000000005193 is approved.

**QT-004** attempt 2026-12-29T10:15:11+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\04_QT-004\2026-12-29_101319_hadishafiq-w1`
- info: Specification Details for QT260000000005193 is successfully saved.
- info: Template Specification is successfully saved.
- info: Scores is successfully saved.
- info: Specification Details for QT260000000005193 is successfully saved.
- info: Specification, Checklist and Scoring For QT260000000005193 is successfully submitted.

**QT-005** attempt 2026-12-29T10:18:06+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\05_QT-005\2026-12-29_101319_hadishafiq-w1`
- info: Specification, Checklist and Scoring For QT260000000005193 is successfully endorsed.

**QT-006** attempt 2026-12-29T10:19:05+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\06_QT-006\2026-12-29_101319_hadishafiq-w1`
- info: Specification, Checklist and Scoring For QT260000000005193 is successfully signed off.

**QT-007** attempt 2026-12-29T10:19:32+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\07_QT-007\2026-12-29_101319_hadishafiq-w1`
- info: Quotation/Tender QT260000000005193 has been successfully saved.
- info: Quotation/Tender QT260000000005193 is successfully submitted.

