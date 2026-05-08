'use client';

import { LogOut, Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';
import { authApi } from '@/lib/api/auth.api';

const PAGE_TITLES: Record<string, { title: string; desc: string }> = {
  '/dashboard':       { title: 'Dashboard',          desc: 'Your payment gateway overview' },
  '/transactions':    { title: 'Transactions',        desc: 'All wallet credits and debits' },
  '/payouts':         { title: 'Payouts',             desc: 'Outbound bank transfers' },
  '/webhooks':        { title: 'Webhooks',            desc: 'Manage event subscriptions' },
  '/api-credentials': { title: 'API Keys',            desc: 'Create and revoke sandbox keys' },
  '/analytics':       { title: 'Analytics',           desc: 'Performance metrics, last 30 days' },
  '/docs':            { title: 'API Documentation',   desc: 'Integration guides and examples' },
  '/settings':        { title: 'Settings',            desc: 'Account and security settings' },
  '/admin':           { title: 'Admin Panel',         desc: 'Platform administration' },
};

export function Header() {
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const { refreshToken, logout } = useAuthStore();
  const page = PAGE_TITLES[pathname];

  const handleLogout = async () => {
    try {
      if (refreshToken) await authApi.logout(refreshToken);
    } finally {
      logout();
      router.replace('/auth/login');
    }
  };

  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 dark:border-white/5 dark:bg-slate-950">
      <div className="min-w-0">
        {page && (
          <>
            <p className="text-sm font-semibold text-slate-900 dark:text-white leading-none">{page.title}</p>
            <p className="mt-0.5 text-xs text-muted-foreground hidden sm:block">{page.desc}</p>
          </>
        )}
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline font-medium">Sign out</span>
        </button>
      </div>
    </header>
  );
}
