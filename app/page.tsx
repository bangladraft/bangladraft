export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f0d0a] text-white flex flex-col">
      {/* NAV */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-[#2e2820]">
        <div className="text-2xl font-serif">
          <span className="text-red-500">বাংগাল</span>Draft
        </div>
        <div className="flex gap-4">
          <a href="#" className="text-sm text-[#8b7355] hover:text-white transition">Login</a>
          <a href="#" className="text-sm bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition">
            Start Free
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="flex flex-col items-center justify-center flex-1 text-center px-6 py-24">
        <div className="text-sm uppercase tracking-widest text-[#b8860b] mb-6">
          বাংলাদেশের প্রথম প্রফেশনাল স্ক্রিনপ্লে রাইটিং অ্যাপ
        </div>
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
          লেখো তোমার গল্প।<br />
          <span className="text-red-500">আপন ভাষায়।</span>
        </h1>
        <p className="text-lg text-[#8b7355] max-w-xl mb-10">
          Final Draft-style screenplay formatting meets Google-level Bangla phonetic typing.
          Built for Bangladeshi and Bengali writers worldwide.
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <a href="#" className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded text-lg font-medium transition">
            শুরু করো বিনামূল্যে →
          </a>
          <a href="#" className="border border-[#2e2820] hover:border-[#8b7355] text-[#8b7355] hover:text-white px-8 py-4 rounded text-lg transition">
            Watch Demo
          </a>
        </div>
      </section>

      {/* FEATURES */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-8 py-16 border-t border-[#2e2820] max-w-5xl mx-auto w-full">
        {[
          { icon: "🎬", title: "Final Draft Formatting", desc: "Scene headings, action, dialogue, transitions — all perfectly formatted like industry standard." },
          { icon: "বা", title: "Bangla Phonetic Typing", desc: "Type in English, get Bangla. Like Google Input — but built right inside your screenplay." },
          { icon: "☁️", title: "Auto Cloud Save", desc: "Your scripts save automatically. Access from any device, never lose a word." },
        ].map((f) => (
          <div key={f.title} className="bg-[#1a1410] border border-[#2e2820] rounded-lg p-6">
            <div className="text-3xl mb-4">{f.icon}</div>
            <h3 className="text-lg font-bold mb-2">{f.title}</h3>
            <p className="text-[#8b7355] text-sm leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* FOOTER */}
      <footer className="text-center py-8 text-[#4a3f35] text-sm border-t border-[#2e2820]">
        © 2026 BangalDraft — bangladraft.com
      </footer>
    </main>
  );
}
