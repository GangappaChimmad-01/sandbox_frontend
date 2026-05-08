'use client';

import { ArrowDown, ArrowUp, Activity, Percent } from 'lucide-react';

interface KpiData {
  totalCredits: number;
  totalDebits: number;
  totalPayouts: number;
  payoutSuccessRate: number;
}

const cards = [
  {
    key: 'totalCredits' as keyof KpiData,
    title: 'Total Credits',
    sub: 'Last 30 days',
    icon: ArrowDown,
    format: (v: number) => `₹${v.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`,
    iconBg: 'bg-emerald-50 dark:bg-emerald-900/20',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    bar: 'from-emerald-500 to-teal-400',
  },
  {
    key: 'totalDebits' as keyof KpiData,
    title: 'Total Debits',
    sub: 'Last 30 days',
    icon: ArrowUp,
    format: (v: number) => `₹${v.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`,
    iconBg: 'bg-rose-50 dark:bg-rose-900/20',
    iconColor: 'text-rose-600 dark:text-rose-400',
    bar: 'from-rose-500 to-orange-400',
  },
  {
    key: 'totalPayouts' as keyof KpiData,
    title: 'Payouts',
    sub: 'Last 30 days',
    icon: Activity,
    format: (v: number) => v.toLocaleString('en-IN'),
    iconBg: 'bg-blue-50 dark:bg-blue-900/20',
    iconColor: 'text-blue-600 dark:text-blue-400',
    bar: 'from-blue-500 to-indigo-400',
  },
  {
    key: 'payoutSuccessRate' as keyof KpiData,
    title: 'Success Rate',
    sub: 'Payout success',
    icon: Percent,
    format: (v: number) => `${Number(v).toFixed(1)}%`,
    iconBg: 'bg-violet-50 dark:bg-violet-900/20',
    iconColor: 'text-violet-600 dark:text-violet-400',
    bar: 'from-violet-500 to-purple-400',
  },
];

export function KpiCards({ kpis }: { kpis?: KpiData }) {
  if (!kpis) return null;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((c) => {
        const Icon = c.icon;
        const value = c.format(Number(kpis[c.key] ?? 0));
        return (
          <div
            key={c.key}
            className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{c.title}</p>
                <p className="mt-2 truncate text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{value}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{c.sub}</p>
              </div>
              <div className={`shrink-0 rounded-xl p-2.5 ${c.iconBg}`}>
                <Icon className={`h-5 w-5 ${c.iconColor}`} />
              </div>
            </div>
            <div className={`absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r ${c.bar} transition-all duration-500 group-hover:w-full`} />
          </div>
        );
      })}
    </div>
  );
}

