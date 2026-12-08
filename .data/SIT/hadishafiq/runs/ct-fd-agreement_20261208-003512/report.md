# Flow run ct-fd-agreement_20261208-003512

| | |
|---|---|
| Flow | ct-fd-agreement — Contract from a verified LOA: FD submit/approve, Agreement submit/approve, Amendment |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-08T00:35:12+08:00 / 2026-12-08T00:39:37+08:00 |
| Documents | LA LA260000000004289, CT CT260000000002354 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | GATE LA_LOOKUP | done by hadishafiq (--input) 2026-12-08T00:35:21+08:00 | | LA LA260000000004289 | | |
| 2 | KAT-040 Submit Fulfilment Details (FD) for a verified LOA | VERIFIED | FD_SUBMITTED | CT CT260000000002354 | Katalon default account of the step |   |
| 3 | KAT-041 Approve Fulfilment Details | VERIFIED | FD_APPROVED | CT CT260000000002354 | officer 690127065209: BPM task "Review FD" of CT260000000002354 is ASSIGNED to 690127065209 (SIT WFTASK) |   |
| 4 | KAT-042 Submit Agreement | VERIFIED | AGREEMENT_SUBMITTED | CT CT260000000002354 | Katalon default account of the step |   |
| 5 | KAT-043 Approve Agreement | VERIFIED | AGREEMENT_APPROVED | CT CT260000000002354 | officer 690127065209: BPM task "Review AC/SA" of CT260000000002354 is ASSIGNED to 690127065209 (SIT WFTASK) |   |
| 6 | KAT-045 Contract Amendment with Supplement: fill the form (the Katalon script never submits) | not run |  |  |  |   |

## Application messages per step

**KAT-040** attempt 2026-12-08T00:35:22+08:00 → verified · evidence `evidence\SIT\FLOW\ct-fd-agreement\02_KAT-040\2026-12-08_003513`
- info: Fulfilment Details Creation CT260000000002354 is successfully submitted to Contract Approver.

**KAT-041** attempt 2026-12-08T00:36:58+08:00 → verified · evidence `evidence\SIT\FLOW\ct-fd-agreement\03_KAT-041\2026-12-08_003513`
- info: Fulfilment Details Creation CT260000000002354 is approved.

**KAT-042** attempt 2026-12-08T00:37:41+08:00 → verified · evidence `evidence\SIT\FLOW\ct-fd-agreement\04_KAT-042\2026-12-08_003513`
- info: Agreement CT260000000002354 is successfully submitted to Contract Approver.

**KAT-043** attempt 2026-12-08T00:38:53+08:00 → verified · evidence `evidence\SIT\FLOW\ct-fd-agreement\05_KAT-043\2026-12-08_003513`
- info: Agreement CT260000000002354 is approved.

