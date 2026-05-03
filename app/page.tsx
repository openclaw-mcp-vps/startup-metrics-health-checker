export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-24">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Early-Stage SaaS Founders
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Weekly health check for<br />
          <span className="text-[#58a6ff]">key startup metrics</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Connect Google Analytics, Stripe, and more. Get a weekly digest that flags concerning trends before they become critical — so you can act early, not in crisis mode.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Start for $39/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-4">Cancel anytime. No setup fees.</p>
      </section>

      {/* How it works */}
      <section className="mb-24 grid sm:grid-cols-3 gap-6 text-center">
        {[
          { step: '1', title: 'Connect integrations', desc: 'Link Google Analytics, Stripe, and other tools in minutes.' },
          { step: '2', title: 'We analyze weekly', desc: 'Background jobs crunch your data every week automatically.' },
          { step: '3', title: 'Get your digest', desc: 'Receive a clear email highlighting what needs your attention.' },
        ].map(({ step, title, desc }) => (
          <div key={step} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-[#58a6ff] text-2xl font-bold mb-2">{step}</div>
            <h3 className="text-white font-semibold mb-2">{title}</h3>
            <p className="text-[#8b949e] text-sm">{desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-24 flex justify-center">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-10 max-w-sm w-full text-center">
          <h2 className="text-white text-2xl font-bold mb-2">Pro Plan</h2>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to stay ahead of your metrics.</p>
          <div className="text-5xl font-extrabold text-white mb-1">$39<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-xs mb-8">Billed monthly. Cancel anytime.</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Google Analytics integration',
              'Stripe revenue tracking',
              'Weekly email digest',
              'Trend alerts & anomaly detection',
              'Up to 5 integrations',
              'Email support',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20">
        <h2 className="text-white text-2xl font-bold text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: 'Which integrations are supported?',
              a: 'Currently Google Analytics and Stripe, with more integrations (Mixpanel, Paddle, Intercom) on the roadmap.',
            },
            {
              q: 'When do I receive the weekly digest?',
              a: 'Every Monday morning so you can start the week with a clear picture of your metrics and any issues to address.',
            },
            {
              q: 'Can I cancel anytime?',
              a: 'Yes. Cancel with one click from your account dashboard. No questions asked, no cancellation fees.',
            },
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs border-t border-[#30363d] pt-8">
        &copy; {new Date().getFullYear()} Startup Metrics Health Checker. All rights reserved.
      </footer>
    </main>
  )
}
