# QA Execution Evidence Index (`10_Evidence`)

All observations below were captured live on **Automation Exercise** (`https://automationexercise.com/`) using Google Chrome DevTools on `2026-12-03`.

| Evidence ID | Test Case ID(s) | Defect ID | Route | Verified Observation |
| :--- | :--- | :--- | :--- | :--- |
| `EV-001` | `TC_AUTH_003`, `TC_AUTH_007` | — | `/login` | Empty Login & empty Signup form submissions triggered HTML5 alert `"Please fill in this field."`. |
| `EV-002` | `TC_AUTH_004`, `TC_AUTH_008` | — | `/login` | Entering `invalidemail` triggered HTML5 alert `"Please include an '@' in the email address. 'invalidemail' is missing an '@'."`. |
| `EV-003` | `TC_AUTH_005`, `TC_AUTH_010` | `BUG-001` | `/login` → `/signup` | Entering `test@invalid` bypassed HTML5 validation on both forms: Login sent `POST /login` and returned `"Your email or password is incorrect!"`; Signup navigated directly to `/signup`. |
| `EV-004` | `TC_AUTH_001`, `TC_AUTH_012` | `BUG-002` | `/signup` | Valid Signup Step 1 (`QA TestUser` / `qa.testuser.20261203@example.com`) returned `POST /signup 200 OK`; HTML source showed `<input type="password" id="password" required>` with no `minlength` or `pattern`. |
| `EV-005` | `TC_AUTH_014` | `BUG-003` | `/`, `/login`, `/signup` | Console logged 3 Mixed Content errors blocking `http://fonts.googleapis.com` stylesheets, 503 asset errors on `/`, and `#google_vignette` applied `aria-hidden` on `<body>`. |

## Directory Contents
- `10_Evidence/Screenshots/` — Contains QA Workbench verification screenshots (`qa_app_dashboard.png`, `qa_app_testcases.png`) and execution screenshot instructions.
- `10_Evidence/Bug_Recordings/` — Contains bug recording naming guidelines.
