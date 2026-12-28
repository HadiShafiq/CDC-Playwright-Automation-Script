# UI backlog (generated)

Statuses SIT reaches on screens that are proven only by simulation. Goal (user 2026-12-12): reach each through the UI
with a registry flow, and record every condition (branch) met on the way. Edit `registry/ui-backlog.json` (state, flow,
conditions, notes), then `node scripts/ui-backlog.mjs`. Recount first: `QA_TOOL=coverage` coverage tool.

Source: 2026-12-24T14:03:11+08:00. **TODO** 150 (Not started) · **EXPLORING** 0 (Screens/conditions being explored) · **BLOCKED** 0 (Blocked (see notes)) · **DONE_UI** 67 (Reached through the UI (run))


## CM / CE

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 15002 | Extension Recommendation | FLOW | TODO |  | RNE021226-0021 |  |
| 15005 | Item Code Request Completed | UI_NO_FLOW | TODO |  | RNE021226-0021 |  |
| 15007 | Extension Code Acknowledgement | FLOW_MANUAL | TODO |  | RNE021226-0021 |  |

## CM / CU

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 15006 | Item Code Acknowledgement | FLOW_MANUAL | TODO |  | RNC021226-0006 |  |
| 15016 | Pending Item Code Creation (Revise) | UI_NO_FLOW | TODO |  | RNC021226-0006 |  |

## CT / AC

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 56000 | Pending Draft Agreement Creation | UI_NO_FLOW | TODO |  | CT260000000002301 |  |
| 56050 | Pending Draft Agreement Approval | UI_NO_FLOW | TODO |  | CT260000000002301 |  |
| 56100 | Pending Draft Agreement Revision | UI_NO_FLOW | TODO |  | CT260000000002301 |  |
| 56150 | Pending Draft Agreement Revision Approval | UI_NO_FLOW | TODO |  | CT260000000002301 |  |
| 56250 | Pending Final Agreement Update | UI_NO_FLOW | TODO |  | CT260000000002301 |  |
| 56300 | Pending Final Agreement Approval | UI_NO_FLOW | TODO |  | CT260000000002301 |  |
| 56350 | Pending Final Agreement Revision | UI_NO_FLOW | TODO |  | CT260000000002301 |  |
| 56400 | Pending Final Agreement Revision Approval | UI_NO_FLOW | TODO |  | CT260000000002301 |  |
| 56850 | Pending Agreement Revision | UI_NO_FLOW | TODO |  | CT260000000002301 |  |
| 56900 | Pending Agreement Revision Approval | UI_NO_FLOW | TODO |  | CT260000000002301 |  |
| 56950 | Pending Draft Agreement Creation Cancelled | UI_NO_FLOW | TODO |  | CT260000000002301 |  |
| 56955 | Pending Draft Agreement Approval Cancelled | UI_NO_FLOW | TODO |  | CT260000000002301 |  |
| 56960 | Pending Draft Agreement Revision Cancelled | UI_NO_FLOW | TODO |  | CT260000000002301 |  |
| 56965 | Pending Draft Agreement Revision Approval Cancelled | UI_NO_FLOW | TODO |  | CT260000000002301 |  |
| 56970 | Pending Final Agreement Update Cancelled | UI_NO_FLOW | TODO |  | CT260000000002301 |  |
| 56975 | Pending Final Agreement Approval Cancelled | UI_NO_FLOW | TODO |  | CT260000000002301 |  |
| 56980 | Pending Final Agreement Revision Cancelled | UI_NO_FLOW | TODO |  | CT260000000002301 |  |
| 56985 | Pending Final Agreement Revision Approval Cancelled | UI_NO_FLOW | TODO |  | CT260000000002301 |  |

## CT / COM

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 59000 | Pending Contract Owner Submission | UI_NO_FLOW | DONE_UI | ct-com-draft-cancel (ct) | CT260000000002293 | Contract Maintenance > Option > Contract Owner Management > Save (nothing submitted) COM as 580401035583 with PTJ 24010103 (as CT-291).; SIT 2 years: COM starts at 59000 on Save; reached via UI 2026-12-14 on CT260000000002351 (run ct-com-draft-cancel_20261214-023122) |
| 59250 | Contract Owner Management Cancelled | UI_NO_FLOW | DONE_UI | ct-com-draft-cancel (ct) | CT260000000002293 | Only from the draft 59000: My Task > the draft > Cancel; SIT 2 years: 59000 > 59250; reached via UI 2026-12-14 on CT260000000002351 (run ct-com-draft-cancel_20261214-023122) |

## CT / FA

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 51100 | Pending Amendment With Supplemental Revision | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 51150 | Pending Amendment With Supplemental Revision Approval | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 51210 | Pending Meeting Confirmation Revision | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 51260 | Pending Decision by the Approving Authority at the Ministry / Jabatan Level Revision | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 51405 | Pending Supplemental Contract Letter Approval | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 51410 | Pending Supplemental Contract Letter Revision | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 51420 | Pending Supplemental Contract Letter Revision Approval | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 51600 | Amendment With Supplemental Contract Rejected | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 51650 | Amendment With Supplemental Contract Cancelled | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 51800 | Pending Decision by the Approving Authority at the Ministry of Finance Level | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 51850 | Pending Cancellation Acknowledgement Amendment With Supplemental Contract | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 51950 | Pending Rejection Acknowledgement of Supplemental Contract Letter | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 51960 | Cancelled due to Disciplinary Action | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 51961 | Cancelled due to Bumiputera Status has been Cancelled | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 51970 | Rejected due to Disciplinary Action | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 51971 | Rejected due to Bumiputera Status has been Cancelled | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 51990 | Pending Cancellation Acknowledgement due to Disciplinary Action | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 51991 | Pending Cancellation Acknowledgement due to Bumiputera Status has been Cancelled | UI_NO_FLOW | TODO |  | CT260000000002328 |  |

