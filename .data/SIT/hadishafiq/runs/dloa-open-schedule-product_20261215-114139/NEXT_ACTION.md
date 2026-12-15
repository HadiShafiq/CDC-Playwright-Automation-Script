# dloa-open-schedule-product_20261215-114139 is waiting

KAT-014 failed in an earlier attempt (APPLICATION_VALIDATION (medium): the application showed ERR-760512: No. is mandatory.). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run dloa-open-schedule-product_20261215-114139 --step KAT-014
