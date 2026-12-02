# cm-extension-code-revise_20261202-184651 is waiting

CM-011 failed in an earlier attempt (LOCATOR_OR_TIMING (low): an element was not found or not ready in time (could also be a slow SIT)). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run cm-extension-code-revise_20261202-184651 --step CM-011
