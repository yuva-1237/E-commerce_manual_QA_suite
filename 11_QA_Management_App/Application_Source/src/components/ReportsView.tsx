import React from 'react';
import { Download, Upload, Printer, RotateCcw } from 'lucide-react';
import type { QASuiteState } from '../types/qa';
import { downloadCsv, downloadJson, validateSuiteSchema } from '../utils/storage';

interface Props {
  state: QASuiteState;
  onImportState: (next: QASuiteState) => void;
  onResetBaseline: () => void;
  onNotify: (msg: string, isError?: boolean) => void;
}

export const ReportsView: React.FC<Props> = ({ state, onImportState, onResetBaseline, onNotify }) => {
  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (!validateSuiteSchema(parsed)) throw new Error('Invalid QA Suite JSON schema');
      onImportState(parsed);
      onNotify('Imported JSON backup successfully');
    } catch (err) {
      onNotify(`Import failed: ${(err as Error).message}`, true);
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">Reports, Exports &amp; Data Persistence</h1>
        <p className="text-sm text-slate-600">
          Export CSV reports, print summary dashboards, or back up/restore schema-validated JSON snapshots.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900">CSV &amp; Print Reports</h2>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => {
                downloadCsv(
                  'Test_Cases_Export.csv',
                  ['TC ID', 'Req ID', 'Scenario ID', 'Module', 'Feature', 'Title', 'Priority', 'Severity', 'Technique', 'Status', 'Actual Result', 'Defect ID'],
                  state.testCases.map((t) => [t.id, t.reqId, t.scId, t.module, t.feature, t.title, t.priority, t.severity, t.technique, t.status, t.actual, t.defectId])
                );
                onNotify('Exported Test_Cases_Export.csv');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <Download className="h-4 w-4" aria-hidden="true" /> Export Test Cases CSV
            </button>
            <button
              type="button"
              onClick={() => {
                downloadCsv(
                  'Execution_Report_Export.csv',
                  ['TC ID', 'Module', 'Execution Date', 'Tester', 'Expected', 'Actual', 'Status', 'Defect ID', 'Evidence'],
                  state.testCases.map((t) => [t.id, t.module, t.executionDate, t.tester, t.expected, t.actual, t.status, t.defectId, t.evidenceRef])
                );
                onNotify('Exported Execution_Report_Export.csv');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <Download className="h-4 w-4" aria-hidden="true" /> Export Execution CSV
            </button>
            <button
              type="button"
              onClick={() => {
                downloadCsv(
                  'Bug_Reports_Export.csv',
                  ['Defect ID', 'Title', 'Module', 'Related TC', 'Severity', 'Priority', 'Status', 'Reported Date', 'Actual'],
                  state.bugs.map((b) => [b.id, b.title, b.module, b.relatedTestCase, b.severity, b.priority, b.status, b.reportedDate, b.actual])
                );
                onNotify('Exported Bug_Reports_Export.csv');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <Download className="h-4 w-4" aria-hidden="true" /> Export Defects CSV
            </button>
            <button
              type="button"
              onClick={() => {
                downloadCsv(
                  'RTM_Export.csv',
                  ['Req ID', 'Module', 'Priority', 'Description', 'Mapped TCs', 'Coverage'],
                  state.requirements.map((r) => {
                    const tcs = state.testCases.filter((t) => t.reqId === r.id).map((t) => t.id);
                    return [r.id, r.module, r.businessPriority, r.description, tcs.join('; '), tcs.length ? 'Covered' : 'Uncovered'];
                  })
                );
                onNotify('Exported RTM_Export.csv');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <Download className="h-4 w-4" aria-hidden="true" /> Export RTM CSV
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              <Printer className="h-4 w-4" aria-hidden="true" /> Print / Save PDF
            </button>
          </div>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900">JSON Backup &amp; Restore</h2>
          <p className="text-xs text-slate-600">
            <strong>Local Persistence Limitation:</strong> Edits persist in browser <code>localStorage</code> for the current browser origin only. Export JSON regularly for portable backup.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => {
                downloadJson('qa_suite_backup.json', state);
                onNotify('Downloaded qa_suite_backup.json');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <Download className="h-4 w-4" aria-hidden="true" /> Backup JSON
            </button>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50">
              <Upload className="h-4 w-4" aria-hidden="true" /> Restore JSON
              <input type="file" accept="application/json,.json" onChange={handleImport} className="hidden" />
            </label>
            <button
              type="button"
              onClick={onResetBaseline}
              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-rose-700"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset Baseline
            </button>
          </div>
        </article>
      </div>
    </div>
  );
};
