# qt-supplier-finalization_20261229-041908 is waiting

QT-016 failed in an earlier attempt (ENVIRONMENT (medium): network/VPN or server problem). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-supplier-finalization_20261229-041908 --step QT-016
