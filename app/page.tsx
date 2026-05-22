export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold tracking-wide uppercase">
          AI Cost Optimization
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Find Hidden Token Waste<br />in Your AI Prompts
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Scan GPT &amp; Claude prompts for redundant context, bloated system messages, and unnecessary tokens that inflate your API bill without improving output quality.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Saving – $39/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required for free scan. Cancel anytime.</p>
        <div className="mt-14 grid grid-cols-3 gap-6 text-center">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl font-bold text-[#58a6ff]">38%</div>
            <div className="text-sm text-[#8b949e] mt-1">Avg token reduction</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl font-bold text-[#58a6ff]">$0.00</div>
            <div className="text-sm text-[#8b949e] mt-1">First prompt scan</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl font-bold text-[#58a6ff]">GPT &amp; Claude</div>
            <div className="text-sm text-[#8b949e] mt-1">API support</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <div className="text-sm font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-extrabold text-white mb-1">$39<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to cut AI costs</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited prompt scans",
              "Token redundancy analysis",
              "Batch processing for prompt libraries",
              "Savings dashboard & history",
              "Integration guides for GPT & Claude",
              "Priority email support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the token leak detector work?</h3>
            <p className="text-[#8b949e] text-sm">We tokenize your prompt using the same encoding as GPT and Claude, then apply NLP pattern matching to flag redundant phrases, repeated context, and verbose system instructions that add cost without improving model output.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Is my prompt data kept private?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Prompts are analyzed in-memory and never stored or used for training. You can also self-host the analysis engine for maximum privacy.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Which AI APIs are supported?</h3>
            <p className="text-[#8b949e] text-sm">We support OpenAI (GPT-3.5, GPT-4, GPT-4o) and Anthropic (Claude 2, Claude 3 family) with tokenizer-accurate analysis. More providers are on the roadmap.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} AI Prompt Token Leak Detector. All rights reserved.
      </footer>
    </main>
  );
}
