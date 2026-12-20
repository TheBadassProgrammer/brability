import { useContext } from 'react';
import AppContext from '../AppContext.jsx';
import mobashrinImage from '../assets/mobashrin.png';

export default function FromTheFounder() {
  const { copyEmailAddress, openBookingModal } = useContext(AppContext);

  return (
    <section className="flex min-h-screen w-full items-center bg-[#1c1d20] px-4 py-12 sm:px-8 sm:py-16">
      <div className="relative isolate mx-auto max-w-[1280px] overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#26282b]/95 p-3 shadow-[0_32px_100px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:p-4 lg:p-3">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-48 h-[820px] w-[1000px] opacity-75"
          style={{
            background:
              'radial-gradient(ellipse at 80% 18%, rgba(150, 112, 145, 0.2) 0%, rgba(114, 111, 151, 0.16) 34%, transparent 72%), radial-gradient(ellipse at 62% 58%, rgba(91, 126, 145, 0.12) 0%, transparent 68%), radial-gradient(ellipse at 98% 42%, rgba(148, 112, 132, 0.14) 0%, transparent 64%)',
            filter: 'blur(64px)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.035] via-transparent to-white/[0.015]"
        />

        <div className="relative z-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="relative h-[420px] overflow-hidden rounded-[20px] border border-white/10 bg-[#211f20] sm:h-[500px] lg:h-[580px]">
              <img
                src={mobashrinImage}
                alt="Mobashrin"
                className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/5" />

              <div
                style={{ left: 12, right: 12, bottom: 12, top: 'auto' }}
                className="absolute flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/65 p-3 backdrop-blur-xl sm:p-4"
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-white">
                    Mobashrin
                  </div>
                  <div className="mt-0.5 text-[11px] text-white/65">
                    Founder &amp; CEO, Cosmos Studio
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-xs font-semibold text-white transition-colors hover:bg-white/15"
                  >
                    in
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-sm text-white transition-colors hover:bg-white/15"
                  >
                    ◎
                  </a>
                  <button
                    type="button"
                    onClick={copyEmailAddress}
                    aria-label="Copy Email"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-sm text-white transition-colors hover:bg-white/15"
                  >
                    ✉
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center py-5 sm:px-4 sm:py-8 lg:col-span-7 lg:px-6 lg:py-8">
            <div className="mb-5 text-[11px] font-medium tracking-[0.14em] text-white/55">
              FROM THE FOUNDER
            </div>
            <h2 className="max-w-[600px] text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-white sm:text-5xl lg:text-[42px]">
              Human craft, amplified by
              <br className="hidden sm:block" />
              AI
            </h2>
            <blockquote className="mt-5 max-w-[560px] text-base leading-[1.6] text-white/75">
              “Our philosophy combines wabi-sabi with the newest AI tools.
              Wabi-sabi reminds us that real beauty is honest, simple, and made
              by people who care about every detail. AI gives us speed and
              power: more ideas explored, prototypes in code within days, and
              less routine work for the team. Together, they let us create
              digital products that are beautiful, functional, and built for
              real people – faster than a traditional studio could.”
            </blockquote>

            <div className="mt-7">
              <div className="book-call-aurora inline-flex">
                <button
                  type="button"
                  onClick={() =>
                    openBookingModal('Discovery Call with Mobashrin')
                  }
                  className="book-call-aurora-inner px-6 py-3 text-xs font-medium text-white"
                >
                  Book a Discovery Call
                </button>
              </div>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-8">
              <div>
                <div className="text-sm font-medium text-white">
                  Human expertise
                </div>
                <div className="mt-1.5 text-xs leading-relaxed text-white/55">
                  12 years in UI/UX, Awwwards jury member
                </div>
              </div>
              <div>
                <div className="text-sm font-medium text-white">
                  AI-powered workflow
                </div>
                <div className="mt-1.5 text-xs leading-relaxed text-white/55">
                  Faster research and prototypes in code
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
