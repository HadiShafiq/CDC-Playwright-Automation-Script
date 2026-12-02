# Flow run cm-extension-code-recommend_20261202-190301

| | |
|---|---|
| Flow | cm-extension-code-recommend — CE: request → recommend existing extensions (15002) |
| Module | cm |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **FAILED** |
| Started / updated | 2026-12-02T19:03:01+08:00 / 2026-12-02T19:14:53+08:00 |
| Documents | RC RNE021226-0002 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CM-011 Supplier requests an extension code for an existing UNSPSC item (Request Extension Code) | COMPLETED-UNVERIFIED | CE_SUBMITTED | RC RNE021226-0002 | Katalon default account of the step |   |
| 2 | CM-013 Catalogue officer recommends existing extensions to the supplier (Recommend To Supplier) | FAILED (5 attempts) |  |  | Katalon default account of the step | UNKNOWN (low): no rule matched; read the error, screenshot and trace <br>CE Recommend To Supplier: still 15001 (Request RNE021226-0002 has been successfully submitted to Supplier for publishing.; Request RNE021226-0002 has been successfully submitted to Supplier for publishing.) |

## Application messages per step

**CM-011** attempt 2026-12-02T19:03:08+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\cm-extension-code-recommend\01_CM-011\2026-12-02_190302`
- info: Your request RNE021226-0002 has been successfully submitted to Catalogue Administrator.

**CM-013** attempt 2026-12-02T19:03:32+08:00 → failed · evidence `evidence\SIT\FLOW\cm-extension-code-recommend\02_CM-013\2026-12-02_190302`

**CM-013** attempt 2026-12-02T19:05:06+08:00 → failed · evidence `evidence\SIT\FLOW\cm-extension-code-recommend\02_CM-013\2026-12-02_190457`

**CM-013** attempt 2026-12-02T19:09:09+08:00 → failed · evidence `evidence\SIT\FLOW\cm-extension-code-recommend\02_CM-013\2026-12-02_190858`

**CM-013** attempt 2026-12-02T19:10:31+08:00 → failed · evidence `evidence\SIT\FLOW\cm-extension-code-recommend\02_CM-013\2026-12-02_191020`

**CM-013** attempt 2026-12-02T19:12:13+08:00 → failed · evidence `evidence\SIT\FLOW\cm-extension-code-recommend\02_CM-013\2026-12-02_191202`
- info: Request RNE021226-0002 has been successfully submitted to Supplier for publishing.

