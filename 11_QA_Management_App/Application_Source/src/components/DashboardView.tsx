import React from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';
import { AlertCircle, CheckCircle2, Clock, FileCheck2 } from 'lucide-react';
import type { QASuiteState } from '../types/qa';
import { computeKpis } from '../utils/storage';
import { Badge } from './Badge';

export const DashboardView: React.FC<{ state: QASuiteState }> = ({ state }) => {
  const k = computeKpis(state);

  const statusPieData = [
    { name: 'PASS', value: k.pass, color: '#16a34a' },
    { name: 'FAIL', value: k.fail, color: '#dc2626' },
    { name: 'BLOCKED', value: k.blocked, color: '#d97706' },
    { name: 'NOT RUN', value: k.notRun, color: '#94a3b8' }
  ];

  const modules = Array.from(new Set(state.testCases.map((t) => t.module)));
  const moduleBarData = modules.map((m) => {
    const list = state.testCases.filter((t) => t.module === m);
    return {
      name: m.replace(/^Module (\d+):.*/, 'M$1'),
      fullName: m,
      PASS: list.filter((t) => t.status === 'PASS').length,
      FAIL: list.filter((t) => t.status === 'FAIL').length,
      'NOT RUN': list.filter((t) => t.status === 'NOT RUN').length
    };
  });

  const severityData = (['Critical', 'High', 'Medium', 'Low'] as const).map((sev) => ({
    name: sev,
    count: state.bugs.filter((b) => b.severity === sev).length
  }));

  const kpiCards = [
    { label: '1. Total Test Cases', val: k.total, sub: '6 Core Modules', tone: 'text-slate-900' },
    { label: '2. Executed Cases', val: k.executed, sub: `${k.execPct}% of suite`, tone: 'text-blue-700' },
    { label: '3. Passed Cases', val: k.pass, sub: 'Verified PASS', tone: 'text-emerald-700' },
    { label: '4. Failed Cases', val: k.fail, sub: 'Linked to defects', tone: 'text-rose-700' },
    { label: '5. Blocked Cases', val: k.blocked, sub: 'Env / blockers', tone: 'text-amber-700' },
    { label: '6. Not Run Cases', val: k.notRun, sub: 'Pending live run', tone: 'text-slate-600' },
    { label: '7. Pass % (Executed)', val: `${k.passPct}%`, sub: `${k.pass} / ${k.executed} executed`, tone: 'text-emerald-700' },
    { label: '8. Fail % (Executed)', val: `${k.failPct}%`, sub: `${k.fail} / ${k.executed} executed`, tone: 'text-rose-700' },
    { label: '9. Total Defects', val: k.totalBugs, sub: 'Reproduced on AUT', tone: 'text-slate-900' },
    { label: '10. Open Defects', val: k.openBugs, sub: 'Not yet Closed', tone: 'text-amber-700' },
    { label: '11. Critical Defects', val: k.criticalBugs, sub: 'Severity = Critical', tone: 'text-rose-700' },
    { label: '12. Req Coverage', val: `${k.reqCovPct}%`, sub: `${state.requirements.length} Requirements`, tone: 'text-blue-700' }
  ];

  const recentActivities = [...(state.executionHistory || [])].reverse().slice(0, 6);

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-3 rounded-xl border border-blue-200 border-l-4 border-l-blue-600 bg-blue-50 px-4 py-3 text-sm text-blue-950">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
        <div>
          <strong>Preliminary Execution Status (Zero-Fabrication Policy):</strong> {k.executed} live tests executed on{' '}
          <a
            href={state.project.autUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline"
          >
            {state.project.autName}
          </a>{' '}
          ({k.pass} PASS, {k.fail} FAIL, {k.openBugs} Open Defects). All {k.notRun} remaining cases remain explicitly marked{' '}
          <strong>NOT RUN</strong>.
        </div>
      </div>

      <section aria-label="12 QA KPIs" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {kpiCards.map((c) => (
          <div key={c.label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{c.label}</div>
            <div className={`mt-1 text-2xl font-extrabold ${c.tone}`}>{c.val}</div>
            <div className="mt-0.5 text-xs text-slate-500">{c.sub}</div>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Execution Status Distribution</h2>
            <Badge label={`${k.execPct}% Executed`} />
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusPieData} dataKey="value" nameKey="name" innerRadius={52} outerRadius={84} paddingAngle={2} isAnimationActive={false}>
                  {statusPieData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Module Performance Breakdown</h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-800">
              <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" /> 6 Modules
            </span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={moduleBarData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="PASS" stackId="a" fill="#16a34a" isAnimationActive={false} />
                <Bar dataKey="FAIL" stackId="a" fill="#dc2626" isAnimationActive={false} />
                <Bar dataKey="NOT RUN" stackId="a" fill="#cbd5e1" isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Defect Severity Overview</h2>
            <Badge label={`${k.openBugs} Open`} />
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={severityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#dc2626" radius={[6, 6, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Recent QA Execution Activity</h2>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" /> Live Log
            </span>
          </div>
          {recentActivities.length === 0 ? (
            <p className="text-sm text-slate-500">No execution entries logged yet.</p>
          ) : (
            <ul className="space-y-2">
              {recentActivities.map((act) => (
                <li
                  key={act.historyId}
                  className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                >
                  <div>
                    <span className="font-bold text-slate-900">{act.tcId}</span>{' '}
                    <span className="text-slate-600">&mdash; {act.notes.slice(0, 95)}</span>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Badge label={act.status} />
                    <CheckCircle2 className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </article>
      </div>
    </div>
  );
};
