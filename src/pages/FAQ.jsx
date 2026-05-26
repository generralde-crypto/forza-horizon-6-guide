import { useState } from 'react'
import SEO from '../components/SEO'
import Breadcrumb from '../components/Breadcrumb'
import { faqItems } from '../data/faq'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <>
      <SEO
        title="Forza Horizon 6 FAQ"
        description="Frequently asked questions about FH6: platforms, Game Pass, cross-play, Treasure Cars, fast travel, system requirements, and more."
        path="/faq"
      />

      <div className="page-container">
        <Breadcrumb items={[{ label: 'FAQ' }]} />

        <header className="mb-10">
          <h1 className="section-title mb-3">Frequently Asked Questions</h1>
          <p className="max-w-2xl text-slate-600">
            Answers to the most common questions about Forza Horizon 6 — platforms, features,
            progression, and troubleshooting.
          </p>
        </header>

        <div className="space-y-3" role="list">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <article key={index} className="card overflow-hidden p-0" role="listitem">
                <h2>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-slate-900 hover:bg-slate-50"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    <span
                      className={`shrink-0 text-brand-600 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    >
                      ▼
                    </span>
                  </button>
                </h2>
                {isOpen && (
                  <div className="border-t border-slate-100 px-5 py-4">
                    <p className="text-sm leading-relaxed text-slate-600">{item.answer}</p>
                  </div>
                )}
              </article>
            )
          })}
        </div>

        <aside className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-6 text-center">
          <p className="mb-2 text-sm font-medium text-slate-700">Still have questions?</p>
          <p className="text-sm text-slate-500">
            Visit the official{' '}
            <a
              href="https://forza.net/news/forza-horizon-6-faq"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-600 hover:underline"
            >
              Forza Horizon 6 FAQ
            </a>{' '}
            or post on r/ForzaHorizon.
          </p>
        </aside>
      </div>
    </>
  )
}
