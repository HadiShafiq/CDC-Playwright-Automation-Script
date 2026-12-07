-- SIMULATE QT260000000004735 (QT:PCB, doc_id 176620): none → 60250 Pending Procurement Board Approval / Menunggu Kelulusan Lembaga Perolehan
-- DATA PATCH: SIT only, run by the tester in DBeaver (SIT connection). Moves the status row only: no BPM task is
-- created or closed, so use it for status-dependent screens, lists, reports and validations, not to continue the workflow.
UPDATE ngep_sit.sc_workflow_status SET is_current = 0, changed_by = 471840, changed_date = systimestamp WHERE doc_type = 'PCB' AND doc_id = 176620 AND is_current = 1;
INSERT INTO ngep_sit.sc_workflow_status (workflow_status_id, doc_type, doc_id, is_current, status_id, record_status, created_by, created_date) VALUES (ngep_sit.SC_WORKFLOW_STATUS_SEQ.nextval, 'PCB', 176620, 1, 60250, 1, 471840, systimestamp);
COMMIT;
-- Check: SELECT doc_type, status_id, is_current, created_date FROM ngep_sit.sc_workflow_status WHERE doc_type = 'PCB' AND doc_id = 176620 ORDER BY created_date;

-- ROLLBACK (back to none):
-- DELETE FROM ngep_sit.sc_workflow_status WHERE doc_type = 'PCB' AND doc_id = 176620 AND is_current = 1 AND status_id = 60250;
-- COMMIT;
