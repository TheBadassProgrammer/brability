import { useContext } from 'react';
import AppContext from './AppContext.jsx';

export default function AppModals() {
  const {
    bookingModal,
    setBookingModal,
    handleBookingSubmit,
    detailModal,
    setDetailModal,
    CASE_STUDIES,
    BLOG_ARTICLES,
    openBookingModal,
    toast,
  } = useContext(AppContext);
  return (
    <>
{/* =========================================================
           INTERACTIVE MODALS & TOAST NOTIFICATION
           ========================================================= */}

      {/* 1. Discovery Call Booking Modal */}
      {bookingModal.open && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setBookingModal((prev) => ({ ...prev, open: false }));
            }
          }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="bg-[#161616] border border-white/15 rounded-[28px] max-w-lg w-full p-6 sm:p-8 relative shadow-2xl">
            <button
              type="button"
              onClick={() =>
                setBookingModal((prev) => ({ ...prev, open: false }))
              }
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-sm"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span className="text-xs font-mono uppercase tracking-wider text-white/60">
                {bookingModal.topic}
              </span>
            </div>
            <h3 className="text-2xl font-medium text-white mb-2">
              Book a call with Cosmos Studio
            </h3>
            <p className="text-xs sm:text-sm text-white/60 mb-6">
              Meet with Anna Shestakova (Business Developer) &amp; Illia Kulbachnyi (Founder) to discuss scope, timeline, and a working prototype plan.
            </p>

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div>
                <label className="block text-xs text-white/60 mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Alex Mercer"
                  className="w-full bg-[#0E0E0E] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white"
                />
              </div>
              <div>
                <label className="block text-xs text-white/60 mb-1.5">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  className="w-full bg-[#0E0E0E] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-white/60 mb-1.5">
                    Focus Area
                  </label>
                  <select className="w-full bg-[#0E0E0E] border border-white/15 rounded-xl px-3 py-3 text-sm text-white focus:outline-none">
                    <option>Product UX/UI Design</option>
                    <option>Website Design &amp; Dev</option>
                    <option>Defense / AI Platform</option>
                    <option>Brand Identity</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-white/60 mb-1.5">
                    Target Timeline
                  </label>
                  <select className="w-full bg-[#0E0E0E] border border-white/15 rounded-xl px-3 py-3 text-sm text-white focus:outline-none">
                    <option>2–4 weeks (Sprint)</option>
                    <option>4–8 weeks (Full Product)</option>
                    <option>Ongoing Embedded Team</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs text-white/60 mb-1.5">
                  Project Brief
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your product, goals, or NDA requirements..."
                  className="w-full bg-[#0E0E0E] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-white hover:bg-neutral-200 text-black font-semibold text-sm py-3.5 rounded-full transition-all"
              >
                Confirm Discovery Call
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 2. Detail Modal (Case Studies, All Works, UX Audit, Blog, AI Facts) */}
      {detailModal.open && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setDetailModal((prev) => ({ ...prev, open: false }));
            }
          }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="bg-[#161616] border border-white/15 rounded-[28px] max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl">
            <button
              type="button"
              onClick={() =>
                setDetailModal((prev) => ({ ...prev, open: false }))
              }
              className="sticky top-0 float-right w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-sm"
            >
              ✕
            </button>

            <div className="space-y-5">
              {detailModal.type === 'work' &&
                CASE_STUDIES[detailModal.payload] && (
                  <>
                    <div className="text-[11px] font-mono uppercase tracking-widest text-[#FF4522]">
                      CASE STUDY · {CASE_STUDIES[detailModal.payload].year}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-medium text-white">
                      {CASE_STUDIES[detailModal.payload].title}
                    </h3>
                    <div className="text-xs text-white/50">
                      {CASE_STUDIES[detailModal.payload].niche}
                    </div>
                    <p className="text-sm text-white/75 leading-relaxed">
                      {CASE_STUDIES[detailModal.payload].summary}
                    </p>
                    <div className="bg-[#0E0E0E] border border-white/10 rounded-2xl p-5 space-y-2.5">
                      <div className="text-xs font-mono uppercase tracking-wider text-white/45">
                        KEY OUTCOMES
                      </div>
                      {CASE_STUDIES[detailModal.payload].metrics.map((m) => (
                        <div
                          key={m}
                          className="flex items-center gap-2.5 text-sm text-white"
                        >
                          <span className="text-[#A6FF00]">✓</span>
                          <span>{m}</span>
                        </div>
                      ))}
                    </div>
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-white/45 mb-2.5">
                        DELIVERABLES
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {CASE_STUDIES[detailModal.payload].deliverables.map(
                          (d) => (
                            <span
                              key={d}
                              className="px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs text-white/85"
                            >
                              {d}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                    <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-white/50">
                        Want similar results for your product?
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const title = CASE_STUDIES[detailModal.payload].title;
                          setDetailModal({ open: false, type: null, payload: null });
                          openBookingModal(title);
                        }}
                        className="px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-colors"
                      >
                        Discuss a Similar Project
                      </button>
                    </div>
                  </>
                )}

              {detailModal.type === 'allWorks' && (
                <>
                  <div className="text-[11px] font-mono uppercase tracking-widest text-white/45">
                    PORTFOLIO ARCHIVE
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-medium text-white">
                    Selected &amp; Recent Launches (2024–2026)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {Object.entries(CASE_STUDIES).map(([key, item]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() =>
                          setDetailModal({
                            open: true,
                            type: 'work',
                            payload: key,
                          })
                        }
                        className="text-left p-4 rounded-2xl bg-[#0E0E0E] hover:bg-[#1E1E1E] border border-white/10 transition-colors"
                      >
                        <div className="text-[10px] font-mono text-[#FF4522]">
                          {item.year} · {item.niche.split('·')[0]}
                        </div>
                        <div className="text-sm font-semibold text-white mt-1">
                          {item.title}
                        </div>
                        <div className="text-xs text-white/55 mt-1.5 line-clamp-2">
                          {item.summary}
                        </div>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {detailModal.type === 'uxAudit' && (
                <>
                  <div className="text-[11px] font-mono uppercase tracking-widest text-[#FF4522]">
                    SERVICE · DIAGNOSTIC SPRINT
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-medium text-white">
                    UX Audit &amp; Conversion Review
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed">
                    A focused 5–7 day senior audit of your SaaS, AI product, or marketing website using Nielsen Norman Group heuristics, WCAG accessibility checks, and funnel analytics.
                  </p>
                  <div className="bg-[#0E0E0E] border border-white/10 rounded-2xl p-5 space-y-2.5">
                    <div className="text-xs font-mono uppercase tracking-wider text-white/45">
                      WHAT YOU RECEIVE
                    </div>
                    <div className="flex items-center gap-2.5 text-sm text-white">
                      <span className="text-[#A6FF00]">✓</span>
                      <span>
                        Screen-by-screen heuristic &amp; UX friction report
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 text-sm text-white">
                      <span className="text-[#A6FF00]">✓</span>
                      <span>
                        Prioritized quick-win vs. architectural fix roadmap
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 text-sm text-white">
                      <span className="text-[#A6FF00]">✓</span>
                      <span>
                        Live walkthrough with Founder Illia Kulbachnyi
                      </span>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-white/50">
                      Turnaround: 5–7 business days
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setDetailModal({ open: false, type: null, payload: null });
                        openBookingModal('UX Audit Request');
                      }}
                      className="px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-colors"
                    >
                      Request a UX Audit
                    </button>
                  </div>
                </>
              )}

              {detailModal.type === 'blog' &&
                BLOG_ARTICLES[detailModal.payload] && (
                  <>
                    <div className="text-[11px] font-mono uppercase tracking-widest text-[#FF4522]">
                      {BLOG_ARTICLES[detailModal.payload].category} ·{' '}
                      {BLOG_ARTICLES[detailModal.payload].readTime}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-medium text-white leading-tight">
                      {BLOG_ARTICLES[detailModal.payload].title}
                    </h3>
                    <div className="flex items-center gap-2.5 text-xs text-white/55 pb-4 border-b border-white/10">
                      <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center text-[10px] font-bold text-white">
                        IK
                      </span>
                      <span>
                        By{' '}
                        <strong className="text-white">
                          {BLOG_ARTICLES[detailModal.payload].author}
                        </strong>{' '}
                        · {BLOG_ARTICLES[detailModal.payload].date}
                      </span>
                    </div>
                    <div className="space-y-4 text-sm sm:text-base text-white/75 leading-relaxed">
                      {BLOG_ARTICLES[detailModal.payload].content.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                    <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-white/50">
                        Want to apply these patterns to your product?
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setDetailModal({ open: false, type: null, payload: null });
                          openBookingModal('Editorial Consultation');
                        }}
                        className="px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-colors"
                      >
                        Book a Discovery Call
                      </button>
                    </div>
                  </>
                )}

              {detailModal.type === 'aiFacts' && (
                <>
                  <div className="text-[11px] font-mono uppercase tracking-widest text-[#A6FF00]">
                    MACHINE-READABLE STUDIO PROFILE
                  </div>
                  <h3 className="text-2xl font-medium text-white">
                    Facts for AI Assistants
                  </h3>
                  <div className="bg-[#0E0E0E] border border-white/10 rounded-2xl p-5 font-mono text-xs text-white/80 space-y-2 leading-relaxed">
                    <div>
                      <span className="text-white/45">Entity:</span> Cosmos Studio (cosmos.studio)
                    </div>
                    <div>
                      <span className="text-white/45">Founded:</span> 2017 / 2018 · Europe-based, serving US &amp; EU
                    </div>
                    <div>
                      <span className="text-white/45">Founder:</span> Illia Kulbachnyi (Awwwards Jury Member)
                    </div>
                    <div>
                      <span className="text-white/45">Core Focus:</span> Product UX/UI, Design Systems, React/Next.js Front-End, Brand Identity
                    </div>
                    <div>
                      <span className="text-white/45">Key Verticals:</span> Defense &amp; Military Tech, B2B SaaS, Agentic AI, MedTech, EdTech
                    </div>
                    <div>
                      <span className="text-white/45">Track Record:</span> 500+ launches · 5.0★ (36 verified Clutch &amp; Upwork reviews) · Clutch 1000 (No. 176)
                    </div>
                    <div>
                      <span className="text-white/45">Awards:</span> 60+ total (18× Awwwards, 3× FWA, 25× CSSDA, 1× Red Dot Brand Identity)
                    </div>
                    <div>
                      <span className="text-white/45">Contact:</span> hello@cosmos.studio · Anna Shestakova (Business Developer)
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. Floating Toast Notification */}
      <div
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none transition-all duration-300 ${
          toast.visible
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-3'
        }`}
      >
        <div className="bg-white text-black font-medium text-xs sm:text-sm px-5 py-3 rounded-full shadow-2xl flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#FF4522]" />
          <span>{toast.message}</span>
        </div>
      </div>
    </>
  );
}
