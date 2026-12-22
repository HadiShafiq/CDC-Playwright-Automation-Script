# Flow run qt-central-full_20261220-154600

| | |
|---|---|
| Flow | qt-central-full — Central-contract QT end to end: create → evaluation → MOF Finalization → LOA (no LOI) |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq-w1 |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-20T15:46:00+08:00 / 2026-12-20T15:56:58+08:00 |
| Documents | QT QT260000000004995 |

**Waiting for:** QT-007 failed in an earlier attempt (BUSINESS_ASSERTION (high): the step finished but the SIT database status is not the expected one). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-central-full_20261220-154600 --step QT-007

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-001C Create the Quotation / Tender draft for a CENTRAL contract (contract type Central, Save) | VERIFIED | QT_DRAFT | QT QT260000000004995 | Katalon default account of the step |   |
| 2 | QT-002 Complete the QT tabs and Submit | VERIFIED | QT_SUBMITTED |  | officer 881204115188: BPM task "Submit Quotation Tender" of QT260000000004995 is ASSIGNED to 881204115188 (SIT WFTASK) |   |
| 3 | QT-003 Approve the QT and its committee formation | VERIFIED | QT_APPROVED |  | officer 580401035583: BPM task "Approve Committee" of QT260000000004995 is ASSIGNED to 580401035583 (SIT WFTASK) |   |
| 4 | QT-004 Prepare the specification | VERIFIED | SPEC_PREPARED |  | officer 810626015517: BPM task "Finalize Scoring" of QT260000000004995 is ASSIGNED to 810626015517 (SIT WFTASK) |   |
| 5 | QT-005 Every Specification Committee member endorses | VERIFIED | SPEC_ENDORSED |  | officer 770614135921 (QT role user from ngep-runner's SIT presets; BPM did not name a single assignee) |   |
| 6 | QT-006 Specification Committee chair signs off | VERIFIED | SPEC_SIGNED_OFF |  | officer 711105085487: BPM task "SignOff Scoring" of QT260000000004995 is ASSIGNED to 711105085487 (SIT WFTASK) |   |
| 7 | QT-007 Prepare the QT documents and submit | FAILED |  |  | officer 881204115188: BPM task "Prepare QT Schedule" of QT260000000004995 is ASSIGNED to 881204115188 (SIT WFTASK) | BUSINESS_ASSERTION (high): the step finished but the SIT database status is not the expected one <br>Expected outcome not in the database for QT-007: QT260000000004995 is at 60005 Pending Document Approval for Publication, expected 60030 Pending BPK Approval (DOCS_PREPARED) |
| 8 | QT-008 BPK approves | not run |  |  |  |   |
| 9 | QT-009 Approve the documents for publication | not run |  |  |  |   |
| 10 | QT-010 Publish the notice | not run |  |  |  |   |
| 11 | QT-011 Suppliers submit proposals; the QT closes | not run |  |  |  |   |
| 12 | QT-012 Opening committee formed and approved | not run |  |  |  |   |
| 13 | QT-013 Opening committee: compliance verification, endorse, sign off | not run |  |  |  |   |
| 14 | QT-014 Technical evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |
| 15 | QT-015 Financial evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |
| 16 | QT-016C Central-contract QT: evaluation committees to the Consolidate Report (SF → 62228, MOF decision pending) | not run |  |  |  |   |
| 17 | QT-016M MOF Finalization of a central-contract QT (Jawatankuasa Perolehan Kerajaan decision) | not run |  |  |  |   |
| 18 | QT-024 Award without a Letter of Intent: LOI Required = No | not run |  |  |  |   |
| 19 | QT-021 Prepare the Letter of Acceptance and submit it | not run |  |  |  |   |
| 20 | QT-025 Approve the QT Letter of Acceptance (only when SIT asks for approval) | not run |  |  |  |   |
| 21 | QT-022 Supplier accepts the Letter of Acceptance | not run |  |  |  |   |
| 22 | QT-023 Desk Officer verifies the accepted Letter of Acceptance | not run |  |  |  |   |

## Application messages per step

**QT-001C** attempt 2026-12-20T15:46:06+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\01_QT-001C\2026-12-20_154601_hadishafiq-w1`
- info: Quotation/Tender QT260000000004995 has been successfully saved. Further action needs to be taken through Task List.

**QT-002** attempt 2026-12-20T15:46:31+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\02_QT-002\2026-12-20_154601_hadishafiq-w1`
- info: Quotation/Tender QT260000000004995 has been successfully saved.
- info: Quotation/Tender QT260000000004995 is successfully submitted.

**QT-003** attempt 2026-12-20T15:47:26+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\03_QT-003\2026-12-20_154601_hadishafiq-w1`
- info: Quotation/Tender QT260000000004995 is approved.

**QT-004** attempt 2026-12-20T15:47:51+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\04_QT-004\2026-12-20_154601_hadishafiq-w1`
- info: Specification Details for QT260000000004995 is successfully saved.
- info: Template Specification is successfully saved.
- info: Scores is successfully saved.
- info: Specification Details for QT260000000004995 is successfully saved.
- info: Specification, Checklist and Scoring For QT260000000004995 is successfully submitted.

**QT-005** attempt 2026-12-20T15:50:52+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\05_QT-005\2026-12-20_154601_hadishafiq-w1`
- info: Specification, Checklist and Scoring For QT260000000004995 is successfully endorsed.

**QT-006** attempt 2026-12-20T15:51:43+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\06_QT-006\2026-12-20_154601_hadishafiq-w1`
- info: Specification, Checklist and Scoring For QT260000000004995 is successfully signed off.

**QT-007** attempt 2026-12-20T15:52:14+08:00 → failed · evidence `evidence\SIT\FLOW\qt-central-full\07_QT-007\2026-12-20_154601_hadishafiq-w1`
- info: Quotation/Tender QT260000000004995 has been successfully saved.
- info: Quotation/Tender QT260000000004995 is successfully submitted.

