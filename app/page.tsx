"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [count, setCount] = useState(247);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setCount((c) => c + 1);
  };

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">

      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[10%] w-[600px] h-[600px] rounded-full bg-[#e63946] opacity-[0.04] blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[5%] w-[500px] h-[500px] rounded-full bg-[#457b9d] opacity-[0.05] blur-[100px]" />
        <div className="absolute top-[40%] left-[50%] w-[300px] h-[300px] rounded-full bg-[#e63946] opacity-[0.03] blur-[80px]" />
        {/* Grid */}
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)`,
          backgroundSize: "60px 60px"
        }} />
      </div>

      {/* NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0a0a0f]/90 backdrop-blur-md border-b border-white/5" : ""}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#e63946] rounded flex items-center justify-center text-xs font-bold">ব</div>
            <span className="font-semibold text-white tracking-tight">BangalDraft</span>
            <span className="text-[10px] text-[#e63946] border border-[#e63946]/30 px-2 py-0.5 rounded-full ml-1 font-medium tracking-wider uppercase">Beta</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-white/50">
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#pricing" className="hover:text-white transition">Pricing</a>
            <a href="#faq" className="hover:text-white transition">FAQ</a>
          </div>
          <a href="#waitlist" className="text-sm bg-white text-black px-4 py-2 rounded-lg font-medium hover:bg-white/90 transition">
            Join Waitlist
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white/70 mb-8">
          <span className="w-2 h-2 bg-[#e63946] rounded-full animate-pulse" />
          Now accepting early access applications
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-6 max-w-4xl">
          The screenplay tool
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e63946] to-[#ff6b6b]">
            built for Bangla writers
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-white/50 max-w-2xl mb-4 leading-relaxed">
          Professional Final Draft-style formatting meets Google-level Bangla phonetic input.
          Write your screenplay in Bangla, English, or both — in one seamless tool.
        </p>

        {/* Bangla tagline */}
        <p className="text-2xl md:text-3xl font-bold mb-12" style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}>
          লেখো তোমার গল্প। <span className="text-[#e63946]">আপন ভাষায়।</span>
        </p>

        {/* WAITLIST FORM */}
        <div id="waitlist" className="w-full max-w-md">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#e63946]/50 focus:bg-white/8 transition text-sm"
              />
              <button
                type="submit"
                className="bg-[#e63946] hover:bg-[#c1121f] text-white px-6 py-3 rounded-xl font-semibold text-sm transition whitespace-nowrap"
              >
                Join Waitlist →
              </button>
            </form>
          ) : (
            <div className="bg-white/5 border border-[#e63946]/30 rounded-xl px-6 py-4 text-center">
              <div className="text-2xl mb-1">🎬</div>
              <p className="text-white font-semibold">You're on the list!</p>
              <p className="text-white/50 text-sm mt-1">We'll notify you when beta opens.</p>
            </div>
          )}
          <p className="text-white/30 text-xs mt-3">
            <span className="text-white/60 font-semibold">{count} writers</span> already on the waitlist · No spam, ever
          </p>
        </div>

        {/* Social proof logos */}
        <div className="mt-16 flex flex-col items-center gap-4">
          <p className="text-white/20 text-xs uppercase tracking-widest">Built for writers at</p>
          <div className="flex items-center gap-8 opacity-30 text-white/60 text-sm font-medium">
            <span>BUFT</span>
            <span>·</span>
            <span>Chorki</span>
            <span>·</span>
            <span>Hoichoi</span>
            <span>·</span>
            <span>Bongo</span>
            <span>·</span>
            <span>FTII</span>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20 text-xs">
          <span>Scroll to explore</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
        </div>
      </section>

      {/* PRODUCT PREVIEW */}
      <section className="relative py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#111118] border border-white/8 rounded-2xl overflow-hidden shadow-2xl">
            {/* Window chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#0d0d14]">
              <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <div className="w-3 h-3 rounded-full bg-[#28c840]" />
              <div className="flex-1 text-center text-white/20 text-xs">bangladraft.com/editor</div>
            </div>
            {/* Mock editor */}
            <div className="flex" style={{ minHeight: "400px" }}>
              {/* Sidebar */}
              <div className="w-44 border-r border-white/5 bg-[#0d0d14] p-3 flex flex-col gap-1">
                <div className="text-white/20 text-[10px] uppercase tracking-widest mb-2 px-2">Elements</div>
                {["🎬 Scene Hdg", "📝 Action", "👤 Character", "( ) Parenth.", "💬 Dialogue", "→ Transition"].map((el, i) => (
                  <div key={el} className={`text-xs px-2 py-1.5 rounded flex items-center gap-2 cursor-pointer ${i === 0 ? "bg-[#e63946]/20 text-[#e63946] border-l-2 border-[#e63946]" : "text-white/30 hover:text-white/60"}`}>
                    {el}
                  </div>
                ))}
                <div className="mt-4 text-white/20 text-[10px] uppercase tracking-widest mb-2 px-2">Scenes</div>
                <div className="text-[10px] text-[#e63946] px-2 py-1 border-l-2 border-[#e63946]/40">Scene 1</div>
                <div className="text-[10px] text-white/20 px-2 py-1">Scene 2</div>
              </div>
              {/* Page */}
              <div className="flex-1 bg-[#f5f0e8] p-8 font-mono text-sm text-[#1a1410] overflow-hidden">
                <div className="text-xs font-bold uppercase tracking-wider border-b border-[#d4c5a9] pb-2 mb-4">INT. ঢাকার ফ্ল্যাট — রাত</div>
                <div className="mb-4 leading-relaxed">A cramped room. A single bulb swings. RAFI (35) stares at a blank screen — then begins to type.</div>
                <div className="ml-32 font-bold uppercase mb-1">RAFI</div>
                <div className="mx-12 text-[#5a4a3a] text-xs mb-1">(নিজের মনে)</div>
                <div className="mx-8 mb-4" style={{ fontFamily: "'Noto Sans Bengali', sans-serif", fontSize: "13px" }}>এবার আর থামব না।</div>
                <div className="text-xs font-bold uppercase tracking-wider border-b border-[#d4c5a9] pb-2 mb-4 mt-6">EXT. পুরান ঢাকা — ভোর</div>
                <div className="leading-relaxed opacity-60">The streets are empty. A dog barks somewhere. RAFI walks fast — a screenplay in his hand.</div>
              </div>
              {/* Right panel */}
              <div className="w-40 border-l border-white/5 bg-[#0d0d14] p-3">
                <div className="text-white/20 text-[10px] uppercase tracking-widest mb-3">Phonetic</div>
                {[["ami","আমি"],["tumi","তুমি"],["kothay","কোথায়"],["shopno","স্বপ্ন"],["valobasha","ভালোবাসা"]].map(([en,bn]) => (
                  <div key={en} className="flex justify-between items-center py-1.5 border-b border-white/5">
                    <span className="text-white/20 text-[10px] font-mono">{en}</span>
                    <span className="text-white/60 text-sm" style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}>{bn}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything a Bangla screenwriter needs</h2>
            <p className="text-white/40 max-w-xl mx-auto">Built by a filmmaker. Designed for the Bangladeshi and Bengali film industry.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: "⌨️", title: "Bangla Phonetic Engine", desc: "Type in English, get perfect Bangla. Full Avro-style phonetic mapping with smart autocomplete for 1000+ common words.", tag: "Core" },
              { icon: "🎬", title: "Final Draft Formatting", desc: "Industry-standard screenplay format. Scene headings, action, dialogue, parentheticals — all perfectly spaced and styled.", tag: "Core" },
              { icon: "☁️", title: "Auto Cloud Save", desc: "Your work saves every 30 seconds. Access from any device. Never lose a scene again.", tag: "Core" },
              { icon: "📄", title: "PDF Export", desc: "Export A4-ready PDFs formatted exactly like industry-standard screenplays. Send directly to directors and producers.", tag: "Pro" },
              { icon: "🤖", title: "AI Writing Assistant", desc: "Powered by Claude AI. Suggest next scenes, fix dialogue, translate between Bangla and English, check character voice.", tag: "Pro" },
              { icon: "👥", title: "Collaboration", desc: "Share scripts with directors, producers, or co-writers. Real-time co-editing coming in Studio plan.", tag: "Studio" },
            ].map((f) => (
              <div key={f.title} className="bg-white/[0.03] border border-white/8 rounded-2xl p-6 hover:border-white/15 transition group">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-2xl">{f.icon}</span>
                  <span className={`text-[10px] px-2 py-1 rounded-full font-medium ${f.tag === "Core" ? "bg-[#e63946]/15 text-[#e63946]" : f.tag === "Pro" ? "bg-yellow-500/15 text-yellow-400" : "bg-blue-500/15 text-blue-400"}`}>{f.tag}</span>
                </div>
                <h3 className="font-semibold mb-2 text-white/90">{f.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, honest pricing</h2>
            <p className="text-white/40">Start free. Upgrade when you're ready.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "খাতা", name_en: "Free", price: "৳0", period: "forever", features: ["3 screenplays", "Bangla phonetic typing", "All 6 screenplay elements", "PDF export (watermarked)", "Cloud save"], cta: "Join Waitlist", highlight: false },
              { name: "লেখক", name_en: "Pro", price: "৳499", period: "per month", features: ["Unlimited screenplays", "PDF export (no watermark)", "Version history", "AI writing assistant", "Collaboration (coming soon)"], cta: "Join Waitlist", highlight: true },
              { name: "নির্মাতা", name_en: "Studio", price: "৳2,499", period: "per month", features: ["Everything in Pro", "10 team seats", "Script breakdown tool", "Production scheduling", "Priority support"], cta: "Join Waitlist", highlight: false },
            ].map((plan) => (
              <div key={plan.name} className={`rounded-2xl p-6 border ${plan.highlight ? "bg-[#e63946] border-[#e63946] text-white" : "bg-white/[0.03] border-white/8 text-white/80"}`}>
                <div className="mb-6">
                  <div className="text-2xl mb-1" style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}>{plan.name}</div>
                  <div className={`text-xs uppercase tracking-widest mb-4 ${plan.highlight ? "text-white/70" : "text-white/30"}`}>{plan.name_en}</div>
                  <div className="text-4xl font-bold">{plan.price}</div>
                  <div className={`text-sm ${plan.highlight ? "text-white/70" : "text-white/30"}`}>{plan.period}</div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className={`text-sm flex items-center gap-2 ${plan.highlight ? "text-white/90" : "text-white/50"}`}>
                      <span className={plan.highlight ? "text-white" : "text-[#e63946]"}>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <a href="#waitlist" className={`block text-center py-3 rounded-xl font-semibold text-sm transition ${plan.highlight ? "bg-white text-[#e63946] hover:bg-white/90" : "bg-white/8 text-white hover:bg-white/12 border border-white/10"}`}>
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
          <p className="text-center text-white/20 text-sm mt-8">Early waitlist members get 3 months Pro free at launch. 🎁</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently asked questions</h2>
          <div className="space-y-4">
            {[
              { q: "When does beta launch?", a: "We're targeting a beta launch in mid-2026. Everyone on the waitlist gets early access before the public launch." },
              { q: "Does it work for English-only screenplays?", a: "Yes — BangalDraft works perfectly for English, Bangla, or mixed-language screenplays. Toggle between languages anytime." },
              { q: "What is Bangla phonetic typing?", a: "You type in English phonetics (e.g. 'ami' → আমি, 'valobasha' → ভালোবাসা) and BangalDraft converts it to proper Bangla script automatically. No Bangla keyboard needed." },
              { q: "Is my data safe?", a: "Yes. Your scripts are encrypted and stored securely. We never share your work with anyone." },
              { q: "Will it work on mobile?", a: "The web app works on mobile browsers. A dedicated Android app is on our roadmap after the beta launch." },
            ].map((item) => (
              <details key={item.q} className="group bg-white/[0.03] border border-white/8 rounded-xl overflow-hidden">
                <summary className="px-6 py-4 cursor-pointer flex items-center justify-between text-white/80 hover:text-white transition text-sm font-medium">
                  {item.q}
                  <span className="text-white/30 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <div className="px-6 pb-4 text-white/40 text-sm leading-relaxed">{item.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-5xl mb-6">🎬</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to write your story?
          </h2>
          <p className="text-white/40 mb-8 text-lg" style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}>
            লেখো তোমার গল্প। আপন ভাষায়।
          </p>
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#e63946]/50 transition text-sm"
              />
              <button type="submit" className="bg-[#e63946] hover:bg-[#c1121f] text-white px-6 py-3 rounded-xl font-semibold text-sm transition">
                Join Waitlist →
              </button>
            </form>
          ) : (
            <div className="bg-white/5 border border-[#e63946]/30 rounded-xl px-6 py-4 inline-block">
              <p className="text-white font-semibold">You're on the list! We'll be in touch. 🎬</p>
            </div>
          )}
          <p className="text-white/20 text-xs mt-4">Early members get 3 months Pro free · {count} writers waiting</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#e63946] rounded flex items-center justify-center text-xs font-bold">ব</div>
            <span className="text-white/60 text-sm">BangalDraft</span>
          </div>
          <p className="text-white/20 text-xs">© 2026 BangalDraft · bangladraft.com · Made in Bangladesh 🇧🇩</p>
          <div className="flex gap-6 text-white/30 text-xs">
            <a href="#" className="hover:text-white/60 transition">Privacy</a>
            <a href="#" className="hover:text-white/60 transition">Terms</a>
            <a href="mailto:hello@bangladraft.com" className="hover:text-white/60 transition">Contact</a>
          </div>
        </div>
      </footer>

    </main>
  );
}
