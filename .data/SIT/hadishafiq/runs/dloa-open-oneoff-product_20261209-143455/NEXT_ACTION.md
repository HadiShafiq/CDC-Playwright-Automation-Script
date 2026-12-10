# dloa-open-oneoff-product_20261209-143455 is waiting

KAT-011 failed in an earlier attempt (UNKNOWN (low): no rule matched; read the error, screenshot and trace). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run dloa-open-oneoff-product_20261209-143455 --step KAT-011
