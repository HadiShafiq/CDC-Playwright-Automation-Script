# qt-supplier-finalization_20261130-121124 is waiting

QT-016 failed in an earlier attempt (UNKNOWN (low): no rule matched; read the error, screenshot and trace). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-supplier-finalization_20261130-121124 --step QT-016
