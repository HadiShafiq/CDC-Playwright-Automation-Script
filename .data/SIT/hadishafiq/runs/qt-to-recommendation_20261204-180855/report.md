# Flow run qt-to-recommendation_20261204-180855

| | |
|---|---|
| Flow | qt-to-recommendation — Quotation / Tender (2 Tier, BPK) to Pending Recommendation |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-04T18:08:55+08:00 / 2026-12-04T18:22:40+08:00 |
| Documents | QT QT260000000004703 |

**Waiting for:** QT-007 failed in an earlier attempt (BUSINESS_ASSERTION (high): the step finished but the SIT database status is not the expected one). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-to-recommendation_20261204-180855 --step QT-007

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-001 Create the Quotation / Tender draft (General Information, Save) | not run |  |  |  |   |
| 2 | QT-002 Complete the QT tabs and Submit | VERIFIED | QT_SUBMITTED |  | officer 250101010001: BPM task "Submit Quotation Tender" of QT260000000004703 is ASSIGNED to 250101010001 (SIT WFTASK) |   |
| 3 | QT-003 Approve the QT and its committee formation | VERIFIED | QT_APPROVED |  | officer 250101010003: BPM task "Approve Committee" of QT260000000004703 is ASSIGNED to 250101010003 (SIT WFTASK) |   |
| 4 | QT-004 Prepare the specification | VERIFIED (2 attempts) | SPEC_PREPARED |  | officer 250101010005: BPM task "Finalize Scoring" of QT260000000004703 is ASSIGNED to 250101010005 (SIT WFTASK) |   |
| 5 | QT-005 Every Specification Committee member endorses | VERIFIED | SPEC_ENDORSED |  | officer 250101010006 (QT role user from ngep-runner's SIT presets; BPM did not name a single assignee) |   |
| 6 | QT-006 Specification Committee chair signs off | VERIFIED | SPEC_SIGNED_OFF |  | officer 250101010004: BPM task "SignOff Scoring" of QT260000000004703 is ASSIGNED to 250101010004 (SIT WFTASK) |   |
| 7 | QT-007 Prepare the QT documents and submit | FAILED |  |  | officer 250101010001: BPM task "Prepare QT Schedule" of QT260000000004703 is ASSIGNED to 250101010001 (SIT WFTASK) | BUSINESS_ASSERTION (high): the step finished but the SIT database status is not the expected one <br>Expected outcome not in the database for QT-007: QT260000000004703 is at 60005 Pending Document Approval for Publication, expected 60030 Pending BPK Approval (DOCS_PREPARED) |
| 8 | QT-008 BPK approves | not run |  |  |  |   |
| 9 | QT-009 Approve the documents for publication | not run |  |  |  |   |
| 10 | QT-010 Publish the notice | not run |  |  |  |   |
| 11 | QT-011 Suppliers submit proposals; the QT closes | not run |  |  |  |   |
| 12 | QT-012 Opening committee formed and approved | not run |  |  |  |   |
| 13 | QT-013 Opening committee: compliance verification, endorse, sign off | not run |  |  |  |   |
| 14 | QT-014 Technical evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |
| 15 | QT-015 Financial evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |

## Application messages per step

**QT-002** attempt 2026-12-04T18:09:02+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\02_QT-002\2026-12-04_180856`
- info: Quotation/Tender QT260000000004703 has been successfully saved.
- info: Quotation/Tender QT260000000004703 is successfully submitted.

**QT-003** attempt 2026-12-04T18:10:04+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\03_QT-003\2026-12-04_180856`
- info: Quotation/Tender QT260000000004703 is approved.

**QT-004** attempt 2026-12-04T18:10:27+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation\04_QT-004\2026-12-04_180856`
- info: Specification Details for QT260000000004703 is successfully saved.

**QT-004** attempt 2026-12-04T18:12:36+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\04_QT-004\2026-12-04_181231`
- info: Specification Details for QT260000000004703 is successfully saved.
- info: Template Specification is successfully saved.
- info: Scores is successfully saved.
- info: Specification Details for QT260000000004703 is successfully saved.
- info: Specification, Checklist and Scoring For QT260000000004703 is successfully submitted.

**QT-005** attempt 2026-12-04T18:17:07+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\05_QT-005\2026-12-04_181701`
- info: Specification, Checklist and Scoring For QT260000000004703 is successfully endorsed.

**QT-006** attempt 2026-12-04T18:17:56+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\06_QT-006\2026-12-04_181701`
- info: Specification, Checklist and Scoring For QT260000000004703 is successfully signed off.

**QT-007** attempt 2026-12-04T18:18:25+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation\07_QT-007\2026-12-04_181701`
- info: Quotation/Tender QT260000000004703 has been successfully saved.
- info: Quotation/Tender QT260000000004703 is successfully submitted.

