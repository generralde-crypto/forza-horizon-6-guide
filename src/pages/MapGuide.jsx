import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Breadcrumb from '../components/Breadcrumb'
import { mapRegions, mapTips } from '../data/mapRegions'

export default function MapGuide() {
  return (
    <>
      <SEO
        title="Forza Horizon 6 Japan Map Guide"
        description="Complete FH6 Japan map guide: all 9 regions, Treasure Car locations, exploration rewards, and fast travel tips."
        path="/map"
      />

      <div className="page-container">
        <Breadcrumb items={[{ label: 'Map Guide' }]} />

        <header className="mb-10">
          <h1 className="section-title mb-3">Japan Map Guide</h1>
          <p className="max-w-2xl text-slate-600">
            Forza Horizon 6 features nine distinct regions across a fictionalized Japan — the largest
            open world in the series. Each region hides a Treasure Car and pays exploration rewards.
          </p>
        </header>

        <section className="mb-10 grid gap-4 sm:grid-cols-2" aria-label="Map tips">
          {mapTips.map((tip, i) => (
            <div key={i} className="rounded-xl bg-brand-50 p-5">
              <h2 className="mb-2 font-semibold text-brand-900">{tip.title}</h2>
              <p className="text-sm leading-relaxed text-brand-800">{tip.body}</p>
            </div>
          ))}
        </section>

        <section aria-labelledby="regions-heading">
          <h2 id="regions-heading" className="mb-6 text-xl font-bold text-slate-900">
            All 9 Regions & Treasure Cars
          </h2>
          <div className="space-y-6">
            {mapRegions.map((region, index) => (
              <article key={region.id} className="card" id={region.id}>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">{region.name}</h3>
                </div>
                <p className="mb-4 text-sm leading-relaxed text-slate-600">{region.description}</p>

                <div className="mb-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg bg-slate-50 p-3">
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Exploration Reward
                    </p>
                    <p className="text-sm text-slate-700">{region.explorationReward}</p>
                  </div>
                  <div className="rounded-lg bg-amber-50 p-3">
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-amber-600">
                      Treasure Car
                    </p>
                    <p className="text-sm font-medium text-amber-900">{region.treasureCar.model}</p>
                    <p className="mt-1 text-xs text-amber-700">{region.treasureCar.hint}</p>
                  </div>
                </div>

                <div className="mb-3">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Highlights
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {region.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-sm text-brand-700">
                  <span className="font-medium">Tip:</span> {region.fastTravelTip}
                </p>
              </article>
            ))}
          </div>
        </section>

        <aside className="mt-10 text-center">
          <Link
            to="/beginners"
            className="inline-block rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700"
          >
            New player? Start with the Beginner Guide
          </Link>
        </aside>
      </div>
    </>
  )
}
