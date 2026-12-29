# Flow run qt-central-full_20261229-131736

| | |
|---|---|
| Flow | qt-central-full — Central-contract QT end to end: create → evaluation → MOF Finalization → LOA (no LOI) |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq-w1 |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-29T13:17:36+08:00 / 2026-12-29T14:31:10+08:00 |
| Documents | QT QT260000000005206, LA LA260000000004590 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-001C Create the Quotation / Tender draft for a CENTRAL contract (contract type Central, Save) | not run |  |  |  |   |
| 2 | QT-002 Complete the QT tabs and Submit | not run |  |  |  |   |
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
| 16 | QT-016C Central-contract QT: evaluation committees to the Consolidate Report (SF → 62228, MOF decision pending) | VERIFIED | SF_PENDING_MOF |  | Katalon default account of the step |   |
| 17 | QT-016M MOF Finalization of a central-contract QT (Jawatankuasa Perolehan Kerajaan decision) | VERIFIED (4 attempts) | SF_MOF_DECIDED |  | Katalon default account of the step |   |
| 18 | QT-024 Award without a Letter of Intent: LOI Required = No | VERIFIED | LOI_NOT_REQUIRED |  | Katalon default account of the step |   |
| 19 | QT-021 Prepare the Letter of Acceptance and submit it | VERIFIED (4 attempts) | QT_LOA_SUBMITTED | LA LA260000000004590 | Katalon default account of the step |   |
| 20 | QT-025 Approve the QT Letter of Acceptance (only when SIT asks for approval) | not run |  |  |  |   |
| 21 | QT-022 Supplier accepts the Letter of Acceptance | VERIFIED | QT_LOA_ACCEPTED |  | Katalon default account of the step |   |
| 22 | QT-023 Desk Officer verifies the accepted Letter of Acceptance | VERIFIED | QT_LOA_VERIFIED |  | Katalon default account of the step |   |

## Application messages per step

**QT-016C** attempt 2026-12-29T13:17:43+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\16_QT-016C\2026-12-29_131737_hadishafiq-w1`
- info: Quotation/Tender QT260000000005206 is successfully saved.
- info: Desk Officer recommendation for Quotation/Tender QT260000000005206 has been submitted successfully.

**QT-016M** attempt 2026-12-29T13:18:19+08:00 → failed · evidence `evidence\SIT\FLOW\qt-central-full\17_QT-016M\2026-12-29_131737_hadishafiq-w1`

**QT-016M** attempt 2026-12-29T13:31:14+08:00 → failed · evidence `evidence\SIT\FLOW\qt-central-full\17_QT-016M\2026-12-29_133101_hadishafiq-w1`

**QT-016M** attempt 2026-12-29T13:48:10+08:00 → failed · evidence `evidence\SIT\FLOW\qt-central-full\17_QT-016M\2026-12-29_134800_hadishafiq-w1`

**QT-016M** attempt 2026-12-29T13:51:43+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\17_QT-016M\2026-12-29_135129_hadishafiq-w1`
- info: Supplier Finalization QT260000000005206 is successfully saved.
- info: Supplier Finalization QT260000000005206 is successfully finalized and submitted.

**QT-024** attempt 2026-12-29T13:52:27+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\18_QT-024\2026-12-29_135129_hadishafiq-w1`
- info: Quotation/Tender QT260000000005206 is saved.
- info: Quotation/Tender QT260000000005206 is submitted successfully.

**QT-021** attempt 2026-12-29T13:52:50+08:00 → failed · evidence `evidence\SIT\FLOW\qt-central-full\19_QT-021\2026-12-29_135129_hadishafiq-w1`
- error: Agency is required. (ERR-760400)

**QT-021** attempt 2026-12-29T13:54:17+08:00 → failed · evidence `evidence\SIT\FLOW\qt-central-full\19_QT-021\2026-12-29_135409_hadishafiq-w1`
- error: Agency is required. (ERR-760400)

**QT-021** attempt 2026-12-29T13:58:05+08:00 → failed · evidence `evidence\SIT\FLOW\qt-central-full\19_QT-021\2026-12-29_135755_hadishafiq-w1`
- info: Letter of Acceptance (LOA) LA260000000004590 has been successfully saved. Further action needs to be taken through Task List.
- info: Letter of Acceptance (LOA) LA260000000004590 is successfully saved.
- error: There are no active Contract Administrators in the selected Agency. Please ensure there is at least one (1) active Contract Administrator in the Profile Management module for the selected Agency. (ERR-760512)

**QT-021** attempt 2026-12-29T14:27:24+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\19_QT-021\2026-12-29_142716_hadishafiq-w1`
- info: Letter of Acceptance (LOA) LA260000000004590 is successfully saved.
- info: Letter of Acceptance (LOA) LA260000000004590 is submitted successfully.

**QT-022** attempt 2026-12-29T14:27:51+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\21_QT-022\2026-12-29_142716_hadishafiq-w1`
- info: Letter Of Acceptance LA260000000004590 is accepted successfully.

**QT-023** attempt 2026-12-29T14:28:40+08:00 → verified · evidence `evidence\SIT\FLOW\qt-central-full\22_QT-023\2026-12-29_142716_hadishafiq-w1`
- info: Letter of Acceptance (LOA) LA260000000004590 is completed.

