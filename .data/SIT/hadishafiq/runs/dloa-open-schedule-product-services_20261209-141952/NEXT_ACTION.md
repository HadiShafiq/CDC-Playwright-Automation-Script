# dloa-open-schedule-product-services_20261209-141952 is waiting

KAT-016 failed in an earlier attempt (UNKNOWN (low): no rule matched; read the error, screenshot and trace). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run dloa-open-schedule-product-services_20261209-141952 --step KAT-016
