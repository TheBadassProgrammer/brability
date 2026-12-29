import { createContext, useContext, useEffect, useRef, useState } from 'react';

// Fallback AppContext so this single file compiles standalone without ../AppContext.jsx.
// When copying back into your multi-file project, swap this back to:
// import AppContext from '../AppContext.jsx';
export const AppContext = createContext(null);

// Temporary stand-in orange — live CSS/hex values from brability.com couldn't be inspected.
// Replace this value with the exact orange hex shade used in your Brability brand stylesheet.
const BRABILITY_ORANGE = '#FF5A1F';

// Local asset paths — update these filenames/paths to match your public/assets folder
// (or replace with ES imports like `import tableImg from '../assets/table.png'`).
const TABLE_IMAGE_SRC = 'src/assets/table.webp';
const CHAIR_IMAGE_SRC = 'src/assets/chair.webp';
const TELEPHONE_IMAGE_SRC = 'src/assets/telephone.webp';

// Fine-tune these two alignment values if your local PNGs include extra transparent padding:
// - TELEPHONE_REST_BOTTOM_CLASS lifts/lowers the phone onto your table's surface.
// - TABLE_EDGE_OFFSET_RATIO controls how far right (as a fraction of table width) the phone lands first.
const TELEPHONE_REST_BOTTOM_CLASS = 'bottom-[79%]';
const TABLE_EDGE_OFFSET_RATIO = 0.28;

// Expanded geometric sans-serif font stack closely matching the reference photo
// (similar to Termina / Agrandir Wide). Swap this constant if you host an exact local font file.
const STRIP_FONT_FAMILY =
  "'Zalando Sans Expanded', 'Encode Sans Expanded', sans-serif";

// Brability contact details displayed inside the "Start Your Project" popup modal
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
 * Fallback inline SVG for the round wooden coffee table when the local asset isn't present (e.g. Preview).
 */
function TableFallbackSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 330 218"
      className={className}
      fill="none"
      role="img"
      aria-label="Wooden round coffee table"
    >
      <defs>
        <linearGradient id="askai-table-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D7AE8D" />
          <stop offset="55%" stopColor="#C1916D" />
          <stop offset="100%" stopColor="#A97957" />
        </linearGradient>
        <linearGradient id="askai-table-edge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A0704E" />
          <stop offset="100%" stopColor="#7C5336" />
        </linearGradient>
        <linearGradient id="askai-table-leg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B88662" />
          <stop offset="100%" stopColor="#7F5438" />
        </linearGradient>
      </defs>
      {/* Back-right leg */}
      <path d="M214 68 L236 168 L252 165 L234 65 Z" fill="#8A5E40" />
      {/* Far-left splayed leg */}
      <path d="M62 72 Q52 128 38 184 L55 186 Q72 130 88 74 Z" fill="#946648" />
      {/* Far-right curved bentwood leg */}
      <path
        d="M236 74 Q266 78 286 116 L310 202 L292 204 L268 122 Q252 94 218 88 Z"
        fill="url(#askai-table-leg)"
      />
      {/* Front-center curved bentwood leg */}
      <path
        d="M150 86 Q132 104 126 144 L112 214 L132 214 L148 140 Q158 106 184 90 Z"
        fill="url(#askai-table-leg)"
      />
      {/* Subtle underside leg bridge */}
      <path d="M98 76 L246 72 L240 84 L96 86 Z" fill="#6F492F" />
      {/* Table rim depth */}
      <ellipse cx="165" cy="48" rx="152" ry="38" fill="url(#askai-table-edge)" />
      {/* Flat tabletop surface */}
      <ellipse cx="165" cy="41" rx="152" ry="36" fill="url(#askai-table-top)" />
      {/* Subtle wood grain highlight */}
      <ellipse
        cx="165"
        cy="39"
        rx="126"
        ry="25"
        stroke="#E4C1A3"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      <path
        d="M52 42 Q160 28 278 44"
        stroke="#9A6B49"
        strokeOpacity="0.22"
        strokeWidth="1.2"
      />
    </svg>
  );
}

