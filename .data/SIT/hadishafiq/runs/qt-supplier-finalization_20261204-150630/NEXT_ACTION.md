# qt-supplier-finalization_20261204-150630 is waiting

QT-016 failed in an earlier attempt (UNKNOWN (low): no rule matched; read the error, screenshot and trace). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-supplier-finalization_20261204-150630 --step QT-016
