# Flow run qt-to-recommendation-no-bpk_20261217-154219

| | |
|---|---|
| Flow | qt-to-recommendation-no-bpk — Quotation / Tender without BPK to Pending Recommendation |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq-w2 |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-17T15:42:19+08:00 / 2026-12-17T15:44:41+08:00 |
| Documents | - |

**Waiting for:** QT-001 failed in an earlier attempt (ENVIRONMENT (medium): network/VPN or server problem). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-to-recommendation-no-bpk_20261217-154219 --step QT-001

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-001 Create the Quotation / Tender draft (General Information, Save) | FAILED |  |  | Katalon default account of the step | ENVIRONMENT (medium): network/VPN or server problem <br>page.goto: Timeout 60000ms exceeded. |
| 2 | QT-002 Complete the QT tabs and Submit | not run |  |  |  |   |
| 3 | QT-003 Approve the QT and its committee formation | not run |  |  |  |   |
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

**QT-001** attempt 2026-12-17T15:42:22+08:00 → failed · evidence `evidence\SIT\FLOW\qt-to-recommendation-no-bpk\01_QT-001\2026-12-17_154219_hadishafiq-w2`

