# qt-to-recommendation_20261206-170531 is waiting

QT-008 failed in an earlier attempt (BUSINESS_ASSERTION (high): the step finished but the SIT database status is not the expected one). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-to-recommendation_20261206-170531 --step QT-008
