import type { QASuiteState } from '../types/qa';

export const STORAGE_KEY = 'ecomm_qa_react_suite_v2';

export function validateSuiteSchema(obj: unknown): obj is QASuiteState {
  if (!obj || typeof obj !== 'object') return false;
  const s = obj as Record<string, unknown>;
  if (!s.project || !Array.isArray(s.requirements) || !Array.isArray(s.testCases) || !Array.isArray(s.bugs)) {
    return false;
  }
  return s.testCases.every(
    (t) => t && typeof t === 'object' && 'id' in t && 'module' in t && 'expected' in t && 'status' in t
  );
}

export function loadPersistedState(fallback: QASuiteState): QASuiteState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (validateSuiteSchema(parsed)) return parsed;
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
  return JSON.parse(JSON.stringify(fallback)) as QASuiteState;
}

export function savePersistedState(state: QASuiteState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function computeKpis(state: QASuiteState) {
  const total = state.testCases.length;
  const pass = state.testCases.filter((t) => t.status === 'PASS').length;
  const fail = state.testCases.filter((t) => t.status === 'FAIL').length;
  const blocked = state.testCases.filter((t) => t.status === 'BLOCKED').length;
  const notRun = state.testCases.filter((t) => t.status === 'NOT RUN').length;
  const executed = state.testCases.filter((t) => t.status !== 'NOT RUN' && t.status !== 'NOT APPLICABLE').length;
  const execPct = total ? Number(((executed / total) * 100).toFixed(1)) : 0;
  const passPct = executed ? Number(((pass / executed) * 100).toFixed(1)) : 0;
  const failPct = executed ? Number(((fail / executed) * 100).toFixed(1)) : 0;
  const totalBugs = state.bugs.length;
  const openBugs = state.bugs.filter((b) => b.status !== 'Closed').length;
  const criticalBugs = state.bugs.filter((b) => b.severity === 'Critical').length;
  const coveredReqs = state.requirements.filter((r) => state.testCases.some((t) => t.reqId === r.id)).length;
  const reqCovPct = state.requirements.length ? Number(((coveredReqs / state.requirements.length) * 100).toFixed(1)) : 0;
  return {
    total,
    executed,
    pass,
    fail,
    blocked,
    notRun,
    execPct,
    passPct,
    failPct,
    totalBugs,
    openBugs,
    criticalBugs,
    reqCovPct
  };
}

export function downloadCsv(filename: string, headers: string[], rows: (string | number | undefined)[][]): void {
  const esc = (v: string | number | undefined) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = [headers.join(','), ...rows.map((r) => r.map(esc).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadJson(filename: string, data: unknown): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
