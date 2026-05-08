'use client';

import { useQuery, useMutation } from '@tanstack/react-query';
import { authApi } from '@/lib/api/auth.api';
import { rateLimitApi } from '@/lib/api/dashboard.api';
import { toast } from '@/components/ui/toaster';
import { useState } from 'react';

export default function SettingsPage() {
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });

  const { data: meData } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: authApi.me,
  });

  const { data: rateLimitData } = useQuery({
    queryKey: ['rate-limits'],
    queryFn: rateLimitApi.get,
  });

  const changePwMutation = useMutation({
    mutationFn: () => authApi.changePassword(pwForm.currentPassword, pwForm.newPassword),
    onSuccess: () => {
      toast({ title: 'Password changed successfully' });
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    },
    onError: (err: any) => toast({ title: 'Error', description: err?.response?.data?.message, variant: 'destructive' }),
  });

  const user = meData?.data;
  const rateLimit = rateLimitData?.data;

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Account and security settings</p>
      </div>

      {/* Profile */}
      {user && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-3 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-semibold">Profile</h2>
          <div className="grid gap-3 text-sm">
            <div className="flex justify-between border-b pb-2">
              <span className="text-muted-foreground">Name</span>
              <span className="font-medium">{user.firstName} {user.lastName}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="text-muted-foreground">Email</span>
              <span className="font-medium">{user.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Role</span>
              <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">{user.role}</span>
            </div>
          </div>
        </div>
      )}

      {/* Change Password */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-4 font-semibold">Change Password</h2>
        <div className="space-y-3">
          {[
            { key: 'currentPassword', label: 'Current Password', placeholder: '••••••••' },
            { key: 'newPassword', label: 'New Password', placeholder: '••••••••' },
            { key: 'confirmPassword', label: 'Confirm New Password', placeholder: '••••••••' },
          ].map(({ key, label, placeholder }) => (
            <div key={key}>
              <label className="mb-1 block text-sm font-medium">{label}</label>
              <input
                type="password"
                placeholder={placeholder}
                value={(pwForm as any)[key]}
                onChange={(e) => setPwForm((f) => ({ ...f, [key]: e.target.value }))}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              />
            </div>
          ))}
        </div>
        <button
          onClick={() => changePwMutation.mutate()}
          disabled={
            !pwForm.currentPassword ||
            !pwForm.newPassword ||
            pwForm.newPassword !== pwForm.confirmPassword ||
            changePwMutation.isPending
          }
          className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-indigo-500/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {changePwMutation.isPending ? 'Updating...' : 'Update Password'}
        </button>
      </div>


    </div>
  );
}
