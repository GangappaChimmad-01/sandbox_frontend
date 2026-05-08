'use client';

import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '@/lib/api/dashboard.api';
import { WalletCard } from '@/components/dashboard/wallet-card';
import { KpiCards } from '@/components/dashboard/kpi-cards';
import { TransactionChart } from '@/components/dashboard/transaction-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { WebhookStats } from '@/components/dashboard/webhook-stats';

export default function DashboardPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['dashboard', 'summary'],
    queryFn: dashboardApi.getSummary,
    refetchInterval: 30000, // Refresh every 30s
  });

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (error) {
    return (
      <div className="rounded-lg border border-destructive p-6 text-destructive">
        Failed to load dashboard. Please refresh.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Your payment gateway overview — last 30 days
        </p>
      </div>

      {/* Wallet Balance */}
      <WalletCard wallet={data?.data?.wallet} />

      {/* KPI Cards */}
      <KpiCards kpis={data?.data?.kpis?.last30Days} />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Transaction Volume Chart */}
        <TransactionChart />

        {/* Recent Transactions */}
        <RecentTransactions transactions={data?.data?.recentTransactions} />
      </div>

      {/* Webhook Delivery Stats */}
      <WebhookStats stats={data?.data?.webhooks?.last30Days} />
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-8 w-48 rounded bg-muted" />
      <div className="h-32 rounded-lg bg-muted" />
      <div className="grid gap-4 md:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-24 rounded-lg bg-muted" />
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="h-64 rounded-lg bg-muted" />
        <div className="h-64 rounded-lg bg-muted" />
      </div>
    </div>
  );
}
