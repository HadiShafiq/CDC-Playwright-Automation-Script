-- SIMULATE QT260000000004524 (QT:SF, doc_id 176396): 62203 → 62233 Pending Jawatankuasa Perolehan Kerajaan di Peringkat Perbendaharaan Malaysia Decision After Bidding / Menunggu Keputusan Jawatankuasa Perolehan Kerajaan di Peringkat Perbendaharaan Malaysia Selepas Bidaan
-- DATA PATCH: SIT only, run by the tester in DBeaver (SIT connection). Moves the status row only: no BPM task is
-- created or closed, so use it for status-dependent screens, lists, reports and validations, not to continue the workflow.
UPDATE ngep_sit.sc_workflow_status SET is_current = 0, changed_by = 444520, changed_date = systimestamp WHERE doc_type = 'SF' AND doc_id = 176396 AND is_current = 1;
INSERT INTO ngep_sit.sc_workflow_status (workflow_status_id, doc_type, doc_id, is_current, status_id, record_status, created_by, created_date) VALUES (ngep_sit.SC_WORKFLOW_STATUS_SEQ.nextval, 'SF', 176396, 1, 62233, 1, 444520, systimestamp);
COMMIT;
-- Check: SELECT doc_type, status_id, is_current, created_date FROM ngep_sit.sc_workflow_status WHERE doc_type = 'SF' AND doc_id = 176396 ORDER BY created_date;

-- ROLLBACK (back to 62203):
-- DELETE FROM ngep_sit.sc_workflow_status WHERE doc_type = 'SF' AND doc_id = 176396 AND is_current = 1 AND status_id = 62233;
-- UPDATE ngep_sit.sc_workflow_status SET is_current = 1 WHERE workflow_status_id = 787237;
-- COMMIT;
