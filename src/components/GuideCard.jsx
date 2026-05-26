import { Link } from 'react-router-dom'

export default function GuideCard({ guide }) {
  return (
    <article className="card flex flex-col">
      <div className="mb-3 flex items-center gap-2">
        <span className="badge bg-brand-100 text-brand-800">{guide.category}</span>
        <span className="text-xs text-slate-400">{guide.readTime} read</span>
      </div>
      <h3 className="mb-2 text-lg font-semibold text-slate-900">{guide.title}</h3>
      <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-600">{guide.excerpt}</p>
      <div className="flex items-center justify-between border-t border-slate-100 pt-3">
        <time className="text-xs text-slate-400" dateTime={guide.date}>
          {new Date(guide.date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })}
        </time>
        <Link
          to="/guides"
          className="text-sm font-medium text-brand-600 hover:text-brand-700"
          aria-label={`Read guide: ${guide.title}`}
        >
          Read guide →
        </Link>
      </div>
    </article>
  )
}
