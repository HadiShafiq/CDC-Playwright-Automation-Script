# Flow run qt-central-full_20261130-182351

| | |
|---|---|
| Flow | qt-central-full — Central-contract QT end to end: create → evaluation → MOF Finalization → LOA (no LOI) |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-11-30T18:23:51+08:00 / 2026-12-02T11:14:49+08:00 |
| Documents | QT QT260000000004629, LA LA260000000004275 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-001C Create the Quotation / Tender draft for a CENTRAL contract (contract type Central, Save) | VERIFIED | QT_DRAFT | QT QT260000000004629 | Katalon default account of the step |   |
| 2 | QT-002 Complete the QT tabs and Submit | VERIFIED | QT_SUBMITTED |  | officer 881204115188: BPM task "Submit Quotation Tender" of QT260000000004629 is ASSIGNED to 881204115188 (SIT WFTASK) |   |
| 3 | QT-003 Approve the QT and its committee formation | VERIFIED | QT_APPROVED |  | officer 580401035583: BPM task "Approve Committee" of QT260000000004629 is ASSIGNED to 580401035583 (SIT WFTASK) |   |
| 4 | QT-004 Prepare the specification | VERIFIED | SPEC_PREPARED |  | officer 810626015517: BPM task "Finalize Scoring" of QT260000000004629 is ASSIGNED to 810626015517 (SIT WFTASK) |   |
| 5 | QT-005 Every Specification Committee member endorses | VERIFIED | SPEC_ENDORSED |  | officer 770614135921 (QT role user from ngep-runner's SIT presets; BPM did not name a single assignee) |   |
| 6 | QT-006 Specification Committee chair signs off | VERIFIED | SPEC_SIGNED_OFF |  | officer 711105085487: BPM task "SignOff Scoring" of QT260000000004629 is ASSIGNED to 711105085487 (SIT WFTASK) |   |
| 7 | QT-007 Prepare the QT documents and submit | VERIFIED (4 attempts) | DOCS_PREPARED |  | officer 881204115188: BPM task "Prepare QT Schedule" of QT260000000004629 is ASSIGNED to 881204115188 (SIT WFTASK) |   |
| 8 | QT-008 BPK approves | VERIFIED | BPK_APPROVED |  | officer 800912129080 (QT role user from ngep-runner's SIT presets; BPM did not name a single assignee) |   |
| 9 | QT-009 Approve the documents for publication | VERIFIED | PUBLICATION_APPROVED |  | officer 580401035583: BPM task "Approve Publication" of QT260000000004629 is ASSIGNED to 580401035583 (SIT WFTASK) |   |
| 10 | QT-010 Publish the notice | VERIFIED | NOTICE_PUBLISHED |  | Katalon default account of the step |   |
| 11 | QT-011 Suppliers submit proposals; the QT closes | VERIFIED | QT_CLOSED |  | Katalon default account of the step |   |
| 12 | QT-012 Opening committee formed and approved | VERIFIED | OC_FORMED |  | Katalon default account of the step |   |
| 13 | QT-013 Opening committee: compliance verification, endorse, sign off | VERIFIED | OC_COMPLETED |  | Katalon default account of the step |   |
| 14 | QT-014 Technical evaluation committee: evaluate, endorse, sign off | VERIFIED | TEC_COMPLETED |  | Katalon default account of the step |   |
| 15 | QT-015 Financial evaluation committee: evaluate, endorse, sign off | VERIFIED | PENDING_RECOMMENDATION |  | Katalon default account of the step |   |
| 16 | QT-016C Central-contract QT: evaluation committees to the Consolidate Report (SF → 62228, MOF decision pending) | VERIFIED | SF_PENDING_MOF |  | Katalon default account of the step |   |
| 17 | QT-016M MOF Finalization of a central-contract QT (Jawatankuasa Perolehan Kerajaan decision) | VERIFIED | SF_MOF_DECIDED |  | Katalon default account of the step |   |
| 18 | QT-024 Award without a Letter of Intent: LOI Required = No | VERIFIED | LOI_NOT_REQUIRED |  | Katalon default account of the step |   |
| 19 | QT-021 Prepare the Letter of Acceptance and submit it | VERIFIED | QT_LOA_SUBMITTED | LA LA260000000004275 | Katalon default account of the step |   |
| 20 | QT-025 Approve the QT Letter of Acceptance (only when SIT asks for approval) | not run |  |  |  |   |
| 21 | QT-022 Supplier accepts the Letter of Acceptance | VERIFIED | QT_LOA_ACCEPTED |  | Katalon default account of the step |   |
| 22 | QT-023 Desk Officer verifies the accepted Letter of Acceptance | VERIFIED | QT_LOA_VERIFIED |  | Katalon default account of the step |   |

## Application messages per step

**QT-001C** attempt 2026-11-30T18:24:02+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\01_QT-001C\2026-11-30_182352`
- info: Quotation/Tender QT260000000004629 has been successfully saved. Further action needs to be taken through Task List.

**QT-002** attempt 2026-11-30T18:24:25+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\02_QT-002\2026-11-30_182352`
- info: Quotation/Tender QT260000000004629 has been successfully saved.
- info: Quotation/Tender QT260000000004629 is successfully submitted.

**QT-003** attempt 2026-11-30T18:25:18+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\03_QT-003\2026-11-30_182352`
- info: Quotation/Tender QT260000000004629 is approved.

**QT-004** attempt 2026-11-30T18:25:38+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\04_QT-004\2026-11-30_182352`
- info: Specification Details for QT260000000004629 is successfully saved.
- info: Template Specification is successfully saved.
- info: Scores is successfully saved.
- info: Specification Details for QT260000000004629 is successfully saved.
- info: Specification, Checklist and Scoring For QT260000000004629 is successfully submitted.

**QT-005** attempt 2026-11-30T18:28:25+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\05_QT-005\2026-11-30_182352`
- info: Specification, Checklist and Scoring For QT260000000004629 is successfully endorsed.

**QT-006** attempt 2026-11-30T18:29:10+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\06_QT-006\2026-11-30_182352`
- info: Specification, Checklist and Scoring For QT260000000004629 is successfully signed off.

**QT-007** attempt 2026-11-30T18:29:35+08:00 → failed · evidence `evidence\SIT\FLOW\qt-central-full\07_QT-007\2026-11-30_182352`
- info: Quotation/Tender QT260000000004629 has been successfully saved.
- error: Error encountered processing your last request! Please try again later or contact our help desk. (ERR-000001)

**QT-007** attempt 2026-11-30T18:32:48+08:00 → failed · evidence `evidence\SIT\FLOW\qt-central-full\07_QT-007\2026-11-30_183236`
- info: Quotation/Tender QT260000000004629 has been successfully saved.
- error: Error encountered processing your last request! Please try again later or contact our help desk. (ERR-000001)

**QT-007** attempt 2026-11-30T18:39:13+08:00 → failed · evidence `evidence\SIT\FLOW\qt-central-full\07_QT-007\2026-11-30_183859`
- info: Quotation/Tender QT260000000004629 has been successfully saved.
- error: Error encountered processing your last request! Please try again later or contact our help desk. (ERR-000001)

**QT-007** attempt 2026-12-02T10:33:48+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\07_QT-007\2026-12-02_103307`
- info: Quotation/Tender QT260000000004629 has been successfully saved.
- info: Quotation/Tender QT260000000004629 is successfully submitted.

**QT-008** attempt 2026-12-02T10:35:51+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\08_QT-008\2026-12-02_103512`
- info: Quotation/Tender QT260000000004629 is successfully submitted.

**QT-009** attempt 2026-12-02T10:36:17+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\09_QT-009\2026-12-02_103512`
- info: Publication notice for Quotation/Tender QT260000000004629 has successfully approved.

**QT-010** attempt 2026-12-02T10:36:44+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\10_QT-010\2026-12-02_103512`
- info: QT260000000004629 Publishing Started. Please wait a while for QT publishing.

**QT-011** attempt 2026-12-02T10:37:14+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\11_QT-011\2026-12-02_103512`
- info: The file was uploaded successfully.
- info: Proposal No. PN260000000008274 is successfully submitted.
- info: The file was uploaded successfully.
- info: Proposal No. PN260000000008275 is successfully submitted.
- info: QT260000000004629 Closing Started. Please wait a while for QT closing.

**QT-012** attempt 2026-12-02T10:42:51+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\12_QT-012\2026-12-02_103512`
- info: Quotation/Tender QT260000000004629 is successfully submitted.
- info: Quotation/Tender QT260000000004629 is approved.

**QT-013** attempt 2026-12-02T10:48:40+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\13_QT-013\2026-12-02_103512`
- info: Confirmation committee member and meeting schedule for QT260000000004629 is successfully submitted.
- info: Proposal Evaluation QT260000000004629 is successfully saved.
- info: Proposal Evaluation Compliance is successfully saved.
- info: Proposal Evaluation for QT260000000004629 is submitted successfully.
- info: Proposal Evaluation for QT260000000004629 is successfully endorsed.
- info: Proposal Evaluation for QT260000000004629 is successfully signed off.

**QT-014** attempt 2026-12-02T10:51:34+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\14_QT-014\2026-12-02_103512`
- info: Quotation/Tender QT260000000004629 is successfully submitted.
- info: Quotation/Tender QT260000000004629 is approved.
- info: Confirmation committee member and meeting schedule for QT260000000004629 is successfully submitted.
- info: Proposal Evaluation QT260000000004629 is successfully saved.
- info: Proposal Evaluation Scores is successfully saved.
- info: Proposal Evaluation for QT260000000004629 is submitted successfully.
- info: Proposal Evaluation for QT260000000004629 is successfully endorsed.
- info: Proposal Evaluation for QT260000000004629 is successfully signed off.

**QT-015** attempt 2026-12-02T10:59:46+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\15_QT-015\2026-12-02_103512`
- info: Quotation/Tender QT260000000004629 is successfully submitted.
- info: Quotation/Tender QT260000000004629 is approved.
- info: Confirmation committee member and meeting schedule for QT260000000004629 is successfully submitted.
- info: Proposal Evaluation QT260000000004629 is successfully saved.
- info: Proposal Evaluation for QT260000000004629 is submitted successfully.
- info: Proposal Evaluation for QT260000000004629 is successfully endorsed.
- info: Proposal Evaluation for QT260000000004629 is successfully signed off.

**QT-016C** attempt 2026-12-02T11:08:33+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\16_QT-016C\2026-12-02_103512`
- info: Quotation/Tender QT260000000004629 is successfully saved.
- info: Desk Officer recommendation for Quotation/Tender QT260000000004629 has been submitted successfully.

**QT-016M** attempt 2026-12-02T11:09:11+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\17_QT-016M\2026-12-02_103512`
- info: Supplier Finalization QT260000000004629 is successfully saved.
- info: Supplier Finalization QT260000000004629 is successfully finalized and submitted.

**QT-024** attempt 2026-12-02T11:10:21+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\18_QT-024\2026-12-02_103512`
- info: Quotation/Tender QT260000000004629 is saved.
- info: Quotation/Tender QT260000000004629 is submitted successfully.

**QT-021** attempt 2026-12-02T11:10:45+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\19_QT-021\2026-12-02_103512`
- info: Letter of Acceptance (LOA) LA260000000004275 has been successfully saved. Further action needs to be taken through Task List.
- info: Letter of Acceptance (LOA) LA260000000004275 is successfully saved.
- info: Letter of Acceptance (LOA) LA260000000004275 is submitted successfully.

**QT-022** attempt 2026-12-02T11:11:25+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\21_QT-022\2026-12-02_103512`
- info: Letter Of Acceptance LA260000000004275 is accepted successfully.

**QT-023** attempt 2026-12-02T11:12:18+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\22_QT-023\2026-12-02_103512`
- info: Letter of Acceptance (LOA) LA260000000004275 is completed.

