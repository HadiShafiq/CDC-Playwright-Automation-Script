# Flow run dloa-open-oneoff-product_20261215-113054

| | |
|---|---|
| Flow | dloa-open-oneoff-product — Direct LOA Open Open Direct LOA One-Off - Product → supplier → DO verify |
| Module | direct-loa |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-15T11:30:54+08:00 / 2026-12-15T11:36:04+08:00 |
| Documents | - |

**Waiting for:** KAT-011 failed in an earlier attempt (UNKNOWN (low): no rule matched; read the error, screenshot and trace). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run dloa-open-oneoff-product_20261215-113054 --step KAT-011

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-011 Create Direct LOA: Open Open Direct LOA One-Off - Product | FAILED |  |  | officer 520107000001 (given for this run) | UNKNOWN (low): no rule matched; read the error, screenshot and trace <br>LOA signer was found in the search but not selected into the form (Letter Of Acceptance Signer stayed empty) |
| 2 | LA-APPROVE Approve the Direct LOA (only when SIT asks for approval) | not run |  |  |  |   |
| 3 | KAT-007 Supplier acknowledges Direct LOA - Product | not run |  |  |  |   |
| 4 | KAT-010 Desk Officer verifies the LOA | not run |  |  |  |   |

## Application messages per step

**KAT-011** attempt 2026-12-15T11:31:02+08:00 → failed · evidence `evidence\SIT\FLOW\dloa-open-oneoff-product\01_KAT-011\2026-12-15_113054`

