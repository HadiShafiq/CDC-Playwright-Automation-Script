# Flow run qt-to-recommendation-no-bpk_20261216-220537

| | |
|---|---|
| Flow | qt-to-recommendation-no-bpk — Quotation / Tender without BPK to Pending Recommendation |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq-w2 |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-16T22:05:37+08:00 / 2026-12-16T23:00:27+08:00 |
| Documents | QT QT260000000004875 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-001 Create the Quotation / Tender draft (General Information, Save) | VERIFIED | QT_DRAFT | QT QT260000000004875 | Katalon default account of the step |   |
| 2 | QT-002 Complete the QT tabs and Submit | VERIFIED | QT_SUBMITTED |  | officer 881204115188: BPM task "Submit Quotation Tender" of QT260000000004875 is ASSIGNED to 881204115188 (SIT WFTASK) |   |
| 3 | QT-003 Approve the QT and its committee formation | VERIFIED | QT_APPROVED |  | officer 580401035583: BPM task "Approve Committee" of QT260000000004875 is ASSIGNED to 580401035583 (SIT WFTASK) |   |
| 4 | QT-004 Prepare the specification | VERIFIED | SPEC_PREPARED |  | officer 810626015517: BPM task "Finalize Scoring" of QT260000000004875 is ASSIGNED to 810626015517 (SIT WFTASK) |   |
| 5 | QT-005 Every Specification Committee member endorses | VERIFIED | SPEC_ENDORSED |  | officer 770614135921 (QT role user from ngep-runner's SIT presets; BPM did not name a single assignee) |   |
| 6 | QT-006 Specification Committee chair signs off | VERIFIED | SPEC_SIGNED_OFF |  | officer 711105085487: BPM task "SignOff Scoring" of QT260000000004875 is ASSIGNED to 711105085487 (SIT WFTASK) |   |
| 7 | QT-107 Prepare the QT documents and submit (no BPK needed) | VERIFIED | DOCS_PREPARED_NO_BPK |  | officer 881204115188: BPM task "Prepare QT Schedule" of QT260000000004875 is ASSIGNED to 881204115188 (SIT WFTASK) |   |
| 8 | QT-009 Approve the documents for publication | VERIFIED | PUBLICATION_APPROVED |  | officer 580401035583: BPM task "Approve Publication" of QT260000000004875 is ASSIGNED to 580401035583 (SIT WFTASK) |   |
| 9 | QT-010 Publish the notice | VERIFIED | NOTICE_PUBLISHED |  | Katalon default account of the step |   |
| 10 | QT-011 Suppliers submit proposals; the QT closes | VERIFIED | QT_CLOSED |  | Katalon default account of the step |   |
| 11 | QT-012 Opening committee formed and approved | VERIFIED (2 attempts) | OC_FORMED |  | Katalon default account of the step |   |
| 12 | QT-013 Opening committee: compliance verification, endorse, sign off | VERIFIED (2 attempts) | OC_COMPLETED |  | Katalon default account of the step |   |
| 13 | QT-014 Technical evaluation committee: evaluate, endorse, sign off | VERIFIED | TEC_COMPLETED |  | Katalon default account of the step |   |
| 14 | QT-015 Financial evaluation committee: evaluate, endorse, sign off | VERIFIED | PENDING_RECOMMENDATION |  | Katalon default account of the step |   |

## Application messages per step

**QT-001** attempt 2026-12-16T22:05:42+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\01_QT-001\2026-12-16_220538`
- info: Quotation/Tender QT260000000004875 has been successfully saved. Further action needs to be taken through Task List.

**QT-002** attempt 2026-12-16T22:06:12+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\02_QT-002\2026-12-16_220538`
- info: Quotation/Tender QT260000000004875 has been successfully saved.
- info: Quotation/Tender QT260000000004875 is successfully submitted.

**QT-003** attempt 2026-12-16T22:07:28+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\03_QT-003\2026-12-16_220538`
- info: Quotation/Tender QT260000000004875 is approved.

**QT-004** attempt 2026-12-16T22:08:50+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\04_QT-004\2026-12-16_220538`
- info: Specification Details for QT260000000004875 is successfully saved.
- info: Template Specification is successfully saved.
- info: Scores is successfully saved.
- info: Specification Details for QT260000000004875 is successfully saved.
- info: Specification, Checklist and Scoring For QT260000000004875 is successfully submitted.

**QT-005** attempt 2026-12-16T22:12:26+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\05_QT-005\2026-12-16_220538`
- info: Specification, Checklist and Scoring For QT260000000004875 is successfully endorsed.

**QT-006** attempt 2026-12-16T22:13:56+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\06_QT-006\2026-12-16_220538`
- info: Specification, Checklist and Scoring For QT260000000004875 is successfully signed off.

**QT-107** attempt 2026-12-16T22:14:34+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\07_QT-107\2026-12-16_220538`
- info: Quotation/Tender QT260000000004875 has been successfully saved.
- info: Quotation/Tender QT260000000004875 is successfully submitted.

**QT-009** attempt 2026-12-16T22:18:40+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\08_QT-009\2026-12-16_220538`
- info: Publication notice for Quotation/Tender QT260000000004875 has successfully approved.

**QT-010** attempt 2026-12-16T22:19:22+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\09_QT-010\2026-12-16_220538`
- info: QT260000000004875 Publishing Started. Please wait a while for QT publishing.

**QT-011** attempt 2026-12-16T22:19:51+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\10_QT-011\2026-12-16_220538`
- info: The file was uploaded successfully.
- info: Proposal No. PN260000000008471 is successfully submitted.
- info: The file was uploaded successfully.
- info: Proposal No. PN260000000008473 is successfully submitted.
- info: QT260000000004875 Closing Started. Please wait a while for QT closing.

**QT-012** attempt 2026-12-16T22:26:13+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\11_QT-012\2026-12-16_220538`

**QT-012** attempt 2026-12-16T22:28:15+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\11_QT-012\2026-12-16_222801`
- info: Quotation/Tender QT260000000004875 is successfully submitted.
- info: Quotation/Tender QT260000000004875 is approved.

**QT-013** attempt 2026-12-16T22:35:42+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\12_QT-013\2026-12-16_223534_hadishafiq-w2`
- info: Confirmation committee member and meeting schedule for QT260000000004875 is successfully submitted.

**QT-013** attempt 2026-12-16T22:40:55+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\12_QT-013\2026-12-16_224044_hadishafiq-w2`
- info: Proposal Evaluation QT260000000004875 is successfully saved.
- info: Proposal Evaluation Compliance is successfully saved.
- info: Proposal Evaluation for QT260000000004875 is submitted successfully.
- info: Proposal Evaluation for QT260000000004875 is successfully endorsed.
- info: Proposal Evaluation for QT260000000004875 is successfully signed off.

**QT-014** attempt 2026-12-16T22:42:37+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\13_QT-014\2026-12-16_224044_hadishafiq-w2`
- info: Quotation/Tender QT260000000004875 is successfully submitted.
- info: Quotation/Tender QT260000000004875 is approved.
- info: Confirmation committee member and meeting schedule for QT260000000004875 is successfully submitted.
- info: Proposal Evaluation QT260000000004875 is successfully saved.
- info: Proposal Evaluation Scores is successfully saved.
- info: Proposal Evaluation for QT260000000004875 is submitted successfully.
- info: Proposal Evaluation for QT260000000004875 is successfully endorsed.
- info: Proposal Evaluation for QT260000000004875 is successfully signed off.

**QT-015** attempt 2026-12-16T22:51:23+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\14_QT-015\2026-12-16_224044_hadishafiq-w2`
- info: Quotation/Tender QT260000000004875 is successfully submitted.
- info: Quotation/Tender QT260000000004875 is approved.
- info: Confirmation committee member and meeting schedule for QT260000000004875 is successfully submitted.
- info: Proposal Evaluation QT260000000004875 is successfully saved.
- info: Proposal Evaluation for QT260000000004875 is submitted successfully.
- info: Proposal Evaluation for QT260000000004875 is successfully endorsed.
- info: Proposal Evaluation for QT260000000004875 is successfully signed off.

