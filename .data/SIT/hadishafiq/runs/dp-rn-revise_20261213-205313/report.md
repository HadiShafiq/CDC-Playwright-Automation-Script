# Flow run dp-rn-revise_20261213-205313

| | |
|---|---|
| Flow | dp-rn-revise — Request Note (Add to Cart) → Revise (60702) → resubmit (60707) → approve (60703) |
| Module | dp |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-13T20:53:13+08:00 / 2026-12-13T20:54:58+08:00 |
| Documents | RN RN260000000005118 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | KAT-028 Add to Cart (Services) and submit Request Note | not run |  |  |  |   |
| 2 | RN-REVISE Approver sends the Request Note back for revision (Revise) | COMPLETED-UNVERIFIED | RN_REVISION_REQUESTED | RN RN260000000005118 | officer 690127065209: BPM task "Review Direct Purchase" of RN260000000005118 is ASSIGNED to 690127065209 (SIT WFTASK) |   |
| 3 | RN-RESUBMIT Requisitioner submits the revised Request Note | COMPLETED-UNVERIFIED | RN_REVISION_SUBMITTED | RN RN260000000005118 | account of KAT-028 |   |
| 4 | KAT-032 Approve Request Note (Compare / Add to Cart) | VERIFIED | RN_APPROVED | RN RN260000000005118 | officer 690127065209: BPM task "Review Direct Purchase" of RN260000000005118 is ASSIGNED to 690127065209 (SIT WFTASK) |   |

## Application messages per step

**RN-REVISE** attempt 2026-12-13T20:53:22+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\dp-rn-revise\02_RN-REVISE\2026-12-13_205313`
- info: Request Note RN260000000005118 is sent for revision.

**RN-RESUBMIT** attempt 2026-12-13T20:53:49+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\dp-rn-revise\03_RN-RESUBMIT\2026-12-13_205313`
- info: Request Note RN260000000005118 is successfully submitted.

**KAT-032** attempt 2026-12-13T20:54:13+08:00 → verified · evidence `evidence\SIT\FLOW\dp-rn-revise\04_KAT-032\2026-12-13_205313`
- info: Request Note RN260000000005118 is approved.

