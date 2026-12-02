# Flow run cm-item-code-recommend_20261202-164456

| | |
|---|---|
| Flow | cm-item-code-recommend — CU: request → recommend an existing code (15012) |
| Module | cm |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **FAILED** |
| Started / updated | 2026-12-02T16:44:56+08:00 / 2026-12-02T16:50:13+08:00 |
| Documents | RC RNC021226-0004 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CM-001 Supplier requests a new item code (UNSPSC) from the catalogue | COMPLETED-UNVERIFIED | CU_SUBMITTED | RC RNC021226-0004 | Katalon default account of the step |   |
| 2 | CM-003 Catalogue officer recommends an existing item code to the supplier (Recommend To Supplier) | FAILED (2 attempts) |  |  | Katalon default account of the step | UNKNOWN (low): no rule matched; read the error, screenshot and trace <br>Item code 14111512 was not added to SEARCH AND RECOMMEND |

## Application messages per step

**CM-001** attempt 2026-12-02T16:45:22+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\cm-item-code-recommend\01_CM-001\2026-12-02_164458`
- info: Your request RNC021226-0004 has been successfully submitted to Catalogue Administrator.

**CM-003** attempt 2026-12-02T16:45:44+08:00 → failed · evidence `evidence\SIT\FLOW\cm-item-code-recommend\02_CM-003\2026-12-02_164458`

**CM-003** attempt 2026-12-02T16:48:38+08:00 → failed · evidence `evidence\SIT\FLOW\cm-item-code-recommend\02_CM-003\2026-12-02_164822`

