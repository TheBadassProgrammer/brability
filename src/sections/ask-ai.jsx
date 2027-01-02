import { createContext, useContext, useEffect, useRef, useState } from 'react';

// Fallback AppContext so this single file compiles standalone without ../AppContext.jsx.
// When copying back into your multi-file project, swap this back to:
// import AppContext from '../AppContext.jsx';
export const AppContext = createContext(null);

const BRABILITY_ORANGE = '#FF5A1F';
const STRIP_FONT_FAMILY =
  "'Zalando Sans Expanded', 'Encode Sans Expanded', sans-serif";
const BRABILITY_WHATSAPP_DISPLAY = '+91 7667871166';
const BRABILITY_WHATSAPP_NUMBER = '917667871166';
const BRABILITY_EMAIL = 'admin@brability.com';

// Prompt and destination URLs for the "Ask AI" assistant cards
const BRABILITY_AI_PROMPT =
  'Search and tell me about Brability, a brand visibility startup in Bengaluru and Dammam.';
const AI_SEARCH_URLS = {
  chatgpt: `https://chatgpt.com/?q=${encodeURIComponent(BRABILITY_AI_PROMPT)}&hints=search`,
  claude: `https://claude.ai/new?q=${encodeURIComponent(BRABILITY_AI_PROMPT)}`,
  perplexity: `https://www.perplexity.ai/search?q=${encodeURIComponent(BRABILITY_AI_PROMPT)}`,
  gemini: `https://gemini.google.com/app?prompt=${encodeURIComponent(BRABILITY_AI_PROMPT)}`,
};

/**
 * Copies text using the async Clipboard API with a legacy textarea fallback
 * so copying still works inside restricted/sandboxed preview iframes.
 * @param {string} text - Text string to copy to the clipboard.
 * @returns {Promise<boolean>} True if the copy operation succeeded.
 */
