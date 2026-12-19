# qt-to-recommendation-no-bpk_20261218-181122 is waiting

QT-013 failed in an earlier attempt (UNKNOWN (low): no rule matched; read the error, screenshot and trace). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-to-recommendation-no-bpk_20261218-181122 --step QT-013
