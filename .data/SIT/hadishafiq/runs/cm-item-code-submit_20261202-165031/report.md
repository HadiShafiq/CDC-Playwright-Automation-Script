# Flow run cm-item-code-submit_20261202-165031

| | |
|---|---|
| Flow | cm-item-code-submit — CU: request → submit with a code |
| Module | cm |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **FAILED** |
| Started / updated | 2026-12-02T16:50:31+08:00 / 2026-12-02T16:55:02+08:00 |
| Documents | RC RNC021226-0005 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CM-001 Supplier requests a new item code (UNSPSC) from the catalogue | COMPLETED-UNVERIFIED | CU_SUBMITTED | RC RNC021226-0005 | Katalon default account of the step |   |
| 2 | CM-004 Catalogue officer submits the request with an existing item code chosen (Submit) | FAILED (2 attempts) |  |  | Katalon default account of the step | UNKNOWN (low): no rule matched; read the error, screenshot and trace <br>Item code 14111512 was not added to SEARCH AND RECOMMEND |

## Application messages per step

**CM-001** attempt 2026-12-02T16:50:38+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\cm-item-code-submit\01_CM-001\2026-12-02_165032`
- info: Your request RNC021226-0005 has been successfully submitted to Catalogue Administrator.

**CM-004** attempt 2026-12-02T16:50:55+08:00 → failed · evidence `evidence\SIT\FLOW\cm-item-code-submit\02_CM-004\2026-12-02_165032`

**CM-004** attempt 2026-12-02T16:53:40+08:00 → failed · evidence `evidence\SIT\FLOW\cm-item-code-submit\02_CM-004\2026-12-02_165325`

