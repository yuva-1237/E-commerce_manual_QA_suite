# User Guide — QA Suite & Web Application

## 1. Using the Excel Deliverables
Open any `.xlsx` workbook in Microsoft Excel, LibreOffice Calc, or Google Sheets:
1. Start with `01_Test_Plan/Test_Plan.xlsx` to review scope, decision tables, and entry/exit criteria.
2. Review scenarios in `02_Test_Scenarios/Test_Scenarios.xlsx` and granular steps in `03_Test_Cases/Test_Cases.xlsx`.
3. Execute tests on `https://automationexercise.com/` using Chrome DevTools and update `04_Test_Execution/Execution_Report.xlsx`.
4. Log any newly reproduced defects in `05_Defect_Management/Bug_Reports.xlsx` (keep training records in `Training_Sample_Data` only).
5. Refresh `09_QA_Dashboard/QA_Dashboard.xlsx` to view formula-driven KPIs and charts.

## 2. Using the QA Management Web Application (`11_QA_Management_App/Application_Source/`)
1. **Launch:** From `11_QA_Management_App/Application_Source/`, run `pnpm install` then `pnpm run dev` (or `pnpm run build` + `pnpm run preview`). Keep the app as a **companion tool** alongside manual testing on Automation Exercise.
2. **Dashboard:** Inspect all 12 live KPIs, Execution Donut, Module bars, Defect severity bars, and Recent Activity feed.
3. **Test Cases:** Search, filter by Module/Priority/Status, paginate, add/edit/delete test cases (with confirmation modal).
4. **Test Execution:** Select any `NOT RUN` test case, read its steps, record Actual Result, Status, Tester, Date, and Evidence Reference.
5. **Defect Tracker:** Log/edit bugs, transition Jira lifecycle states (`New` → `Assigned` → `In Progress` → `Fixed` → `Retest` → `Closed`/`Reopened`), and review history.
6. **Requirements & RTM:** Add requirements and verify 0 uncovered requirements / 0 orphan test cases.
7. **Reports & Backup:** Export CSVs (`Test Cases`, `Execution Report`, `Defects`, `RTM`), print PDF, or **Backup / Restore JSON**.
   - **Persistence Limitation:** Edits are stored in browser `localStorage` for the current browser profile. Always export a JSON backup before clearing browser storage.
