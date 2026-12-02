# Flow run cm-extension-code-recommend_20261202-184203

| | |
|---|---|
| Flow | cm-extension-code-recommend — CE: request → recommend existing extensions (15002) |
| Module | cm |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-02T18:42:03+08:00 / 2026-12-02T18:44:23+08:00 |
| Documents | - |

**Waiting for:** CM-011 failed in an earlier attempt (LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT)). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run cm-extension-code-recommend_20261202-184203 --step CM-011

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CM-011 Supplier requests an extension code for an existing UNSPSC item (Request Extension Code) | FAILED |  |  | Katalon default account of the step | LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT) <br>locator.waitFor: Timeout 60000ms exceeded. |
| 2 | CM-013 Catalogue officer recommends existing extensions to the supplier (Recommend To Supplier) | not run |  |  |  |   |

## Application messages per step

**CM-011** attempt 2026-12-02T18:42:11+08:00 → failed · evidence `evidence\SIT\FLOW\cm-extension-code-recommend\01_CM-011\2026-12-02_184203`

