# Flow run qt-to-recommendation_20261207-132022

| | |
|---|---|
| Flow | qt-to-recommendation — Quotation / Tender (2 Tier, BPK) to Pending Recommendation |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-07T13:20:22+08:00 / 2026-12-07T13:40:27+08:00 |
| Documents | QT QT260000000004715 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-001 Create the Quotation / Tender draft (General Information, Save) | VERIFIED | QT_DRAFT | QT QT260000000004715 | Katalon default account of the step |   |
| 2 | QT-002 Complete the QT tabs and Submit | VERIFIED | QT_SUBMITTED |  | officer 881204115188: BPM task "Submit Quotation Tender" of QT260000000004715 is ASSIGNED to 881204115188 (SIT WFTASK) |   |
| 3 | QT-003 Approve the QT and its committee formation | VERIFIED | QT_APPROVED |  | officer 580401035583: BPM task "Approve Committee" of QT260000000004715 is ASSIGNED to 580401035583 (SIT WFTASK) |   |
| 4 | QT-004 Prepare the specification | VERIFIED | SPEC_PREPARED |  | officer 810626015517: BPM task "Finalize Scoring" of QT260000000004715 is ASSIGNED to 810626015517 (SIT WFTASK) |   |
| 5 | QT-005 Every Specification Committee member endorses | VERIFIED | SPEC_ENDORSED |  | officer 770614135921 (QT role user from ngep-runner's SIT presets; BPM did not name a single assignee) |   |
| 6 | QT-006 Specification Committee chair signs off | VERIFIED | SPEC_SIGNED_OFF |  | officer 711105085487: BPM task "SignOff Scoring" of QT260000000004715 is ASSIGNED to 711105085487 (SIT WFTASK) |   |
| 7 | QT-007 Prepare the QT documents and submit | VERIFIED | DOCS_PREPARED |  | officer 881204115188: BPM task "Prepare QT Schedule" of QT260000000004715 is ASSIGNED to 881204115188 (SIT WFTASK) |   |
| 8 | QT-008 BPK approves | VERIFIED | BPK_APPROVED |  | officer 800912129080 (QT role user from ngep-runner's SIT presets; BPM did not name a single assignee) |   |
| 9 | QT-009 Approve the documents for publication | VERIFIED | PUBLICATION_APPROVED |  | officer 580401035583: BPM task "Approve Publication" of QT260000000004715 is ASSIGNED to 580401035583 (SIT WFTASK) |   |
| 10 | QT-010 Publish the notice | VERIFIED | NOTICE_PUBLISHED |  | Katalon default account of the step |   |
| 11 | QT-011 Suppliers submit proposals; the QT closes | VERIFIED | QT_CLOSED |  | Katalon default account of the step |   |
| 12 | QT-012 Opening committee formed and approved | VERIFIED | OC_FORMED |  | Katalon default account of the step |   |
| 13 | QT-013 Opening committee: compliance verification, endorse, sign off | not run |  |  |  |   |
| 14 | QT-014 Technical evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |
| 15 | QT-015 Financial evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |

## Application messages per step

**QT-001** attempt 2026-12-07T13:20:27+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\01_QT-001\2026-12-07_132022`
- info: Quotation/Tender QT260000000004715 has been successfully saved. Further action needs to be taken through Task List.

**QT-002** attempt 2026-12-07T13:20:49+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\02_QT-002\2026-12-07_132022`
- info: Quotation/Tender QT260000000004715 has been successfully saved.
- info: Quotation/Tender QT260000000004715 is successfully submitted.

**QT-003** attempt 2026-12-07T13:21:52+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\03_QT-003\2026-12-07_132022`
- info: Quotation/Tender QT260000000004715 is approved.

**QT-004** attempt 2026-12-07T13:22:20+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\04_QT-004\2026-12-07_132022`
- info: Specification Details for QT260000000004715 is successfully saved.
- info: Template Specification is successfully saved.
- info: Scores is successfully saved.
- info: Specification Details for QT260000000004715 is successfully saved.
- info: Specification, Checklist and Scoring For QT260000000004715 is successfully submitted.

**QT-005** attempt 2026-12-07T13:25:19+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\05_QT-005\2026-12-07_132022`
- info: Specification, Checklist and Scoring For QT260000000004715 is successfully endorsed.

**QT-006** attempt 2026-12-07T13:26:10+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\06_QT-006\2026-12-07_132022`
- info: Specification, Checklist and Scoring For QT260000000004715 is successfully signed off.

**QT-007** attempt 2026-12-07T13:26:35+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\07_QT-007\2026-12-07_132022`
- info: Quotation/Tender QT260000000004715 has been successfully saved.
- info: Quotation/Tender QT260000000004715 is successfully submitted.

**QT-008** attempt 2026-12-07T13:28:15+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\08_QT-008\2026-12-07_132022`
- info: Quotation/Tender QT260000000004715 is successfully submitted.

**QT-009** attempt 2026-12-07T13:28:38+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\09_QT-009\2026-12-07_132022`
- info: Publication notice for Quotation/Tender QT260000000004715 has successfully approved.

**QT-010** attempt 2026-12-07T13:28:58+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\10_QT-010\2026-12-07_132022`
- info: QT260000000004715 Publishing Started. Please wait a while for QT publishing.

**QT-011** attempt 2026-12-07T13:29:12+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\11_QT-011\2026-12-07_132022`
- info: The file was uploaded successfully.
- info: Proposal No. PN260000000008376 is successfully submitted.
- info: The file was uploaded successfully.
- info: Proposal No. PN260000000008377 is successfully submitted.
- info: QT260000000004715 Closing Started. Please wait a while for QT closing.

**QT-012** attempt 2026-12-07T13:34:48+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\12_QT-012\2026-12-07_132022`
- info: Quotation/Tender QT260000000004715 is successfully submitted.
- info: Quotation/Tender QT260000000004715 is approved.

