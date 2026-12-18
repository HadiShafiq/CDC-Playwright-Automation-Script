# qt-wip-resched_20261217-130141 is waiting

QT-WIP-RESCHED failed in an earlier attempt (UNKNOWN (low): no rule matched; read the error, screenshot and trace). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-wip-resched_20261217-130141 --step QT-WIP-RESCHED
