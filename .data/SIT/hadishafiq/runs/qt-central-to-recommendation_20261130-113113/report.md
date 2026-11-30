# Flow run qt-central-to-recommendation_20261130-113113

| | |
|---|---|
| Flow | qt-central-to-recommendation — Central-contract QT from draft to recommendation (60023) |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-11-30T11:31:13+08:00 / 2026-11-30T12:09:48+08:00 |
| Documents | QT QT260000000004618 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-001C Create the Quotation / Tender draft for a CENTRAL contract (contract type Central, Save) | VERIFIED | QT_DRAFT | QT QT260000000004618 | Katalon default account of the step |   |
| 2 | QT-002 Complete the QT tabs and Submit | VERIFIED | QT_SUBMITTED |  | officer 881204115188: BPM task "Submit Quotation Tender" of QT260000000004618 is ASSIGNED to 881204115188 (SIT WFTASK) |   |
| 3 | QT-003 Approve the QT and its committee formation | VERIFIED | QT_APPROVED |  | officer 580401035583: BPM task "Approve Committee" of QT260000000004618 is ASSIGNED to 580401035583 (SIT WFTASK) |   |
| 4 | QT-004 Prepare the specification | VERIFIED | SPEC_PREPARED |  | officer 810626015517: BPM task "Finalize Scoring" of QT260000000004618 is ASSIGNED to 810626015517 (SIT WFTASK) |   |
| 5 | QT-005 Every Specification Committee member endorses | VERIFIED | SPEC_ENDORSED |  | officer 770614135921 (QT role user from ngep-runner's SIT presets; BPM did not name a single assignee) |   |
| 6 | QT-006 Specification Committee chair signs off | VERIFIED | SPEC_SIGNED_OFF |  | officer 711105085487: BPM task "SignOff Scoring" of QT260000000004618 is ASSIGNED to 711105085487 (SIT WFTASK) |   |
| 7 | QT-007 Prepare the QT documents and submit | VERIFIED | DOCS_PREPARED |  | officer 881204115188: BPM task "Prepare QT Schedule" of QT260000000004618 is ASSIGNED to 881204115188 (SIT WFTASK) |   |
| 8 | QT-008 BPK approves | VERIFIED | BPK_APPROVED |  | officer 800912129080 (QT role user from ngep-runner's SIT presets; BPM did not name a single assignee) |   |
| 9 | QT-009 Approve the documents for publication | VERIFIED | PUBLICATION_APPROVED |  | officer 580401035583: BPM task "Approve Publication" of QT260000000004618 is ASSIGNED to 580401035583 (SIT WFTASK) |   |
| 10 | QT-010 Publish the notice | VERIFIED | NOTICE_PUBLISHED |  | Katalon default account of the step |   |
| 11 | QT-011 Suppliers submit proposals; the QT closes | VERIFIED | QT_CLOSED |  | Katalon default account of the step |   |
| 12 | QT-012 Opening committee formed and approved | VERIFIED | OC_FORMED |  | Katalon default account of the step |   |
| 13 | QT-013 Opening committee: compliance verification, endorse, sign off | VERIFIED | OC_COMPLETED |  | Katalon default account of the step |   |
| 14 | QT-014 Technical evaluation committee: evaluate, endorse, sign off | VERIFIED | TEC_COMPLETED |  | Katalon default account of the step |   |
| 15 | QT-015 Financial evaluation committee: evaluate, endorse, sign off | VERIFIED | PENDING_RECOMMENDATION |  | Katalon default account of the step |   |

## Application messages per step

**QT-001C** attempt 2026-11-30T11:31:24+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-to-recommendation\01_QT-001C\2026-11-30_113114`
- info: Quotation/Tender QT260000000004618 has been successfully saved. Further action needs to be taken through Task List.

**QT-002** attempt 2026-11-30T11:32:05+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-to-recommendation\02_QT-002\2026-11-30_113114`
- info: Quotation/Tender QT260000000004618 has been successfully saved.
- info: Quotation/Tender QT260000000004618 is successfully submitted.

**QT-003** attempt 2026-11-30T11:33:05+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-to-recommendation\03_QT-003\2026-11-30_113114`
- info: Quotation/Tender QT260000000004618 is approved.

**QT-004** attempt 2026-11-30T11:33:30+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-to-recommendation\04_QT-004\2026-11-30_113114`
- info: Specification Details for QT260000000004618 is successfully saved.
- info: Template Specification is successfully saved.
- info: Scores is successfully saved.
- info: Specification Details for QT260000000004618 is successfully saved.
- info: Specification, Checklist and Scoring For QT260000000004618 is successfully submitted.

**QT-005** attempt 2026-11-30T11:36:16+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-to-recommendation\05_QT-005\2026-11-30_113114`
- info: Specification, Checklist and Scoring For QT260000000004618 is successfully endorsed.

**QT-006** attempt 2026-11-30T11:37:02+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-to-recommendation\06_QT-006\2026-11-30_113114`
- info: Specification, Checklist and Scoring For QT260000000004618 is successfully signed off.

**QT-007** attempt 2026-11-30T11:37:28+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-to-recommendation\07_QT-007\2026-11-30_113114`
- info: Quotation/Tender QT260000000004618 has been successfully saved.
- info: Quotation/Tender QT260000000004618 is successfully submitted.

**QT-008** attempt 2026-11-30T11:39:16+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-to-recommendation\08_QT-008\2026-11-30_113114`
- info: Quotation/Tender QT260000000004618 is successfully submitted.

**QT-009** attempt 2026-11-30T11:39:39+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-to-recommendation\09_QT-009\2026-11-30_113114`
- info: Publication notice for Quotation/Tender QT260000000004618 has successfully approved.

**QT-010** attempt 2026-11-30T11:40:14+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-to-recommendation\10_QT-010\2026-11-30_113114`
- info: QT260000000004618 Publishing Started. Please wait a while for QT publishing.

**QT-011** attempt 2026-11-30T11:40:41+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-to-recommendation\11_QT-011\2026-11-30_113114`
- info: The file was uploaded successfully.
- info: Proposal No. PN260000000008268 is successfully submitted.
- info: The file was uploaded successfully.
- info: Proposal No. PN260000000008269 is successfully submitted.
- info: QT260000000004618 Closing Started. Please wait a while for QT closing.

**QT-012** attempt 2026-11-30T11:46:21+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-to-recommendation\12_QT-012\2026-11-30_113114`
- info: Quotation/Tender QT260000000004618 is successfully submitted.
- info: Quotation/Tender QT260000000004618 is approved.

**QT-013** attempt 2026-11-30T11:52:08+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-to-recommendation\13_QT-013\2026-11-30_113114`
- info: Confirmation committee member and meeting schedule for QT260000000004618 is successfully submitted.
- info: Proposal Evaluation QT260000000004618 is successfully saved.
- info: Proposal Evaluation Compliance is successfully saved.
- info: Proposal Evaluation for QT260000000004618 is submitted successfully.
- info: Proposal Evaluation for QT260000000004618 is successfully endorsed.
- info: Proposal Evaluation for QT260000000004618 is successfully signed off.

**QT-014** attempt 2026-11-30T11:53:58+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-to-recommendation\14_QT-014\2026-11-30_113114`
- info: Quotation/Tender QT260000000004618 is successfully submitted.
- info: Quotation/Tender QT260000000004618 is approved.
- info: Confirmation committee member and meeting schedule for QT260000000004618 is successfully submitted.
- info: Proposal Evaluation QT260000000004618 is successfully saved.
- info: Proposal Evaluation Scores is successfully saved.
- info: Proposal Evaluation for QT260000000004618 is submitted successfully.
- info: Proposal Evaluation for QT260000000004618 is successfully endorsed.
- info: Proposal Evaluation for QT260000000004618 is successfully signed off.

**QT-015** attempt 2026-11-30T12:02:10+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-to-recommendation\15_QT-015\2026-11-30_113114`
- info: Quotation/Tender QT260000000004618 is successfully submitted.
- info: Quotation/Tender QT260000000004618 is approved.
- info: Confirmation committee member and meeting schedule for QT260000000004618 is successfully submitted.
- info: Proposal Evaluation QT260000000004618 is successfully saved.
- info: Proposal Evaluation for QT260000000004618 is submitted successfully.
- info: Proposal Evaluation for QT260000000004618 is successfully endorsed.
- info: Proposal Evaluation for QT260000000004618 is successfully signed off.

