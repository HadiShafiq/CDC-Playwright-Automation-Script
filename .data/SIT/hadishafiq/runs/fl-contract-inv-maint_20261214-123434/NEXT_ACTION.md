# fl-contract-inv-maint_20261214-123434 is waiting

KAT-060 failed in an earlier attempt (APPLICATION_VALIDATION (medium): the application showed ERR-740042: Delivery Order No (Supplier) DO-CO260000000007048 already exists for MOF FL LLP (registration with SSM as LLP)6. (ERR-740042)). It changes data, so it is not retried automatically. Check that nothing was submitted, then: npm run qa -- retry --run fl-contract-inv-maint_20261214-123434 --step KAT-060
