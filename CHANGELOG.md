# Changelog

## [2.0.0] - 2026-12-03
### Added
- Aligned repository to the 12-folder enterprise Master Project Specification (`01_Test_Plan` through `12_Documentation`).
- Authored **18 requirements** (`REQ_001`–`REQ_018`), **72 test scenarios** (`SCN_*`), and **100 unique test cases** (`TC_AUTH_001`–`TC_SESSION_014`) with all 20 required columns, conditional formatting, and dropdown validations.
- Added dedicated `02_Test_Scenarios/Test_Scenarios.xlsx` and `07_Regression_Testing/Regression_Testing.xlsx`.
- Upgraded `05_Defect_Management/Bug_Reports.xlsx` with Jira lifecycle states (`New`–`Closed`/`Reopened`), `P0`–`P3` priorities, and isolated `Training_Sample_Data` tab.
- Upgraded `09_QA_Dashboard/QA_Dashboard.xlsx` with all 12 formula-driven KPIs and 3 native Excel charts.
- Built enterprise SaaS **QA Management Web App** (`11_QA_Management_App/Application_Source/`) with dark navy sidebar, breadcrumbs, 12 KPIs, pagination, full CRUD, execution history, defect history, RTM orphan detection, CSV/JSON import/export, and print reporting.
- Added 6 detailed markdown guides in `12_Documentation/`, `.gitignore`, and regenerated `08_Test_Summary/Final_Test_Summary_Report.pdf` (marked Preliminary).
- Recorded verified live Chrome DevTools observations (5 PASS, 4 FAIL, 3 Open Defects: `BUG-001`–`BUG-003`) while marking 91 unexecuted cases strictly `NOT RUN`.
