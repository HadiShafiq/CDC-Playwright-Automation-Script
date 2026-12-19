# qt-wip-62150_20261218-155123 is waiting

QT-WIP-62150 failed in an earlier attempt (UNKNOWN (low): no rule matched; read the error, screenshot and trace). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-wip-62150_20261218-155123 --step QT-WIP-62150
