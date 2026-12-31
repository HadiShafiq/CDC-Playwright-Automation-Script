# Automation repair log

One entry per failure investigated. Never change an expected result just to make a test pass.

| Date | Env | Scenario | Run ID | Failure classification | Root cause | Change made | Attempt | Rerun result |
|---|---|---|---|---|---|---|---|---|
| 2026-10-28 | SIT | MOF-001 | 154741 | Automation (framework) | Manual `tracing.start()` clashed with config `trace: retain-on-failure`, which already instruments CDP-attached contexts | Removed manual tracing from `fixtures/attached.ts` | 1 | Next failure (below) |
| 2026-10-28 | SIT | MOF-001 | 154808 | Automation locator | Quick link name is "Update MOF Profile Application**icon**" (img alt="icon" with no space), so `exact: true` missed it | Changed to `/^Update MOF Profile Application\b/` (wrong: `\b` can't match inside "Applicationicon") | 2 | FAIL, same error |
| 2026-10-28 | SIT | MOF-001 | 154915 | Automation locator | Confirmed from live outerHTML (step 12-link) | Changed to prefix regex `/^Update MOF Profile Application/` | 3 | PASS (run 155029) |
| 2026-10-28 | SIT | MOF-001 | 165640 | Automation (timing) | Test timeout of 120s was shorter than the 180s manual-login wait | `test.setTimeout(loginWait + 120s)` in MOF-001 | 1 | Run stopped by user before the result |
| 2026-10-28 | SIT | MOF-001 | 170027 | Automation locator | A fresh browser profile shows the SSO page in English ("Login ID", "Password", "Login"); locators only matched Malay | Locators accept both languages | 1 | PASS (run 170130) |
| 2026-10-28 | SIT | MOF-007/008 | 155029 | Application validation (not a defect) | Leaving Register Category Code(s) raises ERR-722661 and leaving Supporting Documents raises ERR-722537 | Built-in recovery: reload the draft from Task List and open the section directly | 1 | PASS |
| 2026-11-23 | SIT | ct-fd-agreement/KAT-040 | ct-fd-agreement_20261123-162306 | Test data (not locator, not application) | LA260000000004215 (DP-route LOA from SQ with DurationMonth 1) has a Nov-Dec 2026 contract: Schedule Start Period month list = Select One, November, December. KAT-040 defaults pick month index 5 for 2 identical schedules (no data workbook row bound) -> "Dropdown failed: fromMonth_0" after 3 tries. Failure before Save/Submit: FD still "Pending Fulfilment Details Creation" | None to the script. CT flow note: needs a Direct LOA contract with a longer period (as LA260000000004032 from KAT-002, 2026-10-30) | 1 | Next: dloa-oneoff-services then CT on its LA |
| 2026-11-23 | SIT | dloa-oneoff-services/KAT-002 | dloa-oneoff-services_20261123-163647 | Automation (timing) | LOA signer search found "Siti Roveah Binti Simon 590401107064" but click+double-click on the row did not register; signer/designation empty, leaving the section -> "LOA Signer Designation is mandatory." -> zone radio not reachable (click timeout). LOA not saved (LOA No System Generated) | runtime.ts ensureLovSignerSelected: after the double-click, check input[id$=":lovUser:lovUserlov"] is filled, re-select up to 3x, else fail with the real reason (affects KAT-001..006, 011..020, 025) | 1 | rerun below |
| 2026-11-23 | SIT | (all) | - | Security | Playwright traces (trace.zip in test-results/ and reports/html) record typed values in plain text, incl. login passwords; one was shown in the Claude chat while reading a trace | trace off by default (TRACE=1 to enable); all traces deleted; scan: 0 passwords in .data, evidence, reports, knowledge and tracked files | - | user advised to consider changing that SIT test password |
| 2026-11-23 | SIT | dloa-schedule-services/KAT-005 | dloa-schedule-services_20261123-173040 | Automation (timing) | Supplier "MOF FL LLP 6" selected by the double-click; popup closed after the 3 s check, then the forced "Select" click (slbtn) waited 30 s -> timeout. LOA not saved | convert.mjs REPAIR: wait up to 10 s for the popup to close, click "Select" only if still visible, never forced (17 Direct LOA create steps regenerated) | 1 | not rerun yet (batch stopped by low memory) |
| 2026-11-23 | SIT | dloa-schedule-product/KAT-004 | dloa-schedule-product_20261123-171924 | Test data (dates) | Submit rejected: "End date should be in contract validity period in Fulfilment Schedule. (ERR-760348)" (also "No. is mandatory." while filling); Katalon schedule data vs a contract starting today. Passed 2026-10-30 | none yet: needs the schedule rows checked against the contract period | 1 | open |
| 2026-11-23 | SIT | dloa-schedule-product-services/KAT-006 | dloa-schedule-product-services_20261123-173458 | Interrupted | Batch stopped by Claude Code (system low on memory) 17:35, KAT-006 had only reached the home page (log ends 17:35:13), nothing entered | needs "qa reconcile --redo" by the tester before resuming | - | waiting for user |
| 2026-11-23 | SIT | dloa-schedule-product-services/KAT-010 | dloa-schedule-product-services_20261123-173458 | Environment (SIT server error) | Opening LA260000000004224 for Desk Officer verification: "Error encountered processing your last request! Please try again later or contact our help desk. (ERR-000001)" at 18:09:32, then "Download All And Print" not shown. Before Verify: nothing changed | classify.ts: ERR-000001 -> ENVIRONMENT (retry later; defect candidate if it repeats) | 1 | retry after the batch |
| 2026-11-23 | SIT | fl-contract/KAT-057 | fl-contract_20261123-192148 | Test data (application validation) | Contract Request for CT260000000002293 (LA260000000004216, one-off services) refused: "The PTJ has utilized this One Off Contract. (ERR-740030)" — its single CR (CR260000000006053) was made in the 17:01 run. Nothing saved | none to the script. fl-contract needs a contract that is not a used one-off: chain ct-fd-agreement on the schedule LOA LA260000000004225, then fl-contract on it | 1 | ct-fd-agreement_20261123-203135 started |
| 2026-11-23 | SIT | ct-fd-agreement/KAT-040 | ct-fd-agreement_20261123-203135 | Automation (test data, live-dates rule) | Second time: schedule rows pick month index Startmonth/Endmonth = 5 (Katalon default) but the month list only holds the contract period's months; CT260000000002301 (LA260000000004225, Direct LOA schedule services) has fewer → "Dropdown failed (stale/DOM refresh): fromMonth_0" after 12 min. FD still 50050 (nothing submitted) | none yet. Proposed repair (convert.mjs REPAIR for KAT-040): pick the first month for schedule 1 and the last month for schedule 2 from the list actually offered, instead of fixed indexes (live-dates rule) | 1 | open — needs the repair + a rerun |
| 2026-11-23 | SIT | dp-compare/KAT-030 | dp-compare_20261123-204543 | Flow definition (missing step) | PI260000000000804 submitted (KAT-029 VERIFIED, DB PI 60751). Its "Response To Inquiry" BPM task is ASSIGNED to 4 suppliers (880801029878, 880801235445, nurulainmof, ind-mof001) = a group task, so it is not in My Task until claimed; KAT-030 found "no result". Nothing changed | registry dp-compare: KAT-044 (claim group task) inserted before KAT-030; KAT-029 checkpoint.db PI 60751 | 1 | waiting: `qa retry --step KAT-030` by the tester, then resume (the claim runs first) |
| 2026-11-23 | SIT | dp-compare/KAT-033 | dp-compare_20261123-204543 | Timing (task spawn) → SELF-HEALED | PR creation task appears ~2 min after RN approval; the officer step fell back to data-overrides and found nothing | runner: officer steps wait (QA_TASK_WAIT_MIN, default 10) for the BPM task and log in as its assignee; self-heal retried KAT-033 once (failure was before opening the document) | 2 | PASS: PR260000000005072 (KAT-033), approved by the BPM assignee (KAT-034); PO260000000007216 found in the DB at once |
| 2026-11-23 | SIT | dp-compare/KAT-035 | dp-compare_20261123-204543 | Open (group task not found) | PO260000000007216 (DB 41000 Pending Supplier Acknowledgement): BPM task "Acknowledge PO" ASSIGNED to nurulainmof + 880801029878; KAT-035 logs in as nurulainmof; My Task search: no result; claim helper: "not in Group Task" (only page 1 of 20 is checked; the group grid rendered no rows in the snapshot). Self-heal retry used | runtime: claim-before-search (claimGroupTaskIfAny) added for every My Task search; still to do: search the Group Task table across pages / by filter | 2 | open — needs a headed look at the supplier's Task List |
| 2026-11-23 | SIT | ct-fd-agreement/KAT-040 | ct-fd-agreement_20261123-203135 | Automation (repair in progress) | Month repair (selectScheduleMonth, convert.mjs REPAIR) now fills the schedule rows from what the list offers (row 1 November 2026, row 2 December 2026; first try picked the "- Select One -" placeholder → fixed). Submit still refused: "Frequency Schedule Start Period is mandatory. (ERR-100022)" although the grid shows both start periods — suspect the start YEAR (fromYear, fixed index Startyear 0) or the month value not posted. FD still 50050 (nothing submitted); self-heal retried once on DB proof (worked as designed) | next: read the fromYear options / posted value with a headed run, then apply the same live-date pick to fromYear/toYear | 4 | open |
| 2026-11-24 | SIT | ct-fd-agreement/KAT-040 | ct-fd-agreement_20261123-203135 | Automation + test data (FIXED) | Self-exploration (diagnosis "Form values") showed 4 schedule rows: rows 3-4 empty (Add clicked twice per attempt; the FD draft keeps earlier rows) → ERR-100022. Months/years were fine after the live pick | convert.mjs REPAIRS: delete empty schedule rows first, Add only when row i is missing (deleteEmptyScheduleRows, scheduleRowCount); live pick of years too; diagnosis now records posted form values | 7 | PASS 01:13-01:17: FD 50150 → 50300, AC 56800 → 56600 (DB-verified), CT260000000002301 ready |
| 2026-11-24 | SIT | fl-contract/KAT-064 | fl-contract_20261124 | Test data (business path, not a defect) | The invoice was above the CO amount, so SIT created DN260000000004802 (CO 41520 Pending Debit Note Approval); Payment Match then opens the Debit Note screen and its fields are disabled | new flow fl-contract-debit-note (DN_LOOKUP gate read from FL_ADJUSTMENT, KAT-056 approve DN, KAT-064) | 1 | PASS: DN 45300 Approved, PA260000000006413 (46100 → 46001), CO 41526 |
| 2026-11-24 | SIT | dp-compare/KAT-035 | dp-compare_20261123-204543 | Open — needs a person to look | PO260000000007216 (41000): BPM "Acknowledge PO" ASSIGNED to nurulainmof + 880801029878; KAT-035 logs in as nurulainmof; My Task: no result; Group Task: not found on any of the 20 pages (claim helper now pages them all). Nothing changed | none; hypothesis: this supplier login sees the task only under another company / screen. Check by hand: log in as nurulainmof, Task List, search PO260000000007216 | 3 | open |
| 2026-11-24 | SIT | dp-compare/KAT-035 | dp-compare_20261123-204543 | Automation (login + group task) — FIXED | data-overrides `_accountOf: KAT-022` (old 2026-11-16 data) logged in as basicflros3; the task belongs to nurulainmof (claim needed, as the user said). The claim helper also looked at a half-loaded / filtered Task List | runner self-heal login now uses the account the step would really use (overrides included) and switches to the BPM assignee; claim waits for Group Task rows, pages up to 20, reloads once, reloads after a claim | 5 | PASS: PO260000000007216 acknowledged (41005) |
| 2026-11-24 | SIT | fl-noncontract/KAT-054 | fl-noncontract_20261124 | Business path (partial delivery) | Delivery below the order → PO 41010 Pending Partial Fulfilment, no Create Invoice task | continued with fl-noncontract-partial-debit-note: stop delivery (SD260000000002802 47800) → invoice → DN_LOOKUP "not needed" (PO 41025, no DN) → payment | 1 | PASS: PA260000000006414 |
| 2026-11-24 | SIT | dp-add-to-cart/KAT-032 | dp-add-to-cart_20261124-040800 | Automation (own regression) | The "reload the Task List when the document is not in Group Task" fallback (added for KAT-035) left the My Task search box hidden for a normal My Task document | fallback removed; kept: wait for Group Task rows, page through 20, reload only after a successful claim | 2 | rerun below |
| 2026-11-24 | SIT | dloa-zonal-schedule-services/KAT-008 | dloa-zonal-schedule-services_20261124-035953 | Flow definition (missing step) | LA260000000004238 went to 62501 Pending LOA Approval ("Approve Manual LOA" for 770912129890) instead of 62504 | new step LA-APPROVE (module, generic approve by the BPM assignee, onlyIfStatus LA 62501) in all 17 Direct LOA flows | 1 | PASS: 62501 → 62504 → 62505 → 62506 |
| 2026-11-24 | SIT | sq-services / sq-product / sq-product-services KAT-022 | sq-*_20261124-04* | **Automation defect (self-heal) — data damage on 3 test SQs** | Self-heal treated "SQ is at 60851" as proof that the failed supplier reply went through, but 60851 is also the status BEFORE a reply. The runs then moved END_DATE (allowed SQL) and closed SQ260000000002365/2366/2367 with no reply (SC_QUOTE_SUPPLIER.IS_SUBMITTED = 0 for every invited supplier) | selfHeal: "done" only when the step moves the status (expected ≠ status before) or its proofSql says so; "unchanged → retry" likewise; checkpoint.proofSql added (KAT-022: IS_SUBMITTED = 1) and checked after every step; the 3 runs marked failed/INVALID, the SQs "do-not-use" in transactions.json | 1 | rerun with new SQs below |
| 2026-11-24 | SIT | sq-product-services/KAT-037 | sq-product-services_20261124-130133 | Locator/timing (intermittent) | "Dropdown failed (stale/DOM refresh)" on Fulfilment Type Services in the item list (catalogue search) before the SQ was saved; no SQ created (SC_QUOTE: none after SQ260000000002370). The same step passed at 04:32 (SQ260000000002367) | fresh rerun (nothing to reconcile) | 1 | rerun in batch2 |
| 2026-11-24 | SIT | dp-add-to-cart/KAT-032 | dp-add-to-cart_20261124-134632 | Environment (task list lag) + framework gap | RN260000000004926 "Review Direct Purchase" ASSIGNED to 690127065209 at 13:48:15, but not yet in his My Task at 13:49 (same lag as 04:52 today). Self-heal only acted on resume, so the fresh run (and the batch) stopped; fl-noncontract-do-maint then failed at KAT-046 because the RN was not approved | cli/qa.mjs execute(): after a fresh failure, resume once after 60 s; the runner's selfHeal still decides from the SIT DB whether the step may run again | 1 | rerun below |
| 2026-11-24 | SIT | fl-noncontract-inv-maint/KAT-047 | fl-noncontract-inv-maint_20261124-135602 | Interrupted (Claude Code stopped the batch: low memory) | KAT-047 was running when the process was killed | SIT DB: PR260000000005075 at 40110 Pending PR Review from iGFMAS (14:03) → reconcile --done, resumed | 1 | resumed |
| 2026-11-24 | SIT | sm-mof-new/SM-001 | sm-mof-new_20261124-155404 | Automation defect (Outlook reader) | newsupplier002's saved Outlook session had expired; the reader checked for the Microsoft sign-in page only 3 s after opening Outlook, the redirect came later, so it never signed in and polled the sign-in page as an empty inbox ("among 0") for 20 min. The activation mail had arrived at 15:56 (user confirmed it in the inbox) | support/mof/outlook.ts ensureInbox(): wait for inbox OR sign-in page (60 s), sign in whenever the sign-in page shows (also after each reload), fail at once if the inbox never shows. Tested: signed in and found 'Registration MOF Account Activation for - Test Company 84803828'. SM-001 retried by qa retry: REG-001 resumes the submitted account (no second registration) | 1 | rerun below |
| 2026-11-24 | SIT | sm-mof-new/SM-001 (REG-002 bank) | sm-mof-new_20261124-155404 | Automation defect (form timing + unchecked save) | Bank Information dialog stayed open: 'Bank Branch is mandatory. Postcode is mandatory.' (City/Town AJAX cleared them); REG-002 noted 'bank saved' anyway and then could not click Next Section | registration.ts: refill Postcode/Bank Branch after the AJAX queue is idle, Save, count the section only when the dialog closed (max 3 tries, else a clear error); the wrong note removed from .auth/mof-accounts.json | 1 | rerun below |
| 2026-11-24 | SIT | sm-mof-new/SM-001 rerun | sm-mof-new_20261124-155404 | Automation defect (resume) | REG-001 reuses only an account that has not logged in yet, so the rerun started a second registration (newsupplier003, Test Company 65902566); it failed on the Bank Name field before Submit, so nothing was created (.auth/mof-accounts.json unchanged) | SM-001 continues the latest account when it is logged in but not declared (draft KN-24112026-0035) | 1 | rerun below |
| 2026-11-24 | SIT | sm-mof-new/SM-001 (REG-002 category) | sm-mof-new_20261124-155404 | Locator/timing | Bank saved on the 3rd try (new check works); then Kod Bidang level 2 stayed empty after picking level 1 '01 - PENERBITAN DAN PENYIARAN' (data fine in PM_CATEGORY_L2/L3: 01/06/02 active) | selectCategoryCodes: wait for the popup, re-pick level 1 via another option up to 3 times until level 2 fills | 1 | rerun below |
| 2026-11-24 | SIT | sm-mof-new/SM-002 (REG-002 documents) | sm-mof-new_20261124-155404 | Automation defect (timing) | Declare refused: ERR-722537 Missing document(s) — all 6 mandatory rows empty (Borang Pengisytiharan MOF, Surat Akuan Lampiran 11, Sijil Pendaftaran Pertubuhan, Undang-undang Tubuh, Minit Mesyuarat Agung, Perjanjian Sewa); the upload loop ran before the table rendered and found no rows. Self-heal retried once (DB unchanged 20100), same result | wait for the mandatory rows, upload, re-check empty rows (2 passes, else a clear error); getEmptyDocumentRows reads the cell when a row has no link | 1 | rerun below |
| 2026-11-24 | SIT | pm-access-cp/PM-001 | pm-access-cp_20261124-164952 | Test data (form requirement) | First run of the new PM module: Serah refused with ERR-100022 'Salinan Kad Pengenalan yang disahkan oleh Ketua Jabatan adalah wajib' — Dokumen Sokongan has 2 mandatory attachments (IC copy, Surat Pengesahan oleh Ketua Jabatan); nothing was created. City picked was SIT test data '260825test' | uploadAttachments(): test PDF per mandatory row via its Lampiran link, checked; district/city prefer plain place names | 1 | rerun below |
| 2026-11-24 | SIT | pm-access-cp/PM-001 | pm-access-cp_20261124-164952 | Automation (upload dialog) | 'Attachment not accepted' before Serah (nothing submitted): the Lampiran link opens a 'Pilih Fail' dialog (jQuery file upload) — Pilih opens the file chooser, the file is listed with an upload button, then the dialog closes and the row shows the file | uploadAttachments() follows that sequence (verified read-only on SIT: row showed File_pdf_for_testing.pdf) | 1 | rerun below |
| 2026-11-25 | SIT | pm-access-cp/PM-021 | pm-access-cp_20261124-164952 | Automation (activation form) | 'Activation not confirmed': the link opens Pengaktifan Akaun, which needs the key from the same e-mail (BM label 'Kunci Pengaktifan', not 'Kod Pengaktifan'). activateAccess now reads the key, fills the only text field and presses Submit/Serah; public pages switched to English via GUEST_LANGUAGE_ID=en_US (labels re-read on SIT: Federal Statutory Body, Submit, Listing - Organisation/Select, Choose Files) |
| 2026-11-25 | SIT | sm-update-profile/SM-004 | sm-update-profile_20261125-025110 | Test data (supplier) | Declare of KU-02112026-0021 (MOFCTOO16) refused in turn by: overlap justification (fixed: filled in SM-004), ERR-722622 branch SELANGOR without bank (our 2 Nov run left only SELANGOR; linking it hits ERR-722592 bank tied to active contracts), 'Minimum 2 equity holding entities' (DEF-3 data). Our own suppliers (registered 18/24 Nov) get no Update MOF Profile link (6-month rule). Blocked until a supplier >6 months old with clean data is given; sm-update-profile, sm-delete-pending(-reject), sm-reject-by-po/-approver wait on it |
| 2026-11-25 | SIT | sm-cancel-mof/SM-031 | sm-cancel-mof | Application / data (soft cert) | ERR-722707 shows only after Proceed (fixed: check after Proceed, then revoke). Revoke Sign closes silently, cert stays 'Ready For Renewal' (expired 20/11) → cancel still blocked. Logged in defects.md; flow parked |
| 2026-11-25 | SIT | qt-doc-revision/QT-107 | qt-doc-revision_20261125-033605 | Automation (test data choice) | QT-107 submitted QT260000000004536 to 60030 Pending BPK Approval instead of 60005: the no-BPK path depends on Supplier Qualification Criteria 'Open For' (SC_QT.OPEN_FOR B on QT260000000004373 vs A on ours/4374). QT-107 now picks Open For /Bumi/. QT…4536 left at 60030 (usable for BPK steps) |
| 2026-11-25 | SIT | dp-assign-code/KAT-039 | dp-assign-code_20261125-051514 | Environment (memory) + test design | Run stopped by Claude Code (PC low on memory) during KAT-039; KAT-039 had only searched (RN not in Group Task). KAT-038 already codified all lines: RN 60703 Completed. Reconciled --redo, not rerun (no task left) |
| 2026-11-25 | SIT | qt-supplier-finalization/QT-016 | qt-supplier-finalization_20261125-052512 | Automation (new screens) | SF phase mapped step by step on QT260000000004539: Consolidate Report (ranks per package + per item, 4 briefing paragraphs) → 60011; Assign FC Secretary; Coordinate FC Meeting (Venue textarea); Finalize FC Selection = Meeting Decision (status Done, attendance, Supplier Finalization/Award/rank 1, briefing 'ULASAN DAN PERAKUAN…') saved; Submit still needs the Endorsement Report tab: With Conditions No, Supplier Selection Justification, upload signed Kertas Keputusan (ERR-770271). Paused for the SIT 06:00-07:00 restart |
| 2026-11-25 | SIT | qt-loi/QT-017 | qt-loi_20261125-105547 | Automation (new screens) + runner bug | Prepare LOI mapped (LOI Required = Yes → Prepare Letter Of Intent → 4 tabs). LI260000000000781 created and saved at LI 62400 for QT260000000004539; Submit refused: 'Please add at least one Negotiation Term' (ERR-760289). Afterwards the Prepare LOI screen shows the LOI Required menu DISABLED and an empty LOI/LOA list, so the draft cannot be reopened from there (open question). Runner: self-heal crashed on a proofSql-only checkpoint (dbBefore undefined) — fixed in flow-runner.ts. fillRequired changed branch HQ→TERENGGANU (fixed: only 'Select One' menus) |
| 2026-11-25 | SIT | qt-loi | qt-loi_20261125-* | Automation (new) | LOI chain built + VERIFIED: LI260000000000781 62400→62401→62403→62404→62405. Fixes: reopen a saved draft by selecting the supplier row (LOI Required menu locks), branch reset to HQ, negotiation location date needs hour+minute, proof checked 1 s early (now waits for the LI status) |
| 2026-11-25 | SIT | qt-loa | qt-loa_20261125-115125 | Automation (new) | QT LOA chain built + VERIFIED: LA260000000004240 62500→62504→62505→62506. Reopen draft via LOI/LOA list row; signer/date/Surat Setuju Terima upload; supplier admin firstallied123 (WFTASK, shared SIT default password); item code assignment + 3 uploads + bank + witness (ported from ngep-runner); 62506 row written ~2 min after 'is completed' (QT-023 reconciled; steps now wait) |
| 2026-11-25 | SIT | fl-contract on the QT contract | fl-contract_20261125-124511 | Test data + automation | COMPLETED end to end: CR260000000006060 (iGFMAS approved 40800) → CO260000000006658 → DO 60000730212600001 → FN260000000005817 (43010) → invoice → PA260000000006421 (46001). Needed for a QT contract: requisitioner of the contract PTJ (--officer KAT-057=131020145098, org 982047), address search 'Address Name 1234' (the PTJ's only delivery address; 'TEST 1234' is a name, search is on the address text), product item type/code 44121703, supplier steps as firstallied1234. Runner: --officer now applies to any step; DO numbers can be 17 digits |
| 2026-11-25 | SIT | fl-contract-do-maint | fl-contract-do-maint_20261125-160242 | Automation | VERIFIED (DO 60000730212600002 → 42900). Fixes: KAT-057 schedule from --var ScheduleNo (ERR-740031 schedule 1 already used; converter REPAIR + runtime flowVar); task list puts the DO number under its CO in the same cell (findTask matches whole words of the first two cells); a done step whose document moved on is accepted from the DB history; one SSO login glitch for 690127065209 (passed on retry) |
| 2026-11-25 | SIT | fl-contract-inv-maint | fl-contract-inv-maint_20261125-185249 | Automation | VERIFIED (invoice 01400K003S2600003 → 44900). Contract from our own Direct LOA LA260000000004233 (CT260000000002308). Fixes: invoice numbers in the DO shape accepted; IN taken from FL_INVOICE (KAT-063 has no output); --officer STEP=account:KAT-0xx logs in with another step's Katalon account (gate + runner) |
| 2026-11-28 | SIT | qt-supplier-finalization/QT-016 | qt-supplier-finalization_20261128-115214 | Environment (BPM) | Consolidation submit ERR-BPM-10030 'Workflow exception' on QT260000000004524; DB unchanged, self-heal retried once and the step VERIFIED (SF 62213) |
| 2026-11-28 | SIT | qt-loa-no-loi/QT-024+QT-021 | qt-loa-no-loi_20261128-120920 | Automation (new step, weak proof) | New QT-024 (LOI Required = No) saved ('is saved') and was VERIFIED by IS_LOI_REQ = 0, but Save alone leaves 'Prepare LOI' ASSIGNED: a Submit button appears only after the save. QT-021 then found no 'Prepare Letter Of Acceptance' button (twice, self-heal). Fixed: QT-024 presses Submit and waits for the 'Prepare LOA' BPM task; proofSql now = that task exists (WFTASK) |
| 2026-11-28 | SIT | ct-fd-agreement/KAT-041 | ct-fd-agreement_20261128-123147 | Automation (login) | Review FD was assigned to 690127065209, not the Katalon default account ('not in task list' twice). KAT-041 and KAT-043 now log in as the BPM assignee (login assignedOfficer, bpmTask Review FD / Review AC/SA) |
| 2026-11-28 | SIT | ct-amendment-supplement/CT-101..109 | ct-amendment-supplement_20261128-135322 | Automation (new flow) | FA built and VERIFIED on CT260000000002328 51000→51700. Lessons: Save leaves the form (Submit from the task); checklist rows per amendment type (ERR-750093); side menus need their own helper (openTab 'did not open'); role per committee row before the next Add; 'Update Committee' is a different screen; Decision Paper only via its upload dialog (ERR-100022); submit texts 'has been updated' (CT-103 reconciled from the DB); supplier Acknowledge enabled only after downloading the letter PDF |
| 2026-11-28 | SIT | ct-amendment-supplement/CT-110 | ct-amendment-supplement_20261128-135322 | Open (automation or application) | Create SA: Submit refused ERR-750010 'Approver is mandatory' with the approver shown in Selected Approver; list empty after Submit. 5 orders tried (with/without Save, Remove All + Add). SA still 57750, draft saved (witnesses, documents). Not resolved |
| 2026-11-29 | SIT | ct-factoring/CT-252 | ct-factoring_20261129-131541 | Automation (picklist) | Ack RF refused ERR-750010 "Approver is mandatory" three times with Hashmuddin shown in Selected Approver (item click + Add). Hidden selects were right and Acknowledge processes the whole form; moving the approver with a DOUBLE-CLICK passed at once. Endorse RF also needs the factoring clause ticked (ERR-750001) |
| 2026-11-29 | SIT | ct-amendment-supplement/CT-110 | ct-amendment-supplement_20261128-135322 | Open | SA Submit still ERR-750010 with the double-click (7th attempt); after the draft save the approver is rendered as selected by the server, so the cause differs from Ack RF. Stopped; SA 57750 unchanged |
| 2026-11-29 | SIT | ct-factoring-removal | ct-factoring-removal_20261129-134922 | Environment (memory) | The background shell was stopped by Claude Code for low PC memory after the run had completed (state completed, XF 55350): nothing lost, not restarted |
| 2026-11-29 | SIT | ct-amendment-supplement/CT-110 | ct-amendment-supplement_20261128-135322 | Automation (picklist hidden state) | SOLVED: CT_APPROVER had no SA row (the reference CT260000000001864 has one, written at Submit) and the submit POST carried approverpickList_source=23924 (Shamsul) with no _target: the SA picklist (loaded with its menu by AJAX) moves the item on screen only. createSa now brings the hidden selects in line with the shown lists before Submit → SA 57800; CT-111 needs the disclaimer box (ERR-750042) → 57600 |
| 2026-11-29 | SIT | ct-bank-change/CT-281 | ct-bank-change_20261129-161402 | Application (optimistic lock) | A new Request Change Bank Account straight after a completed one was refused ERR-100048 "Record has already been updated by other user" (nothing saved, CB stayed 55600); the retry a minute later passed |

## 2026-11-30 — central-contract chain: MOF Finalization → LOA → contract → Treasury Circular CQ
- QT-016M MOF Finalization (new, `support/modules/qt/mof.ts`): "Meeting Date Hour/Minute is mandatory" — the hour and
  minute menus are plain `<select>`s (first option "Hour"/"Minute"), not PrimeFaces → `selectOption`. Verified
  QT260000000004618 SF 62228 → 62213, QT 60012.
- QT-021 LOA on a central QT: "Accumulated Procurement Amount can exceed Contract Value is mandatory" → answer No (div
  layout: first "No" label after the question). LA260000000004263.
- KAT-040/042 central contract: approver Shamsul Azri not offered (central list: Dahlia Omar, Rozita Bt Ali, …) → Dahlia
  Omar; KAT-041 My Task document-type index is per user (Dahlia: 7 = Fulfilment Details Creation, 10 = LOI). KAT-040/042
  submitted but read no message → reconciled from the DB (FD 50150, AC 56800). Flow `ct-fd-agreement-central` carries
  these variables. CT260000000002332.
- CT-301 CQ: approver double-click moved nothing (ERR-750010) → click + Add arrow, and force the hidden `_target`
  select. Contract List: search Contract No. → tick → OK. CQ260000000000687 58005 → 58025 (CT-302 Sign W/O GPKI).
- Tooling: a node `String.replace` with `$`` in the replacement text duplicated the file → restored from git; use Edit.
- CQ update (Treasury Circular (PP) Maintenance → Option → Update): name field is a textarea (`circularNameUpTxt`).
  Update → Submit straight after an approved update (58060) gave ERR-750047 "contract … already existed in Treasury
  Circular (PP) No. CQ260000000000687" (nothing saved); Update → **Save** (58035) → task "Submit Circular Contract" →
  Submit works (58040). Draft → Cancel ("delete this record?" Yes) → 58055. All CQ update statuses 58035–58065 verified.
- CQ cancellation (/web/epapp/cancel-circular-request): Add opens "Cancelled Circulars" (PP / PKP No. + name only, 21
  pages, no search) → page through for CT_CIRCULAR_VER.CIRCULAR_NO → tick → Select. The request gets its own number
  **CX…** (CT_CANCEL_CIRCULAR_REQ via CT_CANCEL_CIRCULAR); reviewer tasks ("Review CQ Circular Cancellation Request")
  carry the CX, so circularTask searches My Task by CX (`cancelRequestNo`). CQ260000000000687 → CX260000000000261.
- A contract already linked to a circular is no longer offered in a new circular's Contract List (CT260000000002332
  after CQ687) → the creation revise/reject CQ flow needs the contract freed (cancellation) or another central contract.
- CQ687 after the rejected cancellation (58090): not in Maintenance search, not offered for cancellation → 58085 and the
  creation revise/reject statuses need a NEW central contract + circular (CT2332 stays linked to CQ687). Suspected defect
  logged. Lesson: cancel an update draft only on a throw-away circular, after the cancellation flows.
- 2026-11-30 18:30–18:45: qt-central-full_20261130-182351 (QT260000000004629, QT 60004) — QT-007 stops 3× on ERR-000001
  opening "Publishing Detail" (also in a read-only probe, without any Save) → SIT server-side, not the script; same step
  passed on QT260000000004618 at ~11:40. Resume the run later (morning): `qa retry --step QT-007` then `qa resume`.
- 2026-12-02: qt-central-full_20261130-182351 resumed (QT-007 passed after the SIT ERR-000001 cleared) → COMPLETED:
  QT260000000004629 → LA260000000004275. ct-fd-agreement-central_20261202-111514: KAT-040 submitted again without a
  readable message; self-heal proved FD 50150 on CT260000000002339 but did not keep the CT → KAT-041 BLOCKED "needs a
  Contract (CT)". Fix: selfHeal 'done' now stores the checkpoint's document in run docs (flow-runner.ts); CT added to
  the run state by hand, run resumed.
- 2026-12-02 PQ (central panel circular, no contract): createPanelCircular mapped by probes (Procurement Method text is
  not a <label>; item row columns by index; Item > Supplier "Listing - Supplier" by MOF No.). PQ update form uses
  circularNameTxt1 and fills ~2 s late; PQ Remarks textarea has no textAreaId (ERR-100022 "Remarks is mandatory") →
  remarks() helper finds it by the "Remarks" label. CT-411 twice timed out waiting for the update name field (passed on
  the self-heal retry, DB unchanged) → wait for the VISIBLE field. All 19 PQ statuses VERIFIED (CQ…692–695).
- 2026-12-02 13:27: PQ chain stopped by Claude Code (low PC memory, 1.5 GB free); not restarted until the user asked.

## 2026-12-02 — CT FU (Fulfilment Details Update), 7 statuses
- **Finding (SIT DB, read only):** FU only follows an FA with "Change contract extension" on a contract WITH a performance bond (CT260000000000850/856/895: `ct_amendment.is_contract_extend = 1`, `ct_contract_amount.is_bond_req = 1`). Our CT260000000002328 has no bond → its extension FA made no FU. Used CT260000000002301 (bond).
- **New:** CT-112 (FA with extension, Months = 1), CT-131..138 (`updateFulfilmentBond`, `cancelFulfilmentDraft`, `ctTaskAction` FU); flows ct-fu-draft-cancel / ct-fu-reject / ct-fu-revise. `createFa` now allows a new FA after a finished one.
- **LOCATOR_OR_TIMING** CT-137: header "SUPPLEMENTAL CONTRACT PERFORMANCE BOND" is upper case by CSS only → case-insensitive XPath (translate).
- **SCRIPT** CT-13x not found: a `sed` insert put the MODULE_STEPS lines into one comment line → fixed by splitting (use node/Edit, not sed `a\`, for multi-line inserts).
- **BLOCKED** CT-136: two open tasks on the contract (CA "Create Draft AC/SA", approver "Review FA") → `bpmTask: "Review FA"` on the approver steps; `openTask`/`findTask` take a task-status filter (`/Fulfilment Details/i`) so the CA opens the FU task, not the SA task.
- **LOCATOR_OR_TIMING** CT-136: the FU review screen has no "Approver Settings" menu (remarks on Fulfilment Details) → `ctTaskAction` skips a missing menu. DB showed 54050 unchanged → `qa retry`, then 54250.
- **SIT** ERR_CONNECTION_RESET once at 15:41 (environment).
- Result: CT260000000002301 FU 54000 → 54300; 54050 → 54250; 54050 → 54100 → 54150 → 54200; SA 57750 → 57800 → 57600 after. Coverage 597/804.

## 2026-12-02 — CM code requests (new module `cm`, support/modules/cm/code-request.ts)
- Requests are made by the supplier (CM_REQUEST_CODE.SUPPLIER_ID): Upload Catalogue → Request Item (CU) / Choose Item → Request Extension Code (CE). Reviewer = BPM group; account 660000000005 is named "DO NOT USE BY MMZ - CATALOGUE ADMIN" → excluded (it claimed RNC021226-0002 once during a probe, no decision made). Reviewer 250000998002 / codification 250000998001.
- **LOCATOR_OR_TIMING** recommend: picking an item code opens Extension Attribute selects → N A → Search → green "+" in RESULT; Submit is not offered once a code is recommended (only Recommend).
- **ENV/DATA** supplier with an open notification task lands on Task List (Overview too) → acknowledge it with "Finish" (CM-007) before new requests.
- **OPEN** CE 15002: Recommend To Supplier stays disabled (existing values or cleared inputs); Item Code Search path writes CU 15012 on the RNE number.
- **OPEN** CU temp code (15015): typed segment refused ("14000000 Code is existing record") → lookups added, not yet run.
- Background chain killed by Claude Code for low memory at 19:20 during CM-018 (RNE021226-0021 at 15004, task claimed by 910824105677). Not restarted.
- Proven: CU 15011, 15012, 15014, 15017; CE 15001, 15004, 15008, 15009.

## 2026-12-09/10 — WIP DLOA data prep (56 scenarios, PTJ 24010101, creator 881204115188, scripts/wip-dloa.mjs)
- **SCRIPT** Periodic LOA Performance Bond: no radio/dropdown, read-only `form:bondReqTxt` → `setLoaBond` checks the fixed value against the scenario.
- **SCRIPT** Open scripts, Agreement = No: only the upload icon handled; SIT shows a confirmation popup → `loaAgreementNoNeedsUpload` (WIP-DLOA-017, run dloa-open-oneoff-product_20261209-151151).
- **SCRIPT** Non-Open PK7 `clickAgreementReq`: Agreement = No on PK7 periodic services shows neither popup nor icon → same helper, accepts the dropdown "No" (WIP-DLOA-055, run dloa-schedule-services_20261210-185658; no LOA created).
- **SCRIPT** KAT-004 had `clickRequiredOnlineVerification` commented out → LOA went to 62504 instead of 62501 (WIP-DLOA-034, LA…4312 superseded) → uncommented by convert.mjs.
- **RUNNER** `CheckpointStatus` override was skipped when a step has no `checkpoint.db` → the override is always checked (kind from the step output).
- **SCRIPT** Supplier ack (KAT-007/008/009): `MyTask_Tasklist_Dropdown` is a toggle; the first attempt closed the search panel → click it only when "Input Document Number" is hidden.
- **SCRIPT** wip-dloa.mjs: `shell:true` split the title (LA…4302 superseded); LOA regex cut the number; failed decided on the first Result line instead of the last.
- **ENV** Batches killed by Claude Code for low memory twice (017, 023: no LOA created). SIT unreachable from home 2026-12-10 18:47 (ORA-12545, web timeout) until VPN.
- New module steps LA-REVISE / LA-RESUBMIT / LA-SUPPLIER-REJECT / LA-CANCEL (`support/modules/la/actions.ts`). Probe on LA…4350: Approve Manual LOA task buttons [Save | Approve | Revise].
- **MODULE** LA-REVISE: ERR-100022 Remark is mandatory → remark filled on tab Verification And Approval (LA…4350). LA-CANCEL: the draft lists that tab but does not open it → continue without it (LA…4372).
- **SCRIPT** Agreement = No popup on PK7 (KAT-006, WIP-DLOA-020): several copies of `qtChangeAgreementReqDlg`; the pointer click was intercepted → scope to the shown dialog and DOM click (as the Katalon original). No LOA was created by the 3 failed attempts.
- **SCRIPT** wip-dloa.mjs recorded 62507 targets as reached after create (createdAt = target) → the reject never ran; caught by wipverify (DB 62504) → createdAt 62504, rerun.
- Result 2026-12-10: 56/56 WIP DLOA scenarios on SIT, wipverify 0 differences; LA-REVISE/RESUBMIT/SUPPLIER-REJECT/CANCEL raised to execution.

## 2026-12-12 — G2G registration (tests/sm/g2g, support/modules/sm/g2g.ts)
- G2G-001 PASSED (sys: Organisation Profile "QA G2G AGENCY 12122026_124252"); G2G-002 registration accepted + activated (eP-1217Q002C, login qag2g050903406).
- **ENV (SIT)** first-time-login mail never sent: the portal (Liferay) creates the user and mails the temporary password (sender noreply@eperolehan.gov.my, not in PM_NOTIFY_*). Queue `NGEP_SIT.PM_PENDING_LIFERAY`: our row 61469 status 8, attempt 0; last row processed (status 1) 2026-12-09 12:50; 114 rows stuck at 8 since. `/NGeP-portlet/rest/pm/createliferay` answers "success" but processes nothing.
- Statuses seen: 1 done, 8 waiting, 0 = tried and failed (attempt 1), 3, 9. Test with user permission: 61469 8→0 + createliferay → no effect → restored to 8 (audit 14:01/14:03). Needs the SIT team.

## 2026-12-14 (afternoon) — UI backlog Stop Delivery
- SD-PROBE: "Contract Order" not in Document Type → a CO is "Purchase Order" under P2. Logged in as KAT-059's own
  account (IZAHANIS) → no records: the CO supplier is the account of KAT-008 (as KAT-059/060). Menu item opens a new page
  → "Execution context was destroyed" → wait for the form buttons. **SCRIPT**, probes only (nothing pressed).
- SD-SAVE: filled the order title (disabled textarea) → timeout before Save; then SSO login of MOFFLROS_6 stuck on the
  SSO page once. Both BLOCKED with nothing saved (DB: 0 SD for the CO); third run passed. **SCRIPT** / **ENV**.
- sitQuery: ORA-12547 / ORA-03114 killed two 20-minute coverage recounts → retry transient connection errors (3x).

## 2026-12-14 (midday) — UI backlog DO / FRN draft
- KAT-060 2nd delivery on CO260000000007048: ERR-740042 "Delivery Order No (Supplier) DO-CO… already exists" (Katalon
  always types "DO-<order>"). **SCRIPT** → converter repair: `--var KAT-060|KAT-049.DoRefSuffix=-2`. Run
  fl-contract-inv-maint_20261214-123434 left BLOCKED (nothing changed); new run with the suffix passed.
- FL-103 on DO 01400K003S2600006 (FRN FN…6206 submitted, 43002): "not found in Fulfilment Maintenance" twice (one
  self-heal retry, DB unchanged at 42000). **DATA**: maintenance cancel only before the FRN is submitted; left FAILED.

## 2026-12-14 — UI backlog CT drafts, FRN
- CT-DRAFT-FT: "Termination Decision is mandatory." then ERR-100022 "Decision Date is mandatory." on Save → ctSaveDraft picks
  Mutual Terminate + today. CT-DRAFT-RA: ERR-750054 → reuse requestContractAdmin with action Save. Each failed once + one
  self-heal retry (DB status null before and after), then fixed; reruns as new runs.
- CT-DRAFT-XA / COM: "no login" — CT-243/CT-291 log in via `loginAs` in index.ts, not the registry; copied.
- dp-add-to-cart KAT-047: PR260000000005471 approved but iGFMAS has not answered (40110 since 01:46) → BLOCKED (SIT side).

## 2026-12-14 — UI backlog FL/PR, FL/CR
- PR-RESUBMIT: ERR-745071 "Please declare the submission of Purchase Request/ Contract Request for approval." → taskAction
  got an optional `prepare` hook; prResubmit ticks the "I declare" box (KAT-046 locator). Self-heal retried once (DB 40015 unchanged).
- fl-cr-revise on LA…4233: KAT-057 timeout on the CR title box — Contract List "No records found": CT…2308 is suspended
  (our FS run 2026-11-29). Classified DATA, not locator; switched to the spare CT…2351 (LA…4286). Run left BLOCKED.

## 2026-12-13 (evening) — UI backlog SC/RN, SQ, PI
- Converter rule for KAT-021 did not apply: the Katalon test case is "1. DLOA Requestioner Add **Simple Quotes** - Services"
  (the spec file name is shortened to "Add SQ"); `when` must use `meta.katalonPath`, not the spec name.
- KAT-028/021/029 Save hook: first version replaced the Submit click by `loaSubmitAction()`, whose Submit branch uses its own
  locator → changed to `saveInsteadOfSubmit()` + the original Katalon click, so default runs are unchanged.
- `qa sql` against an unknown table name hangs up to 120 s (SQL*Plus); take table names from `sql/status/<DOC>.sql`.

## 2026-12-13 — UI backlog LOA 62520-62523
- qt-loa-no-loi on QT260000000004688: QT-024 waited on 881204115188 (not the assignee) → run stopped before the document opened (status 60012 unchanged), orphan node killed; rerun with `--officer QT-024=420401010001`. **TaskStop does not kill the qa child processes**: check `active-run.json` pid.
- LA-RETURN-SUPPLIER first attempt: "automation: module but has no function" (index.ts edit missed by a CRLF-blind script edit) → fixed, retried once.
- LA-SUPPLIER-RESUBMIT: SIT message is "…has been updated by <supplier>" → ok-regex now includes it (self-heal had proven 62505 from the DB).
- KAT-024 / KAT-023: task not in My Task / task panel toggler missing right after the previous step (SIT task list lag) → nothing submitted (RN at 60701 / draft RN without status), `qa retry` once.
- Converter rule for KAT-025 first did not apply: `tc.rel` is "2. DP - LOA/5. Prepare LOA.tc" (no trailing slash) and the Groovy line ends in CRLF (`\r?$`).

## 2026-12-15 WIP DLOA on PTJ 52010700 (`scripts/wip-dloa.mjs --ptj 52010700 --desk-officer 520107000001 --signer "Loa Contract Signer 52010700"`)
- **KAT-011: LOA signer not selected.** The default Katalon signer ("Siti Roveah Binti Simon") belongs to another PTJ. Fix: new `--signer` option; use the creator PTJ's LOA Contract Signer.
- **LOA submit: ERR-760512 "There are no active Contract Administrators in the selected Agency".** The agency is the Kumpulan PTJ (52, KDN), and it had no MIN_CONTRACT_ADMIN. KDN's only CAs are in group 57. This blocks every Submit, Agreement Yes and No. Fix (user decision): new user 520107000039 "Contract Admin 52010700", created by `sys` with the ptj-users-create tool.
  - The role map now includes MINISTRY CONTRACT ADMINISTRATOR.
  - The Save locator also matches by role: the sys screen's Save button is not `<button>`.
- **KAT-014 / KAT-006 / KAT-016: intermittent problems, all before Save (DB showed no new LOA), fresh rerun each time:**
  - (Corrected: the Contract Type failure of 041 and 029 was NOT intermittent, see the next entry.)
  - The Save message did not appear within 60 s, for 017.
- **Run killed by Claude Code for low memory during KAT-009 of 023.** LA260000000004429 stayed at 62504 (the task was claimed, not accepted). Fixed with `qa reconcile --step KAT-009 --redo`, then `qa resume`, which reached 62506. The result was recorded by hand.
- **KAT-014 / KAT-016 / KAT-004 with Contract Type = Central: the option does not exist for PTJ 52010700 (029 three times, 041 once).**
  - The page DOM at failure (run 20261215-153052 and 20261215-165304) has only "- Select One -" and "Ministry". The error text "stale/DOM refresh" is misleading. For PTJ 24010101 (2026-12-09) the list also has "Central".
  - SIT DB (read-only): Central LOAs were created only from 8 PTJs, none in KDN (52). All 8 have an active BPK_CCA user, and 7 of the 8 have PM_ORG_PROFILE.IS_BPK = 1. 52010700 has IS_BPK = 0 and no BPK_CCA user. Which of the two controls the option is not proven.
  - Blocks 029-056 (all 28 are Central). Nothing was saved. Do not rerun until the user decides.
- **2026-12-16, user chose "create a BPK_CCA user in 52010700": not possible in the application, no user created.** Dry runs of ptj-users-create as `sys` (nothing saved): "Central Contract Administrator" is offered for PTJ 24010101 (IS_BPK = 1) and not for 52010700 or 25010101 (both IS_BPK = 0). So this role needs a BPK PTJ. That the same flag also controls the "Central" contract type is likely, not proven. Marking the PTJ as a BPK needs a user decision.
  - Confirmed 2026-12-16 in PM_ROLE_MATRIX: BPK_CCA can be assigned only where IS_BPK = 1, for every admin role. The flag (PM_ORG_PROFILE.IS_BPK) has no field on the sys Organisation Profile Maintenance page (compared 86030400 and 52010700), so the only route found is a SIT data change: not on the sitExecute allow-list, waiting for the user's explicit OK.
- **2026-12-16, how does a PTJ become a BPK? (explored read-only at the user's request, 52010700 not changed): no screen found.**
  - No BPK field on: sys Organisation Profile Maintenance (edit PTJ / Kumpulan PTJ / Ministry / eP Profile, and Create, which offers only Ministry for Federal Government), MOF Approving Authority, System Parameters (first view), Reason Maintenance. BPK Administrator (110000000066, viewed with the user's OK) can open only the organisation type BPK, not PTJs.
  - Audit screen (Organization and User Administration Search) as a control: our own UI update of 50010201 is there with the same time as PM_ORG_PROFILE.CHANGED_DATE (2026-12-04 01:04:01). BPK PTJs 86030400 (changed 2026-12-10) and 42140301 (2026-04-21) have no record; 38010600 has only 2025-11-03 records although changed 2026-10-13. So those changes did not go through this screen: most likely a data change (SQL), not seen directly.

## 2026-12-16 — WIP DLOA Central 029-056 on PTJ 24010301 (Kuching, BPK): 28/28, DB check 0 differences
- 033, 037 (KAT-014/016): `page.goto /home` timed out after 60 s although the page was rendered; before login, no LOA in the DB. Fix: `navigateToUrl` loads `/home` (only that page) once more after a timeout.
- 043 (KAT-009, run dloa-open-schedule-product-services_20261216-110100): the supplier login did not go through, twice; the page was still the public home page. DB unchanged at 62504, so `qa retry --step KAT-009` + resume on the same LOA → 62505 → 62506.
- 051 (KAT-016, run dloa-open-schedule-product-services_20261216-114631): the item row did not appear within 30 s while filling the form. No LOA in the DB; a new run passed. Cause not proven (probably slow SIT).
- Approver: KAT-004/014/016… pick the FIRST name of the Approver dropdown; at 24010301 that was 241004145002 ("DO NOT USE BY IJA SET15"). The 8 open "Approve Manual LOA" tasks (030, 032, 034, 036, 046, 048, 050, 052) were moved to 100000000023 on the Task Reassignment screen as PTJ Admin 100000000111 (`tests/tools/task-reassign.tool.spec.ts`); SIT DB: new holder, statuses unchanged. The first-name choice itself is not changed yet.

## 2026-12-22 WIP V4 051/052/075
- 052 QT260000000005033 (Quotation 2 tier, CMT 60205): Assign FC Secretary tab "Quotation Committee Secretary" showed a member table with Add instead of the committee / secretary menus → "no option in finalizationCommittesId" (nothing submitted). Fix: `ecphase.ts` assign FC secretary falls back to `addCommitteeMember` (PTJ Desk Officer QC / PB, role Secretary). Classification: LOCATOR (new screen form).
- 051 QT260000000005034 QT-014: the PrimeFaces block overlay intercepted the click on "Meeting Details" for 30 s (TEC 62101 unchanged). Classification: TIMING / slow SIT; retry granted.
- 075 QT260000000005035: after the TEC sign-off SIT opened a BPM "Handle Error" task (SourcingQT.ProcessOwner) instead of the FEC committee formation; CMT stays 60202. Classification: ENVIRONMENT (SIT BPM error); not retried.

## 2026-12-23 — WIP QT V4 060 / 051 / 052
- **060 QT260000000005036, Multiple LOI (new step QT-WIP-MLOI2, `multipleLoi`).** LOI 2 (MAHMOOD, LI260000000000836):
  Save then Submit gave ERR-100048 "Record has already been updated by other user" twice (APPLICATION_VALIDATION, no
  status change, LI stayed 62400). Fix: reopen the saved draft and Submit without Save. Then approve → accept → negotiate
  → 62405; SIT moved SF to 62209 (verified, run qt-wip-mloi-loi_20261223-120732). LOI 1 needed approval (62401), unlike
  QT260000000005003 where both went straight to 62403.
- **051 QT260000000005034, Create Bidding Details.** The start-date picker does not offer today (day 23 not clickable,
  locator timeout; DB unchanged at SF 62204). Fix: the earliest bidding is tomorrow 00:00–01:00; 051/052 continue
  after 24/12 01:15 (notBefore) for the scheduler's SF 62207.
- **070/071/072 (found 23/12):** our QT LOAs LA260000000004511/4512/4513 have IS_APPROVAL_REQ = 0 → 62500 → 62504, no
  "Approve LOA". 070 was wrongly counted at target (checkpoint WIP accepts 62501 OR 62504): set back to failed. LOAs that
  reach 62501 → 62502 → 62508 (LA260000000004257 / QT260000000004613) have IS_APPROVAL_REQ = 1. Need new QTs with the
  LOA "Approval Required" = Yes (form default kept No in support/modules/qt/loa.ts).
- **043 (open):** CMT 60206 = task "Assign FC Member" after Assign FC Secretary (QT260000000005008, 21/12: secretary
  881204115188 SUBMIT 14:27 → Assign FC Member by 680218065272 → Coordinate FC Meeting). Same QT settings as our
  QT260000000004974 (org, category, type), which got no Assign FC Member. Difference is in the Assign FC Secretary
  form choice; needs a probe of that form on a QT at CMT 60205.
- **075 DONE (23/12 14:53):** new QT260000000005052 → bidding schedule (30/12 10:00) → Bidding Management → Cancel Bid
  (new step QT-WIP-BIDCANCEL) → QT 60017, BD260000000000611 at 63354 (DB checked). A cancel before the start is enough.
- **043 second QT260000000005051 spent:** FC secretary 680218065272 (the one of QT260000000005008) did NOT give
  "Assign FC Member"; ecPhase went on through Coordinate / Finalize / Endorse / SignOff FC Selection (QT now Prepare LOI).
  Fix in code: PAST_TARGET guard in ecPhase stops when a task after the stop appears. Cause of 60206 still open:
  5008's committee history row is type QQC (ours PPB), but 052's QC form also skipped 60206.

## 2026-12-24 — WIP QT V4 070 / 071 / 072 / 051 / 052 done
- **Lanes killed 23/12 16:59 (low memory) mid-step:** DB showed the tasks still open (071 Finalize FC Selection, 072
  SignOff FEC, 070 Finalize Scoring) → `qa reconcile --redo` / `qa retry`, no double submit.
- **070/071/072 with QA_LOA_APPROVAL=Yes:** LA260000000004568 (070, QT…5058) 62501; LA260000000004569 (071, QT…5059)
  62502; LA260000000004567 (072, QT…5060) 62508 (DB checked 24/12).
- **051 QT260000000005034:** SIT scheduler moved SF to 62207 at 24/12 01:00 after the bidding (00:00–01:00).
- **052 QT260000000005033, Coordinate FC Meeting after bidding:** ERR-760291 "At least 1 meeting need to be scheduled".
  Cause: the row sent on 23/12 (23/12/2026 23:30) is read-only and in the past; the code kept a saved date as-is.
  Fix 1 (`coordinateMeeting`): a past date → Add a new row, fill the last row. Then ERR-000001 ("Venue is mandatory."):
  the page-wide "last textarea under a Venue header" hit the Remarks box. Fix 2: the Venue textarea of the date's own
  row. Each failure left SF at 62207 (checked) → `qa retry`. Result SF 62208 (24/12 01:45, DB checked).
- **043 cause found (24/12, read-only):** new QT260000000005063 stopped at CMT 60205 (plan part "at(60206)" removed until
  the secretary is chosen). Pack 043 = Tender >500K → procurement_mode 186, FC = Procurement Board (committee type 1116;
  the Add dialog offers only "Procurement Board", tool `tests/tools/fc-secretary-dialog.tool.spec.ts`). In SC_COMMITTEE_MEMBER
  the 60206 QTs (4803, 4811, 4793, 5008) got only the secretary row at Assign FC Secretary, chair/members later by Assign
  FC Member; ours (4974 Amry 841016115379, 5051 Safida 680218065272) got secretary + chair + 2 members at once (the
  secretary's standing board is copied) → 60205 → 60202. Tender 4811 (PTJ 982047) used secretary 881112090909
  "DO24336_Active_Inactive" → Assign FC Member. Next: that secretary (user decision: another team's test account).
- **043 DONE (24/12 04:36):** 881112090909 is no longer offered by the Add Procurement Board Secretary search (it lists
  only the PTJ's Desk Officers; nothing added, CMT stayed 60205 → `qa retry`). User OK: Carla Anderson 173463978974
  (PTJ 3 Desk Officer, never a PB secretary). QT260000000005063 CMT 60206, task Assign FC Member → 173463978974 (DB checked).
  Recipe: a secretary gives 60206 only once (after that the secretary has a board and the FC is copied → 60202); next
  time create a new Desk Officer for PTJ 3 (user preference 24/12) instead of borrowing a dev account.
- **017 rebuilt (24/12):** QT260000000004903 had reached QT 60007 (17/12) but the SIT scheduler published it at the
  publish date (18/12 12:00) → 60009. Not a defect: time-driven. New option QA_PUBLISH_DAYS (docprep); 017 uses 30 days:
  QT260000000005064 at 60007, publish 23/01/2027 12:00. Mapping Excel `scripts/wip-qt-mapping.ts` (read-only) →
  `.data/SIT/wip-qt-v4/WIP-QT-V4-mapping.xlsx`: 83/83 reached (24/12 05:0x). Time-driven: 050 (27/12 10:00), 018 (08/01), 019 (12/01).
- **2026-12-24 coverage recount undercounted (TOOL BUG, fixed):** LA 62504/62505/62506 showed OPEN although WIP LOAs
  LA260000000004506/4507/4509 reached them (SIT DB). Cause: `sitQuery` sends the SELECT as ONE line; SQL*Plus ignores a
  line over 2499 characters (SP2-0027) with exit 0, so the 163-LOA (and 83-QT LOI) IN-lists returned no rows and no error.
  Fix (`support/core/sit-db.ts`): `wrapLines` breaks the statement after commas outside literals (≤ 2000 chars a line,
  continuation lines start with a space), and any `SP2-nnnn:` in the output now throws. Recount rerun.
- **2026-12-28 017/018/019/050 rebuilt for January 2027 testing (user: scheduler dates mid-February).** 050 QT…4996 left
  its target when the SIT scheduler ran the bidding (27/12 11:00 → BD 63352, SF 62207). New QTs via UI only (no SQL):
  017 QT260000000005077 (60007, publish 14/02/2027), 018 QT260000000005080 (60009, closing 15/02/2027), 019
  QT260000000005081 (60008, publish 22/01, closing 14/02/2027; new option QA_BRIEFING_DAYS puts the briefing after the
  publish date), 050 QT260000000005078 (BD260000000000614 63350, bidding 15/02/2027 10:00). Closing = publish date +
  publishing period; Technical Support publishes before the publish date. SIT accepted dates ~7 weeks ahead. Old results
  kept as QT-WIP-0NN.old-<qt>.json. Mapping Excel 83/83 (28/12).

- **2026-12-28, set 52010700 scenario 043 (QT260000000005086), CMT 60205 → 60206 "Add Procurement Board Secretary": 520107000012 not found.**
  Classified: DATA (user roles), not an application defect. The search offers only PB desk officers holding **PPB_SECRETARY
  (Desk Officer Procurement Board)**: every secretary picked on SIT in the last 40 days (seven *0033 accounts) has PBB_SECRETARY +
  PPB_SECRETARY; 012 had PBA_SECRETARY only, and PBB alone was still not enough (run qt-wip-60206_20261228-162509 failed the same way).
  Fix (user 28/12 "boleh tambah roles desk officer guna acc sys saya benarkan"): as `sys` through Organisation and User
  Administration (new tool `tests/tools/user-add-role.tool.spec.ts`, QA_LOGIN/QA_ROLE, QA_DRY=1; the edit screen saves with
  "Update" + "Are you sure… Yes") added PBB_SECRETARY then PPB_SECRETARY; PM_USER_ROLE now PBA,PBB,PPB. Each failed attempt left
  CMT at 60205 (DB checked). Rerun in lane w3: 043 AT TARGET CMT 60206 16:34.

- **2026-12-28 18:11, set 52010700 scenario 081 (PTJ 24010301, FPB Sarawak): stopped before any step** ("QA_QT_PTJ=24010301: no
  DESK OFFICER PROCUREMENT BOARD A in the Excel"). Classified: SCRIPT. QA_QT_PB_SECRETARY=A (meant for 52010700) applied to every
  row; Kuching has PB B only. Fix: stages.ts uses A only when the PTJ roster has one. No QT was created.

- **2026-12-28 evening, set 52010700 scenarios 049/050/051 (QT…5120/5122/5125): ERR-760373 "less than 2 qualified suppliers" at the
  Bidding decision.** Classified: SCRIPT. FIRST ALLIED never submitted: `openProposal` read only page 1 of the proposal list (5 rows a
  page, latest end date first). The scheduler QTs dated Jan/Feb 2027 (018/019/050 of both sets) fill page 1, so from QT…5105 on every
  new QT was on page 2+ → "not on this supplier's proposal list" → skipped, and QT-011 still closed the QT with one proposal.
  Fix: `findProposalRow` (qt/supplier.ts) reads all pages (proven read-only on page 12 of 12, tool `qt-proposal-list`); QT-011
  refuses to close while a supplier named in QA_QT_SUPPLIERS has not submitted. 049-053 rebuilt with new QTs (old results kept as
  NQT-WIP-0NN.old-<qt>.json; 052 = QT…5127 was cut off at Assign FC Secretary, CMT 60205, when lane w1 was killed 20:23).
  Closed with ONE proposal (user rule: two), found with the tool `wip-qt-verify`: 020-033, 041, 044-046, 048, 054, 078-080.
  Stale scenario locks: Windows had reused the dead lane's PID (cmd.exe), so 052/053 looked claimed; the two locks were removed.

- **2026-12-28 evening, set 52010700: winner locked to AINHALIM.** Consolidate Report ranked by table row and Award ticked the first
  row; nothing tied rank 1 to AINHALIM (user rule: always the winner). Now rank 1 and the award go to the first login of
  QA_QT_SUPPLIERS, matched by Supplier Code = SC_QT_PROPOSAL.SUPPLIER_NO (the screens hide the names); refused when it is not
  listed. Proven read-only with the tool `qt-winner` (QT…5082 ranks 1,2 and, suppliers swapped, 2,1; QT…5120 award row).

- **2026-12-29 01:43, set 52010700 scenario 023 (QT…5154): QT-004 failed once, `UOM "PC - Piece" not offered for "Piece"`.** Run
  qt-to-recommendation-no-bpk_20261229-014038 (lane w2). Cause not confirmed; probably the UOM suggestion list came back late, as the
  same step with the same data passed on every other QT of the set. The DB still showed 60003, so self-heal retried once and the run
  went on to closing. No code change; look at the UOM wait if it comes back.

- **2026-12-29 02:59, set 52010700 scenario 060 (QT…5158), QT-WIP-MLOI2: "0 recommended supplier(s)" though the FC decision had 2.**
  Classified: SCRIPT. `loiSuppliers` reads SC_LOI_LOA, but SIT had no rows yet at 62213: they appear only once the Desk Officer opens
  "Prepare LOI" (rows 03:04:24, in the rerun). On V4 (QT…5036) they were already there when the step started. Nothing had been done.
  Fix: `multipleLoi` opens the task first when there are no rows, puts the set's winner first (LOI 1) and refuses if the winner is
  not recommended. Rerun in lane w3: LI…845 AINHALIM, LI…846 FIRST ALLIED, both 62405, SF 62209 at 03:14 (DB). The second LOI hit
  the known ERR-100048 on Submit; self-heal reopened the draft and submitted it without Save.

- **2026-12-29 04:25, set 52010700 scenario 064 (QT…5167), QT-016: task-list page.goto timed out after 60 s.** Classified: ENVIRONMENT
  (SIT slow for a moment; 1-2 s again at 04:28). It stopped before the second member's "Endorse FC Selection": SF 62210, that task still
  ASSIGNED to 520107000030 (doc-status). Continued as a new run of the same part in lane w3.
- **2026-12-29 03:52, scenario 030 (QT…5166), QT-011:** FIRST ALLIED's proposal tab did not open in time; the two-proposal guard refused
  to close the QT, self-heal retried, both proposals submitted, closed 04:00. No code change.

- **2026-12-29 04:27-04:46, set 52010700: SIT portal/SSO stopped answering** (/home and the SSO login hung over 120 s, ping fine).
  Classified: ENVIRONMENT. 031 (QT-012), 032 (QT-004), 063 (QT-015) and 064 (QT-016) stopped; both lanes ended after two failures in
  a row. After /home answered 6 times in a row, doc-status showed the four QTs unchanged with the failed step's task still ASSIGNED:
  retries granted, lanes started again.

- **2026-12-29 05:38, scenario 067 (QT…5174), QT-004: the UOM failure of 023 again** (`"PC - Piece" not offered for "Piece"`), passed
  on self-heal. Classified: TIMING, cause not proven (the suggestion list did not open within 15 s). `pickAutocomplete` now types the
  search once more before it fails; not seen working on a real miss yet.
- **2026-12-29 06:24: daily SIT restart (503 on the login page).** 065 (QT…5170) stopped in QT-015. Classified: ENVIRONMENT.

- **2026-12-29 07:03, scenario 045 (QT…5176), QT-015: "Report server is currently down" (ERR-100058), twice.** Classified: ENVIRONMENT
  (just after the 06:00 restart; portal and login were up from 07:00). EC still 62051, Finalize EC Evaluation ASSIGNED. 033 (TEC 62101),
  065 (FEC 62151) and 066 (TEC 62100) stopped in the restart itself, tasks still open. All four continued as new runs in lane w1.

- **2026-12-29 08:31, set 52010700 scenario 083, QT-001C: contract type "Central" not offered (only "Ministry").** Classified: DATA /
  configuration, not a script defect. PTJ 52010700 has IS_BPK = 0; same finding as the DLOA set (2026-12-16, KAT-014/016/004). Nothing
  saved, no QT created. Not rerun: waits for the user's decision (Ministry, or try Central while IS_BPK = 1).

- **2026-12-29 09:16 and 09:46, set 52010700 scenarios 075 (QT…5190, QT-004) and 072 (QT…5189, QT-016): the file-upload dialog did not
  open** within 15 s / 20 s after the upload button was pressed. Classified: TIMING, cause not proven. 075 passed on self-heal. 072: SF
  still 62201 and Finalize FC Selection still ASSIGNED to 520107000029 (doc-status), so nothing was submitted; continued as a new run in
  lane w3. No code change while the lanes run.

- **2026-12-29 10:25, set 52010700 scenario 016 (QT…5194), QT-WIP-RESCHED:** the first try hung 120 s on the login page (ENVIRONMENT, SIT);
  the self-heal try was refused by the date guard as designed (publish date 30/12 12:00: a BPK approval before it gives 60005, not
  60031). Nothing done, task Approve BPK still ASSIGNED. Continue after 30/12 12:05.

- **2026-12-29 12:50, scenario 083 solved (user: IS_BPK on again, create as Central).** With IS_BPK = 1 PTJ 52010700 offers "Central":
  draft QT260000000005206; flag on 12:49:52, off again 12:50:30 (confirmed 0). So the flag controls the option (open point of 2026-12-16).
  Plan of 083 split: only the draft runs with the flag on. `mofFinalization` (mof.ts) took the first award row; it now picks the named
  winner and stops before Save if that supplier is not on exactly one row. Not yet seen running.
- **2026-12-29 12:51, 083 (QT…5206), QT-002 "Contract Type is mandatory" (ERR-760457).** Correction to the entry above: the flag must stay
  on until the Submit, not only for the draft. With IS_BPK = 0 the reopened draft shows no contract type and its Save cleared
  CONTRACT_TYPE_ID (DB: empty). Nothing submitted (60002). `completeAndSubmit` now selects and checks `QA_QT_CONTRACT_TYPE` before Save.
  Second window 12:55:59-12:56:45 (confirmed 0): submitted, 60024.
- **2026-12-29 13:18-13:43, 083, QT-016M: MOF Finalization not in My Task of 730205016543.** Classified: DATA (login). For PTJ 52010700 BPM
  assigns it to the MOF Desk Officers of Bahagian Perolehan Kerajaan. `QA_MOF_OFFICER` (runner: 870807564785, an assignee who completed
  218 of these, DB); default unchanged for 24010101. 13:48: stopped before Save by the new winner lock, because the award list shows
  supplier codes and not names; now matched by code. 13:52 submitted, award to AINHALIM (code 1).
- **2026-12-29 13:53, 083, QT-021 "Agency is required" (ERR-760400).** Central LOA of a PTJ with IS_BPK = 0: Agency is empty and its search offers
  one KDN PTJ only, 57040100 Penjara Taiping (IS_BPK = 1; probe loa-agency-probe). `QA_LOA_AGENCY` selects it; draft LA260000000004590 (62500).
- **2026-12-29 13:58, 083, LOA submit ERR-760512** "no active Contract Administrators in the selected Agency". Classified: DATA. 57040100 has no
  active BPK_CCA or MIN_CONTRACT_ADMIN (DB). Same block as 2026-12-15 (solved then with a new user, user decision). Waits for the user.
- **2026-12-29 14:27, 083 solved.** User decision: new user 570401000039 "Contract Admin 57040100" (Central Contract Administrator, BPK_CCA) created
  as `sys`. LOA LA260000000004590 submitted, accepted by AINHALIM and verified the same run (62506 at 14:30:57); SIT set the QT to 60014 Awarded by itself at 14:31:07. 077 (Ministry, 62506 since 09:10) is
  still 60013: why it did not follow at once is not known; most late ones in SIT change around 06:00-07:00.
- **2026-12-31, 016 and 077 finished.** 016: the 29/12 failure was the publish-date guard (nothing done); after the date BPK Approve gave 60031 at 13:55:39.
  077: 60013 → 60014 by SIT itself on 30/12 06:45:41, no action from us. First try on 31/12 stopped before SIT: VPN not connected (ENVIRONMENT).
