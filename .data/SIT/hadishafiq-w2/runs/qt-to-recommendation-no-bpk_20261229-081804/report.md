# Flow run qt-to-recommendation-no-bpk_20261229-081804

| | |
|---|---|
| Flow | qt-to-recommendation-no-bpk — Quotation / Tender without BPK to Pending Recommendation |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq-w2 |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-29T08:18:04+08:00 / 2026-12-29T08:30:45+08:00 |
| Documents | QT QT260000000005184 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-001 Create the Quotation / Tender draft (General Information, Save) | VERIFIED | QT_DRAFT | QT QT260000000005184 | Katalon default account of the step |   |
| 2 | QT-002 Complete the QT tabs and Submit | VERIFIED | QT_SUBMITTED |  | officer 300000000021: BPM task "Submit Quotation Tender" of QT260000000005184 is ASSIGNED to 300000000021 (SIT WFTASK) |   |
| 3 | QT-003 Approve the QT and its committee formation | VERIFIED | QT_APPROVED |  | officer 300000000022: BPM task "Approve Committee" of QT260000000005184 is ASSIGNED to 300000000022 (SIT WFTASK) |   |
| 4 | QT-004 Prepare the specification | VERIFIED | SPEC_PREPARED |  | officer 300000000027: BPM task "Finalize Scoring" of QT260000000005184 is ASSIGNED to 300000000027 (SIT WFTASK) |   |
| 5 | QT-005 Every Specification Committee member endorses | VERIFIED | SPEC_ENDORSED |  | officer 300000000028 (QT role user from ngep-runner's SIT presets; BPM did not name a single assignee) |   |
| 6 | QT-006 Specification Committee chair signs off | VERIFIED | SPEC_SIGNED_OFF |  | officer 300000000026: BPM task "SignOff Scoring" of QT260000000005184 is ASSIGNED to 300000000026 (SIT WFTASK) |   |
| 7 | QT-107 Prepare the QT documents and submit (no BPK needed) | VERIFIED | DOCS_PREPARED_NO_BPK |  | officer 300000000021: BPM task "Prepare QT Schedule" of QT260000000005184 is ASSIGNED to 300000000021 (SIT WFTASK) |   |
| 8 | QT-009 Approve the documents for publication | VERIFIED | PUBLICATION_APPROVED |  | officer 300000000023: BPM task "Approve Publication" of QT260000000005184 is ASSIGNED to 300000000023 (SIT WFTASK) |   |
| 9 | QT-010 Publish the notice | VERIFIED | NOTICE_PUBLISHED |  | Katalon default account of the step |   |
| 10 | QT-011 Suppliers submit proposals; the QT closes | VERIFIED | QT_CLOSED |  | Katalon default account of the step |   |
| 11 | QT-012 Opening committee formed and approved | not run |  |  |  |   |
| 12 | QT-013 Opening committee: compliance verification, endorse, sign off | not run |  |  |  |   |
| 13 | QT-014 Technical evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |
| 14 | QT-015 Financial evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |

## Application messages per step

**QT-001** attempt 2026-12-29T08:18:10+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\01_QT-001\2026-12-29_081804_hadishafiq-w2`
- info: Quotation/Tender QT260000000005184 has been successfully saved. Further action needs to be taken through Task List.

**QT-002** attempt 2026-12-29T08:18:28+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\02_QT-002\2026-12-29_081804_hadishafiq-w2`
- info: Quotation/Tender QT260000000005184 has been successfully saved.
- info: Quotation/Tender QT260000000005184 is successfully submitted.

**QT-003** attempt 2026-12-29T08:19:19+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\03_QT-003\2026-12-29_081804_hadishafiq-w2`
- info: Quotation/Tender QT260000000005184 is approved.

**QT-004** attempt 2026-12-29T08:19:41+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\04_QT-004\2026-12-29_081804_hadishafiq-w2`
- info: Specification Details for QT260000000005184 is successfully saved.
- info: Template Specification is successfully saved.
- info: Scores is successfully saved.
- info: Specification Details for QT260000000005184 is successfully saved.
- info: Specification, Checklist and Scoring For QT260000000005184 is successfully submitted.

**QT-005** attempt 2026-12-29T08:22:31+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\05_QT-005\2026-12-29_081804_hadishafiq-w2`
- info: Specification, Checklist and Scoring For QT260000000005184 is successfully endorsed.

**QT-006** attempt 2026-12-29T08:23:18+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\06_QT-006\2026-12-29_081804_hadishafiq-w2`
- info: Specification, Checklist and Scoring For QT260000000005184 is successfully signed off.

**QT-107** attempt 2026-12-29T08:23:46+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\07_QT-107\2026-12-29_081804_hadishafiq-w2`
- info: Quotation/Tender QT260000000005184 has been successfully saved.
- info: Quotation/Tender QT260000000005184 is successfully submitted.

**QT-009** attempt 2026-12-29T08:24:39+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\08_QT-009\2026-12-29_081804_hadishafiq-w2`
- info: Publication notice for Quotation/Tender QT260000000005184 has successfully approved.

**QT-010** attempt 2026-12-29T08:25:00+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\09_QT-010\2026-12-29_081804_hadishafiq-w2`
- info: QT260000000005184 Publishing Started. Please wait a while for QT publishing.

**QT-011** attempt 2026-12-29T08:25:16+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\10_QT-011\2026-12-29_081804_hadishafiq-w2`
- info: The file was uploaded successfully.
- info: Proposal No. PN260000000008857 is successfully submitted.
- info: The file was uploaded successfully.
- info: Proposal No. PN260000000008858 is successfully submitted.
- info: QT260000000005184 Closing Started. Please wait a while for QT closing.

