# qt-wip-60206_20261223-145752 is waiting

QT-WIP-60206 failed in an earlier attempt (UNKNOWN (low): no rule matched; read the error, screenshot and trace). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-wip-60206_20261223-145752 --step QT-WIP-60206
