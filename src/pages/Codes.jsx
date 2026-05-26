import { useState } from 'react'
import SEO from '../components/SEO'
import Breadcrumb from '../components/Breadcrumb'
import { redeemCodes, codeInstructions } from '../data/codes'

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="rounded-md border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
      aria-label={`Copy code ${text}`}
    >
      {copied ? 'Copied!' : 'Copy'}
    </button>
  )
}

export default function Codes() {
  const active = redeemCodes.filter((c) => c.status === 'active')
  const expired = redeemCodes.filter((c) => c.status === 'expired')

  return (
    <>
      <SEO
        title="Forza Horizon 6 Redeem Codes"
        description="Active FH6 redeem codes for credits, wheelspins, liveries, and launch rewards. Updated regularly with expiry dates."
        path="/codes"
      />

      <div className="page-container">
        <Breadcrumb items={[{ label: 'Redeem Codes' }]} />

        <header className="mb-10">
          <h1 className="section-title mb-3">Redeem Codes</h1>
          <p className="max-w-2xl text-slate-600">
            Active promotional codes for Forza Horizon 6. Codes are case-insensitive. Each code can
            typically be redeemed once per account.
          </p>
        </header>

        <section className="mb-10" aria-labelledby="how-to-heading">
          <h2 id="how-to-heading" className="mb-4 text-lg font-semibold text-slate-900">
            How to Redeem
          </h2>
          <ol className="card list-decimal space-y-2 pl-8 text-sm text-slate-600">
            {codeInstructions.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="mb-10" aria-labelledby="active-heading">
          <h2 id="active-heading" className="mb-4 text-lg font-semibold text-slate-900">
            Active Codes ({active.length})
          </h2>
          <div className="space-y-4">
            {active.map((item) => (
              <article key={item.code} className="card">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <code className="rounded-lg bg-slate-900 px-3 py-1.5 font-mono text-sm font-bold text-white">
                    {item.code}
                  </code>
                  <CopyButton text={item.code} />
                </div>
                <p className="mb-2 font-medium text-slate-900">{item.reward}</p>
                <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                  <span className="badge bg-green-100 text-green-800">Active</span>
                  <span>Expires: {item.expires}</span>
                  <span>{item.platform}</span>
                </div>
                {item.notes && (
                  <p className="mt-3 text-sm text-slate-500">{item.notes}</p>
                )}
              </article>
            ))}
          </div>
        </section>

        {expired.length > 0 && (
          <section aria-labelledby="expired-heading">
            <h2 id="expired-heading" className="mb-4 text-lg font-semibold text-slate-500">
              Expired Codes
            </h2>
            <div className="space-y-3 opacity-60">
              {expired.map((item) => (
                <article key={item.code} className="card">
                  <code className="font-mono text-sm text-slate-500 line-through">{item.code}</code>
                  <p className="mt-1 text-sm text-slate-500">{item.reward}</p>
                  <span className="badge mt-2 bg-slate-100 text-slate-500">Expired {item.expires}</span>
                </article>
              ))}
            </div>
          </section>
        )}

        <p className="mt-8 text-center text-xs text-slate-400">
          Codes are community-tracked and may change without notice. Always verify in-game before sharing.
        </p>
      </div>
    </>
  )
}