/**
 * Fallback inline SVG for the curved wooden armchair when the local asset isn't present (e.g. Preview).
 */
function ChairFallbackSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 260 340"
      className={className}
      fill="none"
      role="img"
      aria-label="Wooden curved armchair"
    >
      <defs>
        <linearGradient id="askai-chair-back-in" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#DEB895" />
          <stop offset="60%" stopColor="#C49771" />
          <stop offset="100%" stopColor="#9C6F4D" />
        </linearGradient>
        <linearGradient id="askai-chair-seat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E6C7AA" />
          <stop offset="100%" stopColor="#C29671" />
        </linearGradient>
        <linearGradient id="askai-chair-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C99E79" />
          <stop offset="100%" stopColor="#8F6343" />
        </linearGradient>
      </defs>
      {/* Rear-left inner leg */}
      <path d="M98 164 L112 292 L124 290 L114 162 Z" fill="#9D704E" />
      {/* Rear-right outer splayed leg */}
      <path d="M210 154 L236 334 L250 332 L226 152 Z" fill="#A67855" />
      {/* Curved backrest inner shell */}
      <path
        d="M28 84 Q126 -14 234 46 L220 120 Q128 84 42 132 Z"
        fill="url(#askai-chair-back-in)"
      />
      {/* Left armrest wing */}
      <path d="M28 84 L44 128 L108 118 L100 94 Z" fill="#BF916B" />
      {/* Right armrest wing */}
      <path d="M234 46 L218 122 L182 146 L176 112 Z" fill="#B68761" />
      {/* Seat surface */}
      <path
        d="M36 164 L172 150 L214 176 L34 188 Z"
        fill="url(#askai-chair-seat)"
      />
      {/* Under-seat front apron */}
      <path d="M34 188 L214 176 L210 190 L34 202 Z" fill="#A87A56" />
      {/* Front-left leg */}
      <path d="M28 112 L42 114 L26 336 L10 336 Z" fill="url(#askai-chair-wood)" />
      {/* Front-right leg */}
      <path d="M178 134 L194 134 L172 336 L156 336 Z" fill="url(#askai-chair-wood)" />
      {/* Subtle rim highlight on backrest */}
      <path
        d="M30 84 Q126 -12 232 46"
        stroke="#F0D4BA"
        strokeOpacity="0.6"
        strokeWidth="2"
      />
    </svg>
  );
}

/**
 * Fallback inline SVG for the vintage black rotary telephone when the local asset isn't present.
 */
function TelephoneFallbackSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 180 120"
      className={className}
      fill="none"
      role="img"
      aria-label="Vintage black rotary telephone"
    >
      <defs>
        <linearGradient id="askai-phone-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#35353B" />
          <stop offset="50%" stopColor="#17171B" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>
      </defs>
      {/* Coiled cord resting to the left */}
      <path
        d="M46 34 C34 40 36 52 44 58 C34 62 24 72 28 84 C32 94 46 92 48 80 C50 92 60 94 64 82"
        stroke="#151519"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M34 94 C18 96 14 84 22 76 C28 70 42 74 44 82"
        stroke="#1F1F24"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Telephone base body */}
      <path
        d="M52 106 L58 60 C60 46 72 38 104 38 C136 38 148 46 150 60 L156 106 C156 112 150 115 142 115 L66 115 C58 115 52 112 52 106 Z"
        fill="url(#askai-phone-body)"
      />
      {/* Base lower highlight lip */}
      <rect x="52" y="106" width="104" height="5" rx="2.5" fill="#2A2A31" />
      {/* Cradle prongs */}
      <rect x="74" y="32" width="12" height="12" rx="3" fill="#18181D" />
      <rect x="122" y="32" width="12" height="12" rx="3" fill="#18181D" />
      {/* Handset */}
      <path
        d="M40 34 C42 14 66 8 104 8 C142 8 166 14 168 34 C169 40 164 46 154 46 L142 42 C138 30 132 24 104 24 C76 24 70 30 66 42 L54 46 C44 46 39 40 40 34 Z"
        fill="url(#askai-phone-body)"
      />
      {/* Handset top gloss */}
      <path
        d="M64 16 Q104 10 144 16"
        stroke="#666672"
        strokeOpacity="0.6"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Rotary dial outer ring */}
      <circle cx="104" cy="76" r="24" fill="#D5D5DC" stroke="#0C0C10" strokeWidth="2.5" />
      {/* Rotary dial inner plate */}
      <circle cx="104" cy="76" r="10" fill="#F2F2F5" stroke="#303038" strokeWidth="1.2" />
      {/* Rotary finger holes */}
      {[
        [104, 58],
        [118, 63],
        [122, 76],
        [117, 89],
        [104, 94],
        [91, 89],
        [86, 76],
        [90, 63],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="3.1" fill="#18181C" />
      ))}
      {/* Finger stop metal tab */}
      <path d="M123 84 L132 90" stroke="#A8A8B2" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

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
 * Renders the "Ask AI" assistant prompt section followed by a full-width 400px orange strip.
 */