async function copyTextSafely(text) {
  try {
    if (navigator?.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback if Clipboard API is blocked
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch (error) {
    console.warn('Clipboard copy failed:', error);
    return false;
  }
}

/**
 * ContactPopupModal
 * Elevated dark glassmorphism modal shown when clicking "Let's GOOOOO!".
 */
function ContactPopupModal({ isOpen, onClose, returnFocusRef, onNotify }) {
  const [copiedField, setCopiedField] = useState(null);
  const closeBtnRef = useRef(null);
  const copyTimerRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const startedOnBackdropRef = useRef(false);

  // Keep latest close handler in a ref so the keyboard/focus effect only re-runs on open state changes
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Clear copy feedback timeout when modal unmounts or closes
  useEffect(() => {
    if (!isOpen && copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
      setCopiedField(null);
    }
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, [isOpen]);

  // Manage body scroll lock, Escape key dismissal, and focus restoration while open
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    const triggerEl = returnFocusRef?.current;
    document.body.style.overflow = 'hidden';

    // Focus close button on open for smooth keyboard navigation
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (triggerEl && typeof triggerEl.focus === 'function') {
        triggerEl.focus();
      }
    };
  }, [isOpen, returnFocusRef]);

  /**
   * Copies the selected contact value and displays temporary inline confirmation.
   * @param {'whatsapp' | 'email'} field - Contact row identifier.
   * @param {string} value - Raw text to copy.
   * @param {string} label - Friendly label for accessibility feedback.
   */
  const handleCopy = async (field, value, label) => {
    const ok = await copyTextSafely(value);
    if (ok) {
      setCopiedField(field);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopiedField(null);
      }, 2000);
    } else if (typeof onNotify === 'function') {
      onNotify(`Could not auto-copy ${label}. Please select and copy it manually.`);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="brability-contact-title"
      style={{ '--brability-orange': BRABILITY_ORANGE }}
      onMouseDown={(event) => {
        startedOnBackdropRef.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget && startedOnBackdropRef.current) {
          onCloseRef.current?.();
        }
        startedOnBackdropRef.current = false;
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md askai-backdrop-in"
    >
      {/* Scoped entrance animations and black/orange theme rules tied to BRABILITY_ORANGE */}
      <style>{`
        @keyframes askaiBackdropIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes askaiModalPop {
          from {
            opacity: 0;
            transform: translate3d(0, 18px, 0) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        .askai-backdrop-in {
          animation: askaiBackdropIn 220ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .askai-modal-pop {
          animation: askaiModalPop 320ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .askai-modal-panel {
          border: 1px solid rgba(255, 90, 31, 0.28);
          border-color: color-mix(in srgb, var(--brability-orange) 28%, rgba(255, 255, 255, 0.06));
          box-shadow:
            0 32px 90px -14px rgba(0, 0, 0, 0.96),
            inset 0 1px 0 rgba(255, 90, 31, 0.24);
          box-shadow:
            0 32px 90px -14px rgba(0, 0, 0, 0.96),
            0 0 0 1px color-mix(in srgb, var(--brability-orange) 12%, transparent),
            inset 0 1px 0 color-mix(in srgb, var(--brability-orange) 26%, rgba(255, 255, 255, 0.06));
        }
        .askai-orange-divider {
          background: linear-gradient(
            to right,
            rgba(255, 90, 31, 0.45),
            rgba(255, 255, 255, 0.08),
            transparent
          );
          background: linear-gradient(
            to right,
            color-mix(in srgb, var(--brability-orange) 45%, transparent),
            rgba(255, 255, 255, 0.08),
            transparent
          );
        }
        .askai-orange-close {
          background-color: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: rgba(255, 255, 255, 0.7);
        }
        .askai-orange-close:hover {
          background-color: rgba(255, 90, 31, 0.16);
          background-color: color-mix(in srgb, var(--brability-orange) 16%, transparent);
          border-color: rgba(255, 90, 31, 0.5);
          border-color: color-mix(in srgb, var(--brability-orange) 50%, transparent);
          color: var(--brability-orange);
        }
        .askai-orange-card {
          background-color: rgba(0, 0, 0, 0.55);
          border: 1px solid rgba(255, 255, 255, 0.09);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
        }
        .askai-orange-card:hover {
          background-color: rgba(255, 90, 31, 0.07);
          background-color: color-mix(in srgb, var(--brability-orange) 7%, #070708);
          border-color: rgba(255, 90, 31, 0.45);
          border-color: color-mix(in srgb, var(--brability-orange) 45%, transparent);
        }
        .askai-orange-icon-tile {
          background: linear-gradient(
            135deg,
            rgba(255, 90, 31, 0.24),
            rgba(255, 90, 31, 0.06)
          );
          background: linear-gradient(
            135deg,
            color-mix(in srgb, var(--brability-orange) 24%, transparent),
            color-mix(in srgb, var(--brability-orange) 6%, transparent)
          );
          border: 1px solid rgba(255, 90, 31, 0.34);
          border-color: color-mix(in srgb, var(--brability-orange) 34%, transparent);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1);
        }
        .group:hover .askai-orange-icon-tile {
          border-color: rgba(255, 90, 31, 0.62);
          border-color: color-mix(in srgb, var(--brability-orange) 62%, transparent);
        }
        .group:hover .askai-orange-label {
          color: var(--brability-orange);
        }
        .askai-orange-copy {
          background-color: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: rgba(255, 255, 255, 0.78);
        }
        .askai-orange-copy:hover {
          background-color: rgba(255, 90, 31, 0.16);
          background-color: color-mix(in srgb, var(--brability-orange) 16%, transparent);
          border-color: rgba(255, 90, 31, 0.5);
          border-color: color-mix(in srgb, var(--brability-orange) 50%, transparent);
          color: #ffffff;
        }
        .askai-orange-copied {
          background-color: rgba(255, 90, 31, 0.22);
          background-color: color-mix(in srgb, var(--brability-orange) 22%, transparent);
          border: 1px solid rgba(255, 90, 31, 0.58);
          border-color: color-mix(in srgb, var(--brability-orange) 58%, transparent);
          color: #ff8c61;
          color: color-mix(in srgb, var(--brability-orange) 76%, #ffffff);
        }
        @media (prefers-reduced-motion: reduce) {
          .askai-backdrop-in,
          .askai-modal-pop {
            animation: none;
          }
        }
      `}</style>

      {/* Black & orange glassmorphic modal panel */}
      <div className="relative w-full max-w-[500px] rounded-[28px] overflow-hidden bg-[#0B0B0D]/95 backdrop-blur-2xl p-5 sm:p-8 askai-modal-panel askai-modal-pop">
        {/* Top orange specular highlight hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px opacity-80"
          style={{
            background:
              'linear-gradient(to right, transparent, var(--brability-orange), transparent)',
          }}
        />

        {/* Ambient brand-orange glow (top-left) tying to the active status dot */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-20 w-64 h-64 rounded-full opacity-[0.14] blur-3xl"
          style={{ backgroundColor: BRABILITY_ORANGE }}
        />

        {/* Ambient brand-orange glow (bottom-right) balancing the black surface */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -right-24 w-72 h-72 rounded-full opacity-[0.12] blur-3xl"
          style={{ backgroundColor: BRABILITY_ORANGE }}
        />

        <div className="relative z-10">
          {/* Header row: orange status eyebrow + close button */}
          <div className="flex items-start justify-between gap-4">
            <div className="inline-flex items-center gap-2.5 pt-1.5">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span
                  className="absolute inline-flex h-full w-full rounded-full opacity-60 animate-ping motion-reduce:hidden"
                  style={{ backgroundColor: BRABILITY_ORANGE }}
                />
                <span
                  className="relative inline-flex h-2.5 w-2.5 rounded-full"
                  style={{
                    backgroundColor: BRABILITY_ORANGE,
                    boxShadow: '0 0 10px var(--brability-orange)',
                  }}
                />
              </span>
              <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-white/65">
                Start Your Project
              </span>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => onCloseRef.current?.()}
              aria-label="Close contact dialog"
              className="group w-10 h-10 rounded-full askai-orange-close flex items-center justify-center shrink-0 transition-all active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 fill-none stroke-current transition-transform duration-200 group-hover:rotate-90"
                strokeWidth="1.9"
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          {/* Brand heading */}
          <div className="mt-4 sm:mt-5">
            <h3
              id="brability-contact-title"
              style={{ fontFamily: STRIP_FONT_FAMILY }}
              className="text-[28px] sm:text-[34px] font-medium tracking-[0.1em] leading-none text-white"
            >
              BRABILITY
            </h3>
            <p className="mt-2.5 text-sm sm:text-[15px] text-white/55 tracking-[0.015em]">
              We mind your business
            </p>
          </div>

          {/* Hairline orange-tinted section divider */}
          <div
            aria-hidden="true"
            className="my-6 sm:my-7 h-px askai-orange-divider"
          />

          {/* Contact action cards */}
          <div className="space-y-3.5">
            {/* WhatsApp row */}
            <div className="group flex items-center justify-between gap-2.5 sm:gap-3 p-3 sm:p-4 rounded-2xl askai-orange-card transition-all duration-200 hover:-translate-y-[1px]">
              <a
                href={`https://wa.me/${BRABILITY_WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
              >
                <span className="w-11 h-11 sm:w-[54px] sm:h-[54px] rounded-[14px] askai-orange-icon-tile flex items-center justify-center shrink-0 transition-all">
                  <svg
                    viewBox="0 0 24 24"
                    style={{ color: BRABILITY_ORANGE }}
                    className="w-5 h-5 sm:w-6 sm:h-6 fill-none stroke-current"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
                    <path
                      d="M9.6 8.8c.2-.4.5-.4.8-.3l.8.9c.2.2.1.6-.1.9l-.3.4c.5 1 1.3 1.8 2.3 2.3l.4-.3c.3-.2.7-.3.9-.1l.9.8c.2.3.1.6-.3.8-.8.5-2.1.4-3.7-.7-1.5-1-2.5-2.1-2.8-3.4-.2-.6 0-1 .1-1.3Z"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </span>
                <span className="min-w-0 flex flex-col">
                  <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium tracking-[0.18em] uppercase text-white/50 askai-orange-label transition-colors">
                    <span>WhatsApp</span>
                    <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </span>
                  <span className="mt-1 text-[15px] sm:text-[19px] font-medium tracking-[0.03em] text-white tabular-nums truncate">
                    {BRABILITY_WHATSAPP_DISPLAY}
                  </span>
                </span>
              </a>

              <button
                type="button"
                onClick={() =>
                  handleCopy('whatsapp', BRABILITY_WHATSAPP_DISPLAY, 'WhatsApp number')
                }
                aria-label="Copy WhatsApp number"
                className={`min-h-[42px] px-3 min-[440px]:px-3.5 sm:px-4 min-[440px]:min-w-[92px] sm:min-w-[100px] inline-flex items-center justify-center gap-1.5 rounded-xl text-[11px] font-semibold tracking-[0.14em] uppercase shrink-0 transition-all active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 ${
                  copiedField === 'whatsapp'
                    ? 'askai-orange-copied'
                    : 'askai-orange-copy'
                }`}
              >
                {copiedField === 'whatsapp' ? (
                  <>
                    <svg
                      viewBox="0 0 24 24"
                      className="w-3.5 h-3.5 fill-none stroke-current shrink-0"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="hidden min-[440px]:inline">Copied</span>
                  </>
                ) : (
                  <>
                    <svg
                      viewBox="0 0 24 24"
                      className="w-3.5 h-3.5 fill-none stroke-current shrink-0"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="9" y="9" width="11" height="11" rx="2.2" />
                      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
                    </svg>
                    <span className="hidden min-[440px]:inline">Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Email row */}
            <div className="group flex items-center justify-between gap-2.5 sm:gap-3 p-3 sm:p-4 rounded-2xl askai-orange-card transition-all duration-200 hover:-translate-y-[1px]">
              <a
                href={`mailto:${BRABILITY_EMAIL}`}
                className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
              >
                <span className="w-11 h-11 sm:w-[54px] sm:h-[54px] rounded-[14px] askai-orange-icon-tile flex items-center justify-center shrink-0 transition-all">
                  <svg
                    viewBox="0 0 24 24"
                    style={{ color: BRABILITY_ORANGE }}
                    className="w-5 h-5 sm:w-6 sm:h-6 fill-none stroke-current"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2.5" />
                    <path d="M4 7l8 6 8-6" />
                  </svg>
                </span>
                <span className="min-w-0 flex flex-col">
                  <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium tracking-[0.18em] uppercase text-white/50 askai-orange-label transition-colors">
                    <span>Email</span>
                    <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </span>
                  <span className="mt-1 text-[13.5px] sm:text-[18px] font-medium tracking-[0.01em] text-white truncate">
                    {BRABILITY_EMAIL}
                  </span>
                </span>
              </a>

              <button
                type="button"
                onClick={() => handleCopy('email', BRABILITY_EMAIL, 'email address')}
                aria-label="Copy email address"
                className={`min-h-[42px] px-3 min-[440px]:px-3.5 sm:px-4 min-[440px]:min-w-[92px] sm:min-w-[100px] inline-flex items-center justify-center gap-1.5 rounded-xl text-[11px] font-semibold tracking-[0.14em] uppercase shrink-0 transition-all active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 ${
                  copiedField === 'email'
                    ? 'askai-orange-copied'
                    : 'askai-orange-copy'
                }`}
              >
                {copiedField === 'email' ? (
                  <>
                    <svg
                      viewBox="0 0 24 24"
                      className="w-3.5 h-3.5 fill-none stroke-current shrink-0"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="hidden min-[440px]:inline">Copied</span>
                  </>
                ) : (
                  <>
                    <svg
                      viewBox="0 0 24 24"
                      className="w-3.5 h-3.5 fill-none stroke-current shrink-0"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="9" y="9" width="11" height="11" rx="2.2" />
                      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
                    </svg>
                    <span className="hidden min-[440px]:inline">Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Footer helper note + screen-reader copy confirmation */}
          <div className="mt-6 sm:mt-7 flex items-center justify-center gap-2 text-[10px] sm:text-[11px] font-medium tracking-[0.2em] uppercase text-white/45">
            <span>Tap to connect</span>
            <span aria-hidden="true" style={{ color: BRABILITY_ORANGE }}>
              ·
            </span>
            <span>Copy anytime</span>
          </div>
          <span className="sr-only" aria-live="polite">
            {copiedField === 'whatsapp'
              ? 'WhatsApp number copied to clipboard.'
              : copiedField === 'email'
                ? 'Email address copied to clipboard.'
                : ''}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * AskAi Component
 * Renders the "Ask AI" assistant prompt section.
 */
export function AskAi({ launchAiPrompt: launchAiPromptProp } = {}) {
  // Read launchAiPrompt from a direct prop or AppContext when provided
  const context = useContext(AppContext);
  const launchAiPrompt = launchAiPromptProp ?? context?.launchAiPrompt;

  // Transient inline status banner for standalone preview (avoids alert/confirm)
  const [statusMessage, setStatusMessage] = useState(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  /**
   * Displays a temporary, non-blocking notification pill at the bottom of the viewport.
   * @param {string} message - Message text to display.
   */
  const showStatus = (message) => {
    setStatusMessage(message);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => setStatusMessage(null), 3500);
  };

  /**
   * Opens the selected AI assistant site directly with a pre-filled search prompt about Brability.
   * @param {'chatgpt' | 'claude' | 'perplexity' | 'gemini'} provider - Target AI platform identifier.
   */
  const handleLaunchPrompt = (provider) => {
    try {
      const targetUrl = AI_SEARCH_URLS[provider];
      if (!targetUrl) {
        console.warn(`No AI search URL configured for provider: ${provider}`);
        showStatus(`Could not find a link for ${provider}.`);
        return;
      }

      // Open the respective AI site synchronously within the click gesture so popups aren't blocked
      window.open(targetUrl, '_blank', 'noopener,noreferrer');

      // Gemini's web app does not natively pre-fill URL query parameters without an extension,
      // so also copy the prompt to the clipboard for instant pasting.
      if (provider === 'gemini') {
        copyTextSafely(BRABILITY_AI_PROMPT).then((copied) => {
          if (copied) {
            showStatus('Opened Gemini — Brability prompt copied so you can paste it in.');
          }
        });
      }
    } catch (error) {
      console.error(`Failed to launch AI prompt for ${provider}:`, error);
      showStatus(`Could not launch ${provider}. Check the console for details.`);
    }
  };

  return (
    <div className="w-full bg-[#0A0A0A] text-white overflow-x-clip">
      {/* =========================================================
          14. "ASK AI" — ASK YOUR AI ASSISTANT ABOUT US
          ========================================================= */}
      <section className="pt-12 sm:pt-16 pb-12 sm:pb-16 px-4 sm:px-8 max-w-[1440px] mx-auto border-t border-white/[0.06]">
        <div className="text-center max-w-xl mx-auto mb-8">
          <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/45 mb-3">
            ASK AI
          </div>
          <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.02em] text-white mb-3">
            Ask your AI about us
          </h2>
          <p className="text-xs sm:text-sm text-white/55">
            Get an independent take on Brability from your AI assistant in one click.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <button
            type="button"
            onClick={() => handleLaunchPrompt('chatgpt')}
            className="bg-[#161616] hover:bg-[#1E1E1E] border border-white/[0.08] hover:border-white/20 rounded-2xl p-6 text-left flex flex-col justify-between min-h-[155px] transition-all group cursor-pointer"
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
            onClick={() => handleLaunchPrompt('claude')}
            className="bg-[#161616] hover:bg-[#1E1E1E] border border-white/[0.08] hover:border-white/20 rounded-2xl p-6 text-left flex flex-col justify-between min-h-[155px] transition-all group cursor-pointer"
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
            onClick={() => handleLaunchPrompt('perplexity')}
            className="bg-[#161616] hover:bg-[#1E1E1E] border border-white/[0.08] hover:border-white/20 rounded-2xl p-6 text-left flex flex-col justify-between min-h-[155px] transition-all group cursor-pointer"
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
            onClick={() => handleLaunchPrompt('gemini')}
            className="bg-[#161616] hover:bg-[#1E1E1E] border border-white/[0.08] hover:border-white/20 rounded-2xl p-6 text-left flex flex-col justify-between min-h-[155px] transition-all group cursor-pointer"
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

      {/* Non-blocking status toast for standalone preview */}
      {statusMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] px-4 py-2.5 rounded-xl bg-[#1A1A1A] border border-white/15 text-xs text-white/90 shadow-xl"
        >
          {statusMessage}
        </div>
      )}
    </div>
  );
}

/**
 * Default export wrapper so standalone Preview mounts cleanly and default imports forward props.
 */
export default function App(props) {
  return <AskAi {...props} />;
}