import React, { useEffect, useState } from 'react';
import {
  LayoutDashboard,
  ListChecks,
  Play,
  Bug,
  GitBranch,
  RotateCw,
  FileBarChart2,
  Menu,
  X,
  Download,
  RotateCcw
} from 'lucide-react';
import { INITIAL_QA_STATE } from './data/initialData';
import type {
  BugLifecycleStatus,
  BugReport,
  ExecutionStatus,
  QASuiteState,
  Requirement,
  TabId,
  TestCase
} from './types/qa';
import {
  STORAGE_KEY,
  computeKpis,
  downloadJson,
  loadPersistedState,
  savePersistedState
} from './utils/storage';
import { DashboardView } from './components/DashboardView';
import { TestCasesView } from './components/TestCasesView';
import { ExecutionView } from './components/ExecutionView';
import { DefectsView } from './components/DefectsView';
import { RtmView } from './components/RtmView';
import { RegressionView } from './components/RegressionView';
import { ReportsView } from './components/ReportsView';

const NAV_ITEMS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'testcases', label: 'Test Cases', icon: ListChecks },
  { id: 'execution', label: 'Test Execution', icon: Play },
  { id: 'defects', label: 'Defect Tracker', icon: Bug },
  { id: 'requirements', label: 'Requirements & RTM', icon: GitBranch },
  { id: 'regression', label: 'Regression Suite', icon: RotateCw },
  { id: 'reports', label: 'Reports & Backup', icon: FileBarChart2 }
];

