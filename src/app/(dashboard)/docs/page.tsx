'use client';

import { useState } from 'react';
import { Copy, Check, ChevronDown, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';

// ─── Copy button ─────────────────────────────────────────────────────────────
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <button
      onClick={copy}
      className="absolute right-3 top-3 rounded p-1 text-slate-400 transition hover:text-white"
      aria-label="Copy code"
    >
      {copied ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
    </button>
  );
}

// ─── Code block ──────────────────────────────────────────────────────────────
function Code({ children, lang = 'bash' }: { children: string; lang?: string }) {
  return (
    <div className="relative mt-3 rounded-lg bg-slate-900 text-sm">
      <span className="absolute left-3 top-3 text-xs font-medium text-slate-500 uppercase tracking-wider">
        {lang}
      </span>
      <CopyButton text={children.trim()} />
      <pre className="overflow-x-auto px-4 pb-4 pt-9 text-slate-200 leading-relaxed">
        <code>{children.trim()}</code>
      </pre>
    </div>
  );
}

// ─── Method badge ─────────────────────────────────────────────────────────────
const methodColor: Record<string, string> = {
  GET: 'bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30',
  POST: 'bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/30',
  PATCH: 'bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/30',
  DELETE: 'bg-red-500/15 text-red-400 ring-1 ring-red-500/30',
};

function Method({ m }: { m: string }) {
  return (
    <span className={clsx('rounded px-2 py-0.5 text-xs font-bold font-mono', methodColor[m] ?? methodColor.GET)}>
      {m}
    </span>
  );
}

// ─── Endpoint accordion ───────────────────────────────────────────────────────
function Endpoint({
  method, path, summary, children,
}: {
  method: string; path: string; summary: string; children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-3 px-5 py-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
      >
        <Method m={method} />
        <code className="flex-1 text-sm font-mono text-slate-800 dark:text-slate-200">{path}</code>
        <span className="hidden sm:block text-sm text-slate-500 dark:text-slate-400">{summary}</span>
        {open ? (
          <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
        ) : (
          <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
        )}
      </button>
      {open && (
        <div className="border-t border-slate-200 dark:border-slate-700 px-5 py-5 space-y-4 bg-white dark:bg-slate-900">
          {children}
        </div>
      )}
    </div>
  );
}

// ─── Field table ──────────────────────────────────────────────────────────────
type Field = { name: string; type: string; required?: boolean; description: string };

