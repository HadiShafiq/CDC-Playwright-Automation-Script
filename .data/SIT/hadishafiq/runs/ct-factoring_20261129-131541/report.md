# Flow run ct-factoring_20261129-131541

| | |
|---|---|
| Flow | ct-factoring — Factoring requested by the supplier, acknowledged and endorsed (RF 55150) |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-11-29T13:15:41+08:00 / 2026-11-29T13:37:24+08:00 |
| Documents | CT CT260000000002315 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-251 Supplier requests factoring of the contract payments (Request Factoring → submit) | VERIFIED | RF_SUBMITTED |  | Katalon default account of the step |   |
| 2 | CT-252 Contract Administrator acknowledges the factoring request and chooses the approver (Ack RF → Acknowledge) | VERIFIED (3 attempts) | RF_55100 |  | account of KAT-040 |   |
| 3 | CT-253 Approver endorses the factoring request (Endorse RF → Approve) | VERIFIED (2 attempts) | RF_55150 |  | Katalon default account of the step |   |

## Application messages per step

**CT-251** attempt 2026-11-29T13:15:57+08:00 → verified · evidence `evidence\SIT\FLOW\ct-factoring\01_CT-251\2026-11-29_131543`
- info: Request Factoring LA260000000004240 is successfully submitted for acknowledgment.

**CT-252** attempt 2026-11-29T13:18:43+08:00 → failed · evidence `evidence\SIT\FLOW\ct-factoring\02_CT-252\2026-11-29_131831`
- error: Approver is mandatory for document submission. Please select at least one approver. (ERR-750010)

**CT-252** attempt 2026-11-29T13:24:27+08:00 → failed · evidence `evidence\SIT\FLOW\ct-factoring\02_CT-252\2026-11-29_132416`
- error: Approver is mandatory for document submission. Please select at least one approver. (ERR-750010)

**CT-252** attempt 2026-11-29T13:29:02+08:00 → verified · evidence `evidence\SIT\FLOW\ct-factoring\02_CT-252\2026-11-29_132851`
- info: Request Factoring LA260000000004240 is acknowledged.

**CT-253** attempt 2026-11-29T13:32:13+08:00 → failed · evidence `evidence\SIT\FLOW\ct-factoring\03_CT-253\2026-11-29_133101`
- error: In order to submit the request, you must agree with the Factoring Clause. (ERR-750001)

**CT-253** attempt 2026-11-29T13:37:03+08:00 → verified · evidence `evidence\SIT\FLOW\ct-factoring\03_CT-253\2026-11-29_133618`
- info: Request Factoring LA260000000004240 is approved.

