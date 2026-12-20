import { useState, useEffect, useCallback } from 'react';
import brabilityLogo from '../assets/brability-logo.png';

/* =========================================================
   Static Data Constants
========================================================= */
const PAGES_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Works', href: '#works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contacts', href: '#contacts' },
  { label: 'About', href: '#about' }
];

const INITIAL_SERVICES = [
  'Product UX/UI Design',
  'Frontend & Backend Development',
  'Website Design',
  'Brand Identity Design',
  'Website Development',
  'Mobile App Design & Development',
  'Web App Development'
];

const EXTRA_SERVICES = [
  'UX Audit',
  'Design Systems',
  'E-commerce Development',
  'SaaS Product Design',
  'MVP Development',
  'Wireframing & Prototyping',
  'Interaction Design',
  'Motion Design',
  '3D Web Experiences',
  'Conversion Rate Optimization',
  'Custom CMS Integration',
  'API & Cloud Architecture',
  'DevOps & Infrastructure',
  'QA & Automated Testing',
  'AI Integration',
  'Data Visualization Dashboards',
  'Accessibility Audits',
  'Design Sprints',
  'Technical Discovery',
  'Product Strategy',
  'Ongoing Support & Maintenance'
];

const INITIAL_INDUSTRIES = [
  'Defense & Military Tech',
  'EdTech',
  'SaaS',
  'MedTech',
  'Gaming',
  'AI Products',
  'B2B Services',
  'Nonprofit',
  'Wellness',
  'Web3'
];

const EXTRA_INDUSTRIES = ['FinTech'];

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'Behance', href: 'https://behance.net' },
  { label: 'Facebook', href: 'https://facebook.com' },
  { label: 'Instagram', href: 'https://instagram.com' }
];

const WORLD_CLOCKS = [
  { id: 'bengaluru', city: 'India, Bengaluru', timeZone: 'Asia/Kolkata' },
  { id: 'dammam', city: 'Saudi Arabia, Dammam', timeZone: 'Asia/Riyadh' },
  { id: 'ny', city: 'USA, New York', timeZone: 'America/New_York' },
  { id: 'london', city: 'UK, London', timeZone: 'Europe/London' }
];

/* =========================================================
   7-Segment Polygon Geometry & Digit Maps
========================================================= */
const SEGMENT_POLYGONS = {
  a: '7,1.5 10,0 40,0 43,1.5 38.5,9 11.5,9',
  b: '41,10.5 45.5,3.5 50,7.5 50,37 45.5,40.5 41,36.5',
  c: '41,47.5 45.5,43.5 50,47 50,76.5 45.5,80.5 41,73.5',
  d: '11.5,75 38.5,75 43,82.5 40,84 10,84 7,82.5',
  e: '0,47 4.5,43.5 9,47.5 9,73.5 4.5,80.5 0,76.5',
  f: '0,7.5 4.5,3.5 9,10.5 9,36.5 4.5,40.5 0,37',
  g: '6.5,42 10.5,37.5 39.5,37.5 43.5,42 39.5,46.5 10.5,46.5'
};

const DIGIT_MAP = {
  '0': ['a', 'b', 'c', 'd', 'e', 'f'],
  '1': ['b', 'c'],
  '2': ['a', 'b', 'd', 'e', 'g'],
  '3': ['a', 'b', 'c', 'd', 'g'],
  '4': ['b', 'c', 'f', 'g'],
  '5': ['a', 'c', 'd', 'f', 'g'],
  '6': ['a', 'c', 'd', 'e', 'f', 'g'],
  '7': ['a', 'b', 'c', 'f'], // hooked 7
  '8': ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
  '9': ['a', 'b', 'c', 'd', 'f', 'g']
};

const OUTER_SEGMENTS = ['a', 'b', 'c', 'd', 'e', 'f'];

