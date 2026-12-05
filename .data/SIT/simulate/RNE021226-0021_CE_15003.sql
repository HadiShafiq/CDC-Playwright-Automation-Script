-- SIMULATE RNE021226-0021 (RC:CE, doc_id 40265): 15003 → 15003 Extension Code Request Completed / Permintaan Kod Lanjutan Selesai
-- DATA PATCH: SIT only, run by the tester in DBeaver (SIT connection). Moves the status row only: no BPM task is
-- created or closed, so use it for status-dependent screens, lists, reports and validations, not to continue the workflow.
UPDATE ngep_sit.cm_workflow_status SET is_current = 0, changed_by = 420020, changed_date = systimestamp WHERE doc_type = 'CE' AND doc_id = 40265 AND is_current = 1;
INSERT INTO ngep_sit.cm_workflow_status (workflow_status_id, doc_type, doc_id, is_current, status_id, record_status, created_by, created_date) VALUES (ngep_sit.CM_WORKFLOW_STATUS_SEQ.nextval, 'CE', 40265, 1, 15003, 1, 420020, systimestamp);
COMMIT;
-- Check: SELECT doc_type, status_id, is_current, created_date FROM ngep_sit.cm_workflow_status WHERE doc_type = 'CE' AND doc_id = 40265 ORDER BY created_date;

-- ROLLBACK (back to 15003):
-- DELETE FROM ngep_sit.cm_workflow_status WHERE doc_type = 'CE' AND doc_id = 40265 AND is_current = 1 AND status_id = 15003;
-- UPDATE ngep_sit.cm_workflow_status SET is_current = 1 WHERE workflow_status_id = 56759;
-- COMMIT;
