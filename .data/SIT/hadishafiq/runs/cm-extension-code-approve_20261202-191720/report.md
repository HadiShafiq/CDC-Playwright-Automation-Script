# Flow run cm-extension-code-approve_20261202-191720

| | |
|---|---|
| Flow | cm-extension-code-approve — CE: request → submit (15004) → approve and publish (15003) → supplier notification |
| Module | cm |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-02T19:17:20+08:00 / 2026-12-03T13:44:58+08:00 |
| Documents | RC RNE021226-0021 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CM-011 Supplier requests an extension code for an existing UNSPSC item (Request Extension Code) | COMPLETED-UNVERIFIED | CE_SUBMITTED | RC RNE021226-0021 | Katalon default account of the step |   |
| 2 | CM-014 Catalogue officer submits the extension code request for approval (Submit) | COMPLETED-UNVERIFIED | CE_SUBMITTED_APPROVAL |  | Katalon default account of the step |   |
| 3 | CM-018 Approver approves and publishes the extension code (Approve and Publish Extension Code → Endorse and Publish) | COMPLETED-UNVERIFIED (3 attempts) | CE_PUBLISHED |  | Katalon default account of the step |   |
| 4 | CM-017 Supplier acknowledges the extension code result notification | COMPLETED-UNVERIFIED | CE_NOTIFIED |  | Katalon default account of the step |   |

## Application messages per step

**CM-011** attempt 2026-12-02T19:17:28+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\cm-extension-code-approve\01_CM-011\2026-12-02_191721`
- info: Your request RNE021226-0021 has been successfully submitted to Catalogue Administrator.

**CM-014** attempt 2026-12-02T19:17:49+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\cm-extension-code-approve\02_CM-014\2026-12-02_191721`
- info: Request RNE021226-0021 has been successfully submitted to (CDC) Working Committee.

**CM-018** attempt 2026-12-02T19:18:08+08:00 → failed · evidence `evidence\SIT\FLOW\cm-extension-code-approve\03_CM-018\2026-12-02_191721`

**CM-018** attempt 2026-12-02T19:20:34+08:00 → failed · evidence `evidence\SIT\FLOW\cm-extension-code-approve\03_CM-018\2026-12-02_192025`

**CM-018** attempt 2026-12-03T13:37:08+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\cm-extension-code-approve\03_CM-018\2026-12-03_133128`
- info: Request RNE021226-0021 has been successfully submitted to Supplier for publishing.

**CM-017** attempt 2026-12-03T13:41:03+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\cm-extension-code-approve\04_CM-017\2026-12-03_133128`
- info: Request RNE021226-0021 has been successfully submitted to (CDC) Working Committee.