## CT / FD

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 50200 | Pending Fulfilment Details Revision | UI_NO_FLOW | TODO |  | CT260000000002301 |  |
| 50250 | Pending Fulfilment Details Revision Approval | UI_NO_FLOW | TODO |  | CT260000000002301 |  |

## CT / FS

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 53000 | Pending Suspension Submission | UI_NO_FLOW | DONE_UI | ct-fs-draft-cancel (ct) | CT260000000002308 | Contract Maintenance > Option > Suspend Contract > Save (nothing submitted); SIT 2 years: FS starts at 53000 on Save; reached via UI 2026-12-14 on CT260000000002351 (run ct-fs-draft-cancel_20261214-020120) |
| 53300 | Contract Suspension Cancelled | UI_NO_FLOW | DONE_UI | ct-fs-draft-cancel (ct) | CT260000000002308 | Only from the draft 53000: My Task > the draft > Cancel; SIT 2 years: 53000 > 53300; reached via UI 2026-12-14 on CT260000000002351 (run ct-fs-draft-cancel_20261214-020120) |

## CT / FT

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 52000 | Pending Termination Submission | UI_NO_FLOW | DONE_UI | ct-ft-draft-cancel (ct) | CT260000000002293 | Contract Maintenance > Option > Termination > Save (nothing submitted) FT Save needs Termination Decision + Decision Date (ERR-100022).; SIT 2 years: FT starts at 52000 on Save; reached via UI 2026-12-14 on CT260000000002351 (run ct-ft-draft-cancel_20261214-022922) |
| 52350 | Contract Termination Cancelled | UI_NO_FLOW | DONE_UI | ct-ft-draft-cancel (ct) | CT260000000002293 | Only from the draft 52000: My Task > the draft > Cancel; SIT 2 years: 52000 > 52350; reached via UI 2026-12-14 on CT260000000002351 (run ct-ft-draft-cancel_20261214-022922) |

## CT / FW

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 54500 | Pending Amendment Without Supplemental Submission | UI_NO_FLOW | DONE_UI | ct-fw-draft-cancel (ct) | CT260000000002301 | Contract Maintenance > Option > Amendment Without Supplement > Save (nothing submitted); SIT 2 years: FW starts at 54500 on Save; reached via UI 2026-12-14 on CT260000000002351 (run ct-fw-draft-cancel_20261214-020914) |
| 54800 | Amendment Without Supplemental Cancelled | UI_NO_FLOW | DONE_UI | ct-fw-draft-cancel (ct) | CT260000000002301 | Only from the draft 54500: My Task > the draft > Cancel; SIT 2 years: 54500 > 54800; reached via UI 2026-12-14 on CT260000000002351 (run ct-fw-draft-cancel_20261214-020914) |

## CT / NT

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 54850 | Pending Notification Setting Submission | UI_NO_FLOW | DONE_UI | ct-nt-draft-cancel (ct) | CT260000000002301 | Contract Maintenance > Option > Notification Setting > Save (nothing submitted); SIT 2 years: NT starts at 54850 on Save; reached via UI 2026-12-14 on CT260000000002351 (run ct-nt-draft-cancel_20261214-021019) |
| 54990 | Notification Setting Cancelled | UI_NO_FLOW | DONE_UI | ct-nt-draft-cancel (ct) | CT260000000002301 | Only from the draft 54850: My Task > the draft > Cancel; SIT 2 years: 54850 > 54990; reached via UI 2026-12-14 on CT260000000002351 (run ct-nt-draft-cancel_20261214-021019) |

## CT / RA

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 59100 | Pending Designation of Contract Administrator Submission | UI_NO_FLOW | DONE_UI | ct-ra-draft-cancel (ct) | CT260000000002301 | Contract Maintenance > Option > Request Designation of Contract Administrator > Save (nothing submitted) RA Save needs an officer picked (ERR-750054).; SIT 2 years: RA starts at 59100 on Save; reached via UI 2026-12-14 on CT260000000002351 (run ct-ra-draft-cancel_20261214-023023) |
| 59301 | Contract Administrator Designation Application completed | UI_NO_FLOW | DONE_UI | ct-admin-owner (ct) | CT260000000002301 | The CONTRACT OWNER (580401035583) Option > Request Designation of Contract Administrator > officer > Submit; no approval (by another officer it is 59150 > approve 59300); SIT DB: 59301 first row 40x, 59100 > 59301 17x; reached via UI 2026-12-14 on CT260000000002351 (run ct-admin-owner_20261214-141917) |
| 59400 | Contract Administrator Designation Application Cancelled | UI_NO_FLOW | DONE_UI | ct-ra-draft-cancel (ct) | CT260000000002301 | Only from the draft 59100: My Task > the draft > Cancel; SIT 2 years: 59100 > 59400; reached via UI 2026-12-14 on CT260000000002351 (run ct-ra-draft-cancel_20261214-023023) |

