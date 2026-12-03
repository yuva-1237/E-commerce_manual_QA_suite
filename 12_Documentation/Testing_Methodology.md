# Testing Methodology

## Black-Box Test Design Techniques Applied

### 1. Equivalence Partitioning (EP)
Divides inputs into valid and invalid equivalence classes so representative values verify entire input groups efficiently:
- **Email formats:** Valid (`user@example.com`), Missing `@` (`invalidemail`), Missing TLD (`test@invalid`), Empty (`""`).
- **Search queries:** Exact/partial match (`Top`), nonexistent (`xyznonexistent999`), special characters (`@#$%^&*`), XSS (`<script>alert(1)</script>`).

### 2. Boundary Value Analysis (BVA)
Targets edge values where off-by-one bugs cluster. **Rule:** Always inspect the AUT's actual HTML/business constraints (`min`, `max`, `minlength`) before selecting boundaries:
- **Cart Quantity:** `0` (`min - 1`), `-1`, `1` (`min`), observed `max` & `max + 1` (or large stress input if unrestricted), decimal `1.5`.
- **Expiration Month:** `00`, `01`, `12`, `13`.
- **Password Length:** Inspected `/signup` `#password` and verified `minlength` is absent (`BUG-002`).

### 3. Decision Table Testing
Maps multi-condition business rules (see `01_Test_Plan/Test_Plan.xlsx` → `Decision_Tables` tab) across Login, Registration, Cart operations, Checkout gating, and Payment validation.

### 4. Negative & Exploratory Testing
Tests unexpected user inputs (empty submits, direct URL access to `/checkout`, `/payment`, `/delete_account` while logged out, double-clicking `Pay and Confirm Order`, page refresh, browser Back post-logout) and inspects Chrome DevTools Console/Network for hidden issues (`BUG-003`).

### 5. Regression & Compatibility Testing
`07_Regression_Testing/Regression_Testing.xlsx` tracks retesting of fixed bugs (`BUG-001`–`BUG-003`) alongside smoke tests. Compatibility claims are strictly limited to actually verified environments (Desktop Chrome on Windows 10/11 + responsive `1280×860` / `390×844` checks on the QA Management App).
