-- SIMULATE QT260000000004539 (QT:LI, doc_id 17406): 62405 → 62413 Quotation/Tender Closed by Agency Due To Validity Period Expired/Special Approval / Sebut Harga/Tender Telah Ditutup Oleh Agensi Disebabkan Tempoh Sah Laku Telah Tamat/Kelulusan Khas
-- DATA PATCH: SIT only, run by the tester in DBeaver (SIT connection). Moves the status row only: no BPM task is
-- created or closed, so use it for status-dependent screens, lists, reports and validations, not to continue the workflow.
UPDATE ngep_sit.sc_workflow_status SET is_current = 0, changed_by = 86577, changed_date = systimestamp WHERE doc_type = 'LI' AND doc_id = 17406 AND is_current = 1;
INSERT INTO ngep_sit.sc_workflow_status (workflow_status_id, doc_type, doc_id, is_current, status_id, record_status, created_by, created_date) VALUES (ngep_sit.SC_WORKFLOW_STATUS_SEQ.nextval, 'LI', 17406, 1, 62413, 1, 86577, systimestamp);
COMMIT;
-- Check: SELECT doc_type, status_id, is_current, created_date FROM ngep_sit.sc_workflow_status WHERE doc_type = 'LI' AND doc_id = 17406 ORDER BY created_date;

-- ROLLBACK (back to 62405):
-- DELETE FROM ngep_sit.sc_workflow_status WHERE doc_type = 'LI' AND doc_id = 17406 AND is_current = 1 AND status_id = 62413;
-- UPDATE ngep_sit.sc_workflow_status SET is_current = 1 WHERE workflow_status_id = 785998;
-- COMMIT;
