# Flow run cm-item-code-create_20261202-185635

| | |
|---|---|
| Flow | cm-item-code-create — CU: request → submit without a code (15014) → temporary code created (15015) |
| Module | cm |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **FAILED** |
| Started / updated | 2026-12-02T18:56:35+08:00 / 2026-12-02T19:02:52+08:00 |
| Documents | RC RNC021226-0006 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CM-001 Supplier requests a new item code (UNSPSC) from the catalogue | not run |  |  |  |   |
| 2 | CM-005 Catalogue officer submits the request without a code (Submit → item code creation) | not run |  |  |  |   |
| 3 | CM-006 Codification administrator creates a temporary item code (Create Temporary Code → Submit) | FAILED (2 attempts) |  |  | Katalon default account of the step | UNKNOWN (low): no rule matched; read the error, screenshot and trace <br>CU create code: still 15014 (14000000 Code is existing record.) |

## Application messages per step

**CM-006** attempt 2026-12-02T18:56:40+08:00 → failed · evidence `evidence\SIT\FLOW\cm-item-code-create\03_CM-006\2026-12-02_185636`
- error: 14000000 Code is existing record.

**CM-006** attempt 2026-12-02T19:00:23+08:00 → failed · evidence `evidence\SIT\FLOW\cm-item-code-create\03_CM-006\2026-12-02_190014`
- error: 14000000 Code is existing record.

