'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, ArrowLeftRight, Send, Webhook, KeyRound,
  BarChart3, Settings, ShieldCheck, BookOpen, Zap,
} from 'lucide-react';
import { useAuthStore } from '@/store/auth.store';
import { clsx } from 'clsx';

const mainNav = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { href: '/payouts', label: 'Payouts', icon: Send },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
];

const devNav = [
  { href: '/webhooks', label: 'Webhooks', icon: Webhook },
  { href: '/api-credentials', label: 'API Keys', icon: KeyRound },
  { href: '/docs', label: 'API Docs', icon: BookOpen },
];

const bottomNav = [
  { href: '/settings', label: 'Settings', icon: Settings },
];

const adminItems = [
  { href: '/admin', label: 'Admin Panel', icon: ShieldCheck },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuthStore();
  const isAdmin = user?.role === 'ADMIN';
  const initials = [user?.firstName?.[0], user?.lastName?.[0]].filter(Boolean).join('').toUpperCase() || '?';

  type NavItem = { href: string; label: string; icon: React.ElementType };
  const renderItem = (item: NavItem) => {
    const active = pathname === item.href || pathname.startsWith(item.href + '/');
    return (
      <Link
        key={item.href}
        href={item.href}
        className={clsx(
          'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150',
          active
            ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/30'
            : 'text-slate-400 hover:bg-white/5 hover:text-slate-200',
        )}
      >
        <item.icon className="h-4 w-4 shrink-0" />
        <span className="flex-1">{item.label}</span>
        {active && <span className="h-1.5 w-1.5 rounded-full bg-white/60" />}
      </Link>
    );
  };

  const NavSection = ({ label, items }: { label: string; items: NavItem[] }) => (
    <div className="mb-1">
      <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-widest text-slate-600">{label}</p>
      <div className="space-y-0.5">{items.map(renderItem)}</div>
    </div>
  );

  return (
    <aside className="flex w-64 shrink-0 flex-col bg-slate-950">
      {/* Logo */}
      <div className="flex h-14 items-center gap-2.5 border-b border-white/5 px-4">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 shadow-lg shadow-indigo-500/40">
          <Zap className="h-4 w-4 text-white" />
        </div>
        <span className="text-base font-bold tracking-tight text-white">PayWise</span>
        <span className="ml-auto rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-indigo-400">
          Sandbox
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-4 overflow-y-auto px-3 py-4">
        <NavSection label="Overview" items={mainNav} />
        <NavSection label="Developer" items={devNav} />
        <NavSection label="Account" items={bottomNav} />
        {isAdmin && <NavSection label="Admin" items={adminItems} />}
      </nav>

      {/* User */}
      <div className="border-t border-white/5 p-3">
        <div className="flex items-center gap-2.5 rounded-lg px-2 py-2">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-600/20 text-[11px] font-bold text-indigo-400">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-slate-300">{user?.firstName} {user?.lastName}</p>
            <p className="truncate text-[10px] text-slate-600">{user?.email}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
