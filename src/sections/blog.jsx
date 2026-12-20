import { useContext } from 'react';
import AppContext from '../AppContext.jsx';

export default function Blog() {
  const {
    visibleBlogPosts,
    setDetailModal,
    setShowExtraBlogs,
    showExtraBlogs,
  } = useContext(AppContext);
  return (
    <>
      {/* =========================================================
             12. "BLOG" — INSIGHTS ON AI, PRODUCT DESIGN AND DEFENSE TECH
             ========================================================= */}
        <section
          id="blog-section"
          className="py-16 sm:py-24 px-4 sm:px-8 max-w-[1440px] mx-auto border-t border-white/[0.06]"
        >
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/45 mb-3">
              BLOG
            </div>
            <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.02em] leading-[1.1] text-white">
              Insights on AI, product design and defense tech
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleBlogPosts.map((post, idx) => (
              <article
                key={post.title}
                onClick={() =>
                  setDetailModal({ open: true, type: 'blog', payload: idx })
                }
                className="cursor-pointer group flex flex-col"
              >
                <div className="h-56 rounded-[22px] bg-[#161616] border border-white/10 p-5 flex flex-col justify-between overflow-hidden relative group-hover:border-white/25 transition-all">
                  {idx === 0 && (
                    <>
                      <div className="flex items-center justify-between text-[10px] font-mono text-white/45">
                        <span>AI UX DESIGN</span>
                        <span>AGENTIC WORKFLOW</span>
                      </div>
                      <div className="grid grid-cols-12 gap-3 items-center my-auto">
                        <div className="col-span-6">
                          <div className="text-base font-bold text-white leading-tight">
                            Agentic UX in a B2B SaaS
                          </div>
                          <div className="text-[10px] text-white/50 mt-1">
                            How to add AI features, what it costs and when it has ROI.
                          </div>
                        </div>
                        <div className="col-span-6 bg-[#222224] border border-white/10 rounded-xl p-2.5 text-[9px] space-y-1.5">
                          <div className="text-emerald-400 font-semibold">
                            ● Deal Agent Active
                          </div>
                          <div className="text-white/75">
                            Found 4 deals with no reply in 18 days
                          </div>
                          <div className="px-2 py-1 rounded bg-white text-black font-semibold text-center">
                            Approve Draft
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  {idx === 1 && (
                    <>
                      <div className="flex items-center justify-between text-[10px] font-mono text-white/45">
                        <span>RECOGNITION</span>
                        <span>TOP 0.2% GLOBAL</span>
                      </div>
                      <div className="flex items-center justify-between gap-4 my-auto">
                        <div>
                          <div className="text-xl font-bold text-white leading-tight">
                            Clutch 1000,
                            <br />
                            2026
                          </div>
                        </div>
                        <div className="w-24 h-24 rounded-2xl bg-[#0D1117] border border-sky-400/30 flex flex-col items-center justify-center text-center p-2">
                          <span className="text-xs font-bold text-white">
                            Clutch
                          </span>
                          <span className="text-lg font-black text-sky-400 leading-none mt-0.5">
                            1000
                          </span>
                          <span className="text-[8px] font-mono text-white/50 mt-1">
                            2026
                          </span>
                        </div>
                      </div>
                    </>
                  )}
                  {idx === 2 && (
                    <>
                      <div className="flex items-center justify-between text-[10px] font-mono text-white/45">
                        <span>GUIDES</span>
                        <span>2027 BENCHMARK</span>
                      </div>
                      <div className="grid grid-cols-12 gap-3 items-center my-auto">
                        <div className="col-span-6">
                          <div className="text-base font-bold text-white leading-tight">
                            Design agency vs freelancer
                          </div>
                          <div className="text-[10px] text-white/50 mt-1">
                            What the higher price actually buys you.
                          </div>
                        </div>
                        <div className="col-span-6 bg-[#222224] border border-white/10 rounded-xl p-2.5 text-[9px] space-y-1">
                          <div className="flex justify-between text-white/70">
                            <span>Senior Team</span>
                            <span className="text-emerald-400">✓</span>
                          </div>
                          <div className="flex justify-between text-white/70">
                            <span>Code Handoff</span>
                            <span className="text-emerald-400">✓</span>
                          </div>
                          <div className="flex justify-between text-white/70">
                            <span>Backup Lead</span>
                            <span className="text-emerald-400">✓</span>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  {idx >= 3 && (
                    <>
                      <div className="flex items-center justify-between text-[10px] font-mono text-white/45">
                        <span>{post.category}</span>
                        <span>{post.readTime.toUpperCase()}</span>
                      </div>
                      <div className="my-auto">
                        <div className="text-lg font-bold text-white leading-snug">
                          {post.title}
                        </div>
                      </div>
                      <div className="text-[10px] font-mono text-[#FF4522]">
                        READ ARTICLE →
                      </div>
                    </>
                  )}
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs text-white/60">
                  <span className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center text-[9px] font-bold text-white">
                    IK
                  </span>
                  <span>{post.author}</span>
                </div>
                <h3 className="mt-2 text-lg font-medium text-white group-hover:text-[#FF4522] transition-colors">
                  {post.title}
                </h3>
                <p className="mt-2 text-xs text-white/55 line-clamp-2 leading-relaxed">
                  {post.summary}
                </p>
                <div className="mt-3 text-[11px] text-white/40">{post.date}</div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowExtraBlogs((prev) => !prev)}
              className="px-6 py-2.5 rounded-full bg-[#191919] hover:bg-[#252525] border border-white/10 text-xs font-medium text-white transition-colors"
            >
              {showExtraBlogs ? 'Show less' : 'Show more'}
            </button>
          </div>
        </section>
    </>
  );
}
