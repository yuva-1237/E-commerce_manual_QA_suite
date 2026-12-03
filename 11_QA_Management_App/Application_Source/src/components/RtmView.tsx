import React, { useMemo, useState } from 'react';
import { Plus, ShieldCheck, AlertTriangle } from 'lucide-react';
import type { PriorityLevel, QASuiteState, Requirement } from '../types/qa';
import { Badge } from './Badge';

interface Props {
  state: QASuiteState;
  onAddRequirement: (req: Requirement) => boolean;
  onJumpToExecute: (tcId: string) => void;
}

export const RtmView: React.FC<Props> = ({ state, onAddRequirement, onJumpToExecute }) => {
  const [creating, setCreating] = useState<Requirement | null>(null);
  const modules = useMemo(() => Array.from(new Set(state.requirements.map((r) => r.module))), [state.requirements]);

  const reqIds = new Set(state.requirements.map((r) => r.id));
  const orphans = state.testCases.filter((t) => !reqIds.has(t.reqId));
  const uncovered = state.requirements.filter((r) => !state.testCases.some((t) => t.reqId === r.id));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Requirements &amp; Traceability Matrix (RTM)</h1>
          <p className="text-sm text-slate-600">
            Bidirectional coverage mapping across requirements, scenarios, test cases, and defects.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setCreating({
              id: `REQ_${String(state.requirements.length + 1).padStart(3, '0')}`,
              module: modules[0] || 'Module 1: User Registration & Authentication',
              businessPriority: 'High',
              description: ''
            })
          }
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" aria-hidden="true" /> New Requirement
        </button>
      </div>

      <div
        id="rtm-audit-banner"
        className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm ${
          uncovered.length || orphans.length
            ? 'border-amber-200 bg-amber-50 text-amber-900'
            : 'border-emerald-200 bg-emerald-50 text-emerald-900'
        }`}
      >
        {uncovered.length || orphans.length ? (
          <>
            <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
            <span>
              <strong>Traceability Alert:</strong> {uncovered.length} uncovered requirement(s) and {orphans.length} orphan test case(s).
            </span>
          </>
        ) : (
          <>
            <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
            <span>
              <strong>Traceability Audit Passed:</strong> All {state.requirements.length} requirements are covered with 0 orphan test cases.
            </span>
          </>
        )}
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 font-bold uppercase text-slate-500">
              <tr>
                <th className="px-3 py-3">Req ID</th>
                <th className="px-3 py-3">Module</th>
                <th className="px-3 py-3">Description</th>
                <th className="px-3 py-3">Priority</th>
                <th className="px-3 py-3">Scenarios</th>
                <th className="px-3 py-3">Mapped Test Cases</th>
                <th className="px-3 py-3">Execution</th>
                <th className="px-3 py-3">Defects</th>
                <th className="px-3 py-3">Coverage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {state.requirements.map((r) => {
                const scs = state.scenarios.filter((s) => s.reqId === r.id);
                const tcs = state.testCases.filter((t) => t.reqId === r.id);
                const p = tcs.filter((t) => t.status === 'PASS').length;
                const f = tcs.filter((t) => t.status === 'FAIL').length;
                const nr = tcs.filter((t) => t.status === 'NOT RUN').length;
                const bugs = Array.from(new Set(tcs.map((t) => t.defectId).filter(Boolean)));
                return (
                  <tr key={r.id} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-bold text-slate-900">{r.id}</td>
                    <td className="px-3 py-2.5">{r.module.replace(/^Module \d+: /, '')}</td>
                    <td className="px-3 py-2.5 text-slate-700">{r.description}</td>
                    <td className="px-3 py-2.5">
                      <Badge label={r.businessPriority} />
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex flex-wrap gap-1">
                        {scs.map((s) => (
                          <span key={s.id} className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px]">
                            {s.id}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex flex-wrap gap-1">
                        {tcs.map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => onJumpToExecute(t.id)}
                            className="rounded border border-slate-300 bg-slate-50 px-1.5 py-0.5 font-mono text-[11px] font-semibold hover:border-blue-500 hover:bg-blue-50"
                          >
                            {t.id}
                          </button>
                        ))}
                      </div>
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      {p} PASS / {f} FAIL / {nr} NOT RUN
                    </td>
                    <td className="px-3 py-2.5">
                      {bugs.length ? bugs.map((b) => <Badge key={b} label={b} className="mr-1 bg-rose-100 text-rose-800" />) : '—'}
                    </td>
                    <td className="px-3 py-2.5">
                      <Badge label={tcs.length ? 'Covered' : 'Uncovered'} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {creating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" role="dialog" aria-modal="true" aria-labelledby="req-modal-title">
          <form
            className="w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl"
            onSubmit={(e) => {
              e.preventDefault();
              if (onAddRequirement(creating)) setCreating(null);
            }}
          >
            <h2 id="req-modal-title" className="border-b border-slate-200 pb-3 text-lg font-bold">
              Create Requirement
            </h2>
            <div className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Requirement ID</label>
                <input
                  required
                  value={creating.id}
                  onChange={(e) => setCreating({ ...creating, id: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Module</label>
                <select
                  value={creating.module}
                  onChange={(e) => setCreating({ ...creating, module: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                >
                  {modules.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Business Priority</label>
                <select
                  value={creating.businessPriority}
                  onChange={(e) => setCreating({ ...creating, businessPriority: e.target.value as PriorityLevel })}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                >
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Description</label>
                <textarea
                  required
                  rows={3}
                  value={creating.description}
                  onChange={(e) => setCreating({ ...creating, description: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setCreating(null)} className="rounded-lg border border-slate-300 px-4 py-1.5 text-sm font-semibold">
                Cancel
              </button>
              <button type="submit" className="rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-blue-700">
                Save Requirement
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
