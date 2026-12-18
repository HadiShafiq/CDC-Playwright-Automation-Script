# Flow run qt-to-recommendation-no-bpk_20261217-152658

| | |
|---|---|
| Flow | qt-to-recommendation-no-bpk — Quotation / Tender without BPK to Pending Recommendation |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq-w1 |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-17T15:26:58+08:00 / 2026-12-17T16:06:34+08:00 |
| Documents | QT QT260000000004917 |

**Waiting for:** QT-003 failed in an earlier attempt (LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT)). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-to-recommendation-no-bpk_20261217-152658 --step QT-003

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-001 Create the Quotation / Tender draft (General Information, Save) | VERIFIED | QT_DRAFT | QT QT260000000004917 | Katalon default account of the step |   |
| 2 | QT-002 Complete the QT tabs and Submit | VERIFIED | QT_SUBMITTED |  | officer 881204115188: BPM task "Submit Quotation Tender" of QT260000000004917 is ASSIGNED to 881204115188 (SIT WFTASK) |   |
| 3 | QT-003 Approve the QT and its committee formation | FAILED (4 attempts) |  |  | officer 580401035583: BPM task "Approve Committee" of QT260000000004917 is ASSIGNED to 580401035583 (SIT WFTASK) | LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT) <br>page.waitForURL: Timeout 45000ms exceeded. |
| 4 | QT-004 Prepare the specification | not run |  |  |  |   |
| 5 | QT-005 Every Specification Committee member endorses | not run |  |  |  |   |
| 6 | QT-006 Specification Committee chair signs off | not run |  |  |  |   |
| 7 | QT-107 Prepare the QT documents and submit (no BPK needed) | not run |  |  |  |   |
| 8 | QT-009 Approve the documents for publication | not run |  |  |  |   |
| 9 | QT-010 Publish the notice | not run |  |  |  |   |
| 10 | QT-011 Suppliers submit proposals; the QT closes | not run |  |  |  |   |
| 11 | QT-012 Opening committee formed and approved | not run |  |  |  |   |
| 12 | QT-013 Opening committee: compliance verification, endorse, sign off | not run |  |  |  |   |
| 13 | QT-014 Technical evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |
| 14 | QT-015 Financial evaluation committee: evaluate, endorse, sign off | not run |  |  |  |   |

## Application messages per step

**QT-001** attempt 2026-12-17T15:27:02+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\01_QT-001\2026-12-17_152658_hadishafiq-w1`
- info: Quotation/Tender QT260000000004917 has been successfully saved. Further action needs to be taken through Task List.

**QT-002** attempt 2026-12-17T15:27:33+08:00 → verified · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\02_QT-002\2026-12-17_152658_hadishafiq-w1`
- info: Quotation/Tender QT260000000004917 has been successfully saved.
- info: Quotation/Tender QT260000000004917 is successfully submitted.

**QT-003** attempt 2026-12-17T15:29:24+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\03_QT-003\2026-12-17_152658_hadishafiq-w1`

**QT-003** attempt 2026-12-17T15:34:39+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\03_QT-003\2026-12-17_153402_hadishafiq-w1`

**QT-003** attempt 2026-12-17T15:38:30+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\03_QT-003\2026-12-17_153819_hadishafiq-w1`

**QT-003** attempt 2026-12-17T15:56:33+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\03_QT-003\2026-12-17_155624_hadishafiq-w1`