## CT / SA

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 57000 | Pending Draft Supplemental Agreement Creation | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 57050 | Pending Draft Supplemental Agreement Approval | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 57250 | Pending Final Supplemental Agreement Update | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 57300 | Pending Final Supplemental Agreement Approval | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 57850 | Pending Supplemental Agreement Revision | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 57900 | Pending Supplemental Agreement Revision Approval | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 57950 | Pending Draft Supplemental Agreement Creation Cancelled | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 57955 | Pending Draft Supplemental Agreement Approval Cancelled | UI_NO_FLOW | TODO |  | CT260000000002328 |  |
| 57970 | Pending Final Supplemental Agreement Update Cancelled | UI_NO_FLOW | TODO |  | CT260000000002328 |  |

## CT / XA

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 59110 | Pending Remove Designation of Contract Administrator Submission | UI_NO_FLOW | DONE_UI | ct-xa-draft-cancel (ct) | CT260000000002301 | Contract Maintenance > Option > Remove Designation of Contract Administrator > Save (nothing submitted) XA only after an approved designation, by the designated officer 870926145529 (ct-admin-designation first).; SIT 2 years: XA starts at 59110 on Save; reached via UI 2026-12-14 on CT260000000002351 (run ct-xa-draft-cancel_20261214-023335) |
| 59310 | Contract Administrator Designation Cancellation Application completed | UI_NO_FLOW | DONE_UI | ct-admin-owner (ct) | CT260000000002301 | After an approved designation (RA 59300): the CONTRACT OWNER (580401035583) Option > Remove Designation of Contract Administrator > Submit; no approval (by the designated officer it is 59160 > approve); SIT DB: 59310 first row 50x, 59110/59160 > 59310; reached via UI 2026-12-14 on CT260000000002351 (run ct-admin-owner_20261214-141917) |
| 59410 | Remove Designation of Contract Administrator Cancelled | UI_NO_FLOW | DONE_UI | ct-xa-draft-cancel (ct) | CT260000000002301 | Only from the draft 59110: My Task > the draft > Cancel; SIT 2 years: 59110 > 59410; reached via UI 2026-12-14 on CT260000000002351 (run ct-xa-draft-cancel_20261214-023335) |

## FL / CO

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 41510 | Pending Partial Fulfilment | UI_NO_FLOW | DONE_UI | fl-sd-reject / fl-contract-inv-maint (fl) with a partial delivery | CO260000000006653 | Supplier delivers part of the CO (--var KAT-060.DeliveryQuantity=2 --var KAT-060.DeliveryAmount=60000), Receiving Officer submits and approver approves the FRN (KAT-061/062) > 41510; Reached via UI 2026-12-14: CO260000000007049 41505 > 41510 after FN260000000006207 43010 (run fl-contract-inv-maint_20261214-162402) |
| 41517 | Pending Revision (Invoice Cancellation) | UI_NO_FLOW | TODO |  | CO260000000006653 |  |
| 41520 | Pending Debit Note Approval | UI_NO_FLOW | TODO |  | CO260000000006653 |  |
| 41527 | Pending Payment Instruction Query Verification | UI_NO_FLOW | TODO |  | CO260000000006653 |  |
| 41535 | Closed | UI_NO_FLOW | TODO |  | CO260000000006653 |  |
| 41540 | Complete for Payment Process | UI_NO_FLOW | TODO |  | CO260000000006653 |  |
| 41630 | Pending Cancellation Submission | UI_NO_FLOW | TODO |  | CO260000000006653 |  |
| 41900 | Cancelled | UI_NO_FLOW | TODO |  | CO260000000006653 |  |
| 41930 | Closed - Manual Action By User | UI_NO_FLOW | TODO |  | CO260000000006653 |  |
| 41931 | Closed/Manual Payment | UI_NO_FLOW | TODO |  | CO260000000006653 |  |

## FL / CR

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 40500 | Pending Contract Request Creation | UI_NO_FLOW | DONE_UI | fl-cr-cancel (fl) | CR260000000006054 | KAT-057 with --var KAT-057.SubmitAction=Save --var KAT-057.CheckpointStatus=40500 (active contract with FD + agreement); reached via UI 2026-12-14: CR260000000006651 (run fl-cr-reject_20261214-011048) |
| 40515 | Pending Revision | UI_NO_FLOW | DONE_UI | fl-cr-revise (fl) | CR260000000006054 | From 40510: approver task Review CR > Revise (remark); SIT DB 2026-12-14: 40510 > 40515 104x; reached via UI: CR260000000006649 (run fl-cr-revise_20261214-010309) |
| 40520 | Pending Revision Approval | UI_NO_FLOW | DONE_UI | fl-cr-revise (fl) | CR260000000006054 | From 40515: requisitioner task Revise CR > Submit; approver Approve > 40800; SIT DB 2026-12-14: 40515 > 40520 90x; reached via UI: CR260000000006649 (run fl-cr-revise_20261214-010309) |
| 40620 | Pending Query Verification | UI_NO_FLOW | TODO |  | CR260000000006054 |  |
| 40810 | Rejected | UI_NO_FLOW | DONE_UI | fl-cr-reject (fl) | CR260000000006054 | From 40510: approver Reject with remark; SIT DB 2026-12-14: 40510 > 40810 6x; reached via UI: CR260000000006650 (run fl-cr-reject_20261214-010806) |
| 40900 | Cancelled | UI_NO_FLOW | DONE_UI | fl-cr-cancel (fl) | CR260000000006054 | From the draft (40500): requisitioner task Submit CR > Cancel; SIT also cancels approved CRs (40800 > 40900 21x), screen not probed; reached via UI 2026-12-14: CR260000000006651 (run fl-cr-cancel_20261214-011521) |

