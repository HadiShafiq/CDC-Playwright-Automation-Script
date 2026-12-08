# Flow run ct-fd-agreement_20261207-225430

| | |
|---|---|
| Flow | ct-fd-agreement — Contract from a verified LOA: FD submit/approve, Agreement submit/approve, Amendment |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-07T22:54:30+08:00 / 2026-12-07T22:58:02+08:00 |
| Documents | LA LA260000000004286, CT CT260000000002351 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | GATE LA_LOOKUP | done by hadishafiq (--input) 2026-12-07T22:54:47+08:00 | | LA LA260000000004286 | | |
| 2 | KAT-040 Submit Fulfilment Details (FD) for a verified LOA | VERIFIED | FD_SUBMITTED | CT CT260000000002351 | Katalon default account of the step |   |
| 3 | KAT-041 Approve Fulfilment Details | VERIFIED | FD_APPROVED | CT CT260000000002351 | officer 690127065209: BPM task "Review FD" of CT260000000002351 is ASSIGNED to 690127065209 (SIT WFTASK) |   |
| 4 | KAT-042 Submit Agreement | not run |  |  |  |   |
| 5 | KAT-043 Approve Agreement | not run |  |  |  |   |
| 6 | KAT-045 Contract Amendment with Supplement: fill the form (the Katalon script never submits) | not run |  |  |  |   |

## Application messages per step

**KAT-040** attempt 2026-12-07T22:54:48+08:00 → verified · evidence `evidence\SIT\FLOW\ct-fd-agreement\02_KAT-040\2026-12-07_225432`
- info: Fulfilment Details Creation CT260000000002351 is successfully submitted to Contract Approver.

**KAT-041** attempt 2026-12-07T22:56:58+08:00 → verified · evidence `evidence\SIT\FLOW\ct-fd-agreement\03_KAT-041\2026-12-07_225432`
- info: Fulfilment Details Creation CT260000000002351 is approved.

