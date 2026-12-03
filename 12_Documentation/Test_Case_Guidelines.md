# Test Case Writing Guidelines

Every test case in `03_Test_Cases/Test_Cases.xlsx` adheres to these standards:

1. **Unique Naming Convention:**
   - `TC_AUTH_001+` (Module 1)
   - `TC_SEARCH_001+` (Module 2)
   - `TC_CART_001+` (Module 3)
   - `TC_CHECKOUT_001+` (Module 4)
   - `TC_ORDER_001+` (Module 5)
   - `TC_SESSION_001+` (Module 6)
2. **Independence & Reproducibility:** Each case states explicit preconditions, numbered steps, exact test data, and unambiguous expected results.
3. **Zero Assumption Rule:** Verify actual AUT HTML constraints (e.g., `#quantity` attributes or payment field types) before deciding boundary assertions.
4. **Honest Execution Statuses:**
   - `PASS` — Observed behavior matches Expected Result.
   - `FAIL` — Observed behavior diverges from Expected Result (must link a `BUG-xxx` ID or verified explanation).
   - `BLOCKED` — Environment or prerequisite prevents execution.
   - `NOT RUN` — Default for all cases not yet executed live.
   - `NOT APPLICABLE` — Feature explicitly out of scope or unsupported by AUT after verification.
