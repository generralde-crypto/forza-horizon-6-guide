import SEO from '../components/SEO'
import Breadcrumb from '../components/Breadcrumb'
import {
  interactiveMapSummary,
  collectiblesTable,
  interactiveMapSections,
  interactiveMapFaq,
} from '../data/interactiveMap'

export default function InteractiveMap() {
  return (
    <>
      <SEO
        title="Interactive Maps and Locations: Walkthrough Guide"
        description="FH6 interactive map guide: filter Treasure Cars, 200 Bonus Boards, touge races, drift zones, and hidden Japan locations for 100% completion."
        path="/interactive-map"
      />

      <div className="page-container">
        <Breadcrumb items={[{ label: 'Interactive Maps and Locations: Walkthrough Guide' }]} />

        <header className="mb-8">
          <h1 className="section-title mb-3">
            Interactive Maps and Locations: Walkthrough Guide
          </h1>
          <p className="max-w-2xl text-slate-600">
            Track every collectible in Forza Horizon 6&apos;s Japan open world with interactive map
            filters — 14 Treasure Cars, 200 Bonus Boards, speed traps, touge races, and hidden
            landmarks. Smarter than relying on the in-game map alone.
          </p>
        </header>

        <img
          src="/images/interactive-map/hero.webp"
          alt="Forza Horizon 6 open world racing across Japan"
          className="mb-8 w-full max-w-3xl rounded-xl border border-slate-200 object-cover shadow-sm"
          width={1024}
          height={576}
          loading="eager"
        />

        <section className="mb-10" aria-labelledby="summary-heading">
          <h2 id="summary-heading" className="mb-4 text-lg font-semibold text-slate-900">
            Key Takeaways
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {interactiveMapSummary.map((item, i) => (
              <li key={i} className="card text-sm leading-relaxed text-slate-600">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {interactiveMapSections.map((section) => (
          <section key={section.id} className="mb-12" aria-labelledby={`${section.id}-heading`}>
            <h2 id={`${section.id}-heading`} className="mb-3 text-xl font-bold text-slate-900">
              {section.title}
            </h2>
            {section.image && (
              <img
                src={section.image}
                alt={section.imageAlt}
                className="mb-4 w-full max-w-3xl rounded-xl border border-slate-200 object-cover"
                loading="lazy"
              />
            )}
            <p className="mb-6 max-w-3xl text-sm leading-relaxed text-slate-600">{section.body}</p>
            {section.subsections?.map((sub) => (
              <article key={sub.title} className="card mb-4">
                <h3 className="mb-2 font-semibold text-slate-900">{sub.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{sub.body}</p>
              </article>
            ))}
            {section.tip && (
              <p className="rounded-lg bg-brand-50 px-4 py-3 text-sm text-brand-800">
                <span className="font-semibold">Pro tip:</span> {section.tip}
              </p>
            )}
          </section>
        ))}

        <section className="mb-10" aria-labelledby="collectibles-table-heading">
          <h2 id="collectibles-table-heading" className="mb-4 text-lg font-semibold text-slate-900">
            FH6 Collectible Types & Rewards
          </h2>
          <div className="card overflow-x-auto">
            <table className="w-full min-w-[32rem] text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-left text-xs text-slate-400">
                  <th className="pb-2 pr-4 font-medium">Collectible</th>
                  <th className="pb-2 pr-4 font-medium">Count</th>
                  <th className="pb-2 pr-4 font-medium">Main Reward</th>
                  <th className="pb-2 font-medium">Map Filter</th>
                </tr>
              </thead>
              <tbody>
                {collectiblesTable.map((row) => (
                  <tr key={row.type} className="border-b border-slate-50 last:border-0">
                    <td className="py-2.5 pr-4 font-medium text-slate-900">{row.type}</td>
                    <td className="py-2.5 pr-4 text-slate-600">{row.count}</td>
                    <td className="py-2.5 pr-4 text-slate-600">{row.reward}</td>
                    <td className="py-2.5 text-slate-600">{row.filter}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="mb-6 text-lg font-semibold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {interactiveMapFaq.map((item) => (
              <article key={item.question} className="card">
                <h3 className="mb-2 font-semibold text-slate-900">{item.question}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{item.answer}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