## FL / DN

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 45000 | Pending Debit Note Approval | UI_NO_FLOW | TODO |  | DN260000000004802 |  |
| 45100 | Awaiting iGFMAS Response | FLOW_MANUAL | TODO |  | DN260000000004802 |  |
| 45400 | Cancelled | UI_NO_FLOW | TODO |  | DN260000000004802 |  |

## FL / DO

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 42030 | Pending Cancellation Submission | UI_NO_FLOW | TODO |  | 01309H005M2600504 |  |
| 42810 | Rejected | UI_NO_FLOW | DONE_UI | fl-do-reject (fl) | 01309H005M2600504 | Receiving Officer task Create FRN on a DO at 42000 > Reject (a saved FRN is rejected with it); SIT DB: 42000 > 42810 107x; reached via UI 2026-12-14: DO 01400K003S2600005 (run fl-do-reject_20261214-123003) |

## FL / FN

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 43000 | Pending Acknowledgement | UI_NO_FLOW | DONE_UI | fl-frn-save (fl) | FN260000000005812 | Receiving Officer task Create FRN on a DO at 42000 (Save / Submit / Reject) > Save; SIT DB: FN created at 43000 585x; reached via UI 2026-12-14: FN260000000006205 on DO 01400K003S2600005 (run fl-frn-save_20261214-122415) |
| 43004 | Pending Revision | UI_NO_FLOW | DONE_UI | fl-fn-revise (fl) | FN260000000005812 | From 43002: Acknowledge Officer task Approve FRN (Save / Approve / Revise / Reject) > Revise with remark; SIT DB 2026-12-14: 43002 > 43004 43x; reached via UI: FN260000000006204 (run fl-fn-revise_20261214-013418) |
| 43006 | Pending Revision Approval | UI_NO_FLOW | DONE_UI | fl-fn-revise (fl) | FN260000000005812 | From 43004: Receiving Officer task Revise FRN > Submit; then KAT-051 Approve > 43010; SIT DB 2026-12-14: 43004 > 43006 34x; reached via UI: FN260000000006204 (run fl-fn-revise_20261214-013418) |
| 43030 | Pending Cancellation Submission | UI_NO_FLOW | TODO |  | FN260000000005812 |  |
| 43810 | Rejected | FLOW | DONE_UI | fl-do-reject (fl) after fl-frn-save | FN260000000005812 | FRN saved (43000), then the Receiving Officer rejects its DO: FN 43000 > 43810 (also 43002 > 43810 by the FRN approver, fl-fn-reject); Reached via UI 2026-12-14: FN260000000006205 43000 > 43810 when DO 01400K003S2600005 was rejected (runs fl-frn-save_20261214-122415, fl-do-reject_20261214-123003) |
| 43900 | Cancelled | UI_NO_FLOW | TODO |  | FN260000000005812 |  |

## FL / IN

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 44000 | Pending Invoice Creation | UI_NO_FLOW | TODO |  | 01400K003S2600003 |  |
| 44017 | Pending Revision (Invoice Cancellation) | UI_NO_FLOW | TODO |  | 01400K003S2600003 |  |
| 44130 | Pending Cancellation Submission | UI_NO_FLOW | TODO |  | 01400K003S2600003 |  |

## FL / PA

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 46000 | Pending Payment Match | FLOW_MANUAL | TODO |  | PA260000000006421 |  |
| 46002 | Pending Payment Instruction Query Verification | FLOW_MANUAL | TODO |  | PA260000000006421 |  |
| 46003 | Pending Revision (Invoice Cancellation) | UI_NO_FLOW | TODO |  | PA260000000006414 |  |
| 46900 | Cancelled | UI_NO_FLOW | TODO |  | PA260000000006414 |  |

## FL / PO

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 41017 | Pending Revision (Invoice Cancellation) | UI_NO_FLOW | TODO |  | PO260000000007218 |  |
| 41020 | Pending Debit Note Approval | UI_NO_FLOW | TODO |  | PO260000000007218 |  |
| 41027 | Pending Payment Instruction Query Verification | UI_NO_FLOW | TODO |  | PO260000000007218 |  |
| 41035 | Closed | UI_NO_FLOW | TODO |  | PO260000000007218 |  |
| 41040 | Complete for Payment Process | UI_NO_FLOW | TODO |  | PO260000000007218 |  |
| 41130 | Pending Cancellation Submission | UI_NO_FLOW | TODO |  | PO260000000007218 |  |
| 41310 | Rejected | UI_NO_FLOW | TODO |  | PO260000000007218 |  |
| 41400 | Cancelled | UI_NO_FLOW | TODO |  | PO260000000007218 |  |
| 41421 | Closed/Manual Payment | UI_NO_FLOW | TODO |  | PO260000000007218 |  |

