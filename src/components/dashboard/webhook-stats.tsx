'use client';

interface WebhookStatsData {
  totalDeliveries: number;
  successfulDeliveries: number;
  failedDeliveries: number;
  deliverySuccessRate: number;
}

export function WebhookStats({ stats }: { stats?: WebhookStatsData }) {
  if (!stats) return null;

  const items = [
    { label: 'Total Deliveries', value: stats.totalDeliveries, color: 'text-slate-900 dark:text-white' },
    { label: 'Successful', value: stats.successfulDeliveries, color: 'text-green-600 dark:text-green-400' },
    { label: 'Failed', value: stats.failedDeliveries, color: 'text-red-600 dark:text-red-400' },
    {
      label: 'Success Rate',
      value: `${Number(stats.deliverySuccessRate).toFixed(1)}%`,
      color: 'text-blue-600 dark:text-blue-400',
    },
  ];

  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm">
      <h3 className="mb-4 font-semibold">Webhook Delivery Stats (30d)</h3>
      <div className="grid gap-4 sm:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="text-center">
            <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
