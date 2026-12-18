# qt-to-recommendation-no-bpk_20261217-152658 is waiting

QT-003 failed in an earlier attempt (LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT)). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-to-recommendation-no-bpk_20261217-152658 --step QT-003
