-- SIMULATE CT260000000002301 (CT:FW, doc_id 106457): 54750 → 54500 Pending Amendment Without Supplemental Submission / Menunggu Penyerahan Pindaan Tanpa Kontrak Tambahan
-- DATA PATCH: SIT only, run by the tester in DBeaver (SIT connection). Moves the status row only: no BPM task is
-- created or closed, so use it for status-dependent screens, lists, reports and validations, not to continue the workflow.
UPDATE ngep_sit.ct_workflow_status SET is_current = 0, changed_by = 23924, changed_date = systimestamp WHERE doc_type = 'FW' AND doc_id = 106457 AND is_current = 1;
INSERT INTO ngep_sit.ct_workflow_status (workflow_status_id, doc_type, doc_id, is_current, status_id, record_status, created_by, created_date) VALUES (ngep_sit.CT_WORKFLOW_STATUS_SEQ.nextval, 'FW', 106457, 1, 54500, 1, 23924, systimestamp);
COMMIT;
-- Check: SELECT doc_type, status_id, is_current, created_date FROM ngep_sit.ct_workflow_status WHERE doc_type = 'FW' AND doc_id = 106457 ORDER BY created_date;

-- ROLLBACK (back to 54750):
-- DELETE FROM ngep_sit.ct_workflow_status WHERE doc_type = 'FW' AND doc_id = 106457 AND is_current = 1 AND status_id = 54500;
-- UPDATE ngep_sit.ct_workflow_status SET is_current = 1 WHERE workflow_status_id = 192186;
-- COMMIT;
