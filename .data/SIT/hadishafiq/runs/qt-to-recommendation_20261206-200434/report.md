# Flow run qt-to-recommendation_20261206-200434

| | |
|---|---|
| Flow | qt-to-recommendation — Quotation / Tender (2 Tier, BPK) to Pending Recommendation |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **FAILED** |
| Started / updated | 2026-12-06T20:04:34+08:00 / 2026-12-06T20:25:03+08:00 |
| Documents | QT QT260000000004709 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-001 Create the Quotation / Tender draft (General Information, Save) | not run |  |  |  |   |
| 2 | QT-002 Complete the QT tabs and Submit | not run |  |  |  |   |
| 3 | QT-003 Approve the QT and its committee formation | not run |  |  |  |   |
| 4 | QT-004 Prepare the specification | not run |  |  |  |   |
| 5 | QT-005 Every Specification Committee member endorses | not run |  |  |  |   |
| 6 | QT-006 Specification Committee chair signs off | not run |  |  |  |   |
| 7 | QT-007 Prepare the QT documents and submit | not run |  |  |  |   |
| 8 | QT-008 BPK approves | VERIFIED | BPK_APPROVED |  | officer 800912129080 (QT role user from ngep-runner's SIT presets; BPM did not name a single assignee) |   |
| 9 | QT-009 Approve the documents for publication | VERIFIED | PUBLICATION_APPROVED |  | officer 520106000013: BPM task "Approve Publication" of QT260000000004709 is ASSIGNED to 520106000013 (SIT WFTASK) |   |
| 10 | QT-010 Publish the notice | VERIFIED | NOTICE_PUBLISHED |  | Katalon default account of the step |   |
| 11 | QT-011 Suppliers submit proposals; the QT closes | VERIFIED | QT_CLOSED |  | Katalon default account of the step |   |
| 12 | QT-012 Opening committee formed and approved | VERIFIED | OC_FORMED |  | Katalon default account of the step |   |
| 13 | QT-013 Opening committee: compliance verification, endorse, sign off | FAILED (2 attempts) |  |  | Katalon default account of the step | LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT) <br>locator.click: Timeout 30000ms exceeded. |
| 14 | QT-014 Technical evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |
| 15 | QT-015 Financial evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |

## Application messages per step

**QT-008** attempt 2026-12-06T20:04:41+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\08_QT-008\2026-12-06_200434`
- info: Quotation/Tender QT260000000004709 is successfully submitted.

**QT-009** attempt 2026-12-06T20:05:10+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\09_QT-009\2026-12-06_200434`
- info: Publication notice for Quotation/Tender QT260000000004709 has successfully approved.

**QT-010** attempt 2026-12-06T20:05:44+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\10_QT-010\2026-12-06_200434`
- info: QT260000000004709 Publishing Started. Please wait a while for QT publishing.

**QT-011** attempt 2026-12-06T20:06:09+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\11_QT-011\2026-12-06_200434`
- info: The file was uploaded successfully.
- info: Proposal No. PN260000000008372 is successfully submitted.
- info: The file was uploaded successfully.
- info: Proposal No. PN260000000008373 is successfully submitted.
- info: QT260000000004709 Closing Started. Please wait a while for QT closing.

**QT-012** attempt 2026-12-06T20:11:54+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation\12_QT-012\2026-12-06_200434`
- info: Quotation/Tender QT260000000004709 is successfully submitted.
- info: Quotation/Tender QT260000000004709 is approved.

**QT-013** attempt 2026-12-06T20:17:48+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation\13_QT-013\2026-12-06_200434`
- info: Confirmation committee member and meeting schedule for QT260000000004709 is successfully submitted.
- info: Proposal Evaluation QT260000000004709 is successfully saved.
- info: Proposal Evaluation Compliance is successfully saved.
- info: Proposal Evaluation Scores is successfully saved.
- info: Proposal Evaluation for QT260000000004709 is submitted successfully.
- info: Proposal Evaluation for QT260000000004709 is successfully endorsed.
- info: Proposal Evaluation for QT260000000004709 is successfully signed off.
- info: Quotation/Tender QT260000000004709 is successfully saved.
- info: Desk Officer recommendation for Quotation/Tender QT260000000004709 has been submitted successfully.
- info: Quotation/Tender QT260000000004709 has been successfully saved.
- info: Quotation/Tender QT260000000004709 is successfully submitted.
- info: QT260000000004709 - Procurement Board is successfully saved.
- info: QT260000000004709 - Procurement Board is successfully submitted.
- info: Meeting details and Authorized Authority for Quotation/Tender QT260000000004709 has been submitted successfully.

**QT-013** attempt 2026-12-06T20:24:13+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation\13_QT-013\2026-12-06_202403`

