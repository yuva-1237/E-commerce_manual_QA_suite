# Software Testing Life Cycle (STLC) Workflow

This suite follows all **14 STLC stages** practiced in enterprise QA teams:

1. **Requirement Analysis** — Review AUT features and define 18 testable requirements (`REQ_001`–`REQ_018`).
2. **Test Planning** — Define scope, out-of-scope, risks, schedule, and entry/exit criteria in `01_Test_Plan/Test_Plan.xlsx`.
3. **Test Scenario Identification** — Author 72 high-level scenarios (`SCN_*`) in `02_Test_Scenarios/Test_Scenarios.xlsx`.
4. **Test Case Design** — Write 100 independent, reproducible test cases (`TC_*`) in `03_Test_Cases/Test_Cases.xlsx`.
5. **Test Environment Preparation** — Configure Google Chrome, Chrome DevTools, and HTTPS access on Windows 10/11.
6. **Test Data Preparation** — Prepare disposable test accounts (`qa.testuser.20261203@example.com`) and simulated dummy card data (`4111111111111111`); zero real PII/payment info.
7. **Manual Test Execution** — Execute steps against live AUT, compare actual vs expected, record evidence, and mark unexecuted cases `NOT RUN` in `04_Test_Execution/Execution_Report.xlsx`.
8. **Defect Identification** — Separate genuine defects/requirement gaps from expected behavior.
9. **Defect Reporting** — Log reproducible bugs with Severity, Priority, steps, and evidence in `05_Defect_Management/Bug_Reports.xlsx`.
10. **Retesting** — Re-execute failed cases once developers deploy fixes (`REG_001`, `REG_002`, `REG_005`, `REG_007`).
11. **Regression Testing** — Re-verify core smoke journeys (`REG_003`, `REG_004`, `REG_006`, `REG_008`–`REG_010`) in `07_Regression_Testing/Regression_Testing.xlsx`.
12. **Requirement Traceability** — Audit 100% requirement-to-test mapping and zero orphans in `06_RTM/Requirement_Traceability_Matrix.xlsx`.
13. **Test Reporting** — Monitor formula-driven KPIs in `09_QA_Dashboard/QA_Dashboard.xlsx`.
14. **Test Closure** — Publish preliminary/final quality assessment in `08_Test_Summary/Final_Test_Summary_Report.pdf`.
