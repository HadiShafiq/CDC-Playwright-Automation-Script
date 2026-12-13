# Flow run fl-cr-reject_20261214-010806

| | |
|---|---|
| Flow | fl-cr-reject — Contract Request → approver rejects (40810) |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-14T01:08:06+08:00 / 2026-12-14T01:10:03+08:00 |
| Documents | LA LA260000000004286, CR CR260000000006650 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | GATE CT_LOOKUP | done by hadishafiq (--input) 2026-12-14T01:08:10+08:00 | | LA LA260000000004286 | | |
| 2 | KAT-057 Prepare Contract Request from a contract | VERIFIED | CR_SUBMITTED | CR CR260000000006650 | Katalon default account of the step |   |
| 3 | CR-REJECT Approver rejects the Contract Request (Reject) | COMPLETED-UNVERIFIED | CR_REJECTED | CR CR260000000006650 | officer 690127065209: BPM task "Review CR" of CR260000000006650 is ASSIGNED to 690127065209 (SIT WFTASK) |   |

## Application messages per step

**KAT-057** attempt 2026-12-14T01:08:11+08:00 → verified · evidence `evidence\SIT\FLOW\fl-cr-reject\02_KAT-057\2026-12-14_010807`
- info: Selected Charge Line Items updated.
- info: Contract Request CR260000000006650 is successfully submitted.

**CR-REJECT** attempt 2026-12-14T01:09:46+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\fl-cr-reject\03_CR-REJECT\2026-12-14_010807`
- info: Contract Request CR260000000006650 is rejected.