/* =========================================================
   Helper: Slugify label for anchor hrefs
========================================================= */
function toSlug(label) {
  return '#' + label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

/* =========================================================
   Subcomponent: SevenSegmentDigit
========================================================= */
function SevenSegmentDigit({ value, isLeadingZero = false }) {
  const active = isLeadingZero ? [] : (DIGIT_MAP[value] || []);
  const showMiddleG = !isLeadingZero && active.includes('g');

  return (
    <svg
      className="bf-clock-digit-svg"
      width="25"
      height="42"
      viewBox="0 0 50 84"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {OUTER_SEGMENTS.map((seg) => (
        <polygon
          key={seg}
          points={SEGMENT_POLYGONS[seg]}
          fill={active.includes(seg) ? '#e5e3dc' : '#2e2f33'}
        />
      ))}
      {showMiddleG && (
        <polygon points={SEGMENT_POLYGONS.g} fill="#e5e3dc" />
      )}
    </svg>
  );
}

/* =========================================================
   Subcomponent: AmPmIndicator
========================================================= */
function AmPmIndicator({ period = 'AM' }) {
  const isPM = period.toUpperCase() === 'PM';

  return (
    <div className="bf-clock-ampm-wrap" aria-hidden="true">
      {isPM ? (
        <svg className="bf-clock-ampm-letter" viewBox="0 0 22 37" fill="#e5e3dc">
          <rect x="3" y="0" width="16" height="4" rx="0.5" />
          <rect x="0" y="3" width="4" height="14" rx="0.5" />
          <rect x="0" y="20" width="4" height="17" rx="0.5" />
          <rect x="18" y="3" width="4" height="14" rx="0.5" />
          <rect x="3" y="16.5" width="16" height="4" rx="0.5" />
        </svg>
      ) : (
        <svg className="bf-clock-ampm-letter" viewBox="0 0 22 37" fill="#e5e3dc">
          <rect x="3" y="0" width="16" height="4" rx="0.5" />
          <rect x="0" y="3" width="4" height="14" rx="0.5" />
          <rect x="0" y="20" width="4" height="17" rx="0.5" />
          <rect x="18" y="3" width="4" height="14" rx="0.5" />
          <rect x="18" y="20" width="4" height="17" rx="0.5" />
          <rect x="3" y="16.5" width="16" height="4" rx="0.5" />
        </svg>
      )}
      <svg className="bf-clock-ampm-letter" viewBox="0 0 22 37" fill="#e5e3dc">
        <rect x="3" y="0" width="16" height="4" rx="0.5" />
        <rect x="0" y="3" width="4" height="14" rx="0.5" />
        <rect x="0" y="20" width="4" height="17" rx="0.5" />
        <rect x="9" y="4" width="4" height="14.5" rx="0.5" />
        <rect x="18" y="3" width="4" height="14" rx="0.5" />
        <rect x="18" y="20" width="4" height="17" rx="0.5" />
      </svg>
    </div>
  );
}

/* =========================================================
   Subcomponent: WorldClockCard
========================================================= */
function WorldClockCard({ city, timeZone, now }) {
  let hourStr = '12';
  let minStr = '00';
  let dayPeriod = 'AM';
  let dateLabel = '';

  try {
    const timeFmt = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
    const parts = timeFmt.formatToParts(now);
    for (const p of parts) {
      if (p.type === 'hour') hourStr = p.value;
      if (p.type === 'minute') minStr = p.value;
      if (p.type === 'dayPeriod') dayPeriod = p.value.toUpperCase();
    }
    if (hourStr === '00') hourStr = '12';
    if (hourStr.length === 1) hourStr = '0' + hourStr;

    const dateFmt = new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    });
    dateLabel = dateFmt.format(now);
  } catch (err) {
    // Fallback if timezone is unsupported in a restricted runtime
    hourStr = '12';
    minStr = '00';
    dayPeriod = 'AM';
    dateLabel = 'Sunday, December 20';
  }

  const isLeadingZeroGhost = hourStr[0] === '0';
  const ariaTime = `${isLeadingZeroGhost ? hourStr[1] : hourStr}:${minStr} ${dayPeriod}`;

  return (
    <div className="bf-clock-card">
      <div className="bf-clock-display">
        <div className="bf-clock-time-wrap" role="img" aria-label={ariaTime}>
          <div className="bf-clock-digits-pair">
            <SevenSegmentDigit value={hourStr[0]} isLeadingZero={isLeadingZeroGhost} />
            <SevenSegmentDigit value={hourStr[1]} isLeadingZero={false} />
          </div>

          <svg
            className="bf-clock-colon-svg"
            viewBox="0 0 5 24"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect x="0.25" y="1" width="4.5" height="4.5" fill="#e5e3dc" />
            <rect x="0.25" y="18.5" width="4.5" height="4.5" fill="#e5e3dc" />
          </svg>

          <div className="bf-clock-digits-pair">
            <SevenSegmentDigit value={minStr[0]} isLeadingZero={false} />
            <SevenSegmentDigit value={minStr[1]} isLeadingZero={false} />
          </div>

          <AmPmIndicator period={dayPeriod} />
        </div>
      </div>

      <div className="bf-clock-divider" aria-hidden="true" />

      <div className="bf-clock-meta">
        <span className="bf-meta-item">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span>{dateLabel}</span>
        </span>
        <span className="bf-meta-item">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>{city}</span>
        </span>
      </div>
    </div>
  );
}

