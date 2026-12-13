# dloa-from-dp-rn_20261213-075431 is waiting

KAT-024 failed in an earlier attempt (TEST_DATA (medium): the document is not in this account's task list (wrong account, not assigned yet, or already done)). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run dloa-from-dp-rn_20261213-075431 --step KAT-024
