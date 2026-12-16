# dloa-open-schedule-product_20261216-100852 is waiting

KAT-014 failed in an earlier attempt (ENVIRONMENT (medium): network/VPN or server problem). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run dloa-open-schedule-product_20261216-100852 --step KAT-014
