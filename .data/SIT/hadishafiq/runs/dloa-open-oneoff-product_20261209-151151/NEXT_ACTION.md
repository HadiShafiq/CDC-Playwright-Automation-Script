# dloa-open-oneoff-product_20261209-151151 is waiting

KAT-011 failed in an earlier attempt (LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT)). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run dloa-open-oneoff-product_20261209-151151 --step KAT-011