export const App: React.FC = () => {
  const [state, setState] = useState<QASuiteState>(() => loadPersistedState(INITIAL_QA_STATE));
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [selectedTcId, setSelectedTcId] = useState<string>(state.testCases[0]?.id || 'TC_AUTH_001');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [toast, setToast] = useState<{ msg: string; isError?: boolean } | null>(null);

  useEffect(() => {
    savePersistedState(state);
  }, [state]);

  const notify = (msg: string, isError = false) => {
    setToast({ msg, isError });
    setTimeout(() => setToast(null), 3500);
  };

  const k = computeKpis(state);
  const activeLabel = NAV_ITEMS.find((n) => n.id === activeTab)?.label || 'Dashboard';

  const handleSaveTestCase = (tc: TestCase, mode: 'create' | 'edit'): boolean => {
    if (mode === 'create') {
      if (state.testCases.some((t) => t.id === tc.id)) {
        notify(`Duplicate Test Case ID: ${tc.id}`, true);
        return false;
      }
      setState((prev) => ({ ...prev, testCases: [...prev.testCases, tc] }));
      notify(`Created ${tc.id}`);
    } else {
      setState((prev) => ({
        ...prev,
        testCases: prev.testCases.map((t) => (t.id === tc.id ? tc : t))
      }));
      notify(`Updated ${tc.id}`);
    }
    return true;
  };

  const handleDeleteTestCase = (id: string) => {
    setState((prev) => ({
      ...prev,
      testCases: prev.testCases.filter((t) => t.id !== id)
    }));
    notify(`Deleted ${id}`);
  };

  const handleRecordExecution = (payload: {
    tcId: string;
    status: ExecutionStatus;
    tester: string;
    date: string;
    defectId: string;
    evidenceRef: string;
    actual: string;
  }) => {
    setState((prev) => ({
      ...prev,
      testCases: prev.testCases.map((t) =>
        t.id === payload.tcId
          ? {
              ...t,
              status: payload.status,
              tester: payload.tester,
              executionDate: payload.date,
              defectId: payload.defectId,
              evidenceRef: payload.evidenceRef,
              actual: payload.actual
            }
          : t
      ),
      executionHistory: [
        ...prev.executionHistory,
        {
          historyId: `EXEC-${String(prev.executionHistory.length + 1).padStart(3, '0')}`,
          tcId: payload.tcId,
          status: payload.status,
          tester: payload.tester,
          date: payload.date,
          defectId: payload.defectId,
          evidenceRef: payload.evidenceRef,
          notes: payload.actual
        }
      ]
    }));
    notify(`Recorded ${payload.status} for ${payload.tcId}`);
  };

  const handleSaveBug = (bug: BugReport, mode: 'create' | 'edit'): boolean => {
    if (mode === 'create') {
      if (state.bugs.some((b) => b.id === bug.id)) {
        notify(`Duplicate Defect ID: ${bug.id}`, true);
        return false;
      }
      setState((prev) => ({
        ...prev,
        bugs: [...prev.bugs, bug],
        defectHistory: [
          ...prev.defectHistory,
          {
            eventId: `DH-${String(prev.defectHistory.length + 1).padStart(3, '0')}`,
            defectId: bug.id,
            fromStatus: '—',
            toStatus: bug.status,
            actor: 'QA Engineer',
            date: bug.reportedDate,
            note: 'Logged in QA App'
          }
        ]
      }));
      notify(`Logged ${bug.id}`);
    } else {
      setState((prev) => ({
        ...prev,
        bugs: prev.bugs.map((b) => (b.id === bug.id ? bug : b))
      }));
      notify(`Updated ${bug.id}`);
    }
    return true;
  };

  const handleChangeBugStatus = (bugId: string, nextStatus: BugLifecycleStatus) => {
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => {
      const target = prev.bugs.find((b) => b.id === bugId);
      if (!target || target.status === nextStatus) return prev;
      return {
        ...prev,
        bugs: prev.bugs.map((b) =>
          b.id === bugId ? { ...b, status: nextStatus, resolutionDate: nextStatus === 'Closed' ? today : b.resolutionDate } : b
        ),
        defectHistory: [
          ...prev.defectHistory,
          {
            eventId: `DH-${String(prev.defectHistory.length + 1).padStart(3, '0')}`,
            defectId: bugId,
            fromStatus: target.status,
            toStatus: nextStatus,
            actor: 'QA Manager',
            date: today,
            note: 'Lifecycle status updated'
          }
        ]
      };
    });
    notify(`${bugId} updated to ${nextStatus}`);
  };

  const handleAddRequirement = (req: Requirement): boolean => {
    if (state.requirements.some((r) => r.id === req.id)) {
      notify(`Duplicate Requirement ID: ${req.id}`, true);
      return false;
    }
    setState((prev) => ({ ...prev, requirements: [...prev.requirements, req] }));
    notify(`Added ${req.id}`);
    return true;
  };

  const handleUpdateRegression = (regId: string, status: ExecutionStatus) => {
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => ({
      ...prev,
      regressionCases: prev.regressionCases.map((rc) =>
        rc.regId === regId ? { ...rc, status, currResult: status, execDate: status === 'NOT RUN' ? '' : today } : rc
      )
    }));
    notify(`${regId} updated to ${status}`);
  };

  const doResetBaseline = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(JSON.parse(JSON.stringify(INITIAL_QA_STATE)) as QASuiteState);
    setConfirmReset(false);
    notify('Reset to verified baseline');
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <a href="#main-workspace" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-3 focus:py-2 focus:text-white">
        Skip to main content
      </a>

      {/* SIDEBAR */}
      <aside
        aria-label="Primary Sidebar Navigation"
        className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col justify-between border-r border-slate-800 bg-slate-900 text-slate-200 transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-4">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-600 text-sm font-extrabold text-white">
              QA
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-bold text-white">QA Suite</div>
              <div className="truncate text-xs text-slate-400">Automation Exercise</div>
            </div>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setSidebarOpen(false)}
              className="ml-auto rounded p-1 text-slate-400 hover:text-white lg:hidden"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="QA Sections" className="space-y-1 p-2.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  id={`nav-${item.id}`}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-semibold transition-colors ${
                    active ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                  {item.id === 'testcases' && (
                    <span className="ml-auto rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-bold">{k.total}</span>
                  )}
                  {item.id === 'defects' && (
                    <span className="ml-auto rounded-full bg-rose-600 px-2 py-0.5 text-[11px] font-bold text-white">{k.openBugs}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-slate-800 p-4 text-xs text-slate-400">
          <div className="mb-1.5 inline-block rounded bg-slate-800 px-2 py-0.5 font-semibold text-slate-200">
            Chrome &middot; Windows 10/11
          </div>
          <p>Companion tool to Excel &amp; manual testing evidence. Saves locally in browser storage.</p>
        </div>
      </aside>

      {/* MAIN WORKSPACE */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              id="btn-open-sidebar"
              aria-label="Open navigation menu"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-slate-300 bg-slate-50 p-1.5 text-slate-700 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-500">
              <span>E-Commerce Manual QA</span>
              <span aria-hidden="true">/</span>
              <strong id="breadcrumb-current" className="text-slate-900">
                {activeLabel}
              </strong>
            </nav>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              id="top-completion-pill"
              className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800"
            >
              {k.executed} / {k.total} Executed ({k.execPct}%)
            </span>
            <button
              type="button"
              onClick={() => {
                downloadJson('qa_suite_backup.json', state);
                notify('Downloaded qa_suite_backup.json');
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" /> Backup JSON
            </button>
            <button
              type="button"
              id="btn-top-reset"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
            </button>
          </div>
        </header>

        <main id="main-workspace" className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6">
          {activeTab === 'dashboard' && <DashboardView state={state} />}
          {activeTab === 'testcases' && (
            <TestCasesView
              state={state}
              onSaveTestCase={handleSaveTestCase}
              onDeleteTestCase={handleDeleteTestCase}
              onJumpToExecute={(id) => {
                setSelectedTcId(id);
                setActiveTab('execution');
              }}
            />
          )}
          {activeTab === 'execution' && (
            <ExecutionView
              state={state}
              selectedTcId={selectedTcId}
              onSelectTcId={setSelectedTcId}
              onRecordExecution={handleRecordExecution}
            />
          )}
          {activeTab === 'defects' && (
            <DefectsView
              state={state}
              onSaveBug={handleSaveBug}
              onChangeBugStatus={handleChangeBugStatus}
            />
          )}
          {activeTab === 'requirements' && (
            <RtmView
              state={state}
              onAddRequirement={handleAddRequirement}
              onJumpToExecute={(id) => {
                setSelectedTcId(id);
                setActiveTab('execution');
              }}
            />
          )}
          {activeTab === 'regression' && (
            <RegressionView
              state={state}
              onUpdateRegression={handleUpdateRegression}
              onJumpToExecute={(id) => {
                setSelectedTcId(id);
                setActiveTab('execution');
              }}
            />
          )}
          {activeTab === 'reports' && (
            <ReportsView
              state={state}
              onImportState={(next) => setState(next)}
              onResetBaseline={() => setConfirmReset(true)}
              onNotify={notify}
            />
          )}
        </main>
      </div>

      {/* CONFIRM RESET MODAL */}
      {confirmReset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" role="dialog" aria-modal="true" aria-labelledby="reset-confirm-title">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">
            <h2 id="reset-confirm-title" className="text-lg font-bold text-slate-900">
              Reset to Verified Baseline
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Clear local browser edits and restore the verified Automation Exercise baseline ({INITIAL_QA_STATE.testCases.length} test cases)?
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-slate-300 px-4 py-1.5 text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                id="btn-confirm-reset"
                onClick={doResetBaseline}
                className="rounded-lg bg-rose-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-rose-700"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-4 right-4 z-50 rounded-lg px-4 py-2.5 text-sm font-semibold text-white shadow-xl ${
            toast.isError ? 'bg-rose-700' : 'bg-slate-900'
          }`}
        >
          {toast.msg}
        </div>
      )}
    </div>
  );
};

export default App;
