import SEO from '../components/SEO'
import Breadcrumb from '../components/Breadcrumb'
import { bugs, severityLabels, statusLabels } from '../data/bugs'

export default function Bugs() {
  const activeBugs = bugs.filter((b) => b.status !== 'fixed')
  const fixedBugs = bugs.filter((b) => b.status === 'fixed')

  return (
    <>
      <SEO
        title="Forza Horizon 6 Known Bugs & Fixes"
        description="FH6 bug tracker: known issues, workarounds, and patch status for PC, Xbox, and PS5. Updated with launch-week fixes."
        path="/bugs"
      />

      <div className="page-container">
        <Breadcrumb items={[{ label: 'Bug Tracker' }]} />

        <header className="mb-10">
          <h1 className="section-title mb-3">Bug Tracker</h1>
          <p className="max-w-2xl text-slate-600">
            Known issues in Forza Horizon 6 with community-tested workarounds and official patch status.
            Report new bugs via Settings → Feedback in-game.
          </p>
        </header>

        <div className="mb-6 flex flex-wrap gap-3 text-sm">
          <span className="rounded-lg bg-red-50 px-3 py-1.5 text-red-700">
            {bugs.filter((b) => b.severity === 'high').length} High severity
          </span>
          <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-blue-700">
            {activeBugs.length} Active issues
          </span>
          <span className="rounded-lg bg-green-50 px-3 py-1.5 text-green-700">
            {fixedBugs.length} Fixed
          </span>
        </div>

        <section className="mb-10 space-y-6" aria-labelledby="active-bugs-heading">
          <h2 id="active-bugs-heading" className="text-lg font-semibold text-slate-900">
            Active & Workaround Issues
          </h2>
          {activeBugs.map((bug) => (
            <BugCard key={bug.id} bug={bug} />
          ))}
        </section>

        {fixedBugs.length > 0 && (
          <section className="space-y-6" aria-labelledby="fixed-bugs-heading">
            <h2 id="fixed-bugs-heading" className="text-lg font-semibold text-slate-500">
              Recently Fixed
            </h2>
            {fixedBugs.map((bug) => (
              <BugCard key={bug.id} bug={bug} />
            ))}
          </section>
        )}
      </div>
    </>
  )
}

function BugCard({ bug }) {
  const sev = severityLabels[bug.severity]
  const stat = statusLabels[bug.status]

  return (
    <article className="card" id={bug.id}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <h3 className="text-lg font-semibold text-slate-900">{bug.title}</h3>
        <span className={`badge ${sev.className}`}>{sev.label}</span>
        <span className={`badge ${stat.className}`}>{stat.label}</span>
      </div>

      <p className="mb-3 text-xs text-slate-400">{bug.platforms.join(' · ')}</p>
      <p className="mb-4 text-sm leading-relaxed text-slate-600">{bug.description}</p>

      {bug.workaround?.length > 0 && (
        <div className="mb-4 rounded-lg bg-blue-50 p-4">
          <h4 className="mb-2 text-sm font-semibold text-blue-900">Workaround</h4>
          <ol className="list-decimal space-y-1.5 pl-5 text-sm text-blue-800">
            {bug.workaround.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>
      )}

      {bug.patchNotes && (
        <p className="text-xs text-slate-400">
          <span className="font-medium">Patch notes:</span> {bug.patchNotes}
        </p>
      )}
    </article>
  )
}
