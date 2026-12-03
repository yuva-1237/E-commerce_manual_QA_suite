import React from 'react';

const STYLE_MAP: Record<string, string> = {
  PASS: 'bg-emerald-100 text-emerald-800',
  CLOSED: 'bg-emerald-100 text-emerald-800',
  FIXED: 'bg-emerald-100 text-emerald-800',
  COVERED: 'bg-emerald-100 text-emerald-800',
  FAIL: 'bg-rose-100 text-rose-800',
  NEW: 'bg-rose-100 text-rose-800',
  OPEN: 'bg-rose-100 text-rose-800',
  REOPENED: 'bg-rose-100 text-rose-800',
  CRITICAL: 'bg-rose-100 text-rose-800',
  HIGH: 'bg-rose-100 text-rose-800',
  P0: 'bg-rose-100 text-rose-800',
  P1: 'bg-rose-100 text-rose-800',
  BLOCKED: 'bg-amber-100 text-amber-800',
  ASSIGNED: 'bg-amber-100 text-amber-800',
  'IN PROGRESS': 'bg-amber-100 text-amber-800',
  RETEST: 'bg-amber-100 text-amber-800',
  MEDIUM: 'bg-amber-100 text-amber-800',
  P2: 'bg-amber-100 text-amber-800',
  LOW: 'bg-blue-100 text-blue-800',
  P3: 'bg-blue-100 text-blue-800',
  'NOT RUN': 'bg-slate-200 text-slate-700',
  'NOT APPLICABLE': 'bg-slate-200 text-slate-700'
};

export const Badge: React.FC<{ label: string; className?: string }> = ({ label, className = '' }) => {
  const tone = STYLE_MAP[label.toUpperCase()] || 'bg-slate-100 text-slate-700';
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${tone} ${className}`}>
      {label}
    </span>
  );
};
