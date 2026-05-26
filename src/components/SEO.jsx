import { Helmet } from 'react-helmet-async'

export default function SEO({ title, description, path = '' }) {
  const siteName = 'FH6 Guide Hub'
  const fullTitle = title ? `${title} | ${siteName}` : `${siteName} — Forza Horizon 6 Guides & Tips`
  const desc =
    description ||
    'Complete Forza Horizon 6 (FH6) guides: gameplay tips, Japan map regions, redeem codes, bug fixes, and beginner walkthroughs for PC, Xbox, and PS5 players.'
  const url = `https://forzahorizon6xiao.online${path}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
    </Helmet>
  )
}
