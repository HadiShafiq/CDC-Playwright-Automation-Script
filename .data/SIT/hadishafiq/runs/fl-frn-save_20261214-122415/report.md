# Flow run fl-frn-save_20261214-122415

| | |
|---|---|
| Flow | fl-frn-save — Contract DO → Receiving Officer saves the FRN (FN 43000) |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-14T12:24:15+08:00 / 2026-12-14T12:24:49+08:00 |
| Documents | CT CT260000000002351, CO CO260000000007048, DO 01400K003S2600005, FN FN260000000006205 |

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
| 8 | DO-FRN-SAVE Receiving Officer saves the FRN without submitting it (Save) | COMPLETED-UNVERIFIED | FRN_SAVED | FN FN260000000006205 | officer 831221115096: BPM task "Create FRN" of 01400K003S2600005 is ASSIGNED to 831221115096 (SIT WFTASK) |   |

## Application messages per step

**DO-FRN-SAVE** attempt 2026-12-14T12:24:31+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\fl-frn-save\08_DO-FRN-SAVE\2026-12-14_122415`
- info: Fulfilment Received Note for Products / Services FN260000000006205 is successfully saved.

