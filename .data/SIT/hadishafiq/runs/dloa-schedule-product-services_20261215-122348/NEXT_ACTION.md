# dloa-schedule-product-services_20261215-122348 is waiting

KAT-006 failed in an earlier attempt (APPLICATION_VALIDATION (medium): the application showed ERR-760512: No. is mandatory.). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run dloa-schedule-product-services_20261215-122348 --step KAT-006