export function AskAi({ launchAiPrompt: launchAiPromptProp, onDiscussClick } = {}) {
  // Read launchAiPrompt from a direct prop or AppContext when provided
  const context = useContext(AppContext);
  const launchAiPrompt = launchAiPromptProp ?? context?.launchAiPrompt;

  // Refs driving the scroll-linked telephone motion without triggering React re-renders
  const stripRef = useRef(null);
  const tableRef = useRef(null);
  const phoneRef = useRef(null);
  const rafRef = useRef(null);

  // Fallback flags when local asset files fail to resolve (e.g. in standalone Preview)
  const [missingAssets, setMissingAssets] = useState({
    table: false,
    chair: false,
    telephone: false,
  });

  // Transient inline status banner for standalone preview (avoids alert/confirm)
  const [statusMessage, setStatusMessage] = useState(null);
  const timeoutRef = useRef(null);

  // Contact modal visibility and trigger button ref for clean focus restoration
  const [isContactOpen, setIsContactOpen] = useState(false);
  const ctaButtonRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Load expanded Google Fonts once so the strip headline and button match the reference style
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const fontLinks = [
      {
        id: 'askai-font-zalando-sans-expanded',
        href: 'https://fonts.googleapis.com/css2?family=Zalando+Sans+Expanded:wght@400;500;600;700&display=swap',
      },
      {
        id: 'askai-font-encode-sans-expanded',
        href: 'https://fonts.googleapis.com/css2?family=Encode+Sans+Expanded:wght@400;500;600;700&display=swap',
      },
    ];
    fontLinks.forEach(({ id, href }) => {
      try {
        if (document.getElementById(id)) return;
        const link = document.createElement('link');
        link.id = id;
        link.rel = 'stylesheet';
        link.href = href;
        document.head.appendChild(link);
      } catch (error) {
        console.warn(`Could not load font stylesheet ${id}:`, error);
      }
    });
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

  /**
   * Handles the "Let's GOOOOO!" CTA button press without using alert/confirm.
   */
  const handleCtaClick = () => {
    try {
      setIsContactOpen(true);
      if (typeof onDiscussClick === 'function') {
        onDiscussClick();
      }
    } catch (error) {
      console.error('Failed to handle discuss CTA click:', error);
      showStatus('Could not open the contact dialog. Check the console for details.');
    }
  };

  // Drive the 2-stage telephone animation on scroll:
  //   1) 0.00 -> 0.55: Enters from top-right corner and lands on the right edge of the table.
  //   2) 0.55 -> 0.62: Brief settle beat right on the edge of the table.
  //   3) 0.62 -> 1.00: Slides horizontally across the tabletop to the middle of the table.
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const applyPhoneTransform = () => {
      const stripEl = stripRef.current;
      const tableEl = tableRef.current;
      const phoneEl = phoneRef.current;
      if (!stripEl || !tableEl || !phoneEl) return;

      if (prefersReducedMotion) {
        phoneEl.style.transform = 'translate3d(0px, 0px, 0px) rotate(0deg)';
        return;
      }

      const vh = window.innerHeight || 1;
      const vw = window.innerWidth || 1;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const maxPageScroll = Math.max(0, document.documentElement.scrollHeight - vh);
      const stripRect = stripEl.getBoundingClientRect();
      const tableRect = tableEl.getBoundingClientRect();
      const stripDocTop = scrollY + stripRect.top;

      // Compute normalized scroll progress across the viewport window where the strip appears,
      // clamping the endpoint to maxPageScroll so shorter pages still complete the slide to center.
      let progress = 1;
      if (maxPageScroll > 0) {
        const startScroll = Math.max(0, stripDocTop - vh * 0.98);
        const endScroll = Math.min(maxPageScroll, Math.max(startScroll + 1, stripDocTop - vh * 0.25));
        const span = Math.max(1, endScroll - startScroll);
        progress = Math.max(0, Math.min(1, (scrollY - startScroll) / span));
      }

      const tableWidth = tableRect.width || 320;
      const tableCenterX = tableRect.left + tableWidth / 2;

      // Offsets relative to the telephone's resting position at the center of the table
      const edgeOffsetX = tableWidth * TABLE_EDGE_OFFSET_RATIO;
      const startX = Math.max(vw * 0.42, vw - tableCenterX + 120);
      const startY = -Math.max(vh * 0.62, 420);

      let offsetX = 0;
      let offsetY = 0;
      let rotationDeg = 0;

      if (progress < 0.55) {
        // Phase 1: enter from top-right corner onto the right edge of the table
        const t = progress / 0.55;
        const easeX = 1 - Math.pow(1 - t, 2.2);
        const easeY = 1 - Math.pow(1 - t, 3);
        offsetX = startX + (edgeOffsetX - startX) * easeX;
        offsetY = startY * (1 - easeY);
        rotationDeg = 14 * (1 - easeY);
      } else if (progress < 0.62) {
        // Phase 2: brief beat sitting at the edge of the table before sliding
        offsetX = edgeOffsetX;
        offsetY = 0;
        rotationDeg = 0;
      } else {
        // Phase 3: slide smoothly along the tabletop from the right edge to the center
        const t = (progress - 0.62) / 0.38;
        const easeSlide = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        offsetX = edgeOffsetX * (1 - easeSlide);
        offsetY = 0;
        rotationDeg = 0;
      }

      phoneEl.style.transform = `translate3d(${offsetX.toFixed(2)}px, ${offsetY.toFixed(2)}px, 0px) rotate(${rotationDeg.toFixed(2)}deg)`;
    };

    const scheduleUpdate = () => {
      if (rafRef.current) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        applyPhoneTransform();
      });
    };

    applyPhoneTransform();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#0A0A0A] text-white overflow-x-clip">
      {/* =========================================================
          14. "ASK AI" — ASK YOUR AI ASSISTANT ABOUT US
          ========================================================= */}
      <section className="pt-16 sm:pt-24 pb-44 sm:pb-52 md:pb-56 px-4 sm:px-8 max-w-[1440px] mx-auto border-t border-white/[0.06]">
        <div className="text-center max-w-xl mx-auto mb-12">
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

      {/* =========================================================
          FULL-WIDTH 400PX ORANGE STRIP WITH SCROLL-LINKED TELEPHONE
          ========================================================= */}
      <section
        ref={stripRef}
        aria-label="Let's discuss your great ideas"
        className="relative w-full min-h-[400px] md:h-[400px] flex flex-col justify-end md:justify-center"
        style={{ backgroundColor: BRABILITY_ORANGE }}
      >
        <div className="relative w-full max-w-[1440px] mx-auto h-full px-6 sm:px-10 md:px-14 lg:px-14 xl:px-24 min-[1440px]:pl-48 pb-10 md:pb-0 flex flex-col-reverse md:flex-row md:items-start justify-between gap-8">
          {/* Left column: Headline + CTA pill button matched to reference proportions */}
          <div
            className="relative z-20 flex flex-col items-start md:pt-[108px] md:max-w-[44%] lg:max-w-none"
            style={{ fontFamily: STRIP_FONT_FAMILY }}
          >
            <h2 className="text-[22px] sm:text-[26px] md:text-[24px] lg:text-[27px] xl:text-[36px] min-[1400px]:text-[40px] font-medium tracking-[0.015em] leading-[1.34] text-[#0A0A0A]">
              <span className="lg:whitespace-nowrap">Let&apos;s Discuss</span>
              <br />
              <span className="lg:whitespace-nowrap">Your Great Ideas...</span>
            </h2>
            <button
              ref={ctaButtonRef}
              type="button"
              onClick={handleCtaClick}
              className="mt-10 sm:mt-12 md:mt-[64px] lg:mt-[68px] h-[52px] sm:h-[58px] lg:h-[64px] px-9 sm:px-11 lg:px-[52px] inline-flex items-center justify-center rounded-full bg-[#0A0A0A] hover:bg-[#1E1E1E] active:scale-[0.98] text-white text-[15px] sm:text-[17px] lg:text-[19px] font-semibold tracking-[0.03em] leading-none whitespace-nowrap transition-all cursor-pointer shadow-sm"
            >
              Let&apos;s GOOOOO!
            </button>
          </div>

          {/* Right column: Fixed table & chair overlapping top strip edge + scroll-animated telephone */}
          <div className="relative -mt-[92px] sm:-mt-[110px] md:mt-0 md:absolute md:right-8 lg:right-14 xl:right-24 md:bottom-[210px] lg:bottom-[196px] flex items-end justify-center md:justify-end gap-2 sm:gap-3 lg:gap-4 pointer-events-none select-none">
            {/* Fixed Table + Scroll-Driven Telephone */}
            <div
              ref={tableRef}
              className="relative z-10 w-[195px] sm:w-[255px] md:w-[290px] lg:w-[340px] shrink-0"
            >
              {missingAssets.table ? (
                <TableFallbackSvg className="w-full h-auto block" />
              ) : (
                <img
                  src={TABLE_IMAGE_SRC}
                  alt="Wooden round coffee table"
                  draggable={false}
                  onError={() =>
                    setMissingAssets((prev) => ({ ...prev, table: true }))
                  }
                  className="w-full h-auto block"
                />
              )}

              {/* Telephone outer wrapper centers horizontally; inner ref receives JS scroll transforms */}
              <div
                className={`absolute left-1/2 -translate-x-1/2 ${TELEPHONE_REST_BOTTOM_CLASS} w-[42%] z-30 pointer-events-none`}
              >
                <div ref={phoneRef} className="w-full will-change-transform">
                  {missingAssets.telephone ? (
                    <TelephoneFallbackSvg className="w-full h-auto block drop-shadow-[0_6px_8px_rgba(0,0,0,0.28)]" />
                  ) : (
                    <img
                      src={TELEPHONE_IMAGE_SRC}
                      alt="Vintage rotary telephone"
                      draggable={false}
                      onError={() =>
                        setMissingAssets((prev) => ({ ...prev, telephone: true }))
                      }
                      className="w-full h-auto block drop-shadow-[0_6px_8px_rgba(0,0,0,0.28)]"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Fixed Chair */}
            <div className="relative z-10 w-[132px] sm:w-[172px] md:w-[195px] lg:w-[225px] shrink-0">
              {missingAssets.chair ? (
                <ChairFallbackSvg className="w-full h-auto block" />
              ) : (
                <img
                  src={CHAIR_IMAGE_SRC}
                  alt="Wooden curved armchair"
                  draggable={false}
                  onError={() =>
                    setMissingAssets((prev) => ({ ...prev, chair: true }))
                  }
                  className="w-full h-auto block"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Elevated Brability contact popup modal */}
      <ContactPopupModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        returnFocusRef={ctaButtonRef}
        onNotify={showStatus}
      />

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