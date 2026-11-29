-- SIMULATE CT260000000002328 (CT:SA, doc_id 27606): 57750 → 57965 Pending Draft Supplemental Agreement Revision Approval Cancelled / Menunggu Kelulusan Kaji Semula Draf Perjanjian Tambahan Dibatalkan
-- DATA PATCH: SIT only, run by the tester in DBeaver (SIT connection). Moves the status row only: no BPM task is
-- created or closed, so use it for status-dependent screens, lists, reports and validations, not to continue the workflow.
UPDATE ngep_sit.ct_workflow_status SET is_current = 0, changed_by = 1, changed_date = systimestamp WHERE doc_type = 'SA' AND doc_id = 27606 AND is_current = 1;
INSERT INTO ngep_sit.ct_workflow_status (workflow_status_id, doc_type, doc_id, is_current, status_id, record_status, created_by, created_date) VALUES (ngep_sit.CT_WORKFLOW_STATUS_SEQ.nextval, 'SA', 27606, 1, 57965, 1, 1, systimestamp);
COMMIT;
-- Check: SELECT doc_type, status_id, is_current, created_date FROM ngep_sit.ct_workflow_status WHERE doc_type = 'SA' AND doc_id = 27606 ORDER BY created_date;

-- ROLLBACK (back to 57750):
-- DELETE FROM ngep_sit.ct_workflow_status WHERE doc_type = 'SA' AND doc_id = 27606 AND is_current = 1 AND status_id = 57965;
-- UPDATE ngep_sit.ct_workflow_status SET is_current = 1 WHERE workflow_status_id = 192083;
-- COMMIT;
