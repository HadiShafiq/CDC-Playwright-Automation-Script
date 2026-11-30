# Flow run ct-fd-agreement_20261130-130947

| | |
|---|---|
| Flow | ct-fd-agreement — Contract from a verified LOA: FD submit/approve, Agreement submit/approve, Amendment |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-11-30T13:09:47+08:00 / 2026-11-30T13:31:28+08:00 |
| Documents | LA LA260000000004263, CT CT260000000002332 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | GATE LA_LOOKUP | done by hadishafiq (--input) 2026-11-30T13:09:55+08:00 | | LA LA260000000004263 | | |
| 2 | KAT-040 Submit Fulfilment Details (FD) for a verified LOA | VERIFIED (2 attempts) |  | CT CT260000000002332 | Katalon default account of the step | UNKNOWN (low): no rule matched; read the error, screenshot and trace <br>❌ CT number not found. Message was:  |
| 3 | KAT-041 Approve Fulfilment Details | VERIFIED (3 attempts) | FD_APPROVED | CT CT260000000002332 | officer 000011112222: BPM task "Review FD" of CT260000000002332 is ASSIGNED to 000011112222 (SIT WFTASK) |   |
| 4 | KAT-042 Submit Agreement | VERIFIED |  | CT CT260000000002332 | Katalon default account of the step | UNKNOWN (low): no rule matched; read the error, screenshot and trace <br>❌ CT number not found. Message was:  |
| 5 | KAT-043 Approve Agreement | VERIFIED | AGREEMENT_APPROVED | CT CT260000000002332 | officer 000011112222: BPM task "Review AC/SA" of CT260000000002332 is ASSIGNED to 000011112222 (SIT WFTASK) |   |
| 6 | KAT-045 Contract Amendment with Supplement: fill the form (the Katalon script never submits) | COMPLETED-UNVERIFIED | AMENDMENT_FORM_FILLED |  | account of KAT-040 |   |

## Application messages per step

**KAT-040** attempt 2026-11-30T13:09:55+08:00 → failed · evidence `evidence\SIT\FLOW\ct-fd-agreement\02_KAT-040\2026-11-30_130948`

**KAT-040** attempt 2026-11-30T13:14:42+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\ct-fd-agreement\02_KAT-040\2026-11-30_131433`
- info: Fulfilment Details Creation CT260000000002332 is successfully submitted to Central Contract Approver.

**KAT-041** attempt 2026-11-30T13:19:09+08:00 → failed · evidence `evidence\SIT\FLOW\ct-fd-agreement\03_KAT-041\2026-11-30_131902`

**KAT-041** attempt 2026-11-30T13:21:48+08:00 → failed · evidence `evidence\SIT\FLOW\ct-fd-agreement\03_KAT-041\2026-11-30_132137`

**KAT-041** attempt 2026-11-30T13:25:06+08:00 → verified · evidence `evidence\SIT\FLOW\ct-fd-agreement\03_KAT-041\2026-11-30_132459`
- info: Fulfilment Details Creation CT260000000002332 is approved.

**KAT-042** attempt 2026-11-30T13:26:04+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\ct-fd-agreement\04_KAT-042\2026-11-30_132459`
- info: Agreement CT260000000002332 is successfully submitted to Central Contract Approver.

**KAT-043** attempt 2026-11-30T13:29:43+08:00 → verified · evidence `evidence\SIT\FLOW\ct-fd-agreement\05_KAT-043\2026-11-30_132934`
- info: Agreement CT260000000002332 is approved.

**KAT-045** attempt 2026-11-30T13:30:46+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\ct-fd-agreement\06_KAT-045\2026-11-30_132934`

