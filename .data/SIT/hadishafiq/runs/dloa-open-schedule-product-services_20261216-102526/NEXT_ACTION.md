# dloa-open-schedule-product-services_20261216-102526 is waiting

KAT-016 failed in an earlier attempt (ENVIRONMENT (medium): network/VPN or server problem). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run dloa-open-schedule-product-services_20261216-102526 --step KAT-016
