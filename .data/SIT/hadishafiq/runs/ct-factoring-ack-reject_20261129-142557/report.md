# Flow run ct-factoring-ack-reject_20261129-142557

| | |
|---|---|
| Flow | ct-factoring-ack-reject — Factoring request rejected at acknowledgement (RF 55060) |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-11-29T14:25:57+08:00 / 2026-11-29T14:26:59+08:00 |
| Documents | CT CT260000000002315 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-251 Supplier requests factoring of the contract payments (Request Factoring → submit) | VERIFIED | RF_SUBMITTED |  | Katalon default account of the step |   |
| 2 | CT-256 Contract Administrator rejects the factoring request (Ack RF → Reject) | VERIFIED | RF_55060 |  | account of KAT-040 |   |

## Application messages per step

**CT-251** attempt 2026-11-29T14:26:09+08:00 → verified · evidence `evidence\SIT\FLOW\ct-factoring-ack-reject\01_CT-251\2026-11-29_142558`
- info: Request Factoring LA260000000004240 is successfully submitted for acknowledgment.

**CT-256** attempt 2026-11-29T14:26:40+08:00 → verified · evidence `evidence\SIT\FLOW\ct-factoring-ack-reject\02_CT-256\2026-11-29_142558`
- info: Request Factoring LA260000000004240 is rejected.

