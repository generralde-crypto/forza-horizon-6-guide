export default function ChangelogItem({ entry }) {
  const typeColors = {
    launch: 'bg-brand-100 text-brand-800',
    content: 'bg-blue-100 text-blue-800',
    fix: 'bg-green-100 text-green-800',
  }

  return (
    <article className="card">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="text-sm font-bold text-slate-900">v{entry.version}</span>
        <span className={`badge ${typeColors[entry.type] || 'bg-slate-100 text-slate-700'}`}>
          {entry.type}
        </span>
        <time className="text-xs text-slate-400" dateTime={entry.date}>
          {new Date(entry.date).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
          })}
        </time>
      </div>
      <ul className="space-y-1.5">
        {entry.changes.map((change, i) => (
          <li key={i} className="flex gap-2 text-sm text-slate-600">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden="true" />
            {change}
          </li>
        ))}
      </ul>
    </article>
  )
}
