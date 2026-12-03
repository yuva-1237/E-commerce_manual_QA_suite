import React, { useMemo, useState } from 'react';
import { Plus, Pencil } from 'lucide-react';
import type { BugLifecycleStatus, BugPriority, BugReport, QASuiteState, SeverityLevel } from '../types/qa';
import { Badge } from './Badge';

interface Props {
  state: QASuiteState;
  onSaveBug: (bug: BugReport, mode: 'create' | 'edit') => boolean;
  onChangeBugStatus: (bugId: string, nextStatus: BugLifecycleStatus) => void;
}

const LIFECYCLE: BugLifecycleStatus[] = ['New', 'Assigned', 'In Progress', 'Fixed', 'Retest', 'Closed', 'Reopened'];

export const DefectsView: React.FC<Props> = ({ state, onSaveBug, onChangeBugStatus }) => {
  const [editing, setEditing] = useState<{ mode: 'create' | 'edit'; bug: BugReport } | null>(null);
  const modules = useMemo(() => Array.from(new Set(state.requirements.map((r) => r.module))), [state.requirements]);

  const openCreate = () => {
    setEditing({
      mode: 'create',
      bug: {
        id: `BUG-${String(state.bugs.length + 1).padStart(3, '0')}`,
        title: '',
        module: modules[0] || 'Module 1: User Registration & Authentication',
        relatedTestCase: '',
        description: '',
        preconditions: 'Observed live on Automation Exercise',
        steps: '',
        expected: '',
        actual: '',
        severity: 'Medium',
        priority: 'P2',
        environment: 'Windows 10/11',
        browser: 'Google Chrome',
        status: 'New',
        assignedTo: 'Dev Team',
        reportedDate: new Date().toISOString().slice(0, 10),
        resolutionDate: '',
        evidence: '10_Evidence/Screenshots/',
        comments: ''
      }
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Defect Management (Jira Lifecycle)</h1>
          <p className="text-sm text-slate-600">
            New &rarr; Assigned &rarr; In Progress &rarr; Fixed &rarr; Retest &rarr; Closed (or Reopened).
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" aria-hidden="true" /> Log Defect
        </button>
      </div>

      <div className="space-y-3">
        {state.bugs.map((b) => (
          <article key={b.id} className="rounded-xl border border-slate-200 border-l-4 border-l-rose-600 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-extrabold text-slate-900">{b.id}</span>
                <Badge label={b.severity} />
                <Badge label={b.priority} />
                <Badge label={b.status} />
                {b.relatedTestCase && <Badge label={b.relatedTestCase} />}
              </div>
              <div className="flex items-center gap-2">
                <select
                  aria-label={`Lifecycle status for ${b.id}`}
                  value={b.status}
                  onChange={(e) => onChangeBugStatus(b.id, e.target.value as BugLifecycleStatus)}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold"
                >
                  {LIFECYCLE.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => setEditing({ mode: 'edit', bug: { ...b } })}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold hover:bg-slate-50"
                >
                  <Pencil className="h-3 w-3" aria-hidden="true" /> Edit
                </button>
              </div>
            </div>
            <h2 className="mt-2 text-base font-bold text-slate-900">{b.title}</h2>
            <p className="text-xs text-slate-500">
              {b.module} &middot; {b.browser} &middot; Reported: {b.reportedDate} &middot; Evidence: {b.evidence}
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 text-xs md:grid-cols-2">
              <div>
                <div className="font-bold text-slate-700">Reproduction Steps:</div>
                <pre className="mt-1 whitespace-pre-wrap rounded-lg bg-slate-50 p-2.5 font-sans text-slate-700">{b.steps}</pre>
              </div>
              <div className="space-y-2 rounded-lg bg-slate-50 p-2.5">
                <div>
                  <span className="font-bold text-slate-700">Expected:</span> {b.expected}
                </div>
                <div>
                  <span className="font-bold text-rose-800">Actual:</span> {b.actual}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-base font-bold text-slate-900">Defect History</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 font-bold uppercase text-slate-500">
              <tr>
                <th className="px-3 py-2">Event</th>
                <th className="px-3 py-2">Defect</th>
                <th className="px-3 py-2">Transition</th>
                <th className="px-3 py-2">Actor</th>
                <th className="px-3 py-2">Date</th>
                <th className="px-3 py-2">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {[...(state.defectHistory || [])].reverse().map((d) => (
                <tr key={d.eventId}>
                  <td className="px-3 py-2">{d.eventId}</td>
                  <td className="px-3 py-2 font-bold">{d.defectId}</td>
                  <td className="px-3 py-2">
                    {d.fromStatus} &rarr; {d.toStatus}
                  </td>
                  <td className="px-3 py-2">{d.actor}</td>
                  <td className="px-3 py-2">{d.date}</td>
                  <td className="px-3 py-2 text-slate-600">{d.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" role="dialog" aria-modal="true" aria-labelledby="bug-modal-title">
          <form
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-2xl"
            onSubmit={(e) => {
              e.preventDefault();
              if (onSaveBug(editing.bug, editing.mode)) setEditing(null);
            }}
          >
            <h2 id="bug-modal-title" className="border-b border-slate-200 pb-3 text-lg font-bold">
              {editing.mode === 'create' ? 'Log Reproduced Defect' : `Edit ${editing.bug.id}`}
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Defect ID</label>
                <input
                  required
                  readOnly={editing.mode === 'edit'}
                  value={editing.bug.id}
                  onChange={(e) => setEditing({ ...editing, bug: { ...editing.bug, id: e.target.value } })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Module</label>
                <select
                  value={editing.bug.module}
                  onChange={(e) => setEditing({ ...editing, bug: { ...editing.bug, module: e.target.value } })}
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
                <label className="mb-1 block text-xs font-bold text-slate-600">Severity</label>
                <select
                  value={editing.bug.severity}
                  onChange={(e) => setEditing({ ...editing, bug: { ...editing.bug, severity: e.target.value as SeverityLevel } })}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                >
                  <option>Critical</option>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Priority</label>
                <select
                  value={editing.bug.priority}
                  onChange={(e) => setEditing({ ...editing, bug: { ...editing.bug, priority: e.target.value as BugPriority } })}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                >
                  <option>P0</option>
                  <option>P1</option>
                  <option>P2</option>
                  <option>P3</option>
                </select>
              </div>
            </div>
            <div className="mt-3 space-y-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Defect Title</label>
                <input
                  required
                  value={editing.bug.title}
                  onChange={(e) => setEditing({ ...editing, bug: { ...editing.bug, title: e.target.value, description: e.target.value } })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Related Test Case</label>
                <input
                  value={editing.bug.relatedTestCase}
                  onChange={(e) => setEditing({ ...editing, bug: { ...editing.bug, relatedTestCase: e.target.value } })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Reproduction Steps</label>
                <textarea
                  required
                  rows={3}
                  value={editing.bug.steps}
                  onChange={(e) => setEditing({ ...editing, bug: { ...editing.bug, steps: e.target.value } })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Expected Result</label>
                <textarea
                  required
                  rows={2}
                  value={editing.bug.expected}
                  onChange={(e) => setEditing({ ...editing, bug: { ...editing.bug, expected: e.target.value } })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Actual Result</label>
                <textarea
                  required
                  rows={2}
                  value={editing.bug.actual}
                  onChange={(e) => setEditing({ ...editing, bug: { ...editing.bug, actual: e.target.value } })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="rounded-lg border border-slate-300 px-4 py-1.5 text-sm font-semibold">
                Cancel
              </button>
              <button type="submit" className="rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-blue-700">
                Save Defect
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
