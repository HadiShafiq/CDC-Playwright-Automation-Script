# Flow run fl-contract-inv-maint_20261214-123434

| | |
|---|---|
| Flow | fl-contract-inv-maint — Contract: invoice update and cancel |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **BLOCKED** |
| Started / updated | 2026-12-14T12:34:34+08:00 / 2026-12-14T12:38:31+08:00 |
| Documents | CT CT260000000002351, CR CR260000000006649, CO CO260000000007048 |

**Waiting for:** KAT-060 failed in an earlier attempt (APPLICATION_VALIDATION (medium): the application showed ERR-740042: Delivery Order No (Supplier) DO-CO260000000007048 already exists for MOF FL LLP (registration with SSM as LLP)6. (ERR-740042)). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run fl-contract-inv-maint_20261214-123434 --step KAT-060

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | GATE CT_LOOKUP | waiting | |  | | |
| 2 | KAT-057 Prepare Contract Request from a contract | not run |  |  |  |   |
| 3 | KAT-058 Approve Contract Request (sent to iGFMAS) | not run |  |  |  |   |
| 4 | GATE CO_LOOKUP | waiting | |  | | |
| 5 | KAT-059 Supplier acknowledges the Contract Order | not run |  |  |  |   |
| 6 | KAT-060 Supplier submits delivery against the Contract Order | FAILED |  |  | account of KAT-008 | APPLICATION_VALIDATION (medium): the application showed ERR-740042: Delivery Order No (Supplier) DO-CO260000000007048 already exists for MOF FL LLP (registration with SSM as LLP)6. (ERR-740042) <br>locator.click: Timeout 30000ms exceeded. |
| 7 | GATE DO_LOOKUP | waiting | |  | | |
| 8 | KAT-061 Receiving Officer acknowledges the contract Delivery Order (FRN) | not run |  |  |  |   |
| 9 | KAT-062 Acknowledge Officer approves the contract FRN | not run |  |  |  |   |
| 10 | KAT-063 Supplier creates the contract invoice | not run |  |  |  |   |
| 11 | FL-111 Supplier updates the invoice (Fulfilment Maintenance) | not run |  |  |  |   |
| 12 | FL-112 FL Approver approves the invoice modification | not run |  |  |  |   |
| 13 | FL-113 Supplier cancels the invoice | not run |  |  |  |   |
| 14 | FL-114 FL Approver approves the invoice cancellation | not run |  |  |  |   |

## Application messages per step

**KAT-060** attempt 2026-12-14T12:34:41+08:00 → failed · evidence `evidence\SIT\FLOW\fl-contract-inv-maint\06_KAT-060\2026-12-14_123434`
- error: Delivery Order No (Supplier) DO-CO260000000007048 already exists for MOF FL LLP (registration with SSM as LLP)6. (ERR-740042)

