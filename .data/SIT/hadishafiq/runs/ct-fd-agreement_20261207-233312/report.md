# Flow run ct-fd-agreement_20261207-233312

| | |
|---|---|
| Flow | ct-fd-agreement — Contract from a verified LOA: FD submit/approve, Agreement submit/approve, Amendment |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-07T23:33:12+08:00 / 2026-12-07T23:37:48+08:00 |
| Documents | LA LA260000000004287, CT CT260000000002352 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | GATE LA_LOOKUP | done by hadishafiq (--input) 2026-12-07T23:33:19+08:00 | | LA LA260000000004287 | | |
| 2 | KAT-040 Submit Fulfilment Details (FD) for a verified LOA | VERIFIED | FD_SUBMITTED | CT CT260000000002352 | Katalon default account of the step |   |
| 3 | KAT-041 Approve Fulfilment Details | VERIFIED | FD_APPROVED | CT CT260000000002352 | officer 690127065209: BPM task "Review FD" of CT260000000002352 is ASSIGNED to 690127065209 (SIT WFTASK) |   |
| 4 | KAT-042 Submit Agreement | VERIFIED | AGREEMENT_SUBMITTED | CT CT260000000002352 | Katalon default account of the step |   |
| 5 | KAT-043 Approve Agreement | VERIFIED | AGREEMENT_APPROVED | CT CT260000000002352 | officer 690127065209: BPM task "Review AC/SA" of CT260000000002352 is ASSIGNED to 690127065209 (SIT WFTASK) |   |
| 6 | KAT-045 Contract Amendment with Supplement: fill the form (the Katalon script never submits) | not run |  |  |  |   |

## Application messages per step

**KAT-040** attempt 2026-12-07T23:33:20+08:00 → verified · evidence `evidence\SIT\FLOW\ct-fd-agreement\02_KAT-040\2026-12-07_233312`
- info: Fulfilment Details Creation CT260000000002352 is successfully submitted to Contract Approver.

**KAT-041** attempt 2026-12-07T23:34:58+08:00 → verified · evidence `evidence\SIT\FLOW\ct-fd-agreement\03_KAT-041\2026-12-07_233312`
- info: Fulfilment Details Creation CT260000000002352 is approved.

**KAT-042** attempt 2026-12-07T23:35:45+08:00 → verified · evidence `evidence\SIT\FLOW\ct-fd-agreement\04_KAT-042\2026-12-07_233312`
- info: Agreement CT260000000002352 is successfully submitted to Contract Approver.

**KAT-043** attempt 2026-12-07T23:36:56+08:00 → verified · evidence `evidence\SIT\FLOW\ct-fd-agreement\05_KAT-043\2026-12-07_233312`
- info: Agreement CT260000000002352 is approved.

