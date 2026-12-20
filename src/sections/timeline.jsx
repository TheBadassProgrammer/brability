import { useContext } from 'react';
import AppContext from '../AppContext.jsx';

export default function Timeline() {
  const {
    currentTrack,
    activeRoadmapTrack,
    handleRoadmapTrackChange,
    activePhaseIndex,
    setActivePhaseIndex,
    currentPhase,
  } = useContext(AppContext);
  return (
    <>
      {/* =========================================================
             11. INTERACTIVE "TIMELINE & PROCESS" GANTT ROADMAP
             ========================================================= */}
        <section className="py-16 sm:py-24 px-4 sm:px-8 max-w-[1440px] mx-auto border-t border-white/[0.06]">
          <div className="bg-[#141414] border border-white/[0.08] rounded-[28px] p-6 sm:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
              <div>
                <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-white">
                  Timeline &amp; Process
                </h2>
                <p className="text-xs sm:text-sm text-white/55 mt-2">
                  No static mockups. You see a working frontend from week 1 – our engineers finish the backend.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2.5 bg-white/[0.04] border border-white/10 rounded-full px-3.5 py-2">
                  <div className="flex -space-x-2">
                    <span className="w-6 h-6 rounded-full bg-amber-500/40 border border-black flex items-center justify-center text-[9px] font-bold">
                      IK
                    </span>
                    <span className="w-6 h-6 rounded-full bg-sky-500/40 border border-black flex items-center justify-center text-[9px] font-bold">
                      AS
                    </span>
                  </div>
                  <div className="text-[11px] leading-tight">
                    <div className="text-white/45">Your contacts</div>
                    <div className="text-white font-medium">
                      design &amp; engineering team
                    </div>
                  </div>
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-full px-4 py-2 text-[11px] leading-tight">
                  <div className="text-white/45 uppercase font-mono text-[9px]">
                    PROJECT TIME
                  </div>
                  <div className="text-white font-semibold">
                    {currentTrack.duration}
                  </div>
                </div>
              </div>
            </div>

            <div className="py-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { key: 'product', label: 'UI/UX & Product Design' },
                  { key: 'website', label: 'Website Design & Development' },
                  { key: 'brand', label: 'Brand Identity' },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => handleRoadmapTrackChange(tab.key)}
                    className={`px-4 py-2 rounded-full text-xs transition-all ${
                      activeRoadmapTrack === tab.key
                        ? 'bg-white text-black font-semibold'
                        : 'bg-[#1E1E1E] text-white/70 hover:text-white font-medium border border-white/10'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-white/50">
                <span className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white">
                  Mobile apps
                </span>
                <span className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
                  SaaS &amp; CRM
                </span>
                <span className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
                  Web portals
                </span>
                <span className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
                  Defense
                </span>
              </div>
            </div>

            <div className="overflow-x-auto pb-4">
              <div className="min-w-[740px]">
                <div className="grid grid-cols-8 text-[11px] font-mono text-white/40 pb-3 border-b border-white/[0.06]">
                  {['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'].map((w) => (
                    <div key={w} className="pl-2">
                      {w}
                    </div>
                  ))}
                </div>

                <div className="py-5 space-y-2.5 relative">
                  {currentTrack.phases.map((phase, idx) => {
                    const isActive = idx === activePhaseIndex;
                    return (
                      <div key={phase.name} className="grid grid-cols-8 items-center">
                        <button
                          type="button"
                          onClick={() => setActivePhaseIndex(idx)}
                          style={{
                            gridColumn: `${phase.startCol} / span ${phase.spanCols}`,
                          }}
                          className={`text-left px-4 py-2.5 rounded-xl border transition-all flex items-center justify-between gap-2 ${
                            isActive
                              ? 'bg-[#252233] border-purple-400/70 text-white shadow-[0_0_25px_rgba(168,85,247,0.22)]'
                              : 'bg-[#1B1B1E] hover:bg-[#232327] border-white/10 text-white/80'
                          }`}
                        >
                          <span className="text-xs font-medium truncate">
                            {phase.name}
                          </span>
                          {phase.badge === 'AI-ACCELERATED' && (
                            <span className="px-1.5 py-0.5 rounded bg-purple-500/20 border border-purple-400/40 text-[9px] font-mono text-purple-200 shrink-0">
                              {phase.badge}
                            </span>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-4 bg-[#1B1B1B] border border-white/10 rounded-2xl p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <h3 className="text-lg font-semibold text-white">
                    {currentPhase.name}
                  </h3>
                  <span className="px-2 py-0.5 rounded bg-white/10 text-[10px] font-mono uppercase tracking-wider text-white/80">
                    {currentPhase.badge}
                  </span>
                  <span className="text-[11px] font-mono text-white/45">
                    {currentPhase.weeks}
                  </span>
                </div>
                <p className="text-sm text-white/65 leading-relaxed">
                  {currentPhase.desc}
                </p>
                <div className="text-[11px] text-white/40 mt-3">
                  {currentPhase.owner}
                </div>
              </div>
              <div className="lg:col-span-5">
                <ul className="space-y-2 text-xs text-white/80">
                  {currentPhase.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2">
                      <span className="text-white/40">•</span> {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <div className="text-[10px] font-mono text-white/40 mb-2">01</div>
                <h4 className="text-base font-semibold text-white mb-2">
                  UI/UX engineers
                </h4>
                <p className="text-xs text-white/55 leading-relaxed">
                  At Cosmos Studio, the people who design your product also build its front end, design system, and motion in code. We can put in engineering what you approve is what ships.
                </p>
              </div>
              <div>
                <div className="text-[10px] font-mono text-white/40 mb-2">02</div>
                <h4 className="text-base font-semibold text-white mb-2">
                  Senior team only
                </h4>
                <p className="text-xs text-white/55 leading-relaxed">
                  Every designer on client work has more than 5 years of product design experience, and every screen goes through art-director review. We don't place junior designers on client projects.
                </p>
              </div>
              <div>
                <div className="text-[10px] font-mono text-white/40 mb-2">03</div>
                <h4 className="text-base font-semibold text-white mb-2">
                  Awarded and jury-led
                </h4>
                <p className="text-xs text-white/55 leading-relaxed">
                  60+ international design awards, including 18 Awwwards, 25 CSS Design Awards, three FWA of the Day wins, and a Red Dot Award. Our founder serves on the Awwwards jury.
                </p>
              </div>
              <div>
                <div className="text-[10px] font-mono text-white/40 mb-2">04</div>
                <h4 className="text-base font-semibold text-white mb-2">
                  Decisions based on your data
                </h4>
                <p className="text-xs text-white/55 leading-relaxed">
                  We start from your customers, your metrics, and how people really use the product – before proposing a solution. The Mom Test method, screens follow Nielsen Norman Group heuristics and WCAG, and after launch we track results in analytics.
                </p>
              </div>
            </div>
          </div>
        </section>
    </>
  );
}
