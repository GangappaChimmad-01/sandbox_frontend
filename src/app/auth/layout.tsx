'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';
import { Zap } from 'lucide-react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) router.replace('/dashboard');
  }, [isAuthenticated, router]);

  return (
    <div className="flex min-h-screen">
      {/* Brand panel */}
      <div
        className="hidden lg:flex lg:w-[480px] xl:w-[520px] shrink-0 flex-col justify-between p-12"
        style={{ background: 'linear-gradient(145deg, #0f0c29 0%, #1a1654 40%, #302b63 70%, #24243e 100%)' }}
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 shadow-lg shadow-indigo-500/40">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white">PayWise</span>
          <span className="rounded-full border border-indigo-400/30 bg-indigo-400/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-indigo-300">
            Sandbox
          </span>
        </div>

        <div>
          <h2 className="text-3xl font-bold leading-tight text-white">
            Payment Gateway
            <br />
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              Built for Developers
            </span>
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            Test your payment integrations with a fully-featured sandbox. Real APIs, zero real money.
          </p>

          <div className="mt-10 space-y-5">
            {[
              { title: 'Pay-ins & Payouts',     desc: 'Simulate INR wallet top-ups and bank payouts' },
              { title: 'Webhook Testing',       desc: 'Instant event delivery to your endpoints' },
              { title: 'API Key Management',    desc: 'Sandbox credentials with rate limiting' },
            ].map((f) => (
              <div key={f.title} className="flex items-start gap-3">
                <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/20">
                  <div className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-200">{f.title}</p>
                  <p className="text-xs text-slate-500">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-slate-700">© 2026 PayWise. All rights reserved.</p>
      </div>

      {/* Form panel */}
      <div className="flex flex-1 flex-col items-center justify-center bg-slate-50 p-6 dark:bg-[#0a0a14]">
        <div className="w-full max-w-[400px]">{children}</div>
      </div>
    </div>
  );
}