## FL / PR

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 40015 | Pending Revision | UI_NO_FLOW | DONE_UI | fl-pr-revise (fl) | PR260000000005074 | From 40010: approver task Review PR (Revise needs a remark); SIT DB 2026-12-14: 40010 > 40015 75x; reached via UI: PR260000000005469 (run fl-pr-revise_20261214-003608) |
| 40020 | Pending Revision Approval | UI_NO_FLOW | DONE_UI | fl-pr-revise (fl) | PR260000000005074 | From 40015: requisitioner task Revise PR; tick "I declare" (else ERR-745071) and Submit; approver Approve > 40300; SIT DB 2026-12-14: 40015 > 40020 54x; reached via UI: PR260000000005469 (run fl-pr-revise_20261214-003608) |
| 40120 | Pending Query Verification | UI_NO_FLOW | TODO |  | PR260000000005074 |  |
| 40310 | Rejected | UI_NO_FLOW | DONE_UI | fl-pr-reject (fl) | PR260000000005074 | From 40010: approver Reject with remark; SIT DB 2026-12-14: 40010 > 40310 2x; reached via UI: PR260000000005470 (run fl-pr-reject_20261214-004859) |
| 40400 | Cancelled | UI_NO_FLOW | DONE_UI | fl-pr-cancel (fl) | PR260000000005074 | From 40000 (RN approved, PR not yet submitted): requisitioner task Submit PR (keyed by the RN) > Cancel; SIT DB 2026-12-14: 40000 > 40400 15x, 40300 > 40400 6x; reached via UI: PR260000000005468 (run fl-pr-cancel_20261214-003522) |

## FL / SD

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 47000 | Pending Submission | UI_NO_FLOW | DONE_UI | fl-sd-cancel (fl) | SD260000000002802 | Order at Pending Partial Fulfilment (PO 41010 / CO 41510); Supplier: Fulfilment Maintenance > P1/P2, Document Type Purchase Order > order > Option > Stop Delivery Instruction > Justification > Save; SIT DB: created at 47000 106x; reached via UI 2026-12-14: SD260000000003401 on CO260000000007049 (run fl-sd-cancel_20261214-165124) |
| 47810 | Rejected | UI_NO_FLOW | DONE_UI | fl-sd-reject (fl) | SD260000000002802 | Supplier Stop Fulfilment > Sign (47005); approver task Review SD (Save / Approve / Reject) > Reject; SIT DB: 47005 > 47810 15x; reached via UI 2026-12-14: SD260000000003402 (run fl-sd-reject_20261214-165240) |
| 47900 | Cancelled | UI_NO_FLOW | DONE_UI | fl-sd-cancel (fl) | SD260000000002802 | From 47000: the supplier task of the SD (Save / Submit / Cancel) > Cancel; SIT DB: 47000 > 47900 17x; reached via UI 2026-12-14: SD260000000003401 (run fl-sd-cancel_20261214-165124) |

## SC / BPK

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 60154 | Pending BPK Revision Approval | UI_NO_FLOW | TODO |  | QT260000000004524 |  |

## SC / CMT

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 60203 | Pending Committee Formation Revision | FLOW | DONE_UI |  | QT260000000004524 |  |
| 60204 | Pending Committee Formation Revision Approval | FLOW | DONE_UI |  | QT260000000004524 |  |
| 60209 | Proceed Manual Due To PTJ Code Changed | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 60212 | Pending Committee Formation Update Approval | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 60213 | Pending Committee Formation Update (Revision) | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 60214 | Pending Committee Formation Update Approval (Revision) | UI_NO_FLOW | TODO |  | QT260000000004524 |  |

## SC / EC

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 62059 | Pending Document Compliance and Proposal Evaluation (Revision) | UI_NO_FLOW | TODO |  | QT260000000004709 |  |

## SC / FEC

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 62158 | Pending Financial Proposal Evaluation (Revision) | FLOW | DONE_UI |  | QT260000000004524 |  |

