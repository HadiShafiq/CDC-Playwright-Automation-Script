# Flow run qt-to-recommendation_20261206-171333

| | |
|---|---|
| Flow | qt-to-recommendation — Quotation / Tender (2 Tier, BPK) to Pending Recommendation |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **FAILED** |
| Started / updated | 2026-12-06T17:13:33+08:00 / 2026-12-06T17:25:48+08:00 |
| Documents | QT QT260000000004708 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-001 Create the Quotation / Tender draft (General Information, Save) | VERIFIED | QT_DRAFT | QT QT260000000004708 | Katalon default account of the step |   |
| 2 | QT-002 Complete the QT tabs and Submit | VERIFIED | QT_SUBMITTED |  | officer 511205010001: BPM task "Submit Quotation Tender" of QT260000000004708 is ASSIGNED to 511205010001 (SIT WFTASK) |   |
| 3 | QT-003 Approve the QT and its committee formation | VERIFIED | QT_APPROVED |  | officer 511205010003: BPM task "Approve Committee" of QT260000000004708 is ASSIGNED to 511205010003 (SIT WFTASK) |   |
| 4 | QT-004 Prepare the specification | VERIFIED (2 attempts) | SPEC_PREPARED |  | officer 511205010005: BPM task "Finalize Scoring" of QT260000000004708 is ASSIGNED to 511205010005 (SIT WFTASK) |   |
| 5 | QT-005 Every Specification Committee member endorses | VERIFIED | SPEC_ENDORSED |  | officer 511205010006 (QT role user from ngep-runner's SIT presets; BPM did not name a single assignee) |   |
| 6 | QT-006 Specification Committee chair signs off | VERIFIED | SPEC_SIGNED_OFF |  | officer 511205010004: BPM task "SignOff Scoring" of QT260000000004708 is ASSIGNED to 511205010004 (SIT WFTASK) |   |
| 7 | QT-007 Prepare the QT documents and submit | FAILED |  |  | officer 511205010001: BPM task "Prepare QT Schedule" of QT260000000004708 is ASSIGNED to 511205010001 (SIT WFTASK) | BUSINESS_ASSERTION (high): the step finished but the SIT database status is not the expected one <br>Expected outcome not in the database for QT-007: QT260000000004708 is at 60005 Pending Document Approval for Publication, expected 60030 Pending BPK Approval (DOCS_PREPARED) |
| 8 | QT-008 BPK approves | not run |  |  |  |   |
| 9 | QT-009 Approve the documents for publication | not run |  |  |  |   |
| 10 | QT-010 Publish the notice | not run |  |  |  |   |
| 11 | QT-011 Suppliers submit proposals; the QT closes | not run |  |  |  |   |
| 12 | QT-012 Opening committee formed and approved | not run |  |  |  |   |
| 13 | QT-013 Opening committee: compliance verification, endorse, sign off | not run |  |  |  |   |
| 14 | QT-014 Technical evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |
| 15 | QT-015 Financial evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |

## Application messages per step

**QT-001** attempt 2026-12-06T17:13:36+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\01_QT-001\2026-12-06_171333`
- info: Quotation/Tender QT260000000004708 has been successfully saved. Further action needs to be taken through Task List.

**QT-002** attempt 2026-12-06T17:14:04+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\02_QT-002\2026-12-06_171333`
- info: Quotation/Tender QT260000000004708 has been successfully saved.
- info: Quotation/Tender QT260000000004708 is successfully submitted.

**QT-003** attempt 2026-12-06T17:15:10+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\03_QT-003\2026-12-06_171333`
- info: Quotation/Tender QT260000000004708 is approved.

**QT-004** attempt 2026-12-06T17:15:33+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation\04_QT-004\2026-12-06_171333`
- info: Specification Details for QT260000000004708 is successfully saved.
- info: Template Specification is successfully saved.
- info: Scores is successfully saved.
- info: Specification Details for QT260000000004708 is successfully saved.
- error: Error encountered processing your last request! Workflow exception. (ERR-BPM-10030)

**QT-004** attempt 2026-12-06T17:19:42+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\04_QT-004\2026-12-06_171933`
- info: Specification Details for QT260000000004708 is successfully saved.
- info: Scores is successfully saved.
- info: Specification Details for QT260000000004708 is successfully saved.
- info: Specification, Checklist and Scoring For QT260000000004708 is successfully submitted.

**QT-005** attempt 2026-12-06T17:21:16+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\05_QT-005\2026-12-06_171933`
- info: Specification, Checklist and Scoring For QT260000000004708 is successfully endorsed.

**QT-006** attempt 2026-12-06T17:22:08+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\06_QT-006\2026-12-06_171933`
- info: Specification, Checklist and Scoring For QT260000000004708 is successfully signed off.

**QT-007** attempt 2026-12-06T17:22:44+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation\07_QT-007\2026-12-06_171933`
- info: Quotation/Tender QT260000000004708 has been successfully saved.
- info: Quotation/Tender QT260000000004708 is successfully submitted.

