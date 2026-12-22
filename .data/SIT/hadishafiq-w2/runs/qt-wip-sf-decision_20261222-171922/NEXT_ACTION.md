# qt-wip-sf-decision_20261222-171922 is waiting

QT-WIP-SF failed in an earlier attempt (UNKNOWN (low): no rule matched; read the error, screenshot and trace). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-wip-sf-decision_20261222-171922 --step QT-WIP-SF
