# Defect Lifecycle & Triage Guide

## Jira-Style Lifecycle States
`New` → `Assigned` → `In Progress` → `Fixed` → `Retest` → `Closed` (or `Reopened` if retest fails)

## Severity vs. Priority (Interview Essential)
- **Severity** measures technical/functional impact on the system (`Critical`, `High`, `Medium`, `Low`).
- **Priority** measures business urgency to fix (`P0`, `P1`, `P2`, `P3`).
- **Example from this project:**
  - `BUG-001` (Accepting `test@invalid` in Signup/Login): **High Severity / P1 Priority** — corrupts account email data and breaks authentication hygiene.
  - `BUG-003` (Mixed Content Google Fonts & ad overlay `aria-hidden`): **Medium Severity / P3 Priority** — degrades console cleanliness and accessibility, while core browsing still works.

## Separation of Training Data
`05_Defect_Management/Bug_Reports.xlsx` keeps verified AUT defects (`BUG-001`–`BUG-003`) strictly isolated from `Training_Sample_Data` (`TRN-BUG-001`–`TRN-BUG-002`) so dashboard KPIs remain 100% authentic.
