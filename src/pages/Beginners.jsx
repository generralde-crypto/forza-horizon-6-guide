import SEO from '../components/SEO'
import Breadcrumb from '../components/Breadcrumb'
import { beginnerSteps, recommendedSettings, firstHourChecklist } from '../data/beginners'

export default function Beginners() {
  return (
    <>
      <SEO
        title="Forza Horizon 6 Beginner Guide"
        description="FH6 beginner guide: best settings, first-hour checklist, starter cars, exploration tips, and fastest path to Festival Legend."
        path="/beginners"
      />

      <div className="page-container">
        <Breadcrumb items={[{ label: 'Beginner Guide' }]} />

        <header className="mb-6">
          <h1 className="section-title mb-3">Beginner Guide</h1>
          <p className="max-w-2xl text-slate-600">
            New to Forza Horizon 6? Follow these 10 steps to go from tourist to Festival Legend
            without wasting credits or wheelspins.
          </p>
        </header>

        <div className="mb-10 max-w-3xl overflow-hidden rounded-xl border border-slate-200 shadow-sm">
          <div className="relative aspect-video w-full">
            <iframe
              src="https://www.youtube.com/embed/oYhaW-Vr4wg"
              title="Forza Horizon 6 beginner guide video"
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>

        <section className="mb-10" aria-labelledby="checklist-heading">
          <h2 id="checklist-heading" className="mb-4 text-lg font-semibold text-slate-900">
            First Hour Checklist
          </h2>
          <ul className="card space-y-2">
            {firstHourChecklist.map((item, i) => (
              <li key={i} className="flex gap-3 text-sm text-slate-600">
                <span
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded border border-brand-300 text-xs text-brand-600"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-10 space-y-6" aria-labelledby="steps-heading">
          <h2 id="steps-heading" className="text-lg font-semibold text-slate-900">
            10 Steps to Get Started
          </h2>
          {beginnerSteps.map((step) => (
            <article key={step.step} className="card">
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                  {step.step}
                </span>
                <h3 className="text-lg font-semibold text-slate-900">{step.title}</h3>
              </div>
              <p className="mb-3 text-sm leading-relaxed text-slate-600">{step.body}</p>
              <p className="rounded-lg bg-brand-50 px-3 py-2 text-sm text-brand-800">
                <span className="font-semibold">Tip:</span> {step.tip}
              </p>
            </article>
          ))}
        </section>

        <section className="mb-10 grid gap-6 sm:grid-cols-2" aria-labelledby="settings-heading">
          <h2 id="settings-heading" className="sr-only">
            Recommended Settings
          </h2>
          <SettingsTable title="Controller Settings" settings={recommendedSettings.controller} />
          <SettingsTable title="Racing Wheel Settings" settings={recommendedSettings.wheel} />
        </section>
      </div>
    </>
  )
}

function SettingsTable({ title, settings }) {
  return (
    <div className="card">
      <h3 className="mb-4 font-semibold text-slate-900">{title}</h3>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-left text-xs text-slate-400">
            <th className="pb-2 font-medium">Setting</th>
            <th className="pb-2 font-medium">Recommended</th>
          </tr>
        </thead>
        <tbody>
          {settings.map((row, i) => (
            <tr key={i} className="border-b border-slate-50 last:border-0">
              <td className="py-2 text-slate-600">{row.setting}</td>
              <td className="py-2 font-medium text-slate-900">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
