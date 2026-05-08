'use client';

import { useQuery } from '@tanstack/react-query';
import { analyticsApi } from '@/lib/api/dashboard.api';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import { format, parseISO } from 'date-fns';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444'];

export default function AnalyticsPage() {
  const { data: volume } = useQuery({
    queryKey: ['analytics', 'volume'],
    queryFn: () => analyticsApi.transactionVolume(30),
  });
  const { data: payoutRate } = useQuery({
    queryKey: ['analytics', 'payout-rate'],
    queryFn: () => analyticsApi.payoutSuccessRate(30),
  });
  const { data: webhookRel } = useQuery({
    queryKey: ['analytics', 'webhook-rel'],
    queryFn: () => analyticsApi.webhookReliability(30),
  });

  const volumeData = (Array.isArray(volume?.data) ? volume.data : []).map((d: any) => ({
    date: (() => { try { return format(parseISO(String(d.date)), 'MMM d'); } catch { return String(d.date); } })(),
    credits: Number(d.totalCredits || 0),
    debits: Number(d.totalDebits || 0),
  }));

  // payoutRate.data is { total, successRate, breakdown[] }
  const payoutBreakdown: any[] = payoutRate?.data?.breakdown ?? [];
  const payoutPieData = payoutBreakdown.map((d: any) => ({
    name: d.status,
    value: Number(d.count || 0),
  }));

  const webhookPieData = webhookRel?.data
    ? [
        { name: 'Delivered', value: webhookRel.data.successfulDeliveries ?? 0 },
        { name: 'Failed', value: webhookRel.data.failedDeliveries ?? 0 },
      ]
    : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">Last 30 days performance metrics</p>
      </div>

      <div className="rounded-xl border bg-card p-6 shadow-sm">
        <h2 className="mb-4 font-semibold">Transaction Volume</h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={volumeData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="date" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip formatter={(v: number) => `₹${v.toLocaleString('en-IN')}`} />
            <Legend />
            <Bar dataKey="credits" name="Credits" fill="#22c55e" radius={[4, 4, 0, 0]} />
            <Bar dataKey="debits" name="Debits" fill="#f97316" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h2 className="mb-4 font-semibold">Payout Status Breakdown</h2>
          {payoutPieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={payoutPieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {payoutPieData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-52 items-center justify-center text-muted-foreground text-sm">
              No payout data yet.
            </div>
          )}
        </div>

        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h2 className="mb-4 font-semibold">Webhook Delivery Reliability</h2>
          {webhookPieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={webhookPieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {webhookPieData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-52 items-center justify-center text-muted-foreground text-sm">
              No webhook delivery data yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
