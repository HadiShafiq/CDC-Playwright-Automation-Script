# Flow run ct-fd-agreement-central_20261202-111514

| | |
|---|---|
| Flow | ct-fd-agreement-central — Central contract from a verified central LOA: FD submit/approve, Agreement submit/approve |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-02T11:15:14+08:00 / 2026-12-02T11:28:02+08:00 |
| Documents | LA LA260000000004275, CT CT260000000002339 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | GATE LA_LOOKUP | done by hadishafiq (--input) 2026-12-02T11:15:25+08:00 | | LA LA260000000004275 | | |
| 2 | KAT-040 Submit Fulfilment Details (FD) for a verified LOA | VERIFIED | FD_SUBMITTED |  | Katalon default account of the step | UNKNOWN (low): no rule matched; read the error, screenshot and trace <br>❌ CT number not found. Message was:  |
| 3 | KAT-041 Approve Fulfilment Details | VERIFIED | FD_APPROVED | CT CT260000000002339 | officer 000011112222: BPM task "Review FD" of CT260000000002339 is ASSIGNED to 000011112222 (SIT WFTASK) |   |
| 4 | KAT-042 Submit Agreement | VERIFIED | AGREEMENT_SUBMITTED |  | Katalon default account of the step | UNKNOWN (low): no rule matched; read the error, screenshot and trace <br>❌ CT number not found. Message was:  |
| 5 | KAT-043 Approve Agreement | VERIFIED | AGREEMENT_APPROVED | CT CT260000000002339 | officer 000011112222: BPM task "Review AC/SA" of CT260000000002339 is ASSIGNED to 000011112222 (SIT WFTASK) |   |

## Application messages per step

**KAT-040** attempt 2026-12-02T11:15:26+08:00 → failed · evidence `evidence\SIT\FLOW\ct-fd-agreement-central\02_KAT-040\2026-12-02_111515`
- info: Fulfilment Details Creation CT260000000002339 is successfully submitted to Central Contract Approver.

**KAT-041** attempt 2026-12-02T11:22:13+08:00 → verified · evidence `evidence\SIT\FLOW\ct-fd-agreement-central\03_KAT-041\2026-12-02_112203`
- info: Fulfilment Details Creation CT260000000002339 is approved.

**KAT-042** attempt 2026-12-02T11:23:15+08:00 → failed · evidence `evidence\SIT\FLOW\ct-fd-agreement-central\04_KAT-042\2026-12-02_112203`
- info: Agreement CT260000000002339 is successfully submitted to Central Contract Approver.

**KAT-043** attempt 2026-12-02T11:27:05+08:00 → verified · evidence `evidence\SIT\FLOW\ct-fd-agreement-central\05_KAT-043\2026-12-02_112653`
- info: Agreement CT260000000002339 is approved.

