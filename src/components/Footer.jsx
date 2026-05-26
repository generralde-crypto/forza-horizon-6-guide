import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="page-container">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="mb-2 text-sm font-bold text-slate-900">FH6 Guide Hub</p>
            <p className="text-sm leading-relaxed text-slate-500">
              Unofficial fan-made guides for Forza Horizon 6. Not affiliated with Xbox Game Studios or Playground Games.
            </p>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold text-slate-900">Quick Links</p>
            <ul className="space-y-2 text-sm">
              {[
                { to: '/guides', label: 'Gameplay Guides' },
                { to: '/map', label: 'Japan Map Guide' },
                { to: '/codes', label: 'Redeem Codes' },
                { to: '/beginners', label: 'Beginner Guide' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-slate-500 hover:text-brand-600">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold text-slate-900">Game Info</p>
            <ul className="space-y-1 text-sm text-slate-500">
              <li>Developer: Playground Games</li>
              <li>Publisher: Xbox Game Studios</li>
              <li>Release: May 19, 2026</li>
              <li>Platforms: Xbox, PC, PS5 (2026)</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-100 pt-6 text-center text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} FH6 Guide Hub. Forza Horizon 6 is a trademark of Microsoft Corporation.
          </p>
          <p className="mt-1">Made by Chen Xiao</p>
        </div>
      </div>
    </footer>
  )
}
