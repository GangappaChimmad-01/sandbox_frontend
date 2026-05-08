'use client';

import { useQuery } from '@tanstack/react-query';
import { analyticsApi } from '@/lib/api/dashboard.api';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { format, parseISO } from 'date-fns';

export function TransactionChart() {
  const { data, isLoading } = useQuery({
    queryKey: ['analytics', 'transaction-volume'],
    queryFn: () => analyticsApi.transactionVolume(30),
  });

  const chartData = data?.data?.flatMap((d: any) => {
    if (!d.date) return [];
    const parsed = parseISO(d.date);
    if (isNaN(parsed.getTime())) return [];
    return [{ date: format(parsed, 'MMM d'), credits: Number(d.totalCredits || 0), debits: Number(d.totalDebits || 0) }];
  }) ?? [];

  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm">
      <h3 className="mb-4 font-semibold">Transaction Volume (30d)</h3>
      {isLoading ? (
        <div className="flex h-52 items-center justify-center text-muted-foreground text-sm">
          Loading...
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={208}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorCredits" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorDebits" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="date" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip
              formatter={(value: number) =>
                `₹${value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`
              }
            />
            <Area
              type="monotone"
              dataKey="credits"
              stroke="#22c55e"
              fill="url(#colorCredits)"
              name="Credits"
            />
            <Area
              type="monotone"
              dataKey="debits"
              stroke="#f97316"
              fill="url(#colorDebits)"
              name="Debits"
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