/* =========================================================
   Subcomponent: Inline SVG Portrait Avatar for CTA Button
========================================================= */
function AnnaAvatar() {
  return (
    <svg viewBox="0 0 42 42" width="36" height="36" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bfAvatarBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3a3638" />
          <stop offset="100%" stopColor="#1b191c" />
        </linearGradient>
        <linearGradient id="bfAvatarHair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3c261e" />
          <stop offset="100%" stopColor="#1c100c" />
        </linearGradient>
        <linearGradient id="bfAvatarSkin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3ccb4" />
          <stop offset="100%" stopColor="#d7a186" />
        </linearGradient>
      </defs>
      <rect width="42" height="42" fill="url(#bfAvatarBg)" />
      <path
        d="M11 23 C10 11.5, 14.5 6, 21 6 C27.5 6, 32 11.5, 31 23 C31.5 30, 32.8 36, 30.5 42 L11.5 42 C9.2 36, 10.5 30, 11 23 Z"
        fill="url(#bfAvatarHair)"
      />
      <path d="M7.5 42 C8.5 33.5, 13.8 31, 21 31 C28.2 31, 33.5 33.5, 34.5 42 Z" fill="#eae8e3" />
      <path d="M17 31 L21 36 L25 31 Z" fill="#d7a186" />
      <rect x="18" y="25.5" width="6" height="6.5" rx="2.5" fill="#d7a186" />
      <ellipse cx="21" cy="19" rx="6.9" ry="8.1" fill="url(#bfAvatarSkin)" />
      <circle cx="18.4" cy="18.4" r="0.9" fill="#2c1d18" />
      <circle cx="23.6" cy="18.4" r="0.9" fill="#2c1d18" />
      <path d="M16.9 16.5 Q18.4 15.8 19.7 16.4" stroke="#3b251d" strokeWidth="0.75" fill="none" strokeLinecap="round" />
      <path d="M22.3 16.4 Q23.6 15.8 25.1 16.5" stroke="#3b251d" strokeWidth="0.75" fill="none" strokeLinecap="round" />
      <path d="M18.5 22.2 Q21 24.6 23.5 22.2" stroke="#9e5a4d" strokeWidth="1.05" fill="none" strokeLinecap="round" />
      <path
        d="M13.6 19 C13.6 11.5, 17.2 8.8, 22 8.8 C25.6 8.8, 28.8 12, 28.3 17.8 C27.2 13, 24.1 11.5, 20.5 11.7 C16.8 11.9, 14.7 14.4, 13.6 19 Z"
        fill="url(#bfAvatarHair)"
      />
    </svg>
  );
}

