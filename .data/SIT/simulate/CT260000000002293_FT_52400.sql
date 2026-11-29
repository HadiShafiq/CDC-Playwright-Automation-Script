-- SIMULATE CT260000000002293 (CT:FT, doc_id 106454): 52250 → 52400 Cancelled Due to Ministry Restructuring / Dibatalkan Disebabkan Penyusunan Semula Kementerian
-- DATA PATCH: SIT only, run by the tester in DBeaver (SIT connection). Moves the status row only: no BPM task is
-- created or closed, so use it for status-dependent screens, lists, reports and validations, not to continue the workflow.
UPDATE ngep_sit.ct_workflow_status SET is_current = 0, changed_by = 436782, changed_date = systimestamp WHERE doc_type = 'FT' AND doc_id = 106454 AND is_current = 1;
INSERT INTO ngep_sit.ct_workflow_status (workflow_status_id, doc_type, doc_id, is_current, status_id, record_status, created_by, created_date) VALUES (ngep_sit.CT_WORKFLOW_STATUS_SEQ.nextval, 'FT', 106454, 1, 52400, 1, 436782, systimestamp);
COMMIT;
-- Check: SELECT doc_type, status_id, is_current, created_date FROM ngep_sit.ct_workflow_status WHERE doc_type = 'FT' AND doc_id = 106454 ORDER BY created_date;

-- ROLLBACK (back to 52250):
-- DELETE FROM ngep_sit.ct_workflow_status WHERE doc_type = 'FT' AND doc_id = 106454 AND is_current = 1 AND status_id = 52400;
-- UPDATE ngep_sit.ct_workflow_status SET is_current = 1 WHERE workflow_status_id = 192173;
-- COMMIT;
