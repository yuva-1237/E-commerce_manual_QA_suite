import React from 'react';
import type { ExecutionStatus, QASuiteState } from '../types/qa';
import { Badge } from './Badge';

interface Props {
  state: QASuiteState;
  onUpdateRegression: (regId: string, status: ExecutionStatus) => void;
  onJumpToExecute: (tcId: string) => void;
}

export const RegressionView: React.FC<Props> = ({ state, onUpdateRegression, onJumpToExecute }) => {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">Regression &amp; Retesting Suite</h1>
        <p className="text-sm text-slate-600">
          Queued retesting for BUG-001 through BUG-003 and critical end-to-end smoke checks.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Reg ID</th>
                <th className="px-4 py-3">Original TC</th>
                <th className="px-4 py-3">Defect / Scope</th>
                <th className="px-4 py-3">Feature</th>
                <th className="px-4 py-3">Previous</th>
                <th className="px-4 py-3">Current Status</th>
                <th className="px-4 py-3">Retest Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {state.regressionCases.map((rc) => (
                <tr key={rc.regId} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-bold text-slate-900">{rc.regId}</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => onJumpToExecute(rc.origTc)}
                      className="rounded border border-slate-300 bg-slate-50 px-2 py-0.5 font-mono text-xs font-semibold hover:border-blue-500"
                    >
                      {rc.origTc}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <Badge label={rc.bugId} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900">{rc.feature}</div>
                    <div className="text-xs text-slate-500">{rc.actual}</div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge label={rc.prevResult} />
                  </td>
                  <td className="px-4 py-3">
                    <select
                      aria-label={`Regression status for ${rc.regId}`}
                      value={rc.status}
                      onChange={(e) => onUpdateRegression(rc.regId, e.target.value as ExecutionStatus)}
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold"
                    >
                      <option value="NOT RUN">NOT RUN</option>
                      <option value="PASS">PASS</option>
                      <option value="FAIL">FAIL</option>
                      <option value="BLOCKED">BLOCKED</option>
                    </select>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600">{rc.execDate || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