## SC / LA

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 62500 | Pending Letter Of Acceptance Submission | FLOW | DONE_UI |  | LA260000000004238 |  |
| 62501 | Pending Letter Of Acceptance Approval | UI_NO_FLOW | DONE_UI |  | LA260000000004238 |  |
| 62502 | Pending Letter of Acceptance Revision | FLOW | DONE_UI |  | LA260000000004238 |  |
| 62507 | Letter of Acceptance Rejected | FLOW | DONE_UI |  | LA260000000004238 |  |
| 62508 | Pending Letter of Acceptance Revision Approval | FLOW | DONE_UI |  | LA260000000004238 |  |
| 62509 | Cancelled | FLOW | DONE_UI |  | LA260000000004238 |  |
| 62520 | Pending Acknowledgement Receipt's Letter Of Acceptance (Supplier Action) | FLOW | DONE_UI | dloa-return-supplier (direct-loa) | LA260000000004238 | SIT DB 2026-12-13: every LOA that ever reached 62520-62523 has SC_LOI_LOA.DOC_TYPE=PR (SC_PURCHASE_REQUEST -> SC_REQUEST_NOTE: SQ -> RN -> LOA, our flow dloa-from-dp-rn, KAT-025); none is a QT LOA (QT) or a Manual LOA (NG); PR LOA at 62505: Desk Officer task Verify LOA sends it back to the supplier -> 62520; supplier Accept LOA again -> 62505; Verify -> 62506 (SIT LA260000000004158, 2026-11-18; 64 PR LOAs); QT LOA (LA260000000004376, 2026-12-13): Verify LOA screen has only Verify (enabled after download) and a disabled Verification And Approval tab: no return to supplier; DONE 2026-12-13 via UI on our PR LOA LA260000000004377: Verify LOA > Supplier Action (62520) > supplier Re-Submit (62505) > KAT-027 Verify (62506); runs dloa-return-supplier_20261213-083350, dloa-return-supplier_20261213-084334 |
| 62521 | Pending Cancellation Letter of Acceptance | FLOW | DONE_UI | dloa-cancel-reject / dloa-cancel-approve (direct-loa) | LA260000000004238 | SIT DB 2026-12-13: every LOA that ever reached 62520-62523 has SC_LOI_LOA.DOC_TYPE=PR (SC_PURCHASE_REQUEST -> SC_REQUEST_NOTE: SQ -> RN -> LOA, our flow dloa-from-dp-rn, KAT-025); none is a QT LOA (QT) or a Manual LOA (NG); PR LOA at 62500/62501/62502 -> 62521, BPM task Approve Cancellation to the LOA approver (SIT LA260000000001483 from 62500, LA260000000003780 from 62501, LA260000000002938 from 62502); the second 62521 row is written by the LOA creator; a draft 62500 cancelled by its creator usually goes straight to 62509 (26 LOAs since 2025-11, e.g. our WIP LA260000000004372-4374, flow la-cancel); what makes SIT ask for approval is still open; QT LOA LA260000000004376 at 62504: Quotation/Tender Maintenance (doc type LOA) Option = View only; reached via UI 2026-12-13: LA260000000004378 Option > Cancel (Prepared By officer, attachment mandatory) (runs dloa-cancel-reject_20261213-095034, dloa-cancel-approve_20261213-095258) |
| 62522 | Letter of Acceptance Cancellation Approved | FLOW_MANUAL | DONE_UI | dloa-cancel-approve (direct-loa) | LA260000000004238 | SIT DB 2026-12-13: every LOA that ever reached 62520-62523 has SC_LOI_LOA.DOC_TYPE=PR (SC_PURCHASE_REQUEST -> SC_REQUEST_NOTE: SQ -> RN -> LOA, our flow dloa-from-dp-rn, KAT-025); none is a QT LOA (QT) or a Manual LOA (NG); approver (e.g. 580401035583) task Approve Cancellation: Approve -> 62522 -> 62509; reached via UI 2026-12-13: approver Approve > 62522 > 62509 (run dloa-cancel-approve_20261213-095258) |
| 62523 | Letter of Acceptance Cancellation Rejected | FLOW_MANUAL | DONE_UI | dloa-cancel-reject (direct-loa) | LA260000000004238 | SIT DB 2026-12-13: every LOA that ever reached 62520-62523 has SC_LOI_LOA.DOC_TYPE=PR (SC_PURCHASE_REQUEST -> SC_REQUEST_NOTE: SQ -> RN -> LOA, our flow dloa-from-dp-rn, KAT-025); none is a QT LOA (QT) or a Manual LOA (NG); approver task Approve Cancellation: Reject -> 62523, then back to the status before the request (LA250000000006134/6153: 62523 -> 62500; last 2025-11-17); reached via UI 2026-12-13: approver Reject > 62523 > back to 62500 in 5 s (run dloa-cancel-reject_20261213-095034) |

## SC / LI

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 62402 | Pending Letter Of Intent Revision | UI_NO_FLOW | DONE_UI |  | QT260000000004539 |  |
| 62406 | Letter of Intent Rejected | UI_NO_FLOW | TODO |  | QT260000000004539 |  |
| 62407 | Pending Letter Of Intent Revision Approval | UI_NO_FLOW | DONE_UI |  | QT260000000004539 |  |
| 62408 | Cancelled | UI_NO_FLOW | TODO |  | QT260000000004539 |  |

## SC / OC

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 62008 | Pending Compliance Verification (Revision) | FLOW | DONE_UI |  | QT260000000004524 |  |

## SC / PCB

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 60250 | Pending Procurement Board Approval | UI_NO_FLOW | TODO |  | QT260000000004735 |  |
| 60251 | Procurement Board Approval Approved | UI_NO_FLOW | TODO |  | QT260000000004735 |  |
| 60253 | Pending Procurement Board Revision | UI_NO_FLOW | TODO |  | QT260000000004735 |  |

## SC / PD

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 60803 | Pending Request Note Creation | UI_NO_FLOW | TODO |  | PD260000000000502 |  |

## SC / PI

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 60750 | Pending Submission | UI_NO_FLOW | DONE_UI | dp-pi-cancel (dp) | PI260000000000804 | Requisitioner (Add to Compare, KAT-029) presses Save instead of Submit: --var KAT-029.SubmitAction=Save --var KAT-029.CheckpointStatus=60750; task Start Purchase Inquiry stays with the creator (Cancel / Submit / Save); reached via UI 2026-12-13: PI260000000000884 (run dp-compare_20261213-212922) |
| 60752 | Pending Request Note Creation | FLOW | TODO | dp-compare (dp) | PI260000000000804 | After the invited supplier replies (KAT-030) the Item Inquiry moves 60751 > 60752 by itself; already reached on our PI260000000000804 (run dp-compare_20261123-204543): 60751 20:46:52 > 60752 21:07:24 > 60753 (RN created); KAT-030 now carries checkpoint.db 60752 |
| 60754 | Cancelled | UI_NO_FLOW | DONE_UI | dp-pi-cancel (dp) | PI260000000000804 | From the draft (60750): creator Cancel on task Start Purchase Inquiry; SIT also cancels from 60752 (14x), screen not probed; SIT DB 2026-12-13 (PI, last year): 60750 > 60754 1x, 60752 > 60754 14x; reached via UI 2026-12-13: PI260000000000884 Cancel > "Item Inquiry … is cancelled." (run dp-pi-cancel_20261213-213501) |

