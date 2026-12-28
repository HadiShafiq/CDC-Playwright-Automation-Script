# qt-supplier-finalization_20261228-153054 is waiting

QT-016 failed in an earlier attempt (APPLICATION_VALIDATION (medium): the application showed ERR-760280: At least 1 member to represent JKR have to attend committee meeting (ERR-760280)). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-supplier-finalization_20261228-153054 --step QT-016
