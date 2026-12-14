# Flow run fl-do-reject_20261214-123003

| | |
|---|---|
| Flow | fl-do-reject — Contract DO → Receiving Officer rejects it (DO 42810) |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-14T12:30:03+08:00 / 2026-12-14T12:30:50+08:00 |
| Documents | CT CT260000000002351, CO CO260000000007048, DO 01400K003S2600005 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | GATE CT_LOOKUP | waiting | |  | | |
| 2 | KAT-057 Prepare Contract Request from a contract | not run |  |  |  |   |
| 3 | KAT-058 Approve Contract Request (sent to iGFMAS) | not run |  |  |  |   |
| 4 | GATE CO_LOOKUP | waiting | |  | | |
| 5 | KAT-059 Supplier acknowledges the Contract Order | not run |  |  |  |   |
| 6 | KAT-060 Supplier submits delivery against the Contract Order | not run |  |  |  |   |
| 7 | GATE DO_LOOKUP | waiting | |  | | |
| 8 | DO-REJECT Receiving Officer rejects the Delivery Order (Reject) | COMPLETED-UNVERIFIED | DO_REJECTED |  | officer 831221115096: BPM task "Create FRN" of 01400K003S2600005 is ASSIGNED to 831221115096 (SIT WFTASK) |   |

## Application messages per step

**DO-REJECT** attempt 2026-12-14T12:30:16+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\fl-do-reject\08_DO-REJECT\2026-12-14_123004`
- info: Delivery Order DO-CO260000000007048 is rejected.

