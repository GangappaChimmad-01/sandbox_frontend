'use client';

import { Wallet2 } from 'lucide-react';

interface WalletData {
  balance: number;
  currency: string;
  status: string;
}

export function WalletCard({ wallet }: { wallet?: WalletData }) {
  if (!wallet) return null;

  const symbol = wallet.currency === 'INR' ? '₹' : wallet.currency;
  const balance = typeof wallet.balance === 'number'
    ? wallet.balance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : wallet.balance;
  const isActive = wallet.status === 'ACTIVE';

  return (
    <div
      className="relative overflow-hidden rounded-2xl p-6 text-white"
      style={{ background: 'linear-gradient(135deg, #4338ca 0%, #6d28d9 50%, #7c3aed 100%)' }}
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full bg-white/5" />
      <div className="pointer-events-none absolute -bottom-10 right-16 h-36 w-36 rounded-full bg-white/5" />
      <div className="pointer-events-none absolute right-32 top-2 h-20 w-20 rounded-full bg-white/5" />

      <div className="relative flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-200">Sandbox Wallet</p>
          <p className="mt-2 text-4xl font-bold tracking-tight tabular-nums">{symbol}{balance}</p>
          <div className="flex items-center gap-3 pt-1">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              isActive ? 'bg-emerald-500/20 text-emerald-200' : 'bg-amber-500/20 text-amber-200'
            }`}>
              <span className={`h-1.5 w-1.5 rounded-full ${isActive ? 'bg-emerald-400' : 'bg-amber-400'}`} />
              {wallet.status}
            </span>
            <span className="text-xs font-medium text-indigo-300">{wallet.currency}</span>
          </div>
        </div>
        <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-sm">
          <Wallet2 className="h-6 w-6 text-white/80" />
        </div>
      </div>
    </div>
  );
}
