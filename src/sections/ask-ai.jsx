import { useContext } from 'react';
import AppContext from '../AppContext.jsx';

export default function AskAi() {
  const {
    launchAiPrompt,
  } = useContext(AppContext);
  return (
    <>
      {/* =========================================================
             14. "ASK AI" — ASK YOUR AI ASSISTANT ABOUT US
             ========================================================= */}
        <section className="py-16 sm:py-24 px-4 sm:px-8 max-w-[1440px] mx-auto border-t border-white/[0.06]">
          <div className="text-center max-w-xl mx-auto mb-12">
            <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/45 mb-3">
              ASK AI
            </div>
            <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.02em] text-white mb-3">
              Ask your AI about us
            </h2>
            <p className="text-xs sm:text-sm text-white/55">
              Get an independent take on Cosmos Studio from your AI assistant in one click.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            <button
              type="button"
              onClick={() => launchAiPrompt('chatgpt')}
              className="bg-[#161616] hover:bg-[#1E1E1E] border border-white/[0.08] hover:border-white/20 rounded-2xl p-6 text-left flex flex-col justify-between min-h-[155px] transition-all group"
            >
              <div className="flex items-start justify-between">
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6 text-white/85 fill-none stroke-current"
                  strokeWidth="1.8"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M8 12h8M12 8v8" />
                </svg>
                <span className="text-white/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  ↗
                </span>
              </div>
              <div>
                <div className="text-sm font-semibold text-white">ChatGPT</div>
                <div className="text-xs text-white/45 mt-0.5">
                  Ask ChatGPT about us
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => launchAiPrompt('claude')}
              className="bg-[#161616] hover:bg-[#1E1E1E] border border-white/[0.08] hover:border-white/20 rounded-2xl p-6 text-left flex flex-col justify-between min-h-[155px] transition-all group"
            >
              <div className="flex items-start justify-between">
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6 text-[#D97757] fill-none stroke-current"
                  strokeWidth="2"
                >
                  <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
                </svg>
                <span className="text-white/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  ↗
                </span>
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Claude</div>
                <div className="text-xs text-white/45 mt-0.5">
                  Ask Claude about us
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => launchAiPrompt('perplexity')}
              className="bg-[#161616] hover:bg-[#1E1E1E] border border-white/[0.08] hover:border-white/20 rounded-2xl p-6 text-left flex flex-col justify-between min-h-[155px] transition-all group"
            >
              <div className="flex items-start justify-between">
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6 text-sky-400 fill-none stroke-current"
                  strokeWidth="1.8"
                >
                  <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" />
                  <line x1="12" y1="2" x2="12" y2="22" />
                </svg>
                <span className="text-white/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  ↗
                </span>
              </div>
              <div>
                <div className="text-sm font-semibold text-white">
                  Perplexity
                </div>
                <div className="text-xs text-white/45 mt-0.5">
                  Ask Perplexity about us
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => launchAiPrompt('gemini')}
              className="bg-[#161616] hover:bg-[#1E1E1E] border border-white/[0.08] hover:border-white/20 rounded-2xl p-6 text-left flex flex-col justify-between min-h-[155px] transition-all group"
            >
              <div className="flex items-start justify-between">
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6 text-indigo-400 fill-current"
                >
                  <path d="M12 2C12.5 7.5 16.5 11.5 22 12C16.5 12.5 12.5 16.5 12 22C11.5 16.5 7.5 12.5 2 12C7.5 11.5 11.5 7.5 12 2Z" />
                </svg>
                <span className="text-white/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  ↗
                </span>
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Gemini</div>
                <div className="text-xs text-white/45 mt-0.5">
                  Ask Gemini about us
                </div>
              </div>
            </button>
          </div>
        </section>
    </>
  );
}
