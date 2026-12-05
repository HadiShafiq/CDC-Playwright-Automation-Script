-- SIMULATE RNC021226-0006 (RC:CU, doc_id 40291): 15015 → 15016 Pending Item Code Creation (Revise) / Menunggu Penciptaan Kod Item (Kaji Semula)
-- DATA PATCH: SIT only, run by the tester in DBeaver (SIT connection). Moves the status row only: no BPM task is
-- created or closed, so use it for status-dependent screens, lists, reports and validations, not to continue the workflow.
UPDATE ngep_sit.cm_workflow_status SET is_current = 0, changed_by = 461307, changed_date = systimestamp WHERE doc_type = 'CU' AND doc_id = 40291 AND is_current = 1;
INSERT INTO ngep_sit.cm_workflow_status (workflow_status_id, doc_type, doc_id, is_current, status_id, record_status, created_by, created_date) VALUES (ngep_sit.CM_WORKFLOW_STATUS_SEQ.nextval, 'CU', 40291, 1, 15016, 1, 461307, systimestamp);
COMMIT;
-- Check: SELECT doc_type, status_id, is_current, created_date FROM ngep_sit.cm_workflow_status WHERE doc_type = 'CU' AND doc_id = 40291 ORDER BY created_date;

-- ROLLBACK (back to 15015):
-- DELETE FROM ngep_sit.cm_workflow_status WHERE doc_type = 'CU' AND doc_id = 40291 AND is_current = 1 AND status_id = 15016;
-- UPDATE ngep_sit.cm_workflow_status SET is_current = 1 WHERE workflow_status_id = 56757;
-- COMMIT;
