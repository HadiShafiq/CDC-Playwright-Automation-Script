# Flow run cm-extension-code-revise_20261202-190627

| | |
|---|---|
| Flow | cm-extension-code-revise — CE: request → submit (15004) → revise (15008) → reject (15009) |
| Module | cm |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-02T19:06:27+08:00 / 2026-12-02T19:07:46+08:00 |
| Documents | RC RNE021226-0004 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CM-011 Supplier requests an extension code for an existing UNSPSC item (Request Extension Code) | COMPLETED-UNVERIFIED | CE_SUBMITTED | RC RNE021226-0004 | Katalon default account of the step |   |
| 2 | CM-014 Catalogue officer submits the extension code request for approval (Submit) | COMPLETED-UNVERIFIED | CE_SUBMITTED_APPROVAL |  | Katalon default account of the step |   |
| 3 | CM-015 Approver sends the extension code request back for review (Revise) | COMPLETED-UNVERIFIED | CE_REVISE |  | Katalon default account of the step |   |
| 4 | CM-016 Catalogue officer rejects the revised extension code request (Reject) | COMPLETED-UNVERIFIED | CE_REVISE_REJECTED |  | Katalon default account of the step |   |

## Application messages per step

**CM-011** attempt 2026-12-02T19:06:35+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\cm-extension-code-revise\01_CM-011\2026-12-02_190628`
- info: Your request RNE021226-0004 has been successfully submitted to Catalogue Administrator.

**CM-014** attempt 2026-12-02T19:06:57+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\cm-extension-code-revise\02_CM-014\2026-12-02_190628`
- info: Request RNE021226-0004 has been successfully submitted to (CDC) Working Committee.

**CM-015** attempt 2026-12-02T19:07:15+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\cm-extension-code-revise\03_CM-015\2026-12-02_190628`
- info: Request RNE021226-0004 has been successfully submitted to Catalogue Administrator for revision.

**CM-016** attempt 2026-12-02T19:07:33+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\cm-extension-code-revise\04_CM-016\2026-12-02_190628`
- info: Request RNE021226-0004 has been rejected and submitted to Supplier.

