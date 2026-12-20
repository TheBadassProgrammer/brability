import { useContext } from 'react';
import AppContext from '../AppContext.jsx';

export default function ClientReferences() {
  const {
    activeRefIdx,
    CLIENT_REFERENCES,
    switchReference,
    refFading,
    currentRef,
    kpiRowRef,
    kpiValues,
  } = useContext(AppContext);
  return (
    <>
      {/* =========================================================
             6. "CLIENT REFERENCES" INTERACTIVE SLIDER + KPI METRICS
             ========================================================= */}
        <section
          id="references-section"
          className="w-full max-w-[1800px] mx-auto pt-14 sm:pt-16 lg:pt-20 pb-16 sm:pb-24 px-5 sm:px-8 lg:px-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <div className="text-xs font-medium tracking-[0.12em] uppercase text-white/50 mb-5">
                  CLIENT REFERENCES
                </div>
                <h2 className="max-w-[400px] text-4xl sm:text-5xl font-medium tracking-[-0.035em] leading-[1.06] text-white mb-7">
                  Trusted by product teams across the US and Europe
                </h2>
                <div className="flex items-center gap-3 text-white/75">
                  <span className="text-5xl font-bold tracking-[-0.05em] text-white">5.0</span>
                  <div className="text-sm leading-[1.55]">
                    <span className="text-xl font-bold tracking-[0.04em] text-[#FF4522]">★★★★★</span>{' '}
                    <span>
                      36 verified reviews on{' '}
                      <strong className="font-medium text-white underline decoration-white/30">
                        Clutch
                      </strong>{' '}
                      and{' '}
                      <strong className="font-medium text-white underline decoration-white/30">
                        Upwork
                      </strong>
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-6">
                <div className="flex items-center gap-4 mb-5">
                  <button
                    type="button"
                    onClick={() =>
                      switchReference(
                        (activeRefIdx - 1 + CLIENT_REFERENCES.length) %
                          CLIENT_REFERENCES.length
                      )
                    }
                    aria-label="Previous reference"
                    className="w-12 h-12 rounded-full bg-transparent hover:bg-white/10 border border-white/20 flex items-center justify-center text-lg text-white transition-colors"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      switchReference(
                        (activeRefIdx + 1) % CLIENT_REFERENCES.length
                      )
                    }
                    aria-label="Next reference"
                    className="w-12 h-12 rounded-full bg-white hover:bg-white/85 border border-white flex items-center justify-center text-lg text-[#141414] transition-colors"
                  >
                    →
                  </button>
                  <span className="text-[11px] font-mono text-white/55 ml-1">
                    {String(activeRefIdx + 1).padStart(2, '0')} /{' '}
                    {String(CLIENT_REFERENCES.length).padStart(2, '0')}
                  </span>
                </div>
                <a
                  href="https://clutch.co"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white/85 underline underline-offset-4 decoration-white/35 hover:text-white transition-colors"
                >
                  <span>Read all reviews on Clutch</span>
                  <span>↗</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div
                className="reference-stack group relative min-h-[520px] sm:min-h-[560px]"
              >
                <div
                  aria-hidden="true"
                  className="reference-stack-layer reference-stack-layer-back absolute inset-0 translate-x-4 translate-y-6 bg-[#1a1b1d] rounded-[5px]"
                />
                <div
                  aria-hidden="true"
                  className="reference-stack-layer reference-stack-layer-mid absolute inset-0 translate-x-2 translate-y-3 bg-[#202123] rounded-[5px]"
                />
                <div
                  style={{ opacity: refFading ? 0.35 : 1 }}
                  className="reference-stack-card relative z-10 h-full min-h-[520px] sm:min-h-[560px] bg-[#262729] rounded-[5px] px-6 py-7 sm:px-12 sm:py-10 flex flex-col justify-between transition-opacity duration-300"
                >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-black/50">
                    <div>
                      <div className="text-lg sm:text-xl font-semibold tracking-[0.025em] uppercase text-white">
                        {currentRef.company}
                      </div>
                      <div className="text-sm text-white/55 mt-1">
                        {currentRef.location}
                      </div>
                    </div>
                    <div className="text-left sm:text-right">
                      <div className="text-sm font-medium text-white/80">
                        Verified review on{' '}
                        <strong className="text-white">Clutch</strong>
                      </div>
                      <div className="text-xs text-white/50 mt-0.5">
                        {currentRef.date}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-12 gap-x-2 gap-y-1 py-5 border-b border-black/50 text-sm">
                    <div className="col-span-2 text-white/50">To</div>
                    <div className="col-span-10 text-white/85 font-medium">
                      Cosmos Studio
                    </div>
                    <div className="col-span-2 text-white/50">Project</div>
                    <div className="col-span-10 text-white/85">
                      {currentRef.project}
                    </div>
                  </div>

                  <div className="py-6 space-y-4">
                    <h3 className="text-xl sm:text-2xl font-medium text-white leading-snug">
                      {currentRef.headline}
                    </h3>
                    <div className="space-y-4 text-sm sm:text-base text-white/75 leading-[1.55]">
                      {currentRef.body.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-black/50 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FF4522]/40 to-amber-500/30 border border-white/15 flex items-center justify-center font-bold text-base text-white">
                      {currentRef.initials}
                    </div>
                    <div>
                      <div className="text-lg italic font-medium text-white">
                        {currentRef.author}
                      </div>
                      <div className="text-xs text-white/60">
                        {currentRef.role}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-transparent border border-white/40 text-xs">
                    <span className="font-medium text-white/75">Clutch</span>
                    <span className="text-white/60">|</span>
                    <span className="text-white/75">Top Rated Plus</span>
                  </div>
                </div>
              </div>
              </div>
            </div>
          </div>

          <div
            ref={kpiRowRef}
            className="mt-14 pt-8 grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-16"
          >
            <div className="text-center">
              <div className="text-7xl sm:text-8xl lg:text-9xl font-bold tracking-[-0.06em] leading-none text-white">
                {kpiValues.projects}
              </div>
              <div className="text-sm sm:text-base text-white/60 mt-3">
                Projects successfully launched for clients
              </div>
            </div>
            <div className="text-center">
              <div className="text-7xl sm:text-8xl lg:text-9xl font-bold tracking-[-0.06em] leading-none text-white">
                {kpiValues.years}
              </div>
              <div className="text-sm sm:text-base text-white/60 mt-3">
                Years in Web &amp; UX Design
              </div>
            </div>
          </div>
        </section>
    </>
  );
}
