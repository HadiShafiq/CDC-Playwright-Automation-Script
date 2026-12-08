# Flow run ct-fd-agreement_20261207-230220

| | |
|---|---|
| Flow | ct-fd-agreement — Contract from a verified LOA: FD submit/approve, Agreement submit/approve, Amendment |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-07T23:02:20+08:00 / 2026-12-07T23:04:53+08:00 |
| Documents | LA LA260000000004286, CT CT260000000002351 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | GATE LA_LOOKUP | waiting | |  | | |
| 2 | KAT-040 Submit Fulfilment Details (FD) for a verified LOA | not run |  |  |  |   |
| 3 | KAT-041 Approve Fulfilment Details | not run |  |  |  |   |
| 4 | KAT-042 Submit Agreement | VERIFIED | AGREEMENT_SUBMITTED | CT CT260000000002351 | Katalon default account of the step |   |
| 5 | KAT-043 Approve Agreement | VERIFIED | AGREEMENT_APPROVED | CT CT260000000002351 | officer 690127065209: BPM task "Review AC/SA" of CT260000000002351 is ASSIGNED to 690127065209 (SIT WFTASK) |   |
| 6 | KAT-045 Contract Amendment with Supplement: fill the form (the Katalon script never submits) | not run |  |  |  |   |

## Application messages per step

**KAT-042** attempt 2026-12-07T23:02:38+08:00 → verified · evidence `evidence\SIT\FLOW\ct-fd-agreement\04_KAT-042\2026-12-07_230221`
- info: Agreement CT260000000002351 is successfully submitted to Contract Approver.

**KAT-043** attempt 2026-12-07T23:04:05+08:00 → verified · evidence `evidence\SIT\FLOW\ct-fd-agreement\05_KAT-043\2026-12-07_230221`
- info: Agreement CT260000000002351 is approved.

