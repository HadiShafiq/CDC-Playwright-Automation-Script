# dloa-open-schedule-product-services_20261216-114631 is waiting

KAT-016 failed in an earlier attempt (LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT)). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run dloa-open-schedule-product-services_20261216-114631 --step KAT-016
