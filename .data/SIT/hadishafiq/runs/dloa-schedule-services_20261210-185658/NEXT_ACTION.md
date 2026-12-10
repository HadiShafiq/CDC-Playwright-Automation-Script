# dloa-schedule-services_20261210-185658 is waiting

KAT-005 failed in an earlier attempt (UNKNOWN (low): no rule matched; read the error, screenshot and trace). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run dloa-schedule-services_20261210-185658 --step KAT-005
