import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Breadcrumb from '../components/Breadcrumb'
import { gameplayGuides } from '../data/guides'

export default function Guides() {
  return (
    <>
      <SEO
        title="Forza Horizon 6 Gameplay Guides"
        description="FH6 gameplay guides: racing disciplines, wheelspins, car meets, Valley Estate, tuning tips, and seasonal event strategies."
        path="/guides"
      />

      <div className="page-container">
        <Breadcrumb items={[{ label: 'Gameplay Guides' }]} />

        <header className="mb-10">
          <h1 className="section-title mb-3">Gameplay Guides</h1>
          <p className="max-w-2xl text-slate-600">
            Master every system in Forza Horizon 6 — from racing disciplines and progression loops
            to multiplayer features and estate customization.
          </p>
        </header>

        <div className="space-y-8">
          {gameplayGuides.map((guide) => (
            <article key={guide.id} id={guide.id} className="card prose-content">
              <h2 className="!mt-0 text-xl font-bold text-slate-900 sm:text-2xl">{guide.title}</h2>
              <p className="!mb-6 text-slate-500">{guide.summary}</p>

              {guide.sections.map((section, i) => (
                <div key={i}>
                  <h3>{section.heading}</h3>
                  <p>{section.body}</p>
                </div>
              ))}

              <div className="mt-6 rounded-lg bg-brand-50 p-4">
                <h3 className="!mt-0 text-base font-semibold text-brand-900">Pro Tips</h3>
                <ul className="!mb-0">
                  {guide.tips.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <aside className="mt-10 rounded-xl border border-dashed border-brand-300 bg-brand-50 p-6">
          <h2 className="mb-2 text-lg font-semibold text-brand-900">Looking for Treasure Cars?</h2>
          <p className="mb-4 text-sm text-brand-800">
            All 9 hidden Treasure Car locations are listed in our Japan Map Guide with region-specific hints.
          </p>
          <Link to="/map" className="text-sm font-semibold text-brand-700 hover:underline">
            Go to Map Guide →
          </Link>
        </aside>
      </div>
    </>
  )
}
