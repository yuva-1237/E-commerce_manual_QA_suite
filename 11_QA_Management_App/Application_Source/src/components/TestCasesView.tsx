import React, { useMemo, useState } from 'react';
import { Plus, Search, Play, Pencil, Trash2, Eye } from 'lucide-react';
import type { PriorityLevel, QASuiteState, SeverityLevel, TestCase } from '../types/qa';
import { Badge } from './Badge';

interface Props {
  state: QASuiteState;
  onSaveTestCase: (tc: TestCase, mode: 'create' | 'edit') => boolean;
  onDeleteTestCase: (id: string) => void;
  onJumpToExecute: (id: string) => void;
}

const PAGE_SIZE = 15;

export const TestCasesView: React.FC<Props> = ({ state, onSaveTestCase, onDeleteTestCase, onJumpToExecute }) => {
  const [search, setSearch] = useState('');
  const [modFilter, setModFilter] = useState('ALL');
  const [prioFilter, setPrioFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [page, setPage] = useState(1);

  const [editing, setEditing] = useState<{ mode: 'create' | 'edit'; tc: TestCase } | null>(null);
  const [viewing, setViewing] = useState<TestCase | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const modules = useMemo(() => Array.from(new Set(state.requirements.map((r) => r.module))), [state.requirements]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.testCases.filter((t) => {
      if (modFilter !== 'ALL' && t.module !== modFilter) return false;
      if (prioFilter !== 'ALL' && t.priority !== prioFilter) return false;
      if (statusFilter !== 'ALL' && t.status !== statusFilter) return false;
      if (q && !`${t.id} ${t.title} ${t.feature} ${t.defectId} ${t.actual}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [state.testCases, search, modFilter, prioFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const slice = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const openCreate = () => {
    setEditing({
      mode: 'create',
      tc: {
        id: `TC_CUSTOM_${String(state.testCases.length + 1).padStart(3, '0')}`,
        reqId: state.requirements[0]?.id || 'REQ_001',
        scId: state.scenarios[0]?.id || 'SCN_AUTH_001',
        module: modules[0] || 'Module 1: User Registration & Authentication',
        feature: '',
        title: '',
        desc: '',
        pre: '',
        steps: '',
        data: '',
        expected: '',
        actual: 'Not executed yet.',
        status: 'NOT RUN',
        priority: 'Medium',
        severity: 'Medium',
        testType: 'Functional',
        technique: 'Positive Testing',
        tester: 'Unassigned',
        executionDate: '',
        defectId: '',
        evidenceRef: 'Pending',
        comments: ''
      }
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Test Case Management</h1>
          <p className="text-sm text-slate-600">
            {state.testCases.length} manual test cases across 6 modules with search, filters, pagination, and full CRUD.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" aria-hidden="true" /> New Test Case
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <div>
            <label htmlFor="tc-search-input" className="mb-1 block text-xs font-bold text-slate-600">
              Search ID, Title, Defect
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" aria-hidden="true" />
              <input
                id="tc-search-input"
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="TC_AUTH_005, BUG-001..."
                className="w-full rounded-lg border border-slate-300 py-1.5 pl-8 pr-3 text-sm"
              />
            </div>
          </div>
          <div>
            <label htmlFor="tc-mod-filter" className="mb-1 block text-xs font-bold text-slate-600">
              Module
            </label>
            <select
              id="tc-mod-filter"
              value={modFilter}
              onChange={(e) => {
                setModFilter(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
            >
              <option value="ALL">All Modules</option>
              {modules.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="tc-prio-filter" className="mb-1 block text-xs font-bold text-slate-600">
              Priority
            </label>
            <select
              id="tc-prio-filter"
              value={prioFilter}
              onChange={(e) => {
                setPrioFilter(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
            >
              <option value="ALL">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
          <div>
            <label htmlFor="tc-status-filter" className="mb-1 block text-xs font-bold text-slate-600">
              Status
            </label>
            <select
              id="tc-status-filter"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
            >
              <option value="ALL">All Statuses</option>
              <option value="PASS">PASS</option>
              <option value="FAIL">FAIL</option>
              <option value="BLOCKED">BLOCKED</option>
              <option value="NOT RUN">NOT RUN</option>
              <option value="NOT APPLICABLE">NOT APPLICABLE</option>
            </select>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span id="tc-results-info">
            Showing {slice.length} of {filtered.length} matching test cases (Total: {state.testCases.length})
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1 font-semibold disabled:opacity-40"
            >
              Prev
            </button>
            <span>
              Page {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1 font-semibold disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">TC ID</th>
                <th className="px-4 py-3">Module &amp; Feature</th>
                <th className="px-4 py-3">Title &amp; Technique</th>
                <th className="px-4 py-3">Priority</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Defect</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {slice.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                    No test cases match your current search or filter criteria.
                  </td>
                </tr>
              ) : (
                slice.map((tc) => (
                  <tr key={tc.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 align-top">
                      <div className="font-bold text-slate-900">{tc.id}</div>
                      <div className="text-xs text-slate-500">{tc.reqId}</div>
                    </td>
                    <td className="px-4 py-3 align-top">
                      <div className="text-slate-800">{tc.module.replace(/^Module \d+: /, '')}</div>
                      <div className="text-xs text-slate-500">{tc.feature}</div>
                    </td>
                    <td className="px-4 py-3 align-top">
                      <div className="font-semibold text-slate-900">{tc.title}</div>
                      <div className="text-xs text-slate-500">{tc.technique}</div>
                    </td>
                    <td className="px-4 py-3 align-top">
                      <Badge label={tc.priority} />
                    </td>
                    <td className="px-4 py-3 align-top">
                      <Badge label={tc.status} />
                    </td>
                    <td className="px-4 py-3 align-top">
                      {tc.defectId ? <Badge label={tc.defectId} className="bg-rose-100 text-rose-800" /> : '—'}
                    </td>
                    <td className="px-4 py-3 align-top">
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          aria-label={`View steps for ${tc.id}`}
                          onClick={() => setViewing(tc)}
                          className="rounded border border-slate-300 p-1.5 text-slate-700 hover:bg-slate-100"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Run ${tc.id}`}
                          onClick={() => onJumpToExecute(tc.id)}
                          className="rounded border border-blue-200 bg-blue-50 p-1.5 text-blue-700 hover:bg-blue-100"
                        >
                          <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Edit ${tc.id}`}
                          onClick={() => setEditing({ mode: 'edit', tc: { ...tc } })}
                          className="rounded border border-slate-300 p-1.5 text-slate-700 hover:bg-slate-100"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${tc.id}`}
                          onClick={() => setConfirmDeleteId(tc.id)}
                          className="rounded border border-rose-200 bg-rose-50 p-1.5 text-rose-700 hover:bg-rose-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* VIEW MODAL */}
      {viewing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" role="dialog" aria-modal="true" aria-labelledby="view-tc-heading">
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-3">
              <div>
                <h2 id="view-tc-heading" className="text-lg font-bold text-slate-900">
                  {viewing.id}: {viewing.title}
                </h2>
                <p className="text-xs text-slate-500">
                  {viewing.module} &middot; {viewing.reqId} &middot; {viewing.scId}
                </p>
              </div>
              <Badge label={viewing.status} />
            </div>
            <div className="mt-4 space-y-3 text-sm">
              <div>
                <span className="font-bold text-slate-700">Preconditions:</span> {viewing.pre}
              </div>
              <div>
                <div className="font-bold text-slate-700">Test Steps:</div>
                <pre className="mt-1 whitespace-pre-wrap rounded-lg bg-slate-50 p-3 font-sans text-xs">{viewing.steps}</pre>
              </div>
              <div>
                <span className="font-bold text-slate-700">Test Data:</span> {viewing.data}
              </div>
              <div>
                <span className="font-bold text-slate-700">Expected Result:</span> {viewing.expected}
              </div>
              <div>
                <span className="font-bold text-slate-700">Actual Result:</span> {viewing.actual}
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setViewing(null)}
                className="rounded-lg border border-slate-300 px-4 py-1.5 text-sm font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CREATE / EDIT MODAL */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" role="dialog" aria-modal="true" aria-labelledby="edit-tc-heading">
          <form
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-2xl"
            onSubmit={(e) => {
              e.preventDefault();
              if (onSaveTestCase(editing.tc, editing.mode)) {
                setEditing(null);
              }
            }}
          >
            <h2 id="edit-tc-heading" className="border-b border-slate-200 pb-3 text-lg font-bold text-slate-900">
              {editing.mode === 'create' ? 'Create Test Case' : `Edit ${editing.tc.id}`}
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Test Case ID</label>
                <input
                  required
                  readOnly={editing.mode === 'edit'}
                  value={editing.tc.id}
                  onChange={(e) => setEditing({ ...editing, tc: { ...editing.tc, id: e.target.value } })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Module</label>
                <select
                  value={editing.tc.module}
                  onChange={(e) => setEditing({ ...editing, tc: { ...editing.tc, module: e.target.value } })}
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
                <label className="mb-1 block text-xs font-bold text-slate-600">Requirement</label>
                <select
                  value={editing.tc.reqId}
                  onChange={(e) => setEditing({ ...editing, tc: { ...editing.tc, reqId: e.target.value } })}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                >
                  {state.requirements.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.id}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Feature</label>
                <input
                  required
                  value={editing.tc.feature}
                  onChange={(e) => setEditing({ ...editing, tc: { ...editing.tc, feature: e.target.value } })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Priority</label>
                <select
                  value={editing.tc.priority}
                  onChange={(e) => setEditing({ ...editing, tc: { ...editing.tc, priority: e.target.value as PriorityLevel } })}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                >
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Severity</label>
                <select
                  value={editing.tc.severity}
                  onChange={(e) => setEditing({ ...editing, tc: { ...editing.tc, severity: e.target.value as SeverityLevel } })}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                >
                  <option>Critical</option>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
            </div>
            <div className="mt-3 space-y-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Title</label>
                <input
                  required
                  value={editing.tc.title}
                  onChange={(e) => setEditing({ ...editing, tc: { ...editing.tc, title: e.target.value, desc: e.target.value } })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Preconditions</label>
                <input
                  required
                  value={editing.tc.pre}
                  onChange={(e) => setEditing({ ...editing, tc: { ...editing.tc, pre: e.target.value } })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Test Steps</label>
                <textarea
                  required
                  rows={3}
                  value={editing.tc.steps}
                  onChange={(e) => setEditing({ ...editing, tc: { ...editing.tc, steps: e.target.value } })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Test Data</label>
                <input
                  required
                  value={editing.tc.data}
                  onChange={(e) => setEditing({ ...editing, tc: { ...editing.tc, data: e.target.value } })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-600">Expected Result</label>
                <textarea
                  required
                  rows={2}
                  value={editing.tc.expected}
                  onChange={(e) => setEditing({ ...editing, tc: { ...editing.tc, expected: e.target.value } })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                />
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="rounded-lg border border-slate-300 px-4 py-1.5 text-sm font-semibold">
                Cancel
              </button>
              <button type="submit" className="rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-blue-700">
                Save Test Case
              </button>
            </div>
          </form>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {confirmDeleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" role="dialog" aria-modal="true" aria-labelledby="del-confirm-title">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">
            <h2 id="del-confirm-title" className="text-lg font-bold text-slate-900">
              Confirm Deletion
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Delete test case <strong>{confirmDeleteId}</strong> from local storage?
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteId(null)}
                className="rounded-lg border border-slate-300 px-4 py-1.5 text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                id="btn-confirm-delete"
                onClick={() => {
                  onDeleteTestCase(confirmDeleteId);
                  setConfirmDeleteId(null);
                }}
                className="rounded-lg bg-rose-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-rose-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