/* =========================================================
   Scoped Component Styles (100% visual fidelity, zero CDN)
========================================================= */
const FOOTER_STYLES = `
  .bf-root, .bf-root *, .bf-root *::before, .bf-root *::after {
    box-sizing: border-box;
  }

  .bf-root {
    --bf-bg: #27282c;
    --bf-surface: #1c1d20;
    --bf-surface-hover: #232429;
    --bf-text: #e5e3dc;
    --bf-muted: #a3a3a3;
    --bf-secondary: #999896;
    --bf-divider: #3a3c40;
    --bf-seg-off: #2e2f33;
    --bf-scroll-border: #575758;
    --bf-mint: #6dcda9;

    width: 100%;
    min-height: 100vh;
    background-color: var(--bf-bg);
    color: var(--bf-text);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    overflow-x: hidden;
  }

  .bf-root a {
    color: inherit;
    text-decoration: none;
  }

  .bf-root button {
    font-family: inherit;
    background: none;
    border: none;
    cursor: pointer;
    color: inherit;
    padding: 0;
  }

  .bf-inner {
    width: 100%;
    max-width: 1520px;
    margin: 0 auto;
    padding: 48px clamp(20px, 5.55vw, 96px) 28px;
    display: flex;
    flex-direction: column;
    flex: 1;
    justify-content: space-between;
  }

  /* 5-Column Top Grid */
  .bf-top-grid {
    display: grid;
    grid-template-columns: 3.69fr 1.02fr 2.22fr 1.70fr 1.37fr;
    column-gap: 24px;
    row-gap: 32px;
    margin-bottom: 56px;
    align-items: start;
  }

  .bf-eyebrow {
    font-size: 13px;
    font-weight: 400;
    color: var(--bf-muted);
    margin: 0 0 14px;
    line-height: 1.4;
  }

  .bf-email-row {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }

  .bf-email-link {
    font-size: clamp(22px, 2.05vw, 26px);
    font-weight: 500;
    letter-spacing: -0.015em;
    color: var(--bf-text);
    line-height: 1.15;
    transition: opacity 0.2s ease;
  }

  .bf-email-link:hover {
    opacity: 0.85;
  }

  .bf-copy-wrap {
    position: relative;
    display: inline-flex;
    align-items: center;
  }

  .bf-copy-btn {
    width: 32px;
    height: 32px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--bf-muted);
    border-radius: 6px;
    transition: color 0.2s ease, background-color 0.2s ease;
  }

  .bf-copy-btn:hover {
    color: var(--bf-text);
    background-color: rgba(255, 255, 255, 0.06);
  }

  .bf-copy-btn.bf-copied {
    color: var(--bf-mint);
  }

  .bf-copy-tooltip {
    position: absolute;
    left: 50%;
    bottom: calc(100% + 6px);
    transform: translateX(-50%) translateY(4px);
    background: var(--bf-surface);
    color: var(--bf-text);
    font-size: 11px;
    font-weight: 500;
    padding: 4px 8px;
    border-radius: 6px;
    white-space: nowrap;
    pointer-events: none;
    opacity: 0;
    border: 1px solid #3a3c40;
    transition: opacity 0.18s ease, transform 0.18s ease;
  }

  .bf-copy-tooltip.bf-visible {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }

  .bf-phone-row {
    margin-top: 10px;
    font-size: 13.5px;
    color: var(--bf-text);
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .bf-phone-row a:hover {
    opacity: 0.78;
  }

  .bf-phone-dot {
    color: #737478;
    user-select: none;
  }

  .bf-cta-btn {
    margin-top: 26px;
    background-color: var(--bf-surface);
    border-radius: 12px;
    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    width: 248px;
    max-width: 100%;
    height: 55px;
    padding: 6px 18px 6px 9px;
    transition: background-color 0.2s ease;
  }

  .bf-cta-btn:hover {
    background-color: var(--bf-surface-hover);
  }

  .bf-cta-btn:hover .bf-cta-arrow {
    transform: translateX(3px);
  }

  .bf-cta-avatar {
    width: 36px;
    height: 36px;
    border-radius: 8px;
    overflow: hidden;
    flex-shrink: 0;
    background: #141517;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .bf-cta-text {
    font-size: 13.5px;
    font-weight: 400;
    color: var(--bf-text);
    white-space: nowrap;
    flex: 1;
  }

  .bf-cta-arrow {
    display: inline-flex;
    align-items: center;
    color: var(--bf-text);
    transition: transform 0.2s ease;
  }

  .bf-col-heading {
    font-size: 13px;
    font-weight: 400;
    color: var(--bf-muted);
    margin: 0 0 24px;
    line-height: 1.4;
  }

  .bf-links,
  .bf-extra-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 13px;
  }

  .bf-extra-list {
    padding-top: 13px;
  }

  .bf-links li a,
  .bf-extra-list li a {
    font-size: 14px;
    font-weight: 400;
    color: var(--bf-text);
    line-height: 1.4;
    display: inline-block;
    transition: color 0.18s ease, opacity 0.18s ease;
  }

  .bf-links li a:hover,
  .bf-extra-list li a:hover {
    color: #ffffff;
    opacity: 0.78;
  }

  .bf-extra-wrapper {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.35s cubic-bezier(0.25, 0.8, 0.25, 1);
  }

  .bf-extra-wrapper.bf-open {
    grid-template-rows: 1fr;
  }

  .bf-extra-inner {
    overflow: hidden;
  }

  .bf-show-more-btn {
    margin-top: 16px;
    font-size: 13.5px;
    font-weight: 400;
    color: var(--bf-secondary);
    padding: 4px 0;
    transition: color 0.2s ease;
  }

  .bf-show-more-btn:hover {
    color: var(--bf-text);
  }

  /* 4 Live 7-Segment World Clocks */
  .bf-clocks-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
  }

  .bf-clock-card {
    background-color: var(--bf-surface);
    border-radius: 18px;
    padding: 36px clamp(14px, 1.35vw, 20px) 21px;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: space-between;
    min-height: 160px;
    border: none;
    box-shadow: none;
  }

  .bf-clock-display {
    display: flex;
    justify-content: center;
    align-items: flex-end;
    height: 42px;
    width: 100%;
  }

  .bf-clock-time-wrap {
    position: relative;
    display: inline-flex;
    align-items: center;
    height: 42px;
  }

  .bf-clock-digits-pair {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  .bf-clock-digit-svg {
    width: 25px;
    height: 42px;
    display: block;
    flex-shrink: 0;
  }

  .bf-clock-colon-svg {
    width: 5px;
    height: 24px;
    margin: 0 14px;
    display: block;
    flex-shrink: 0;
    animation: bfColonBlink 1s step-end infinite;
  }

  .bf-clock-ampm-wrap {
    position: absolute;
    left: calc(100% + 4px);
    bottom: 1px;
    display: inline-flex;
    align-items: flex-end;
    gap: 1.5px;
  }

  .bf-clock-ampm-letter {
    width: 11px;
    height: 18.5px;
    display: block;
  }

  @keyframes bfColonBlink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.22; }
  }

  .bf-clock-divider {
    width: 100%;
    height: 1px;
    margin: 30px 0 15px;
    background-image: repeating-linear-gradient(
      to right,
      var(--bf-divider) 0 2px,
      transparent 2px 4px
    );
    flex-shrink: 0;
  }

  .bf-clock-meta {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 18px;
    white-space: nowrap;
    color: var(--bf-muted);
    font-size: 13px;
    line-height: 1.2;
  }

  .bf-meta-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }

  .bf-meta-item svg {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    stroke: var(--bf-muted);
  }

  .bf-logo-img {
    display: block;
    width: 100%;
    height: auto;
    margin-top: 28px;
  }

  .bf-logo-fallback {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 8px;
    padding: 12px;
    width: 100%;
  }

  .bf-fallback-wordmark {
    font-size: clamp(32px, 5vw, 64px);
    font-weight: 800;
    letter-spacing: 0.06em;
    color: #141517;
    line-height: 1;
  }

  .bf-fallback-caption {
    font-size: 12.5px;
    font-weight: 400;
    color: #6b6e75;
  }

  /* Fixed Bottom-Right Scroll-to-Top Button */
  .bf-scroll-top-btn {
    position: fixed;
    right: 24px;
    bottom: 24px;
    width: 44px;
    height: 44px;
    border-radius: 10px;
    background-color: var(--bf-bg);
    border: 1px solid var(--bf-scroll-border);
    color: var(--bf-text);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 50;
    transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
  }

  .bf-scroll-top-btn:hover {
    background-color: #34363b;
    border-color: #777980;
    transform: translateY(-2px);
  }

  /* Responsive Breakpoints */
  @media (max-width: 1100px) {
    .bf-clocks-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 1024px) {
    .bf-top-grid {
      grid-template-columns: repeat(2, 1fr);
      row-gap: 32px;
    }

    .bf-col-contact {
      grid-column: 1 / -1;
    }
  }

  @media (max-width: 640px) {
    .bf-top-grid {
      grid-template-columns: 1fr;
      gap: 28px;
      margin-bottom: 44px;
    }
  }

  @media (max-width: 600px) {
    .bf-clocks-grid {
      grid-template-columns: 1fr;
      gap: 12px;
    }

    .bf-clock-meta {
      gap: 12px;
      font-size: 12px;
    }

    .bf-scroll-top-btn {
      right: 16px;
      bottom: 16px;
      width: 40px;
      height: 40px;
    }
  }
`;

