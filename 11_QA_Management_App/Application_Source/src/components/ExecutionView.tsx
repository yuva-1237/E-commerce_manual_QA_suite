import React, { useEffect, useState } from 'react';
import { PlayCircle } from 'lucide-react';
import type { ExecutionStatus, QASuiteState } from '../types/qa';
import { Badge } from './Badge';

interface Props {
  state: QASuiteState;
  selectedTcId: string;
  onSelectTcId: (id: string) => void;
  onRecordExecution: (payload: {
    tcId: string;
    status: ExecutionStatus;
    tester: string;
    date: string;
    defectId: string;
    evidenceRef: string;
    actual: string;
  }) => void;
}

export const ExecutionView: React.FC<Props> = ({ state, selectedTcId, onSelectTcId, onRecordExecution }) => {
  const tc = state.testCases.find((t) => t.id === selectedTcId) || state.testCases[0];
  const [status, setStatus] = useState<ExecutionStatus>(tc?.status || 'NOT RUN');
  const [tester, setTester] = useState(tc?.tester || 'QA Engineering Team (Chrome/Win)');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [defectId, setDefectId] = useState(tc?.defectId || '');
  const [evidenceRef, setEvidenceRef] = useState(tc?.evidenceRef || '');
  const [actual, setActual] = useState(tc?.actual || '');

  useEffect(() => {
    if (!tc) return;
    setStatus(tc.status);
    setTester(tc.tester || 'QA Engineering Team (Chrome/Win)');
    setDate(tc.executionDate || new Date().toISOString().slice(0, 10));
    setDefectId(tc.defectId || '');
    setEvidenceRef(tc.evidenceRef || '');
    setActual(tc.actual || '');
  }, [tc]);

  if (!tc) return null;

  const history = [...(state.executionHistory || [])].reverse();

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">Manual Test Execution Workbench</h1>
        <p className="text-sm text-slate-600">
          Select a test case, execute its steps on Automation Exercise, and record verified results and evidence.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-6">
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              onRecordExecution({ tcId: tc.id, status, tester, date, defectId, evidenceRef, actual });
            }}
          >
            <div>
              <label htmlFor="exec-tc-select" className="mb-1 block text-xs font-bold text-slate-600">
                Select Test Case
              </label>
              <select
                id="exec-tc-select"
                value={tc.id}
                onChange={(e) => onSelectTcId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {state.testCases.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.id} [{t.status}] — {t.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs space-y-1.5">
              <div className="font-bold text-slate-900">
                {tc.id} &mdash; {tc.title}
              </div>
              <div className="text-slate-600">
                <strong>Preconditions:</strong> {tc.pre}
              </div>
              <div>
                <strong>Steps:</strong>
                <pre className="mt-1 whitespace-pre-wrap font-sans text-slate-700">{tc.steps}</pre>
              </div>
              <div>
                <strong>Test Data:</strong> {tc.data}
              </div>
              <div>
                <strong>Expected Result:</strong> {tc.expected}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="exec-status-select" className="mb-1 block text-xs font-bold text-slate-600">
                  Execution Status
                </label>
                <select
                  id="exec-status-select"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as ExecutionStatus)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                >
                  <option value="PASS">PASS</option>
                  <option value="FAIL">FAIL</option>
                  <option value="BLOCKED">BLOCKED</option>
                  <option value="NOT RUN">NOT RUN</option>
                  <option value="NOT APPLICABLE">NOT APPLICABLE</option>
                </select>
              </div>
              <div>
                <label htmlFor="exec-tester-input" className="mb-1 block text-xs font-bold text-slate-600">
                  Tester
                </label>
                <input
                  id="exec-tester-input"
                  required
                  value={tester}
                  onChange={(e) => setTester(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label htmlFor="exec-date-input" className="mb-1 block text-xs font-bold text-slate-600">
                  Execution Date
                </label>
                <input
                  id="exec-date-input"
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label htmlFor="exec-defect-input" className="mb-1 block text-xs font-bold text-slate-600">
                  Linked Defect ID
                </label>
                <input
                  id="exec-defect-input"
                  value={defectId}
                  onChange={(e) => setDefectId(e.target.value)}
                  placeholder="e.g., BUG-001"
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="exec-evidence-input" className="mb-1 block text-xs font-bold text-slate-600">
                Evidence Reference
              </label>
              <input
                id="exec-evidence-input"
                value={evidenceRef}
                onChange={(e) => setEvidenceRef(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
              />
            </div>

            <div>
              <label htmlFor="exec-actual-input" className="mb-1 block text-xs font-bold text-slate-600">
                Actual Observed Result
              </label>
              <textarea
                id="exec-actual-input"
                required
                rows={3}
                value={actual}
                onChange={(e) => setActual(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <PlayCircle className="h-4 w-4" aria-hidden="true" /> Record Execution Result
            </button>
          </form>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Execution History</h2>
            <Badge label={`${history.length} entries`} />
          </div>
          <div className="max-h-[540px] overflow-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 font-bold uppercase text-slate-500">
                <tr>
                  <th className="px-3 py-2">ID</th>
                  <th className="px-3 py-2">TC ID</th>
                  <th className="px-3 py-2">Status</th>
                  <th className="px-3 py-2">Date</th>
                  <th className="px-3 py-2">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {history.map((h) => (
                  <tr key={h.historyId}>
                    <td className="px-3 py-2 font-semibold">{h.historyId}</td>
                    <td className="px-3 py-2 font-bold text-slate-900">{h.tcId}</td>
                    <td className="px-3 py-2">
                      <Badge label={h.status} />
                    </td>
                    <td className="px-3 py-2 whitespace-nowrap">{h.date}</td>
                    <td className="px-3 py-2 text-slate-600">{h.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </div>
    </div>
  );
};
