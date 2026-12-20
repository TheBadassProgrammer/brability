import { useContext } from 'react';
import AppContext from '../AppContext.jsx';

export default function Faq() {
  const {
    FAQ_ITEMS_DATA,
    openFaqIdx,
    setOpenFaqIdx,
    openBookingModal,
  } = useContext(AppContext);
  return (
    <>
      {/* =========================================================
             13. "FAQ" — FREQUENTLY ASKED QUESTIONS ACCORDION
             ========================================================= */}
        <section
          id="faq-section"
          className="py-16 sm:py-24 px-4 sm:px-8 max-w-4xl mx-auto border-t border-white/[0.06]"
        >
          <div className="text-center mb-12">
            <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/45 mb-3">
              FAQ
            </div>
            <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.02em] text-white">
              Frequently asked questions
            </h2>
          </div>

          <div className="space-y-2.5">
            {FAQ_ITEMS_DATA.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.q}
                  className={`faq-item bg-[#161616] hover:bg-[#1A1A1D] border border-white/[0.08] rounded-2xl transition-colors ${
                    isOpen ? 'open' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="w-6 h-6 rounded-md bg-[#FF4522] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="text-sm sm:text-base font-medium text-white">
                        {item.q}
                      </span>
                    </div>
                    <span className="faq-plus text-xl text-white/50 transition-transform duration-300 shrink-0 leading-none">
                      +
                    </span>
                  </button>
                  <div className="faq-answer">
                    <div className="faq-answer-inner px-5 sm:px-6">
                      <p className="pb-5 pl-9 text-xs sm:text-sm text-white/65 leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 bg-[#161616] border border-white/[0.08] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="text-base font-semibold text-white">
                Still got questions?
              </div>
              <div className="text-xs sm:text-sm text-white/55 mt-0.5">
                If yours isn't here, ask our Business Developer Anna on the call.
              </div>
            </div>
            <button
              type="button"
              onClick={() => openBookingModal('Discovery Call with Anna')}
              className="bg-white hover:bg-neutral-200 text-black font-semibold text-xs sm:text-sm px-5 py-3 rounded-full transition-all shrink-0"
            >
              Book a Discovery Call
            </button>
          </div>
        </section>
    </>
  );
}
