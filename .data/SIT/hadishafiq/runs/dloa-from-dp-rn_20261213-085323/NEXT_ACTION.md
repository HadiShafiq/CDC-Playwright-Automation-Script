# dloa-from-dp-rn_20261213-085323 is waiting

KAT-023 failed in an earlier attempt (LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT)). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run dloa-from-dp-rn_20261213-085323 --step KAT-023
