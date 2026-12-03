# E-Commerce Website – Complete Manual QA Testing Suite

An enterprise-grade **Manual Software Quality Assurance (QA)** portfolio suite evaluating an e-commerce storefront end-to-end across all **14 stages of the Software Testing Life Cycle (STLC)**—complete with Excel deliverables, Jira-style defect management, bidirectional RTM, regression suite, formula-driven analytics dashboard, PDF closure report, and a standalone **Enterprise QA Management Web Application**.

> **Zero-Fabrication & Preliminary Execution Notice:** Every `PASS`, `FAIL`, and defect record (`BUG-001`–`BUG-003`) in this suite was **directly reproduced and verified** on the live AUT using Google Chrome DevTools. All **91** test cases not yet executed live are strictly marked **`NOT RUN`**. Current coverage is **preliminary (9.0% executed)** and the AUT is **not declared production-ready**.

---

## 1. Project Description, Objectives & Business Context
- **Business Context:** Before an e-commerce release ships, QA Engineers must verify authentication, product discovery, cart math, checkout validation, order traceability, and session security to prevent revenue loss, data corruption, and broken customer journeys.
- **Project Objective:** Evaluate [Automation Exercise](https://automationexercise.com/) systematically using black-box manual testing—writing zero application code for the website itself—while maintaining production-grade QA artifacts and full requirement traceability.

---

## 2. Application Under Test (AUT) & Environment
- **Application Name:** Automation Exercise
- **Website:** https://automationexercise.com/
- **Application Type:** Public E-Commerce Practice Storefront
- **Testing Approach:** Manual Black-Box Functional, Negative, Boundary, Decision Table, Exploratory & Regression Testing
- **Target Browser & OS:** Google Chrome (Desktop) on Windows 10/11
- **Safety Policy:** Disposable test accounts (`qa.testuser.20261203@example.com`) and simulated dummy card inputs (`4111111111111111`) only—never real PII or live payment transactions.

---

## 3. Technology & Tools
- **Spreadsheet Engineering:** Microsoft Excel (`.xlsx`) with `COUNTA`, `COUNTIF`, `COUNTIFS`, `IFERROR`, conditional formatting (`<cfRule>`), dropdown data validation, frozen headers, auto-filters, and embedded OOXML charts.
- **Browser Inspection:** Google Chrome + Chrome DevTools (DOM attributes, Accessibility tree, Network HTML responses, Console mixed-content/503 diagnostics).
- **Defect Workflow:** Jira-style defect tracking (`New → Assigned → In Progress → Fixed → Retest → Closed / Reopened`, `Critical–Low` Severity, `P0–P3` Priority).
- **QA Web Application (Companion Tool):** React + TypeScript + Vite + Tailwind CSS + Recharts + Lucide (`11_QA_Management_App/Application_Source/`) with `localStorage` persistence and JSON schema validation. Kept strictly as a companion tool—not a replacement for actual manual testing on the AUT.
- **Documentation & Version Control:** Markdown, PDF summary (`Final_Test_Summary_Report.pdf`), Git & GitHub.

---

## 4. Testing Scope & Six Application Modules

| Module | Req IDs | Scenarios | Test Cases | Coverage Focus |
| :--- | :---: | :---: | :---: | :--- |
| **Module 1: User Registration & Authentication** | `REQ_001`–`003` | 14 | 20 (`TC_AUTH_001`–`020`) | Signup, login, empty/malformed email validation, duplicate email, password rules/masking, auth persistence |
| **Module 2: Product Search & Filtering** | `REQ_004`–`006` | 12 | 16 (`TC_SEARCH_001`–`016`) | Catalog listing, exact/partial/case-insensitive search, empty/nonexistent/special-char/XSS search, category & brand filters, sorting check |
| **Module 3: Shopping Cart** | `REQ_007`–`009` | 12 | 18 (`TC_CART_001`–`018`) | Single/multi/duplicate add, quantity BVA (`0`, `-1`, `1`, max), decimals/non-numeric, update/remove, empty cart, math & refresh persistence |
| **Module 4: Checkout & Payment Validation** | `REQ_010`–`012` | 12 | 18 (`TC_CHECKOUT_001`–`018`) | Guest checkout gate, delivery/billing address verification, order summary math, payment decision tables, expiry BVA, double-click & confirmation |
| **Module 5: Order History & Order Management** | `REQ_013`–`015` | 10 | 14 (`TC_ORDER_001`–`014`) | Order history UI verification, order ID/items/amounts/status, `Download Invoice`, empty state, unauthorized access |
| **Module 6: Logout & Session Management** | `REQ_016`–`018` | 12 | 14 (`TC_SESSION_001`–`014`) | Logout, header reset, browser Back/Refresh post-logout, direct protected route access, cookie expiry, account deletion |
| **Total** | **18 Reqs** | **72** | **100** | **100% Design Traceability (0 Orphans)** |

---

## 5. STLC Workflow & Testing Techniques
- **14-Stage STLC:** Requirement Analysis → Test Planning → Scenario Identification → Test Case Design → Environment Setup → Test Data Prep → Manual Execution → Defect Identification → Defect Reporting → Retesting → Regression → Traceability → Reporting → Closure (detailed in [`12_Documentation/STLC_Workflow.md`](12_Documentation/STLC_Workflow.md)).
- **Techniques Applied:** Equivalence Partitioning, Boundary Value Analysis (verified against actual DOM constraints first), Decision Table Testing (Login, Registration, Cart, Checkout, Payment), Negative Testing, Exploratory Testing, and Regression Testing.

---

## 6. Deliverables & Directory Structure

```text
E-commerce_manual_QA_suite/
├── 01_Test_Plan/
│   └── Test_Plan.xlsx                         # Master Test Plan + Decision Tables + Approval Sign-off
├── 02_Test_Scenarios/
│   └── Test_Scenarios.xlsx                    # 72 Unique Scenarios + Lookup + Summary
├── 03_Test_Cases/
│   └── Test_Cases.xlsx                        # 100 Unique Test Cases (20 fields) + Formulas + Dropdowns
├── 04_Test_Execution/
│   └── Execution_Report.xlsx                  # Verified Execution Log (9 Executed / 91 NOT RUN)
├── 05_Defect_Management/
│   └── Bug_Reports.xlsx                       # 3 Verified AUT Defects + Separate Training_Sample_Data
├── 06_RTM/
│   └── Requirement_Traceability_Matrix.xlsx   # 18 Requirements Mapped to Scenarios, TCs & Defects
├── 07_Regression_Testing/
│   └── Regression_Testing.xlsx                # 10 Retesting & Smoke Regression Cases
├── 08_Test_Summary/
│   └── Final_Test_Summary_Report.pdf          # Preliminary Executive QA Closure Report
├── 09_QA_Dashboard/
│   └── QA_Dashboard.xlsx                      # 12 Dynamic Formula KPIs + 3 Embedded Excel Charts
├── 10_Evidence/
│   ├── Screenshots/                           # App & execution screenshots
│   ├── Bug_Recordings/                        # Defect reproduction video folder
│   └── EVIDENCE_INDEX.md                      # Live Chrome DevTools observation log
├── 11_QA_Management_App/
│   └── Application_Source/                    # Enterprise SaaS QA Workbench (HTML/CSS/ES6)
├── 12_Documentation/
│   ├── Project_Overview.md
│   ├── Testing_Methodology.md
│   ├── STLC_Workflow.md
│   ├── Test_Case_Guidelines.md
│   ├── Defect_Lifecycle.md
│   └── User_Guide.md
├── README.md
├── CHANGELOG.md
└── .gitignore
```

---

## 7. Planned vs. Executed Statistics & Defect Summary

| Metric | Planned / Total | Live Executed | Notes |
| :--- | :---: | :---: | :--- |
| **Test Cases** | **100** | **9 (9.0%)** | **5 PASS**, **4 FAIL**, **0 BLOCKED**, **91 NOT RUN** |
| **Pass % / Fail % (of Executed)** | — | **55.6% / 44.4%** | Computed dynamically from executed cases only |
| **Requirement Design Coverage** | **18 / 18 (100%)** | **3 Reqs Partially Executed** | 0 uncovered requirements, 0 orphan test cases |
| **Actual AUT Defects Logged** | — | **3 Open (`New`)** | `BUG-001` (High/P1), `BUG-002` (Medium/P2), `BUG-003` (Medium/P3) |

### Verified Defects (`05_Defect_Management/Bug_Reports.xlsx`)
- **BUG-001 (High / P1):** Login and Signup forms accept malformed email without TLD (`test@invalid`); Signup routes directly to `/signup`. (`TC_AUTH_005`, `TC_AUTH_010`)
- **BUG-002 (Medium / P2):** `/signup` Password input (`#password`) enforces `required` only, lacking `minlength`, `maxlength`, or `pattern` rules. (`TC_AUTH_012`)
- **BUG-003 (Medium / P3):** HTTPS Mixed Content errors block `http://fonts.googleapis.com` stylesheets, homepage logged 503 asset errors, and `#google_vignette` sets `aria-hidden` on `<body>`. (`TC_AUTH_014`)

---

## 8. QA Management Web Application & Dashboard Screenshots
The React + TypeScript + Tailwind + Recharts companion app lives in [`11_QA_Management_App/Application_Source/`](11_QA_Management_App/Application_Source/). To run locally:

```bash
cd 11_QA_Management_App/Application_Source
pnpm install
pnpm run dev
```

For production build: `pnpm run build` (outputs to `dist/`).

- **Enterprise Dashboard (Recharts + 12 KPIs):** [`10_Evidence/Screenshots/qa_app_dashboard.png`](10_Evidence/Screenshots/qa_app_dashboard.png)
- **Test Case Management:** [`10_Evidence/Screenshots/qa_app_testcases.png`](10_Evidence/Screenshots/qa_app_testcases.png)

---

## 9. Known Limitations & How to Reproduce Testing
1. **Partial Execution:** Chrome remote debugging dropped mid-session during `/signup`, leaving 91 cases `NOT RUN`. Re-open `https://automationexercise.com/` in Chrome, execute the `NOT RUN` cases in `Execution_Report.xlsx` (or the QA Web App), and save screenshots into `10_Evidence/Screenshots/`.
2. **Browser Persistence:** The standalone QA Web App saves edits in browser `localStorage`; use **Reports & Backup → Download JSON Backup** to export portable snapshots.
3. **Cross-Browser Scope:** Only Desktop Google Chrome on Windows was tested live; other browsers are not claimed.

---

## 10. Learning Outcomes
- End-to-end mastery of STLC documentation, Black-Box test design (`EP`, `BVA`, `Decision Tables`), Jira-style defect triage (`Severity` vs `Priority`), bidirectional RTM auditing, Regression planning, and formula-driven Excel QA reporting.