## SC / QT

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 60016 | Pending Proposal Re-Evaluation | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 60017 | Re-Finalization | UI_NO_FLOW | DONE_UI |  | QT260000000004524 |  |
| 60027 | Pending Specification Preparation (Revision) | FLOW | DONE_UI |  | QT260000000004524 |  |
| 60028 | Pending Specification Approval | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 60029 | Pending Procurement Board Approval | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 60033 | Pending Reform New Committee | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 60034 | Pending Specification Committee Chairperson Sign Off | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 60035 | Pending Reschedule Publication | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 60036 | Pending Reschedule Proposal Closing Date | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 60040 | Pending Specification Changes Endorsement | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 60046 | QT Cancellation Request From User Approved By BPK,MoF | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 60049 | Pending Recommendation (Revise Briefing Paper) | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 60051 | Pending Document Approval for Publication (Reschedule) | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 60053 | Cancelled Due To No Supplier Passed Technical Evaluation And Qualified For Presentation/Demonstration | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 60055 | Pending Quotation / Tender Submission | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 60056 | Pending Request Review from eGPA | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 60057 | Pending Reschedule (eGPA) | UI_NO_FLOW | TODO |  | QT260000000004524 |  |

## SC / RN

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 60700 | Pending Submission | UI_NO_FLOW | DONE_UI | dp-rn-cancel (dp) | RN260000000004918 | Requisitioner (Add to Cart, KAT-028) presses Save instead of Submit: --var KAT-028.SubmitAction=Save --var KAT-028.CheckpointStatus=60700; Task "Create Direct Purchase" (no assignee) stays with the creator; screen: << Item Search / Save / Submit / Cancel; SIT DB 2026-12-13 (RN, last year): 60700 > 60701 (submit) 238x, 60700 > 60704 11x, 60701 > 60702 305x, 60702 > 60707 208x, 60707 > 60703 52x, 60707 > 60702 29x, 60701 > 60705 26x; reached via UI 2026-12-13: RN260000000005120 (run dp-add-to-cart_20261213-205852) |
| 60702 | Pending Revision | UI_NO_FLOW | DONE_UI | dp-rn-revise (dp) | RN260000000004918 | From 60701: approver task "Review Direct Purchase" (Save / Approve / Revise / Reject); remark mandatory for revision; SIT DB 2026-12-13 (RN, last year): 60700 > 60701 (submit) 238x, 60700 > 60704 11x, 60701 > 60702 305x, 60702 > 60707 208x, 60707 > 60703 52x, 60707 > 60702 29x, 60701 > 60705 26x; reached via UI 2026-12-13: RN260000000005118 Revise > "is sent for revision." (run dp-rn-revise_20261213-205313) |
| 60704 | Cancelled | UI_NO_FLOW | DONE_UI | dp-rn-cancel (dp) | RN260000000004918 | Only from the draft (60700): creator opens the Create Direct Purchase task and presses Cancel (no reason, no approval); SIT DB 2026-12-13 (RN, last year): 60700 > 60701 (submit) 238x, 60700 > 60704 11x, 60701 > 60702 305x, 60702 > 60707 208x, 60707 > 60703 52x, 60707 > 60702 29x, 60701 > 60705 26x; reached via UI 2026-12-13: RN260000000005120 Cancel > "Request Note … is cancelled." (run dp-rn-cancel_20261213-210454) |
| 60705 | Rejected | UI_NO_FLOW | DONE_UI | dp-rn-reject (dp) | RN260000000004918 | From 60701: approver Reject with remark (mandatory); final; SIT DB 2026-12-13 (RN, last year): 60700 > 60701 (submit) 238x, 60700 > 60704 11x, 60701 > 60702 305x, 60702 > 60707 208x, 60707 > 60703 52x, 60707 > 60702 29x, 60701 > 60705 26x; reached via UI 2026-12-13: RN260000000005119 Reject > "is rejected." (run dp-rn-reject_20261213-205508) |
| 60707 | Pending Revision Approval | UI_NO_FLOW | DONE_UI | dp-rn-revise (dp) | RN260000000004918 | From 60702: requisitioner (creator) Submit again; then approver Approve > 60703; SIT DB 2026-12-13 (RN, last year): 60700 > 60701 (submit) 238x, 60700 > 60704 11x, 60701 > 60702 305x, 60702 > 60707 208x, 60707 > 60703 52x, 60707 > 60702 29x, 60701 > 60705 26x; reached via UI 2026-12-13: RN260000000005118 resubmitted > 60707 > KAT-032 approve 60703 (run dp-rn-revise_20261213-205313) |

