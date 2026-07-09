import Link from 'next/link'

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    desc: 'Perfect for individuals and small projects exploring data transformation.',
    features: [
      'Unlimited operations',
      'All 16+ basic tools',
      'Browser-only processing',
      'Base64, Hex, URL encoding',
      'SHA-256 & MD5 hashing',
      'JSON formatter',
      'Community support',
    ],
    cta: 'Start Free — No Signup',
    href: '/tool',
    highlight: false,
    badge: null,
  },
  {
    name: 'Team',
    price: '$49',
    period: '/month',
    desc: 'For teams that need saved workflows, sharing, and audit trails.',
    features: [
      'Everything in Free',
      'Saved recipes (unlimited)',
      'Team workspace sharing',
      'Recipe version history',
      'API access (REST)',
      'Priority email support',
      'Audit logs',
      'Custom operation labels',
    ],
    cta: 'Start 14-Day Trial',
    href: '/tool',
    highlight: true,
    badge: 'Most Popular',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    desc: 'For large organizations needing on-premise deployment and SSO.',
    features: [
      'Everything in Team',
      'SSO / SAML 2.0',
      'On-premise deployment',
      'Air-gapped install option',
      'SLA guarantee (99.9%)',
      'Dedicated Slack channel',
      'Custom integrations',
      'Quarterly security reviews',
    ],
    cta: 'Contact Sales',
    href: '#',
    highlight: false,
    badge: null,
  },
]

const faqs = [
  {
    q: 'Is my data really never sent to your servers?',
    a: 'Yes. All transformations on the Free and Team plans run entirely in your browser using JavaScript. Your input data never leaves your machine. For Enterprise on-premise installs, you control everything end-to-end.',
  },
  {
    q: 'What counts as a "recipe"?',
    a: 'A recipe is a saved chain of operations — for example, "Base64 Decode → JSON Prettify → URL Decode". Free users can build chains but cannot save them between sessions. Team users get unlimited saved recipes with names and sharing.',
  },
  {
    q: 'Can I try Team features before paying?',
    a: 'Yes. The 14-day trial gives you full Team access with no credit card required. At the end of the trial you\'ll be asked to subscribe or you\'ll revert to the Free tier.',
  },
  {
    q: 'What does the API give me access to?',
    a: 'The Team API lets you trigger saved recipes programmatically from CI pipelines, scripts, or other tools. It\'s a REST API with JSON input/output and an API key per workspace.',
  },
  {
    q: 'Is there a per-seat pricing model?',
    a: 'The Team plan is priced per workspace (not per seat), so you can add unlimited collaborators at $49/month. Enterprise pricing is customized based on usage and deployment requirements.',
  },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur z-50 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <Link href="/" className="text-white font-bold text-xl tracking-tight">🛡️ SecureKit</Link>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-300">
            <Link href="/tool" className="hover:text-white transition-colors">Tool</Link>
            <Link href="/pricing" className="text-white font-medium">Pricing</Link>
            <a href="/#features" className="hover:text-white transition-colors">Features</a>
          </div>
          <Link href="/tool" className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
            Try Free →
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-slate-900 pt-32 pb-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Simple, transparent pricing</h1>
        <p className="text-slate-400 text-xl max-w-xl mx-auto">
          Start free. Upgrade when your team needs more power. No surprises, no per-seat fees.
        </p>
        <div className="mt-6 inline-flex items-center gap-2 bg-green-900/40 border border-green-700 text-green-300 text-sm px-4 py-2 rounded-full">
          ✓ Free tier is free forever — no credit card needed
        </div>
      </section>

      {/* Plans */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`rounded-2xl p-8 border relative ${
                  p.highlight
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-2xl shadow-indigo-900/40 scale-105'
                    : 'bg-white border-slate-200 text-slate-900'
                }`}
              >
                {p.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1 rounded-full">
                    {p.badge}
                  </div>
                )}
                <div className={`text-sm font-semibold mb-1 ${p.highlight ? 'text-indigo-200' : 'text-slate-500'}`}>
                  {p.name}
                </div>
                <div className="flex items-end gap-1 mb-3">
                  <span className="text-4xl font-bold">{p.price}</span>
                  <span className={`text-base pb-1 ${p.highlight ? 'text-indigo-200' : 'text-slate-400'}`}>{p.period}</span>
                </div>
                <p className={`text-sm mb-6 leading-relaxed ${p.highlight ? 'text-indigo-100' : 'text-slate-500'}`}>
                  {p.desc}
                </p>
                <div className={`border-t mb-6 ${p.highlight ? 'border-indigo-500' : 'border-slate-100'}`} />
                <ul className="space-y-2.5 mb-8">
                  {p.features.map((f) => (
                    <li key={f} className={`flex items-start gap-2 text-sm ${p.highlight ? 'text-indigo-100' : 'text-slate-600'}`}>
                      <span className="text-green-400 mt-0.5 flex-shrink-0">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={p.href}
                  className={`block text-center py-3 rounded-xl font-semibold text-sm transition-colors ${
                    p.highlight
                      ? 'bg-white text-indigo-600 hover:bg-indigo-50'
                      : 'bg-indigo-600 text-white hover:bg-indigo-500'
                  }`}
                >
                  {p.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-10 text-center">Full feature comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 pr-6 text-slate-500 font-medium w-1/2">Feature</th>
                  <th className="text-center py-3 px-4 font-semibold text-slate-700">Free</th>
                  <th className="text-center py-3 px-4 font-semibold text-indigo-600">Team</th>
                  <th className="text-center py-3 px-4 font-semibold text-slate-700">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  ['All 16+ transformation tools', true, true, true],
                  ['Browser-only processing', true, true, true],
                  ['Chained operation pipelines', true, true, true],
                  ['Saved recipes', false, true, true],
                  ['Team workspace sharing', false, true, true],
                  ['REST API access', false, true, true],
                  ['Audit logs', false, true, true],
                  ['SSO / SAML 2.0', false, false, true],
                  ['On-premise deployment', false, false, true],
                  ['SLA guarantee', false, false, true],
                  ['Dedicated support', false, false, true],
                ].map(([feature, free, team, enterprise]) => (
                  <tr key={String(feature)}>
                    <td className="py-3 pr-6 text-slate-600">{String(feature)}</td>
                    <td className="py-3 px-4 text-center">{free ? <span className="text-green-500">✓</span> : <span className="text-slate-300">—</span>}</td>
                    <td className="py-3 px-4 text-center">{team ? <span className="text-green-500">✓</span> : <span className="text-slate-300">—</span>}</td>
                    <td className="py-3 px-4 text-center">{enterprise ? <span className="text-green-500">✓</span> : <span className="text-slate-300">—</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-10 text-center">Frequently asked questions</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-semibold text-slate-900 mb-2">{faq.q}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-indigo-600 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Ready to get started?</h2>
        <p className="text-indigo-200 mb-8 max-w-md mx-auto">
          Open the tool instantly — no account needed. Upgrade to Team when you want to save and share recipes.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/tool" className="bg-white text-indigo-600 hover:bg-indigo-50 font-semibold px-8 py-4 rounded-xl text-lg transition-colors">
            Open Free Tool →
          </Link>
          <a href="mailto:sales@securekit.io" className="border border-indigo-400 hover:border-white text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors">
            Talk to Sales
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-white font-bold text-lg">🛡️ SecureKit</div>
          <div className="text-slate-500 text-sm">Built on GCHQ open-source technology. © 2024 SecureKit. All rights reserved.</div>
          <div className="flex gap-6 text-sm text-slate-400">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Docs</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
