# qt-supplier-finalization_20261207-005618 is waiting

QT-016 failed in an earlier attempt (APPLICATION_VALIDATION (medium): the application showed ERR-760281: At least 1 member to represent BPK have to attend committee meeting (ERR-760281)). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run qt-supplier-finalization_20261207-005618 --step QT-016
