# Flow run qt-to-recommendation-no-bpk_20261204-182330

| | |
|---|---|
| Flow | qt-to-recommendation-no-bpk — Quotation / Tender without BPK to Pending Recommendation |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-04T18:23:30+08:00 / 2026-12-04T18:49:26+08:00 |
| Documents | QT QT260000000004703 |

**Waiting for:** QT-013 failed in an earlier attempt (LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT)). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-to-recommendation-no-bpk_20261204-182330 --step QT-013

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-001 Create the Quotation / Tender draft (General Information, Save) | not run |  |  |  |   |
| 2 | QT-002 Complete the QT tabs and Submit | not run |  |  |  |   |
| 3 | QT-003 Approve the QT and its committee formation | not run |  |  |  |   |
| 4 | QT-004 Prepare the specification | not run |  |  |  |   |
| 5 | QT-005 Every Specification Committee member endorses | not run |  |  |  |   |
| 6 | QT-006 Specification Committee chair signs off | not run |  |  |  |   |
| 7 | QT-107 Prepare the QT documents and submit (no BPK needed) | not run |  |  |  |   |
| 8 | QT-009 Approve the documents for publication | VERIFIED | PUBLICATION_APPROVED |  | officer 250101010013: BPM task "Approve Publication" of QT260000000004703 is ASSIGNED to 250101010013 (SIT WFTASK) |   |
| 9 | QT-010 Publish the notice | VERIFIED | NOTICE_PUBLISHED |  | Katalon default account of the step |   |
| 10 | QT-011 Suppliers submit proposals; the QT closes | VERIFIED | QT_CLOSED |  | Katalon default account of the step |   |
| 11 | QT-012 Opening committee formed and approved | VERIFIED | OC_FORMED |  | Katalon default account of the step |   |
| 12 | QT-013 Opening committee: compliance verification, endorse, sign off | FAILED (4 attempts) |  |  | Katalon default account of the step | LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT) <br>locator.click: Timeout 30000ms exceeded. |
| 13 | QT-014 Technical evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |
| 14 | QT-015 Financial evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |

## Application messages per step

**QT-009** attempt 2026-12-04T18:23:35+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\08_QT-009\2026-12-04_182330`
- info: Publication notice for Quotation/Tender QT260000000004703 has successfully approved.

**QT-010** attempt 2026-12-04T18:23:57+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\09_QT-010\2026-12-04_182330`
- info: QT260000000004703 Publishing Started. Please wait a while for QT publishing.

**QT-011** attempt 2026-12-04T18:24:12+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\10_QT-011\2026-12-04_182330`
- info: The file was uploaded successfully.
- info: Proposal No. PN260000000008340 is successfully submitted.
- info: The file was uploaded successfully.
- info: Proposal No. PN260000000008341 is successfully submitted.
- info: QT260000000004703 Closing Started. Please wait a while for QT closing.

**QT-012** attempt 2026-12-04T18:30:02+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\11_QT-012\2026-12-04_182330`
- info: Quotation/Tender QT260000000004703 is successfully submitted.
- info: Quotation/Tender QT260000000004703 is approved.

**QT-013** attempt 2026-12-04T18:35:43+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\12_QT-013\2026-12-04_182330`
- info: Confirmation committee member and meeting schedule for QT260000000004703 is successfully submitted.
- info: Proposal Evaluation QT260000000004703 is successfully saved.
- info: Proposal Evaluation Compliance is successfully saved.
- info: Proposal Evaluation Scores is successfully saved.
- info: Proposal Evaluation for QT260000000004703 is submitted successfully.
- info: Proposal Evaluation for QT260000000004703 is successfully endorsed.
- info: Proposal Evaluation for QT260000000004703 is successfully signed off.
- info: Quotation/Tender QT260000000004703 is successfully saved.
- info: Desk Officer recommendation for Quotation/Tender QT260000000004703 has been submitted successfully.

**QT-013** attempt 2026-12-04T18:41:04+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\12_QT-013\2026-12-04_184055`

**QT-013** attempt 2026-12-04T18:42:58+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\12_QT-013\2026-12-04_184252`
- info: Quotation/Tender QT260000000004703 has been successfully saved.
- info: Quotation/Tender QT260000000004703 is successfully submitted.
- info: QT260000000004703 - Procurement Board is successfully saved.
- error: Please select representative types is mandatory.

**QT-013** attempt 2026-12-04T18:46:12+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\12_QT-013\2026-12-04_184603`
- info: QT260000000004703 - Procurement Board is successfully saved.
- info: QT260000000004703 - Procurement Board is successfully submitted.
- info: Meeting details and Authorized Authority for Quotation/Tender QT260000000004703 has been submitted successfully.

