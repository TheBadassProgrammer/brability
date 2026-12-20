export default function WeAre() {
  return (
    <>
      {/* =========================================================
             3. "WE ARE" STUDIO STATEMENT + AUTO-SCROLLING REVIEWS TICKER
             ========================================================= */}
        <section className="w-full bg-[#1C1D20] pt-10 sm:pt-10 lg:pt-6 pb-12 sm:pb-16 px-4 sm:px-8 lg:px-[5.5vw]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-8">
              <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/45 mb-6">
                WE ARE
              </div>
              <h2 className="text-[clamp(3rem,5.2vw,102px)] font-medium tracking-[-0.045em] leading-[1.06] text-[#F0EFEC] mb-7">
                The visibility house<br></br>
                and AI product studio<br></br>
                for brands that refuse<br></br>
                to blend in
              </h2>
              <div className="space-y-5 text-[clamp(0.75rem,0.83vw,1rem)] leading-[1.5] text-white/65">
                <p>
                  Brability is built for brands with no interest in being second choice. Operating as both a service partner and a product builder, we bring technology, creative direction, digital and print advertising, and influencer partnerships under one roof, so everything your audience clicks, holds, or shares commands attention and drives demand.
                </p>
                <p>
                  Alongside client work, our innovation division engineers proprietary AI tools designed to compound your reach long after a campaign ends. Editorial photography and live events follow next, taking your brand from the screen straight into the room.
                </p>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="lg:max-w-[30vw] xl:max-w-[23vw] ml-auto flex items-center justify-between pb-4 mb-3 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="text-[clamp(1.5rem,2vw,2.4rem)] font-semibold text-white">5.0</span>
                  <span className="text-[clamp(0.65rem,0.8vw,0.9rem)] text-[#FF4522] tracking-wider">
                    ★★★★★
                  </span>
                </div>
                <div className="flex items-center gap-4 text-[clamp(0.9rem,0.95vw,1.15rem)] font-bold tracking-tight text-white/90">
                  <span>Clutch</span>
                  <span>Upwork</span>
                </div>
              </div>

              <div className="reviews-ticker-wrapper relative ml-auto lg:max-w-[30vw] xl:max-w-[23vw] lg:h-[34vw] xl:h-[28vw] overflow-hidden">
                <div className="reviews-ticker-track space-y-3">
                  {[
                    {
                      initials: 'LF',
                      gradient: 'from-emerald-500/30 to-teal-700/30',
                      name: 'Linden Felder',
                      role: 'Head of Communications & Marketing, Sentinel Earth AG',
                      quote:
                        '“The animation work stood out: it was visually strong and is a big part of what gives our site its character.”',
                      date: 'Clutch · Jan – Aug 2026',
                    },
                    {
                      initials: 'JA',
                      gradient: 'from-blue-500/30 to-indigo-700/30',
                      name: 'Johannes Artmeier',
                      role: 'CTO & Product Manager, Umami Ware GmbH',
                      quote:
                        "“We were impressed with Cosmos Studio's focus on delivering impactful product solutions that significantly enhanced our UX.”",
                      date: 'Clutch · Feb 2019 – Sep 2024',
                    },
                    {
                      initials: 'VM',
                      gradient: 'from-amber-500/30 to-orange-700/30',
                      name: 'Vittorio Machet',
                      role: 'Growth Specialist, Casavo',
                      quote:
                        '“The redesigned website gives Casavo a significantly stronger digital presence.”',
                      date: 'Clutch · Mar – May 2026',
                    },
                    {
                      initials: 'SH',
                      gradient: 'from-rose-500/30 to-pink-700/30',
                      name: 'Scott Hasbrouck',
                      role: 'CTO & Founder, SerenX',
                      quote:
                        '“Over my 27 year career, they are the best website agency I have ever worked with.”',
                      date: 'Clutch · May 2026 – ongoing',
                    },
                    {
                      initials: 'LA',
                      gradient: 'from-purple-500/30 to-violet-700/30',
                      name: 'Lian Amber',
                      role: 'CEO, Freq',
                      quote:
                        '“Their attention to detail and ability to keep everything consistent made the whole experience feel very professional and smooth.”',
                      date: 'Clutch · Jul 2025 – ongoing',
                    },
                    {
                      initials: 'LF',
                      gradient: 'from-emerald-500/30 to-teal-700/30',
                      name: 'Linden Felder',
                      role: 'Head of Communications & Marketing, Sentinel Earth AG',
                      quote:
                        '“The animation work stood out: it was visually strong and is a big part of what gives our site its character.”',
                      date: 'Clutch · Jan – Aug 2026',
                    },
                    {
                      initials: 'JA',
                      gradient: 'from-blue-500/30 to-indigo-700/30',
                      name: 'Johannes Artmeier',
                      role: 'CTO & Product Manager, Umami Ware GmbH',
                      quote:
                        "“We were impressed with Cosmos Studio's focus on delivering impactful product solutions that significantly enhanced our UX.”",
                      date: 'Clutch · Feb 2019 – Sep 2024',
                    },
                  ].map((rev, i) => (
                    <div
                      key={`${rev.initials}-${i}`}
                      className="flex items-center gap-3"
                    >
                      <div
                        className={`w-8 h-8 xl:w-[2vw] xl:h-[2vw] rounded-full bg-gradient-to-br ${rev.gradient} border border-white/15 flex items-center justify-center text-xs font-semibold shrink-0`}
                      >
                        {rev.initials}
                      </div>
                      <div className="min-w-0 flex-1 bg-[#27282B] rounded-[18px] px-3 py-2 xl:px-[0.65vw] xl:py-[0.45vw]">
                        <div className="mb-1.5">
                          <div className="text-[clamp(0.7rem,0.78vw,0.95rem)] font-semibold text-white">
                            {rev.name}
                          </div>
                          <div className="text-[clamp(0.58rem,0.65vw,0.8rem)] text-white/45 truncate">
                            {rev.role}
                          </div>
                        </div>
                        <p className="text-[clamp(0.68rem,0.78vw,0.95rem)] text-white/85 leading-[1.4] mb-1.5 line-clamp-2">
                          {rev.quote}
                        </p>
                        <div className="text-[clamp(0.55rem,0.58vw,0.7rem)] text-white/40 text-right">
                          {rev.date}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#1C1D20] to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1C1D20] to-transparent" />
              </div>

              <div className="lg:max-w-[30vw] xl:max-w-[23vw] ml-auto mt-4 flex justify-end">
                <a
                  href="#references-section"
                  className="inline-flex items-center gap-2 py-2 text-xs font-medium text-white hover:text-white/70 transition-colors"
                >
                  <span>Show all reviews</span>
                  <span>↓</span>
                </a>
              </div>
            </div>
          </div>
        </section>
    </>
  );
}
