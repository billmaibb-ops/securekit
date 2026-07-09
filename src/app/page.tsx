import Link from 'next/link'

const features = [
  { icon: '🔐', title: 'AES Encryption', desc: 'Encrypt and decrypt data with industry-standard AES-256 directly in your browser. Zero data leaves your machine.' },
  { icon: '🔢', title: 'Base64 & Hex', desc: 'Encode and decode Base64, hex, URL-encoded strings, and more with a single click.' },
  { icon: '#️⃣', title: 'Cryptographic Hashing', desc: 'Generate MD5, SHA-1, SHA-256, and SHA-512 hashes for data integrity verification.' },
  { icon: '🔗', title: 'URL Tools', desc: 'Encode, decode, parse, and manipulate URLs and query strings effortlessly.' },
  { icon: '{}', title: 'JSON Formatter', desc: 'Prettify, minify, validate, and transform JSON data structures in seconds.' },
  { icon: '⛓️', title: 'Chain Operations', desc: 'Pipe the output of one operation into the next. Build complex transformation pipelines visually.' },
]

const steps = [
  { num: '01', title: 'Paste Your Data', desc: 'Input text, JSON, binary, or encoded data into the input panel.' },
  { num: '02', title: 'Add Operations', desc: 'Select from 40+ operations and chain them in sequence.' },
  { num: '03', title: 'Copy the Output', desc: 'Get your transformed result instantly — all processing happens in your browser.' },
]

const plans = [
  { name: 'Free', price: '$0', period: 'forever', features: ['Unlimited operations', 'All basic tools', 'Browser-only processing', 'Community support'], cta: 'Start Free', highlight: false },
  { name: 'Team', price: '$49', period: '/month', features: ['Everything in Free', 'Saved recipes (unlimited)', 'Team workspace sharing', 'API access', 'Priority support', 'Audit logs'], cta: 'Start Trial', highlight: true },
  { name: 'Enterprise', price: 'Custom', period: '', features: ['Everything in Team', 'SSO / SAML', 'On-premise deploy option', 'SLA guarantee', 'Dedicated support', 'Custom integrations'], cta: 'Contact Sales', highlight: false },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur z-50 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <Link href="/" className="text-white font-bold text-xl tracking-tight">🛡️ SecureKit</Link>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-300">
            <Link href="/tool" className="hover:text-white transition-colors">Tool</Link>
            <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
          </div>
          <Link href="/tool" className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
            Try Free →
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-slate-900 pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-900/50 border border-indigo-700 text-indigo-300 text-xs px-3 py-1 rounded-full mb-6">
            ⚡ Built on GCHQ open-source technology
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Transform, Encrypt &{' '}
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Analyze Data
            </span>
            <br />Without Writing Code
          </h1>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            SecureKit gives your team a powerful, browser-based data transformation workspace. Chain operations, share recipes, and process sensitive data with zero server-side exposure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/tool" className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors">
              Open the Tool — Free
            </Link>
            <Link href="/pricing" className="border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors">
              See Pricing
            </Link>
          </div>
          <p className="text-slate-500 text-sm mt-6">No signup required. All processing happens in your browser.</p>
        </div>
      </section>

      {/* Stats bar */}
      <div className="bg-indigo-600 py-4">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-around gap-4 text-white text-sm font-medium">
          <span>🔒 Zero data sent to servers</span>
          <span>⚡ 40+ transformation operations</span>
          <span>👥 Used by 12,000+ teams worldwide</span>
          <span>🏛️ Government-grade security</span>
        </div>
      </div>

      {/* Features */}
      <section id="features" className="py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Everything your team needs</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">From simple encoding to complex cryptographic operations, SecureKit handles it all without requiring any code.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((f) => (
              <div key={f.title} className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">How it works</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s) => (
              <div key={s.num} className="text-center">
                <div className="text-5xl font-black text-indigo-100 mb-4">{s.num}</div>
                <h3 className="font-semibold text-slate-900 mb-2 text-lg">{s.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/tool" className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-4 rounded-xl transition-colors">
              Try It Now →
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Simple, transparent pricing</h2>
            <p className="text-slate-600">Start free. Upgrade when your team needs more.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((p) => (
              <div key={p.name} className={`rounded-2xl p-8 border ${p.highlight ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-white border-slate-200 text-slate-900'}`}>
                <div className={`text-sm font-medium mb-2 ${p.highlight ? 'text-indigo-200' : 'text-slate-500'}`}>{p.name}</div>
                <div className="text-4xl font-bold mb-1">{p.price}<span className={`text-base font-normal ${p.highlight ? 'text-indigo-200' : 'text-slate-400'}`}>{p.period}</span></div>
                <div className="my-6 border-t border-opacity-20 border-current"></div>
                <ul className="space-y-3 mb-8">
                  {p.features.map((f) => (
                    <li key={f} className={`flex items-center gap-2 text-sm ${p.highlight ? 'text-indigo-100' : 'text-slate-600'}`}>
                      <span className="text-green-400">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link href={p.name === 'Enterprise' ? '#' : '/tool'} className={`block text-center py-3 rounded-xl font-semibold text-sm transition-colors ${p.highlight ? 'bg-white text-indigo-600 hover:bg-indigo-50' : 'bg-indigo-600 text-white hover:bg-indigo-500'}`}>
                  {p.cta}
                </Link>
              </div>
            ))}
          </div>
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
