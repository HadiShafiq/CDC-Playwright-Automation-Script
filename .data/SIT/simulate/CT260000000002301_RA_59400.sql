-- SIMULATE CT260000000002301 (CT:RA, doc_id 106462): 59300 → 59400 Contract Administrator Designation Application Cancelled / Permohonan Penetapan Pentadbir Kontrak telah dibatalkan
-- DATA PATCH: SIT only, run by the tester in DBeaver (SIT connection). Moves the status row only: no BPM task is
-- created or closed, so use it for status-dependent screens, lists, reports and validations, not to continue the workflow.
UPDATE ngep_sit.ct_workflow_status SET is_current = 0, changed_by = 23924, changed_date = systimestamp WHERE doc_type = 'RA' AND doc_id = 106462 AND is_current = 1;
INSERT INTO ngep_sit.ct_workflow_status (workflow_status_id, doc_type, doc_id, is_current, status_id, record_status, created_by, created_date) VALUES (ngep_sit.CT_WORKFLOW_STATUS_SEQ.nextval, 'RA', 106462, 1, 59400, 1, 23924, systimestamp);
COMMIT;
-- Check: SELECT doc_type, status_id, is_current, created_date FROM ngep_sit.ct_workflow_status WHERE doc_type = 'RA' AND doc_id = 106462 ORDER BY created_date;

-- ROLLBACK (back to 59300):
-- DELETE FROM ngep_sit.ct_workflow_status WHERE doc_type = 'RA' AND doc_id = 106462 AND is_current = 1 AND status_id = 59400;
-- UPDATE ngep_sit.ct_workflow_status SET is_current = 1 WHERE workflow_status_id = 192202;
-- COMMIT;
