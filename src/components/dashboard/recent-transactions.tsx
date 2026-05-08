'use client';

import { format } from 'date-fns';
import { clsx } from 'clsx';
import { ArrowDownLeft, ArrowUpRight, SendHorizonal } from 'lucide-react';

interface Transaction {
  id: string;
  type: string;
  amount: number;
  status: string;
  description: string;
  createdAt: string;
}

const typeConfig: Record<string, { icon: React.ElementType; color: string; bg: string; sign: string }> = {
  CREDIT: { icon: ArrowDownLeft, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/20', sign: '+' },
  DEBIT:  { icon: ArrowUpRight,  color: 'text-rose-600 dark:text-rose-400',     bg: 'bg-rose-50 dark:bg-rose-900/20',     sign: '-' },
  PAYOUT: { icon: SendHorizonal, color: 'text-blue-600 dark:text-blue-400',     bg: 'bg-blue-50 dark:bg-blue-900/20',     sign: '-' },
};

const statusColor: Record<string, string> = {
  SUCCESS:   'text-emerald-600 dark:text-emerald-400',
  COMPLETED: 'text-emerald-600 dark:text-emerald-400',
  PENDING:   'text-amber-600 dark:text-amber-400',
  FAILED:    'text-red-500 dark:text-red-400',
};

export function RecentTransactions({ transactions }: { transactions?: Transaction[] }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Recent Transactions</h3>
        {!!transactions?.length && (
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            {transactions.length}
          </span>
        )}
      </div>

      {!transactions?.length ? (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="mb-3 rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
            <ArrowDownLeft className="h-5 w-5 text-slate-400" />
          </div>
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">No transactions yet</p>
          <p className="text-xs text-muted-foreground">Load your wallet to get started</p>
        </div>
      ) : (
        <ul className="space-y-0.5">
          {transactions.slice(0, 8).map((tx) => {
            const c = typeConfig[tx.type] ?? { icon: ArrowDownLeft, color: 'text-slate-600', bg: 'bg-slate-100', sign: '' };
            const Icon = c.icon;
            return (
              <li
                key={tx.id}
                className="flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-slate-50 dark:hover:bg-white/[0.03]"
              >
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${c.bg}`}>
                  <Icon className={`h-3.5 w-3.5 ${c.color}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium text-slate-700 dark:text-slate-300">
                    {tx.description || tx.type}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {format(new Date(tx.createdAt), 'MMM d, HH:mm')}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className={`text-sm font-semibold tabular-nums ${c.color}`}>
                    {c.sign}₹{Number(tx.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </p>
                  <p className={clsx('text-[11px] font-medium', statusColor[tx.status] ?? 'text-muted-foreground')}>
                    {tx.status}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