## SC / SF

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 62202 | Pending Escalation to BPK | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 62204 | Pending Bidding Coordination | UI_NO_FLOW | DONE_UI |  | QT260000000004524 |  |
| 62205 | Pending Bidding | UI_NO_FLOW | DONE_UI |  | QT260000000004524 |  |
| 62206 | Pending Bidding Escalation | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 62207 | Pending Confirmation Finalization Committee After Bidding | FLOW | DONE_UI |  | QT260000000004524 |  |
| 62208 | Pending Supplier Finalization After Bidding | FLOW | DONE_UI |  | QT260000000004524 |  |
| 62209 | Pending Multiple LOI Recommendation | UI_NO_FLOW | DONE_UI |  | QT260000000004524 |  |
| 62217 | Pending Confirmation Finalization Committee (Reverse LOI Status) | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 62218 | Supplier Finalization Preparation (Reverse LOI Status) | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 62221 | Pending Confirmation Finalization Committee (Reverse LOA Status) | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 62222 | Supplier Finalization Preparation (Reverse LOA Status) | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 62229 | Pending Supplier Finalization Decision (Revision) | FLOW | DONE_UI |  | QT260000000004524 |  |
| 62230 | Pending Supplier Finalization After Bidding (Revision) | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 62231 | Pending Multiple LOI Recommendation (Revision) | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 62233 | Pending Jawatankuasa Perolehan Kerajaan di Peringkat Perbendaharaan Malaysia Decision After Bidding | UI_NO_FLOW | TODO |  | QT260000000004524 |  |

## SC / SQ

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 60854 | Cancelled | UI_NO_FLOW | DONE_UI | sq-cancel-draft (sq) | SQ260000000002371 | From the draft (60850): creator opens task "Submit Simple Quote" (<< Item Search / Save / Submit / Cancel) and presses Cancel; draft made with --var KAT-021.SubmitAction=Save --var KAT-021.CheckpointStatus=60850; A closed SQ (60852) is also cancelled by its creator from the Prepare Request Note task (SQ260000000002329, 135x 60852 > 60854); not automated; SIT DB 2026-12-13 (SQ, last year): 60850 > 60854 20x, 60852 > 60854 135x, always by the creator; reached via UI 2026-12-13: SQ260000000002415 (runs dloa-from-dp-rn_20261213-211432 Save > 60850, sq-cancel-draft_20261213-212131 > 60854) |

## SC / TEC

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 62109 | Pending Technical Proposal Evaluation (Revision) | FLOW | DONE_UI |  | QT260000000004524 |  |
| 62110 | Pending Technical Proposal Evaluation (Presentation / Demonstration) | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 62111 | Pending Technical Proposal Evaluation Endorsement (Presentation / Demonstration) | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 62112 | Pending Technical Proposal Evaluation Sign Off (Presentation / Demonstration) | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 62113 | Pending Technical Proposal Evaluation (Presentation / Demonstration - Revision) | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 62114 | Cancelled Due To No Supplier Passed Technical Evaluation And Qualified For Presentation/Demonstration. | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 62115 | Pending Cancellation | UI_NO_FLOW | TODO |  | QT260000000004524 |  |
| 62116 | Cancellation Approved | UI_NO_FLOW | TODO |  | QT260000000004524 |  |

## SM / SR

| Status | EN | Class | State | Flow | Simulated on | Conditions / notes |
|---|---|---|---|---|---|---|
| 20103 | Pending Review Site Visit Report - Before Approval | FLOW_MANUAL | TODO |  | KR-25112026-0001 |  |
| 20105 | Pending Site Visit | FLOW_MANUAL | TODO |  | KR-25112026-0001 |  |
| 20107 | Pending Reply Enquiry by Processing Officer | UI_NO_FLOW | TODO |  | KN-24112026-0035 |  |
| 20110 | Pending Site Visit Assignment - Before Approval | FLOW_MANUAL | TODO |  | KR-25112026-0001 |  |
| 20112 | Rejected by Processing Officer | FLOW_MANUAL | TODO |  | KR-25112026-0001 |  |
| 20113 | Rejected by Approver | FLOW_MANUAL | TODO |  | KR-25112026-0001 |  |
| 20116 | Pending Review Site Visit Report - After Approval | FLOW_MANUAL | TODO |  | KR-25112026-0001 |  |
| 20117 | Pending Site Visit Assignment - After Approval | FLOW_MANUAL | TODO |  | KR-25112026-0001 |  |
| 20188 | Delete Company | UI_NO_FLOW | TODO |  | KN-24112026-0035 |  |
| 20189 | Deleted by Contractor | UI_NO_FLOW | TODO |  | KN-24112026-0035 |  |
| 20190 | Deleted by Consultant | UI_NO_FLOW | TODO |  | KN-24112026-0035 |  |
| 20191 | MOF Account Cancelled by Contractor | FLOW | TODO |  | KR-25112026-0001 |  |
| 20192 | MOF Account Cancelled by Consultant | UI_NO_FLOW | TODO |  | KN-24112026-0035 |  |
| 20193 | Cancelled Pre-Registration Account | UI_NO_FLOW | TODO |  | KN-24112026-0035 |  |
| 20200 | Pending Application Enquiry | UI_NO_FLOW | TODO |  | KN-24112026-0035 |  |
| 20201 | Rejection | UI_NO_FLOW | TODO |  | KN-24112026-0035 |  |
| 20252 | Pending Payment Soft Cert Fee | UI_NO_FLOW | TODO |  | KN-24112026-0035 |  |
| 20301 | Pending Review Cancellation | FLOW_MANUAL | TODO |  | KR-25112026-0001 |  |
| 20398 | Pending Revise Application | UI_NO_FLOW | TODO |  | KN-24112026-0035 |  |
| 20399 | Cancellation Approved | FLOW_MANUAL | TODO |  | KR-25112026-0001 |  |
| 97350 | Cancelled Pre-Registration Account | UI_NO_FLOW | TODO |  | KN-24112026-0035 |  |
