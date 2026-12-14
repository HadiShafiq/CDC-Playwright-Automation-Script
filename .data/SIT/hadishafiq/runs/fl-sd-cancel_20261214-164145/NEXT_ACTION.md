# fl-sd-cancel_20261214-164145 is waiting

SD-SAVE failed in an earlier attempt (LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT)). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run fl-sd-cancel_20261214-164145 --step SD-SAVE