function FieldTable({ fields }: { fields: Field[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-4 py-2.5 text-left">Field</th>
            <th className="px-4 py-2.5 text-left">Type</th>
            <th className="px-4 py-2.5 text-left">Required</th>
            <th className="px-4 py-2.5 text-left">Description</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
          {fields.map((f) => (
            <tr key={f.name} className="bg-white dark:bg-slate-900">
              <td className="px-4 py-2.5 font-mono text-blue-600 dark:text-blue-400">{f.name}</td>
              <td className="px-4 py-2.5 font-mono text-slate-500">{f.type}</td>
              <td className="px-4 py-2.5">
                {f.required ? (
                  <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-600 dark:bg-red-900/20 dark:text-red-400">
                    required
                  </span>
                ) : (
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500 dark:bg-slate-800">
                    optional
                  </span>
                )}
              </td>
              <td className="px-4 py-2.5 text-slate-600 dark:text-slate-400">{f.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Section heading ──────────────────────────────────────────────────────────
function Section({ title, description, id }: { title: string; description: string; id: string }) {
  return (
    <div id={id} className="scroll-mt-8 space-y-1">
      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h2>
      <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
export default function DocsPage() {
  const BASE = 'https://api.paywise.dev/api/v1';
  const sandboxBase = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api/v1';

  return (
    <div className="mx-auto max-w-4xl space-y-10 pb-16">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">API Reference</h1>
        <p className="mt-1 text-muted-foreground">
          Complete guide to integrating Pay-ins (wallet top-ups) and Payouts via the PayWise API.
        </p>
      </div>

      {/* ── Authentication ─────────────────────────────────────────────────── */}
      <div className="space-y-4">
        <Section
          id="auth"
          title="Authentication"
          description="All write operations (load wallet, create payout) require an API key pair. Read operations accept a JWT Bearer token."
        />

        <div className="rounded-xl border border-amber-200 bg-amber-50 dark:border-amber-700/50 dark:bg-amber-900/10 p-4 text-sm">
          <p className="font-semibold text-amber-800 dark:text-amber-400">Sandbox base URL</p>
          <code className="text-amber-700 dark:text-amber-300">{sandboxBase}</code>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 space-y-2">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">JWT Bearer (read endpoints)</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Obtained from <code className="rounded bg-slate-100 dark:bg-slate-800 px-1">/auth/login</code>.
              Pass in <code className="rounded bg-slate-100 dark:bg-slate-800 px-1">Authorization</code> header.
            </p>
            <Code lang="http">{`Authorization: Bearer <jwt_access_token>`}</Code>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 space-y-2">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">API Key (write endpoints)</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Create a key on the <strong>API Keys</strong> page. Pass both headers for write calls.
            </p>
            <Code lang="http">{`x-api-key: pk_sandbox_xxxxxxxxxxxx
x-api-secret: sk_sandbox_xxxxxxxxxxxx`}</Code>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 space-y-2">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Idempotency (recommended)</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Pass a unique <code className="rounded bg-slate-100 dark:bg-slate-800 px-1">x-idempotency-key</code> on every
            POST to safely retry without duplicate operations.
          </p>
          <Code lang="http">{`x-idempotency-key: 550e8400-e29b-41d4-a716-446655440000`}</Code>
        </div>
      </div>

      {/* ── Pay-ins ─────────────────────────────────────────────────────────── */}
      <div className="space-y-4">
        <Section
          id="payins"
          title="Pay-ins — Load Wallet"
          description="Credit funds into a user's sandbox wallet. Requires API Key authentication."
        />

        <Endpoint method="GET" path="/wallets" summary="Get wallet balance & recent transactions">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Returns the authenticated user&apos;s wallet balance, currency, status and the 10 most recent transactions.
            Requires JWT Bearer token.
          </p>

          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Example request</p>
          <Code lang="bash">{`
curl -X GET ${sandboxBase}/wallets \\
  -H "Authorization: Bearer <jwt_access_token>"
          `}</Code>

          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Example response</p>
          <Code lang="json">{`
{
  "data": {
    "id": "c2f8a...",
    "balance": "5000.00",
    "currency": "INR",
    "status": "ACTIVE",
    "recentTransactions": [
      {
        "id": "tx_...",
        "type": "CREDIT",
        "amount": "1000.00",
        "description": "Top-up",
        "createdAt": "2026-05-01T10:00:00.000Z"
      }
    ]
  }
}
          `}</Code>
        </Endpoint>

        <Endpoint method="POST" path="/wallets/load" summary="Load funds into wallet">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Credits the specified amount into the authenticated user&apos;s INR wallet. Requires API Key headers.
            Max single load: <strong>₹10,00,000</strong>.
          </p>

          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Request body</p>
          <FieldTable fields={[
            { name: 'amount', type: 'number', required: true, description: 'Amount to credit in INR (max 1,000,000). Up to 8 decimal places.' },
            { name: 'description', type: 'string', description: 'Human-readable note for the transaction (max 500 chars).' },
            { name: 'metadata', type: 'object', description: 'Arbitrary JSON object stored alongside the transaction.' },
          ]} />

          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Example request</p>
          <Code lang="bash">{`
curl -X POST ${sandboxBase}/wallets/load \\
  -H "x-api-key: pk_sandbox_xxxxxxxxxxxx" \\
  -H "x-api-secret: sk_sandbox_xxxxxxxxxxxx" \\
  -H "x-idempotency-key: $(uuidgen)" \\
  -H "Content-Type: application/json" \\
  -d '{
    "amount": 5000,
    "description": "Top-up from bank transfer",
    "metadata": { "reference": "NEFT-20260501-001" }
  }'
          `}</Code>

          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">JavaScript / Node.js</p>
          <Code lang="typescript">{`
const response = await fetch('${sandboxBase}/wallets/load', {
  method: 'POST',
  headers: {
    'x-api-key':        'pk_sandbox_xxxxxxxxxxxx',
    'x-api-secret':     'sk_sandbox_xxxxxxxxxxxx',
    'x-idempotency-key': crypto.randomUUID(),
    'Content-Type':     'application/json',
  },
  body: JSON.stringify({
    amount: 5000,
    description: 'Top-up from bank transfer',
    metadata: { reference: 'NEFT-20260501-001' },
  }),
});
const { data } = await response.json();
console.log(data.transaction.id); // tx_...
          `}</Code>

          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Example response</p>
          <Code lang="json">{`
{
  "data": {
    "wallet": {
      "id": "c2f8a...",
      "balance": "6000.00",
      "currency": "INR"
    },
    "transaction": {
      "id": "tx_abc123",
      "type": "CREDIT",
      "amount": "1000.00",
      "balanceBefore": "5000.00",
      "balanceAfter": "6000.00",
      "status": "COMPLETED",
      "reference": "PAY-20260501-XXXXX",
      "createdAt": "2026-05-01T10:00:00.000Z"
    }
  }
}
          `}</Code>
        </Endpoint>
      </div>

      {/* ── Payouts ─────────────────────────────────────────────────────────── */}
      <div className="space-y-4">
        <Section
          id="payouts"
          title="Payouts"
          description="Initiate and track outbound payments from the wallet to bank accounts."
        />

        <Endpoint method="POST" path="/payouts" summary="Initiate a payout">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Debits the wallet and queues a payout to the specified bank account. Requires API Key authentication.
            Max single payout: <strong>₹1,00,000</strong>.
          </p>

          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Request body</p>
          <FieldTable fields={[
            { name: 'amount', type: 'number', required: true, description: 'Amount to pay out in INR (max 100,000).' },
            { name: 'bankName', type: 'string', required: true, description: 'Name of the beneficiary bank (2–200 chars).' },
            { name: 'accountNumber', type: 'string', required: true, description: 'Numeric bank account number (4–50 digits).' },
            { name: 'accountName', type: 'string', required: true, description: 'Account holder full name (2–200 chars).' },
            { name: 'routingNumber', type: 'string', description: 'IFSC / routing number (numeric, up to 50 chars).' },
            { name: 'swiftCode', type: 'string', description: 'SWIFT/BIC code for international transfers (up to 20 chars).' },
          ]} />

          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Example request</p>
          <Code lang="bash">{`
curl -X POST ${sandboxBase}/payouts \\
  -H "x-api-key: pk_sandbox_xxxxxxxxxxxx" \\
  -H "x-api-secret: sk_sandbox_xxxxxxxxxxxx" \\
  -H "x-idempotency-key: $(uuidgen)" \\
  -H "Content-Type: application/json" \\
  -d '{
    "amount": 2500,
    "bankName": "State Bank of India",
    "accountNumber": "1234567890",
    "accountName": "Rahul Sharma",
    "routingNumber": "SBIN0001234"
  }'
          `}</Code>

          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">JavaScript / Node.js</p>
          <Code lang="typescript">{`
const response = await fetch('${sandboxBase}/payouts', {
  method: 'POST',
  headers: {
    'x-api-key':        'pk_sandbox_xxxxxxxxxxxx',
    'x-api-secret':     'sk_sandbox_xxxxxxxxxxxx',
    'x-idempotency-key': crypto.randomUUID(),
    'Content-Type':     'application/json',
  },
  body: JSON.stringify({
    amount: 2500,
    bankName: 'State Bank of India',
    accountNumber: '1234567890',
    accountName: 'Rahul Sharma',
    routingNumber: 'SBIN0001234',
  }),
});
const { data } = await response.json();
console.log(data.payout.id);     // payout UUID
console.log(data.payout.status); // PENDING
          `}</Code>

          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Example response</p>
          <Code lang="json">{`
{
  "data": {
    "payout": {
      "id": "d9f1c...",
      "amount": "2500.00",
      "currency": "INR",
      "status": "PENDING",
      "bankName": "State Bank of India",
      "accountNumber": "1234567890",
      "accountName": "Rahul Sharma",
      "routingNumber": "SBIN0001234",
      "createdAt": "2026-05-01T11:00:00.000Z"
    },
    "transaction": {
      "id": "tx_xyz789",
      "type": "DEBIT",
      "amount": "2500.00",
      "balanceBefore": "6000.00",
      "balanceAfter": "3500.00",
      "status": "COMPLETED",
      "reference": "OUT-20260501-XXXXX"
    }
  }
}
          `}</Code>
        </Endpoint>

        <Endpoint method="GET" path="/payouts" summary="List payouts">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Returns a paginated list of all payouts for the authenticated user. Requires JWT Bearer token.
          </p>

          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Query parameters</p>
          <FieldTable fields={[
            { name: 'page', type: 'integer', description: 'Page number, starting at 1 (default: 1).' },
            { name: 'limit', type: 'integer', description: 'Results per page, 1–100 (default: 20).' },
            { name: 'status', type: 'enum', description: 'Filter by status: PENDING | PROCESSING | COMPLETED | FAILED | CANCELLED.' },
          ]} />

          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Example request</p>
          <Code lang="bash">{`
curl "${sandboxBase}/payouts?page=1&limit=10&status=COMPLETED" \\
  -H "Authorization: Bearer <jwt_access_token>"
          `}</Code>

          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Example response</p>
          <Code lang="json">{`
{
  "data": [
    {
      "id": "d9f1c...",
      "amount": "2500.00",
      "currency": "INR",
      "status": "COMPLETED",
      "bankName": "State Bank of India",
      "createdAt": "2026-05-01T11:00:00.000Z"
    }
  ],
  "meta": {
    "total": 1,
    "page": 1,
    "limit": 10,
    "totalPages": 1
  }
}
          `}</Code>
        </Endpoint>

        <Endpoint method="GET" path="/payouts/:id" summary="Get payout by ID">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Fetch full details of a single payout. Requires JWT Bearer token.
          </p>

          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Path parameters</p>
          <FieldTable fields={[
            { name: 'id', type: 'UUID', required: true, description: 'The payout UUID returned when it was created.' },
          ]} />

          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Example request</p>
          <Code lang="bash">{`
curl "${sandboxBase}/payouts/d9f1c..." \\
  -H "Authorization: Bearer <jwt_access_token>"
          `}</Code>
        </Endpoint>
      </div>

      {/* ── Payout statuses ─────────────────────────────────────────────────── */}
      <div className="space-y-4">
        <Section
          id="statuses"
          title="Payout Statuses"
          description="A payout moves through the following lifecycle states."
        />
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Meaning</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700 bg-white dark:bg-slate-900">
              {[
                { s: 'PENDING', color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400', desc: 'Payout created, wallet debited, awaiting processing.' },
                { s: 'PROCESSING', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400', desc: 'Submitted to payment rails, confirmation pending.' },
                { s: 'COMPLETED', color: 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400', desc: 'Funds successfully settled to the beneficiary account.' },
                { s: 'FAILED', color: 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400', desc: 'Payout failed. Wallet balance is automatically refunded.' },
                { s: 'CANCELLED', color: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400', desc: 'Payout was cancelled before processing began.' },
              ].map(({ s, color, desc }) => (
                <tr key={s}>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${color}`}>{s}</span>
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Error codes ─────────────────────────────────────────────────────── */}
      <div className="space-y-4">
        <Section
          id="errors"
          title="Error Responses"
          description="All errors return a consistent JSON envelope with an HTTP status code."
        />
        <Code lang="json">{`
{
  "statusCode": 400,
  "message": "amount must be a positive number",
  "error": "Bad Request"
}
        `}</Code>
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">HTTP Code</th>
                <th className="px-4 py-3 text-left">Meaning</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400">
              {[
                ['400', 'Validation error — check request body fields.'],
                ['401', 'Missing or invalid API key / JWT token.'],
                ['403', 'Valid credentials but insufficient permissions.'],
                ['404', 'Resource not found.'],
                ['409', 'Duplicate idempotency key with a different request body.'],
                ['422', 'Business rule violation — e.g. insufficient wallet balance.'],
                ['429', 'Rate limit exceeded.'],
                ['500', 'Internal server error — contact support.'],
              ].map(([code, desc]) => (
                <tr key={code}>
                  <td className="px-4 py-3 font-mono font-semibold">{code}</td>
                  <td className="px-4 py-3">{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Quick-start ─────────────────────────────────────────────────────── */}
      <div className="space-y-4">
        <Section
          id="quickstart"
          title="Quick Start"
          description="End-to-end example: load ₹5,000 then pay out ₹2,500 in one script."
        />
        <Code lang="typescript">{`
const BASE = '${sandboxBase}';
const API_KEY    = 'pk_sandbox_xxxxxxxxxxxx';
const API_SECRET = 'sk_sandbox_xxxxxxxxxxxx';
const JWT_TOKEN  = '<your_jwt_token>';

const headers = (write = false) => ({
  'Content-Type': 'application/json',
  ...(write
    ? { 'x-api-key': API_KEY, 'x-api-secret': API_SECRET, 'x-idempotency-key': crypto.randomUUID() }
    : { Authorization: \`Bearer \${JWT_TOKEN}\` }),
});

// 1. Check current balance
const walletRes = await fetch(\`\${BASE}/wallets\`, { headers: headers() });
const { data: wallet } = await walletRes.json();
console.log('Balance before:', wallet.balance, wallet.currency);

// 2. Load ₹5,000 into wallet
const loadRes = await fetch(\`\${BASE}/wallets/load\`, {
  method: 'POST',
  headers: headers(true),
  body: JSON.stringify({ amount: 5000, description: 'Quick start top-up' }),
});
const { data: loadData } = await loadRes.json();
console.log('New balance:', loadData.wallet.balance);

// 3. Pay out ₹2,500 to a bank account
const payoutRes = await fetch(\`\${BASE}/payouts\`, {
  method: 'POST',
  headers: headers(true),
  body: JSON.stringify({
    amount: 2500,
    bankName: 'HDFC Bank',
    accountNumber: '9876543210',
    accountName: 'Priya Patel',
    routingNumber: 'HDFC0000123',
  }),
});
const { data: payoutData } = await payoutRes.json();
console.log('Payout ID:', payoutData.payout.id);
console.log('Status:',    payoutData.payout.status);  // PENDING
        `}</Code>
      </div>

    </div>
  );
}
