'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiCredentialsApi } from '@/lib/api/dashboard.api';
import { toast } from '@/components/ui/toaster';
import { Copy, Trash2, Plus, Eye, EyeOff } from 'lucide-react';
import { format } from 'date-fns';

export default function ApiCredentialsPage() {
  const qc = useQueryClient();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newKeyName, setNewKeyName] = useState('');
  const [createdSecret, setCreatedSecret] = useState<{ apiKey: string; apiSecret: string } | null>(null);
  const [showSecret, setShowSecret] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ['api-credentials'],
    queryFn: apiCredentialsApi.list,
  });

  const createMutation = useMutation({
    mutationFn: () => apiCredentialsApi.create({ name: newKeyName }),
    onSuccess: (result) => {
      setCreatedSecret({
        apiKey: result.data.apiKey,
        apiSecret: result.data.apiSecret,
      });
      setNewKeyName('');
      qc.invalidateQueries({ queryKey: ['api-credentials'] });
    },
    onError: (err: any) => {
      toast({ title: 'Error', description: err?.response?.data?.message, variant: 'destructive' });
    },
  });

  const revokeMutation = useMutation({
    mutationFn: (id: string) => apiCredentialsApi.revoke(id),
    onSuccess: () => {
      toast({ title: 'Credential revoked' });
      qc.invalidateQueries({ queryKey: ['api-credentials'] });
    },
  });

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: 'Copied to clipboard' });
  };

  const credentials = data?.data ?? [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">API Credentials</h1>
          <p className="text-muted-foreground">Manage keys for API access (max 5 active)</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-indigo-500/20 transition hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" /> Create Key
        </button>
      </div>

      {/* Created secret banner — show once */}
      {createdSecret && (
        <div className="rounded-xl border border-yellow-300 bg-yellow-50 p-5 dark:border-yellow-700 dark:bg-yellow-900/20">
          <p className="mb-3 font-semibold text-yellow-800 dark:text-yellow-300">
            ⚠ Copy your API Secret now — it will never be shown again!
          </p>
          <div className="space-y-2">
            {[
              { label: 'API Key', value: createdSecret.apiKey },
              { label: 'API Secret', value: createdSecret.apiSecret },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center gap-2">
                <span className="w-24 shrink-0 text-sm font-medium text-yellow-700 dark:text-yellow-400">
                  {label}
                </span>
                <code className="flex-1 rounded bg-yellow-100 px-2 py-1 font-mono text-xs dark:bg-yellow-900/40">
                  {showSecret || label === 'API Key' ? value : '••••••••••••••••••••'}
                </code>
                <button onClick={() => copy(value)} className="text-yellow-600 hover:text-yellow-800">
                  <Copy className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <button
              onClick={() => setShowSecret((v) => !v)}
              className="flex items-center gap-1 text-xs text-yellow-700 hover:underline"
            >
              {showSecret ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
              {showSecret ? 'Hide' : 'Reveal'} secret
            </button>
            <button
              onClick={() => setCreatedSecret(null)}
              className="ml-auto text-xs text-yellow-700 hover:underline"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/50">
            <tr>
              {['Name', 'API Key', 'Last Used', 'Created', 'Actions'].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr><td colSpan={5} className="py-12 text-center text-muted-foreground">Loading...</td></tr>
            ) : credentials.length === 0 ? (
              <tr><td colSpan={5} className="py-12 text-center text-muted-foreground">No API credentials yet.</td></tr>
            ) : (
              credentials.map((cred: any) => (
                <tr key={cred.id} className="border-b border-slate-100 last:border-0 transition-colors hover:bg-slate-50/80 dark:border-slate-800 dark:hover:bg-white/[0.02]">
                  <td className="px-4 py-3 font-medium">{cred.name}</td>
                  <td className="px-4 py-3 font-mono text-xs">
                    <div className="flex items-center gap-2">
                      <span>{cred.apiKey}</span>
                      <button onClick={() => copy(cred.apiKey)} className="text-muted-foreground hover:text-foreground">
                        <Copy className="h-3 w-3" />
                      </button>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {cred.lastUsedAt ? format(new Date(cred.lastUsedAt), 'MMM d, yyyy') : 'Never'}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {format(new Date(cred.createdAt), 'MMM d, yyyy')}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => {
                        if (confirm('Revoke this credential?')) {
                          revokeMutation.mutate(cred.id);
                        }
                      }}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Create modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-semibold">Create API Credential</h2>
            <label className="mb-1 block text-sm font-medium">Name</label>
            <input
              value={newKeyName}
              onChange={(e) => setNewKeyName(e.target.value)}
              placeholder="e.g. Production Integration"
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            />
            <div className="mt-4 flex gap-2 justify-end">
              <button
                onClick={() => setShowCreateModal(false)}
                className="rounded-lg border px-4 py-2 text-sm"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (newKeyName.trim()) {
                    createMutation.mutate();
                    setShowCreateModal(false);
                  }
                }}
                disabled={!newKeyName.trim() || createMutation.isPending}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
              >
                {createMutation.isPending ? 'Creating...' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
