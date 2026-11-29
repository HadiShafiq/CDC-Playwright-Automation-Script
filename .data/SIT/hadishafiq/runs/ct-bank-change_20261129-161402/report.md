# Flow run ct-bank-change_20261129-161402

| | |
|---|---|
| Flow | ct-bank-change — Change of the contract bank account requested by the supplier and confirmed (CB 55600) |
| Module | ct |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-11-29T16:14:02+08:00 / 2026-11-29T16:19:13+08:00 |
| Documents | CT CT260000000002315 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | CT-281 Supplier requests a change of the bank account of the contract (Request Change Bank Account → submit) | VERIFIED (2 attempts) | CB_SUBMITTED |  | Katalon default account of the step |   |
| 2 | CT-282 Contract Administrator acknowledges the bank account change (Review CB Request → Acknowledge) | VERIFIED | CB_COMPLETED |  | account of KAT-040 |   |

## Application messages per step

**CT-281** attempt 2026-11-29T16:14:13+08:00 → failed · evidence `evidence\SIT\FLOW\ct-bank-change\01_CT-281\2026-11-29_161403`
- error: Record has already been updated by other user. Please retrieve the information again (ERR-100048)

**CT-281** attempt 2026-11-29T16:18:33+08:00 → verified · evidence `evidence\SIT\FLOW\ct-bank-change\01_CT-281\2026-11-29_161819`
- info: Change Of Supplier Bank Account for contract CT260000000002315 is successfully submitted for acknowledgment.

**CT-282** attempt 2026-11-29T16:18:57+08:00 → verified · evidence `evidence\SIT\FLOW\ct-bank-change\02_CT-282\2026-11-29_161819`
- info: Change Of Supplier Bank Account for contract CT260000000002315 is acknowledged.

