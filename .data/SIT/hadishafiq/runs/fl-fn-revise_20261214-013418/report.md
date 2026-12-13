# Flow run fl-fn-revise_20261214-013418

| | |
|---|---|
| Flow | fl-fn-revise — FRN → Revise (43004) → resubmit (43006) → approve |
| Module | fl |
| Environment | SIT |
| Tester | hadishafiq |
| Language | EN |
| CR | - |
| Status | **COMPLETED** |
| Started / updated | 2026-12-14T01:34:18+08:00 / 2026-12-14T01:35:32+08:00 |
| Documents | PR PR260000000005469, PO PO260000000007608, DO 01309H005M2600508, FN FN260000000006204 |

## Items

| # | Item | Result | Checkpoint | Documents | Login | Classification / note |
|---|---|---|---|---|---|---|
| 1 | GATE PO_LOOKUP | waiting | |  | | |
| 2 | KAT-048 Supplier acknowledges the Purchase Order | not run |  |  |  |   |
| 3 | KAT-049 Supplier submits delivery (Pending Delivery List) | not run |  |  |  |   |
| 4 | GATE DO_LOOKUP | waiting | |  | | |
| 5 | KAT-050 Receiving Officer acknowledges the Delivery Order (creates FRN) | not run |  |  |  |   |
| 6 | FN-REVISE FRN approver sends the FRN back for revision (Revise) | COMPLETED-UNVERIFIED | FN_REVISION_REQUESTED | FN FN260000000006204 | officer 180220145443: BPM task "Approve FRN" of FN260000000006204 is ASSIGNED to 180220145443 (SIT WFTASK) |   |
| 7 | FN-RESUBMIT Receiving Officer submits the revised FRN | COMPLETED-UNVERIFIED | FN_REVISION_SUBMITTED | FN FN260000000006204 | officer 851231015134: BPM task "Revise FRN" of FN260000000006204 is ASSIGNED to 851231015134 (SIT WFTASK) |   |
| 8 | KAT-051 Acknowledge Officer approves the FRN | VERIFIED | FRN_APPROVED |  | officer 180220145443: BPM task "Approve FRN" of FN260000000006204 is ASSIGNED to 180220145443 (SIT WFTASK) |   |

## Application messages per step

**FN-REVISE** attempt 2026-12-14T01:34:26+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\fl-fn-revise\06_FN-REVISE\2026-12-14_013419`
- info: Fulfilment Received Note for Products / Services FN260000000006204 is sent for revision.

**FN-RESUBMIT** attempt 2026-12-14T01:34:42+08:00 → completed-unverified · evidence `evidence\SIT\FLOW\fl-fn-revise\07_FN-RESUBMIT\2026-12-14_013419`
- info: Fulfilment Received Note for Products / Services FN260000000006204 is successfully submitted for approval.

**KAT-051** attempt 2026-12-14T01:34:58+08:00 → verified · evidence `evidence\SIT\FLOW\fl-fn-revise\08_KAT-051\2026-12-14_013419`
- info: Fulfilment Received Note for Products / Services FN260000000006204 is acknowledged and has been sent for posting at iGFMAS. Please click Alert/Notification to print the Fulfilment Received Note/Service and CoGSTR (if any).