/* =========================================================
   Exported Reusable Footer Component
========================================================= */
export function Footer({
  logoSrc = brabilityLogo,
  logoAlt = 'BRABILITY logo',
  email = 'admin@brability.com',
  phone = '+91 7667871166',
  whatsappNumber = '917667871166',
  ctaLabel = 'Book a call with Anna',
  ctaHref = '#book-call'
}) {
  const [copied, setCopied] = useState(false);
  const [showAllServices, setShowAllServices] = useState(false);
  const [showAllIndustries, setShowAllIndustries] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [now, setNow] = useState(() => new Date());

  // Live clock tick every second
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Copy email with Clipboard API + textarea fallback
  const handleCopyEmail = useCallback(() => {
    const fallbackCopy = () => {
      const temp = document.createElement('textarea');
      temp.value = email;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand('copy');
      } catch (err) {
        // ignore in restricted environments
      }
      document.body.removeChild(temp);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }

    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [email]);

  const handleScrollTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const whatsappHref = 'https://' + 'wa.me/' + whatsappNumber;
  const telHref = 'tel:' + phone.replace(/\s+/g, '');

  return (
    <footer className="bf-root" id="footer-section">
      <style>{FOOTER_STYLES}</style>

      <div className="bf-inner">
        {/* Top 5-Column Grid */}
        <div className="bf-top-grid">
          {/* Column 1: Contact & CTA */}
          <div className="bf-col-contact">
            <div className="bf-eyebrow">Let's get down to business:</div>

            <div className="bf-email-row">
              <a href={`mailto:${email}`} className="bf-email-link">
                {email}
              </a>
              <div className="bf-copy-wrap">
                <button
                  type="button"
                  className={`bf-copy-btn${copied ? ' bf-copied' : ''}`}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                >
                  {copied ? (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="9" y="9" width="11" height="11" rx="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  )}
                </button>
                <span className={`bf-copy-tooltip${copied ? ' bf-visible' : ''}`}>
                  Copied!
                </span>
              </div>
            </div>

            <div className="bf-phone-row">
              <a href={telHref}>{phone}</a>
              <span className="bf-phone-dot" aria-hidden="true">·</span>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </div>

            <div>
              <a href={ctaHref} className="bf-cta-btn">
                <div className="bf-cta-avatar" aria-hidden="true">
                  <AnnaAvatar />
                </div>
                <span className="bf-cta-text">{ctaLabel}</span>
                <span className="bf-cta-arrow" aria-hidden="true">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <polyline points="14 6 20 12 14 18" />
                  </svg>
                </span>
              </a>
            </div>
          </div>

          {/* Column 2: Pages */}
          <div>
            <h3 className="bf-col-heading">Pages:</h3>
            <ul className="bf-links">
              {PAGES_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="bf-col-heading">Services</h3>
            <ul className="bf-links">
              {INITIAL_SERVICES.map((label) => (
                <li key={label}>
                  <a href={toSlug(label)}>{label}</a>
                </li>
              ))}
            </ul>
            <div className={`bf-extra-wrapper${showAllServices ? ' bf-open' : ''}`}>
              <div className="bf-extra-inner">
                <ul className="bf-extra-list">
                  {EXTRA_SERVICES.map((label) => (
                    <li key={label}>
                      <a href={toSlug(label)}>{label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <button
              type="button"
              className="bf-show-more-btn"
              aria-expanded={showAllServices}
              onClick={() => setShowAllServices((prev) => !prev)}
            >
              {showAllServices ? 'Show less' : `Show more (${EXTRA_SERVICES.length})`}
            </button>
          </div>

          {/* Column 4: Industries */}
          <div>
            <h3 className="bf-col-heading">Industries</h3>
            <ul className="bf-links">
              {INITIAL_INDUSTRIES.map((label) => (
                <li key={label}>
                  <a href={toSlug(label)}>{label}</a>
                </li>
              ))}
            </ul>
            <div className={`bf-extra-wrapper${showAllIndustries ? ' bf-open' : ''}`}>
              <div className="bf-extra-inner">
                <ul className="bf-extra-list">
                  {EXTRA_INDUSTRIES.map((label) => (
                    <li key={label}>
                      <a href={toSlug(label)}>{label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <button
              type="button"
              className="bf-show-more-btn"
              aria-expanded={showAllIndustries}
              onClick={() => setShowAllIndustries((prev) => !prev)}
            >
              {showAllIndustries ? 'Show less' : `Show more (${EXTRA_INDUSTRIES.length})`}
            </button>
          </div>

          {/* Column 5: Contact us */}
          <div>
            <h3 className="bf-col-heading">Contact us:</h3>
            <ul className="bf-links">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Four Live 7-Segment World Clock Cards */}
        <div className="bf-clocks-grid" aria-label="World Clocks">
          {WORLD_CLOCKS.map((z) => (
            <WorldClockCard
              key={z.id}
              city={z.city}
              timeZone={z.timeZone}
              now={now}
            />
          ))}
        </div>

        {/* Full-width logo aligned directly with the world clock row */}
        {imgError ? (
          <div className="bf-logo-fallback">
            <span className="bf-fallback-wordmark">BRABILITY</span>
            <span className="bf-fallback-caption">Logo unavailable</span>
          </div>
        ) : (
          <img
            src={logoSrc}
            alt={logoAlt}
            className="bf-logo-img"
            onError={() => setImgError(true)}
          />
        )}
      </div>

      {/* Fixed Bottom-Right Scroll-to-Top Button */}
      <button
        type="button"
        className="bf-scroll-top-btn"
        onClick={handleScrollTop}
        aria-label="Scroll to top"
        title="Back to top"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="12" y1="19" x2="12" y2="5" />
          <polyline points="5 12 12 5 19 12" />
        </svg>
      </button>
    </footer>
  );
}

/* =========================================================
   Default Export: App Wrapper for Immediate Preview
========================================================= */
export default function App() {
  return <Footer />;
}