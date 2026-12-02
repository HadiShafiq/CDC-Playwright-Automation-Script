# Flow run cm-extension-code-revise_20261202-184651

| | |
|---|---|
| Flow | cm-extension-code-revise — CE: request → submit (15004) → revise (15008) → reject (15009) |
| Module | cm |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-02T18:46:51+08:00 / 2026-12-02T18:49:12+08:00 |
| Documents | - |

**Waiting for:** CM-011 failed in an earlier attempt (LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT)). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run cm-extension-code-revise_20261202-184651 --step CM-011

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CM-011 Supplier requests an extension code for an existing UNSPSC item (Request Extension Code) | FAILED |  |  | Katalon default account of the step | LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT) <br>locator.waitFor: Timeout 60000ms exceeded. |
| 2 | CM-014 Catalogue officer submits the extension code request for approval (Submit) | not run |  |  |  |   |
| 3 | CM-015 Approver sends the extension code request back for review (Revise) | not run |  |  |  |   |
| 4 | CM-016 Catalogue officer rejects the revised extension code request (Reject) | not run |  |  |  |   |

## Application messages per step

**CM-011** attempt 2026-12-02T18:46:54+08:00 → failed · evidence `evidence\SIT\FLOW\cm-extension-code-revise\01_CM-011\2026-12-02_184651`

