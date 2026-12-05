# Flow run qt-to-recommendation_20261204-113253

| | |
|---|---|
| Flow | qt-to-recommendation — Quotation / Tender (2 Tier, BPK) to Pending Recommendation |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-04T11:32:53+08:00 / 2026-12-04T12:12:11+08:00 |
| Documents | QT QT260000000004686 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-001 Create the Quotation / Tender draft (General Information, Save) | not run |  |  |  |   |
| 2 | QT-002 Complete the QT tabs and Submit | not run |  |  |  |   |
| 3 | QT-003 Approve the QT and its committee formation | not run |  |  |  |   |
| 4 | QT-004 Prepare the specification | VERIFIED | SPEC_PREPARED |  | officer 250101010005: BPM task "Finalize Scoring" of QT260000000004686 is ASSIGNED to 250101010005 (SIT WFTASK) |   |
| 5 | QT-005 Every Specification Committee member endorses | VERIFIED | SPEC_ENDORSED |  | officer 250101010006 (QT role user from ngep-runner's SIT presets; BPM did not name a single assignee) |   |
| 6 | QT-006 Specification Committee chair signs off | VERIFIED | SPEC_SIGNED_OFF |  | officer 250101010004: BPM task "SignOff Scoring" of QT260000000004686 is ASSIGNED to 250101010004 (SIT WFTASK) |   |
| 7 | QT-007 Prepare the QT documents and submit | VERIFIED | DOCS_PREPARED |  | officer 250101010001: BPM task "Prepare QT Schedule" of QT260000000004686 is ASSIGNED to 250101010001 (SIT WFTASK) |   |
| 8 | QT-008 BPK approves | VERIFIED | BPK_APPROVED |  | officer 800912129080 (QT role user from ngep-runner's SIT presets; BPM did not name a single assignee) |   |
| 9 | QT-009 Approve the documents for publication | VERIFIED | PUBLICATION_APPROVED |  | officer 250101010013: BPM task "Approve Publication" of QT260000000004686 is ASSIGNED to 250101010013 (SIT WFTASK) |   |
| 10 | QT-010 Publish the notice | VERIFIED | NOTICE_PUBLISHED |  | Katalon default account of the step |   |
| 11 | QT-011 Suppliers submit proposals; the QT closes | VERIFIED | QT_CLOSED |  | Katalon default account of the step |   |
| 12 | QT-012 Opening committee formed and approved | VERIFIED | OC_FORMED |  | Katalon default account of the step |   |
| 13 | QT-013 Opening committee: compliance verification, endorse, sign off | VERIFIED | OC_COMPLETED |  | Katalon default account of the step |   |
| 14 | QT-014 Technical evaluation committee: evaluate, endorse, sign off | VERIFIED | TEC_COMPLETED |  | Katalon default account of the step |   |
| 15 | QT-015 Financial evaluation committee: evaluate, endorse, sign off | VERIFIED (2 attempts) | PENDING_RECOMMENDATION |  | Katalon default account of the step |   |

## Application messages per step

**QT-004** attempt 2026-12-04T11:33:02+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\04_QT-004\2026-12-04_113253`
- info: Specification Details for QT260000000004686 is successfully saved.
- info: Template Specification is successfully saved.
- info: Scores is successfully saved.
- info: Specification Details for QT260000000004686 is successfully saved.
- info: Specification, Checklist and Scoring For QT260000000004686 is successfully submitted.

**QT-005** attempt 2026-12-04T11:36:10+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\05_QT-005\2026-12-04_113253`
- info: Specification, Checklist and Scoring For QT260000000004686 is successfully endorsed.

**QT-006** attempt 2026-12-04T11:37:09+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\06_QT-006\2026-12-04_113253`
- info: Specification, Checklist and Scoring For QT260000000004686 is successfully signed off.

**QT-007** attempt 2026-12-04T11:37:41+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\07_QT-007\2026-12-04_113253`
- info: Quotation/Tender QT260000000004686 has been successfully saved.
- info: Quotation/Tender QT260000000004686 is successfully submitted.

**QT-008** attempt 2026-12-04T11:39:26+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\08_QT-008\2026-12-04_113253`
- info: Quotation/Tender QT260000000004686 is successfully submitted.

**QT-009** attempt 2026-12-04T11:40:00+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\09_QT-009\2026-12-04_113253`
- info: Publication notice for Quotation/Tender QT260000000004686 has successfully approved.

**QT-010** attempt 2026-12-04T11:40:29+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\10_QT-010\2026-12-04_113253`
- info: QT260000000004686 Publishing Started. Please wait a while for QT publishing.

**QT-011** attempt 2026-12-04T11:40:58+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\11_QT-011\2026-12-04_113253`
- info: The file was uploaded successfully.
- info: Proposal No. PN260000000008311 is successfully submitted.
- info: The file was uploaded successfully.
- info: Proposal No. PN260000000008312 is successfully submitted.
- info: QT260000000004686 Closing Started. Please wait a while for QT closing.

**QT-012** attempt 2026-12-04T11:46:40+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\12_QT-012\2026-12-04_113253`
- info: Quotation/Tender QT260000000004686 is successfully submitted.
- info: Quotation/Tender QT260000000004686 is approved.

**QT-013** attempt 2026-12-04T11:52:29+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\13_QT-013\2026-12-04_113253`
- info: Confirmation committee member and meeting schedule for QT260000000004686 is successfully submitted.
- info: Proposal Evaluation QT260000000004686 is successfully saved.
- info: Proposal Evaluation Compliance is successfully saved.
- info: Proposal Evaluation for QT260000000004686 is submitted successfully.
- info: Proposal Evaluation for QT260000000004686 is successfully endorsed.
- info: Proposal Evaluation for QT260000000004686 is successfully signed off.

**QT-014** attempt 2026-12-04T11:54:12+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\14_QT-014\2026-12-04_113253`
- info: Quotation/Tender QT260000000004686 is successfully submitted.
- info: Quotation/Tender QT260000000004686 is approved.
- info: Confirmation committee member and meeting schedule for QT260000000004686 is successfully submitted.
- info: Proposal Evaluation QT260000000004686 is successfully saved.
- info: Proposal Evaluation Scores is successfully saved.
- info: Proposal Evaluation for QT260000000004686 is submitted successfully.
- info: Proposal Evaluation for QT260000000004686 is successfully endorsed.
- info: Proposal Evaluation for QT260000000004686 is successfully signed off.

**QT-015** attempt 2026-12-04T12:02:01+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation\15_QT-015\2026-12-04_113253`
- info: Quotation/Tender QT260000000004686 is successfully submitted.
- info: Quotation/Tender QT260000000004686 is approved.

**QT-015** attempt 2026-12-04T12:10:09+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\15_QT-015\2026-12-04_120958`
- info: Confirmation committee member and meeting schedule for QT260000000004686 is successfully submitted.
- info: Proposal Evaluation QT260000000004686 is successfully saved.
- info: Proposal Evaluation for QT260000000004686 is submitted successfully.
- info: Proposal Evaluation for QT260000000004686 is successfully endorsed.
- info: Proposal Evaluation for QT260000000004686 is successfully signed off.

