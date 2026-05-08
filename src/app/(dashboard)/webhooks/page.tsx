'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { webhooksApi } from '@/lib/api/dashboard.api';
import { toast } from '@/components/ui/toaster';
import { Plus, Trash2, Pencil, ExternalLink } from 'lucide-react';
import { format } from 'date-fns';
import { clsx } from 'clsx';

const ALL_EVENTS = [
  'WALLET_LOADED', 'PAYOUT_INITIATED', 'PAYOUT_SUCCESS',
  'PAYOUT_FAILED', 'PAYOUT_REVERSED',
];

export default function WebhooksPage() {
  const qc = useQueryClient();
  const [showModal, setShowModal] = useState(false);
  const [editTarget, setEditTarget] = useState<any>(null);
  const [form, setForm] = useState({ name: '', url: '', events: [] as string[] });

  const { data, isLoading } = useQuery({
    queryKey: ['webhooks'],
    queryFn: webhooksApi.list,
  });

  const createMutation = useMutation({
    mutationFn: () => webhooksApi.create({ name: form.name, url: form.url, events: form.events }),
    onSuccess: () => {
      toast({ title: 'Webhook created' });
      setShowModal(false);
      setForm({ name: '', url: '', events: [] });
      qc.invalidateQueries({ queryKey: ['webhooks'] });
    },
    onError: (err: any) => toast({ title: 'Error', description: err?.response?.data?.message, variant: 'destructive' }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => webhooksApi.delete(id),
    onSuccess: () => {
      toast({ title: 'Webhook deleted' });
      qc.invalidateQueries({ queryKey: ['webhooks'] });
    },
  });

  const toggleEvent = (event: string) => {
    setForm((f) => ({
      ...f,
      events: f.events.includes(event)
        ? f.events.filter((e) => e !== event)
        : [...f.events, event],
    }));
  };

  const webhooks = data?.data ?? [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Webhooks</h1>
          <p className="text-muted-foreground">Receive real-time event notifications (max 10)</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-indigo-500/20 transition hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" /> Add Webhook
        </button>
      </div>

      <div className="space-y-4">
        {isLoading ? (
          <p className="text-muted-foreground">Loading...</p>
        ) : webhooks.length === 0 ? (
          <div className="rounded-xl border bg-card p-12 text-center text-muted-foreground">
            No webhooks configured.
          </div>
        ) : (
          webhooks.map((wh: any) => (
            <div key={wh.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-medium break-all">{wh.url}</span>
                    <a href={wh.url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  {wh.description && <p className="mt-1 text-sm text-muted-foreground">{wh.description}</p>}
                  <div className="mt-2 flex flex-wrap gap-1">
                    {wh.events.map((ev: string) => (
                      <span key={ev} className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700 ring-1 ring-indigo-200 dark:bg-indigo-900/20 dark:text-indigo-400 dark:ring-indigo-800">
                        {ev}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className={clsx('rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1', wh.isActive ? 'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:ring-emerald-800' : 'bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-700 dark:ring-slate-600')}>
                    {wh.isActive ? 'Active' : 'Inactive'}
                  </span>
                  <button onClick={() => deleteMutation.mutate(wh.id)} className="text-red-500 hover:text-red-700">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Created {format(new Date(wh.createdAt), 'MMM d, yyyy')}
              </p>
            </div>
          ))
        )}
      </div>

      {/* Create modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-semibold">Add Webhook</h2>
            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium">Name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Production Webhook"
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">URL (HTTPS required)</label>
                <input
                  value={form.url}
                  onChange={(e) => setForm((f) => ({ ...f, url: e.target.value }))}
                  placeholder="https://example.com/webhooks/paywise"
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Events</label>
                <div className="grid grid-cols-2 gap-2">
                  {ALL_EVENTS.map((ev) => (
                    <label key={ev} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.events.includes(ev)}
                        onChange={() => toggleEvent(ev)}
                        className="rounded"
                      />
                      <span className="text-xs">{ev}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-6 flex gap-2 justify-end">
              <button onClick={() => setShowModal(false)} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">Cancel</button>
              <button
                onClick={() => createMutation.mutate()}
                disabled={!form.name || !form.url || form.events.length === 0 || createMutation.isPending}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
              >
                {createMutation.isPending ? 'Creating...' : 'Create Webhook'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
