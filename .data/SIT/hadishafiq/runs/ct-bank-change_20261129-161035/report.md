# Flow run ct-bank-change_20261129-161035

| | |
|---|---|
| Flow | ct-bank-change — Change of the contract bank account requested by the supplier and confirmed (CB 55600) |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-11-29T16:10:35+08:00 / 2026-11-29T16:13:53+08:00 |
| Documents | CT CT260000000002315 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-281 Supplier requests a change of the bank account of the contract (Request Change Bank Account → submit) | VERIFIED | CB_SUBMITTED |  | Katalon default account of the step |   |
| 2 | CT-282 Contract Administrator acknowledges the bank account change (Review CB Request → Acknowledge) | VERIFIED | CB_COMPLETED |  | account of KAT-040 |   |

## Application messages per step

**CT-281** attempt 2026-11-29T16:10:52+08:00 → verified · evidence `evidence\SIT\FLOW\ct-bank-change\01_CT-281\2026-11-29_161037`
- info: Change Of Supplier Bank Account for contract CT260000000002315 is successfully submitted for acknowledgment.

**CT-282** attempt 2026-11-29T16:13:36+08:00 → verified · evidence `evidence\SIT\FLOW\ct-bank-change\02_CT-282\2026-11-29_161328`
- info: Change Of Supplier Bank Account for contract CT260000000002315 is acknowledged.

