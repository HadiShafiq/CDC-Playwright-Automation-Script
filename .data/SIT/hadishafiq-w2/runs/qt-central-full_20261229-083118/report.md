# Flow run qt-central-full_20261229-083118

| | |
|---|---|
| Flow | qt-central-full — Central-contract QT end to end: create → evaluation → MOF Finalization → LOA (no LOI) |
| Module | qt |
| Environment | SIT |
| Tester | hadishafiq-w2 |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-29T08:31:18+08:00 / 2026-12-29T10:11:46+08:00 |
| Documents | - |

**Waiting for:** QT-001C failed in an earlier attempt (UNKNOWN (low): no rule matched; read the error, screenshot and trace). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-central-full_20261229-083118 --step QT-001C

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | QT-001C Create the Quotation / Tender draft for a CENTRAL contract (contract type Central, Save) | FAILED |  |  | Katalon default account of the step | UNKNOWN (low): no rule matched; read the error, screenshot and trace <br>"Central" not offered in _scCreateQuotationTender_WAR_NGePportlet_:form:contractType (offered: - Select One - / Ministry) |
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
| 16 | QT-016C Central-contract QT: evaluation committees to the Consolidate Report (SF → 62228, MOF decision pending) | not run |  |  |  |   |
| 17 | QT-016M MOF Finalization of a central-contract QT (Jawatankuasa Perolehan Kerajaan decision) | not run |  |  |  |   |
| 18 | QT-024 Award without a Letter of Intent: LOI Required = No | not run |  |  |  |   |
| 19 | QT-021 Prepare the Letter of Acceptance and submit it | not run |  |  |  |   |
| 20 | QT-025 Approve the QT Letter of Acceptance (only when SIT asks for approval) | not run |  |  |  |   |
| 21 | QT-022 Supplier accepts the Letter of Acceptance | not run |  |  |  |   |
| 22 | QT-023 Desk Officer verifies the accepted Letter of Acceptance | not run |  |  |  |   |

## Application messages per step

**QT-001C** attempt 2026-12-29T08:31:24+08:00 → failed · evidence `evidence\SIT\FLOW\qt-central-full\01_QT-001C\2026-12-29_083119_hadishafiq-w2`

