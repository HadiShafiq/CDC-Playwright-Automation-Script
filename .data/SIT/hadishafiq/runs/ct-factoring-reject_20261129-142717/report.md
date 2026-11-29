# Flow run ct-factoring-reject_20261129-142717

| | |
|---|---|
| Flow | ct-factoring-reject — Factoring request rejected by the approver (RF 55110) |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-11-29T14:27:17+08:00 / 2026-11-29T14:28:31+08:00 |
| Documents | CT CT260000000002315 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-251 Supplier requests factoring of the contract payments (Request Factoring → submit) | VERIFIED | RF_SUBMITTED |  | Katalon default account of the step |   |
| 2 | CT-252 Contract Administrator acknowledges the factoring request and chooses the approver (Ack RF → Acknowledge) | VERIFIED | RF_55100 |  | account of KAT-040 |   |
| 3 | CT-257 Approver rejects the factoring request (Endorse RF → Reject) | VERIFIED | RF_55110 |  | Katalon default account of the step |   |

## Application messages per step

**CT-251** attempt 2026-11-29T14:27:24+08:00 → verified · evidence `evidence\SIT\FLOW\ct-factoring-reject\01_CT-251\2026-11-29_142718`
- info: Request Factoring LA260000000004240 is successfully submitted for acknowledgment.

**CT-252** attempt 2026-11-29T14:27:51+08:00 → verified · evidence `evidence\SIT\FLOW\ct-factoring-reject\02_CT-252\2026-11-29_142718`
- info: Request Factoring LA260000000004240 is acknowledged.

**CT-257** attempt 2026-11-29T14:28:11+08:00 → verified · evidence `evidence\SIT\FLOW\ct-factoring-reject\03_CT-257\2026-11-29_142718`
- info: Request Factoring LA260000000004240 is rejected.

