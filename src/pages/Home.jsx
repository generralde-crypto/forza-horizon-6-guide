import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import GuideCard from '../components/GuideCard'
import ChangelogItem from '../components/ChangelogItem'
import { latestGuides } from '../data/guides'
import { changelog } from '../data/changelog'

const quickLinks = [
  { to: '/beginners', label: 'Beginner Guide', desc: 'First 10 hours', icon: '🏁' },
  { to: '/map', label: 'Map Guide', desc: '9 Japan regions', icon: '🗾' },
  {
    to: '/interactive-map',
    label: 'Interactive Map',
    desc: 'Collectibles & filters',
    icon: '📍',
  },
  { to: '/codes', label: 'Redeem Codes', desc: 'Active promo codes', icon: '🎁' },
  { to: '/guides', label: 'Gameplay', desc: 'Tips & strategies', icon: '🎮' },
  { to: '/bugs', label: 'Bug Tracker', desc: 'Known issues', icon: '🔧' },
  { to: '/faq', label: 'FAQ', desc: 'Common questions', icon: '❓' },
]

export default function Home() {
  const featured = latestGuides.filter((g) => g.featured)
  const recent = latestGuides.filter((g) => !g.featured)

  return (
    <>
      <SEO
        title="Forza Horizon 6 Guides, Tips & Walkthroughs"
        description="Your complete FH6 companion: latest guides, Japan map tips, redeem codes, bug fixes, and beginner walkthroughs for PC, Xbox, and PS5."
        path="/"
      />

      <section className="bg-gradient-to-br from-brand-600 to-brand-800 text-white">
        <div className="page-container py-12 sm:py-16">
          <p className="mb-2 text-sm font-medium text-brand-200">Unofficial Fan Guide</p>
          <h1 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Forza Horizon 6 Guide Hub
          </h1>
          <p className="mb-6 max-w-2xl text-base leading-relaxed text-brand-100 sm:text-lg">
            Complete walkthroughs for Japan&apos;s open world — Treasure Cars, map regions, redeem codes,
            bug workarounds, and beginner tips for overseas players.
          </p>
          <img
            src="/hero-night-drive.png"
            alt="Sports cars racing through a neon-lit Japanese city at night in Forza Horizon 6"
            className="mb-8 w-full max-w-2xl rounded-xl border border-white/20 object-cover shadow-lg"
            width={896}
            height={504}
            loading="eager"
          />
          <div className="flex flex-wrap gap-3">
            <Link
              to="/beginners"
              className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 shadow hover:bg-brand-50"
            >
              Start Here — Beginner Guide
            </Link>
            <Link
              to="/map"
              className="rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Japan Map Guide
            </Link>
            <Link
              to="/interactive-map"
              className="rounded-lg border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Interactive Maps and Locations: Walkthrough Guide
            </Link>
          </div>
        </div>
      </section>

      <div className="page-container">
        <section className="mb-12" aria-labelledby="quick-links-heading">
          <h2 id="quick-links-heading" className="mb-4 section-title">
            Explore Guides
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {quickLinks.map(({ to, label, desc, icon }) => (
              <Link
                key={to}
                to={to}
                className="card flex flex-col items-start gap-1 p-4 sm:p-5"
              >
                <span className="text-2xl" aria-hidden="true">
                  {icon}
                </span>
                <span className="font-semibold text-slate-900">{label}</span>
                <span className="text-xs text-slate-500">{desc}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mb-12" aria-labelledby="featured-heading">
          <div className="mb-6 flex items-end justify-between">
            <h2 id="featured-heading" className="section-title">
              Latest Guides
            </h2>
            <Link to="/guides" className="text-sm font-medium text-brand-600 hover:text-brand-700">
              View all →
            </Link>
          </div>
          <div className="mb-6 grid gap-4 sm:grid-cols-2">
            {featured.map((guide) => (
              <GuideCard key={guide.id} guide={guide} />
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((guide) => (
              <GuideCard key={guide.id} guide={guide} />
            ))}
          </div>
        </section>

        <section aria-labelledby="changelog-heading">
          <h2 id="changelog-heading" className="mb-6 section-title">
            Update Log
          </h2>
          <div className="space-y-4">
            {changelog.map((entry) => (
              <ChangelogItem key={entry.version} entry={entry} />
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
