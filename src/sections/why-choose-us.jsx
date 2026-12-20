import { useContext } from 'react';
import AppContext from '../AppContext.jsx';

export default function WhyChooseUs() {
  const {
    selectedCalDay,
    setSelectedCalDay,
    CALENDAR_SCHEDULES,
    showToast,
    openBookingModal,
  } = useContext(AppContext);
  return (
    <>
      {/* =========================================================
             10. "WHY CHOOSE US" BENTO SHOWCASE
             ========================================================= */}
        <section className="py-16 sm:py-24 px-4 sm:px-8 max-w-[1440px] mx-auto border-t border-white/[0.06]">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/45 mb-3">
              WHY CHOOSE US
            </div>
            <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.02em] leading-[1.1] text-white mb-4">
              A UI/UX design studio that designs and builds your product
            </h2>
            <p className="text-sm sm:text-base text-white/55 mb-7">
              Senior designers who also write front-end code, weekly reviews, and one point of contact from the first call to launch.
            </p>
            <button
              type="button"
              onClick={() => openBookingModal('Product Strategy Call')}
              className="bg-white hover:bg-neutral-200 text-black font-semibold text-sm px-6 py-3 rounded-full transition-all"
            >
              Book a Call
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Card: Interactive Weekly Syncs Calendar */}
            <div className="lg:col-span-6 rounded-[28px] overflow-hidden border border-white/10 bg-gradient-to-b from-[#695240] via-[#3A2D24] to-[#141210] p-6 sm:p-8 flex flex-col justify-between">
              <div className="bg-[#181513]/80 backdrop-blur-xl border border-white/15 rounded-2xl p-5 shadow-2xl max-w-md mx-auto w-full">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-white/70">
                    NEXT CALLS
                  </span>
                  <div className="flex items-center gap-2 text-xs text-white/60">
                    <button
                      type="button"
                      onClick={() => showToast('Viewing current sprint calendar')}
                      className="hover:text-white"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        showToast('Viewing upcoming sprint calendar')
                      }
                      className="hover:text-white"
                    >
                      ›
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-7 text-center text-[11px] text-white/45 mb-2">
                  <span>Mo</span>
                  <span>Tu</span>
                  <span>We</span>
                  <span>Th</span>
                  <span>Fr</span>
                  <span>Sa</span>
                  <span>Su</span>
                </div>

                <div className="grid grid-cols-7 gap-1.5 text-center text-xs">
                  {[1, 2].map((d) => (
                    <span key={d} className="py-1.5 text-white/25">
                      {d}
                    </span>
                  ))}
                  {[3, 4, 5, 6, 7, 8, 9, 10, 11].map((d) => (
                    <span key={d} className="py-1.5 text-white/60">
                      {d}
                    </span>
                  ))}
                  {[12, 13, 14, 15, 16, 17, 18].map((day) => {
                    const isSelected = selectedCalDay === day;
                    const isHighlight = day === 16 && !isSelected;
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => setSelectedCalDay(day)}
                        className={`py-1.5 rounded-lg transition-colors ${
                          isSelected
                            ? 'bg-white text-black font-bold shadow'
                            : isHighlight
                            ? 'bg-[#FF4522]/25 border border-[#FF4522]/50 text-white font-semibold'
                            : 'hover:bg-white/10 text-white/80'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                  {Array.from({ length: 13 }, (_, idx) => idx + 19).map((d) => (
                    <span key={d} className="py-1.5 text-white/60">
                      {d}
                    </span>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 space-y-2.5 text-xs">
                  {(
                    CALENDAR_SCHEDULES[selectedCalDay] || CALENDAR_SCHEDULES[14]
                  ).map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="text-white/50 font-mono text-[10px] shrink-0">
                        {item.time}
                      </span>
                      <span className="text-white/90 text-right">
                        {item.prefix}
                        {item.strong && (
                          <strong className="text-white">{item.strong}</strong>
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-xl font-medium text-white">Weekly syncs</h3>
                <p className="text-xs sm:text-sm text-white/65 mt-1.5">
                  Every week, we align on priorities, review progress, and keep strategy sharp.
                </p>
              </div>
            </div>

            {/* Right Column: Real-Time Collaboration + 60+ Awards Sculpture */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="bg-[#161616] border border-white/[0.08] rounded-[28px] p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div className="text-center text-[10px] font-mono tracking-[0.16em] uppercase text-white/45 mb-6">
                  REAL-TIME COLLABORATION
                </div>
                <div className="space-y-3 max-w-md mx-auto w-full my-auto">
                  <div className="flex items-end gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center text-[10px] font-bold shrink-0">
                      CL
                    </div>
                    <div className="bg-[#242424] border border-white/10 rounded-2xl rounded-bl-sm px-4 py-2.5 text-sm text-white">
                      Hey!
                    </div>
                  </div>
                  <div className="flex items-end gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center text-[10px] font-bold shrink-0">
                      CL
                    </div>
                    <div className="bg-[#242424] border border-white/10 rounded-2xl rounded-bl-sm px-4 py-3 text-sm text-white/90 leading-relaxed">
                      We need a mobile app for clinicians. Very data heavy
                    </div>
                  </div>
                  <div className="flex items-end justify-end gap-2.5">
                    <div className="bg-white text-black rounded-2xl rounded-br-sm px-4 py-2.5 text-sm font-medium">
                      On it — shipping interactive prototype by Friday.
                    </div>
                    <div className="w-7 h-7 rounded-full bg-[#FF4522] flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                      CS
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#161616] border border-white/[0.08] rounded-[28px] p-6 sm:p-8 flex items-center justify-between gap-6 overflow-hidden">
                <div>
                  <div className="text-3xl sm:text-4xl font-semibold text-white">
                    60+
                  </div>
                  <div className="text-sm text-white/60 mt-1">
                    International
                    <br />
                    Design Awards
                  </div>
                </div>
                <svg
                  viewBox="0 0 220 140"
                  className="w-44 sm:w-52 h-auto shrink-0"
                >
                  <defs>
                    <linearGradient
                      id="crimsonMetal"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#FF7A59" />
                      <stop offset="45%" stopColor="#D9230F" />
                      <stop offset="100%" stopColor="#4A0703" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="110"
                    cy="70"
                    r="46"
                    fill="none"
                    stroke="url(#crimsonMetal)"
                    strokeWidth="24"
                  />
                  <ellipse
                    cx="110"
                    cy="70"
                    rx="64"
                    ry="26"
                    transform="rotate(-25 110 70)"
                    fill="none"
                    stroke="url(#crimsonMetal)"
                    strokeWidth="18"
                  />
                  <ellipse
                    cx="110"
                    cy="70"
                    rx="64"
                    ry="26"
                    transform="rotate(25 110 70)"
                    fill="none"
                    stroke="#FF9980"
                    strokeWidth="2"
                    strokeOpacity="0.45"
                  />
                </svg>
              </div>
            </div>
          </div>
        </section>
    </>
  );
}
