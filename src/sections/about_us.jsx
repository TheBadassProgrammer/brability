import { useEffect, useId, useRef, useState } from "react";

const STYLES = `
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap");

.about-page, .about-page *, .about-page *::before, .about-page *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.about-page {
  --bg-outer: #050506;
  --panel-left-top: #27272b;
  --panel-left-bot: #232326;
  --panel-right-bg: #0b0b0e;
  --panel-border: rgba(255, 255, 255, 0.045);

  --text-eyebrow: #9b9ba2;
  --text-headline: #ebe9e4;
  --text-body: #a3a3aa;
  --text-highlight-title: #eceae5;
  --text-highlight-sub: #93939a;
  --icon-color: #eceae5;

  --cosmic-white: #f4f4f6;
  --cosmic-sub: rgba(255, 255, 255, 0.44);

  --radius-panel: clamp(14px, 1.3vw, 20px);
  --font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

  width: 100%;
  min-height: 100vh;
  background-color: var(--bg-outer);
  color: var(--text-headline);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow-x: hidden;
}

.about-wrapper {
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: clamp(8px, 1vw, 14px);
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.about-section {
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(8px, 0.9vw, 14px);
  align-items: stretch;
}

.panel-left,
.panel-right {
  border-radius: var(--radius-panel);
  border: 1px solid var(--panel-border);
  overflow: hidden;
  position: relative;
  min-height: clamp(460px, 48vw, 720px);
}

.panel-left {
  container-type: inline-size;
  container-name: about-card;
  background: linear-gradient(180deg, var(--panel-left-top) 0%, var(--panel-left-bot) 100%);
  padding: 8.6% 8.4% 9.2% 8.4%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.editorial-top {
  width: 100%;
}

.eyebrow {
  font-family: var(--font-sans);
  text-transform: uppercase;
  font-size: clamp(9.5px, 1.8cqi, 13px);
  font-weight: 500;
  letter-spacing: 0.06em;
  line-height: 1.2;
  color: var(--text-eyebrow);
  margin-bottom: 2.8cqi;
}

.editorial-headline {
  font-family: var(--font-sans);
  font-size: clamp(22px, 7.6cqi, 56px);
  font-weight: 400;
  line-height: 1.04;
  letter-spacing: -0.036em;
  color: var(--text-headline);
  margin: 0;
}

.editorial-body {
  font-family: var(--font-sans);
  font-size: clamp(11.5px, 2.38cqi, 17px);
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: -0.008em;
  color: var(--text-body);
  margin-top: 4.2cqi;
}

.lb {
  display: inline;
}

.highlights-row {
  display: grid;
  grid-template-columns: 47.6% 52.4%;
  align-items: start;
  gap: 0;
  padding-top: clamp(28px, 8cqi, 64px);
  width: 100%;
}

.highlight-item {
  display: grid;
  grid-template-columns: auto 1fr;
  column-gap: clamp(8px, 1.65cqi, 13px);
  align-items: center;
}

.highlight-copy {
  grid-column: 2;
  display: flex;
  flex-direction: column;
}

.highlight-title {
  font-family: var(--font-sans);
  font-size: clamp(11.5px, 2.55cqi, 18.5px);
  font-weight: 500;
  letter-spacing: -0.015em;
  line-height: 1.18;
  color: var(--text-highlight-title);
  margin: 0;
}

.highlight-sub {
  font-family: var(--font-sans);
  font-size: clamp(10px, 1.98cqi, 14.5px);
  font-weight: 400;
  line-height: 1.3;
  color: var(--text-highlight-sub);
  margin-top: 0.45cqi;
}

.icon-globe {
  width: clamp(18px, 3.2cqi, 24px);
  height: clamp(18px, 3.2cqi, 24px);
  display: block;
  flex-shrink: 0;
}

.icon-loader {
  width: clamp(18px, 3.2cqi, 24px);
  height: clamp(18px, 3.2cqi, 24px);
  display: block;
  flex-shrink: 0;
  transform-origin: center center;
  will-change: transform;
  animation: loaderSpin 1.6s linear infinite;
}

.icon-loader circle {
  animation: loaderPulse 1.6s ease-in-out infinite;
}

.icon-loader circle:nth-child(1) { animation-delay: 0.0s; }
.icon-loader circle:nth-child(2) { animation-delay: -0.2s; }
.icon-loader circle:nth-child(3) { animation-delay: -0.4s; }
.icon-loader circle:nth-child(4) { animation-delay: -0.6s; }
.icon-loader circle:nth-child(5) { animation-delay: -0.8s; }
.icon-loader circle:nth-child(6) { animation-delay: -1.0s; }
.icon-loader circle:nth-child(7) { animation-delay: -1.2s; }
.icon-loader circle:nth-child(8) { animation-delay: -1.4s; }

@keyframes loaderSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes loaderPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.28; }
}

@container about-card (max-width: 400px) {
  .lb {
    display: none;
  }
  .highlights-row {
    grid-template-columns: 1fr;
    row-gap: 18px;
  }
}

.panel-right {
  --stage: 520px;
  background-color: var(--panel-right-bg);
  background-image: radial-gradient(
    circle at 50% 50%,
    rgba(255, 255, 255, 0.055) 0%,
    rgba(255, 255, 255, 0.02) 24%,
    rgba(11, 11, 14, 0) 56%
  );
  box-shadow: inset 0 0 110px rgba(0, 0, 0, 0.68);
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
}

.starfield {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
  z-index: 1;
}

.orbit-stage {
  position: relative;
  width: var(--stage);
  height: var(--stage);
  z-index: 2;
  will-change: transform;
  flex-shrink: 0;
}

.rings-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.orbit-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  box-shadow: none !important;
  outline: none !important;
  background: transparent;
}

.orbit-ring.orbit-ring-1 {
  width: 42%;
  height: 42%;
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.orbit-ring.orbit-ring-2 {
  width: 57%;
  height: 57%;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.orbit-ring.orbit-ring-3 {
  width: 72%;
  height: 72%;
  border: 1px solid rgba(255, 255, 255, 0.065);
}

.orbit-ring.orbit-ring-4 {
  width: 88%;
  height: 88%;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.orbit-ring.ring-1 {
  width: 42%;
  height: 42%;
  border-color: rgba(255, 255, 255, 0.12);
}

.orbit-ring.ring-2 {
  width: 57%;
  height: 57%;
  border-color: rgba(255, 255, 255, 0.08);
}

.orbit-ring.ring-3 {
  width: 72%;
  height: 72%;
  border-color: rgba(255, 255, 255, 0.065);
}

.orbit-ring.ring-4 {
  width: 88%;
  height: 88%;
  border-color: rgba(255, 255, 255, 0.05);
}

.ring-1-arc-wrap {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 42%;
  height: 42%;
  transform: translate(-50%, -50%);
  pointer-events: none;
  will-change: transform;
}

.ring-1-arc-svg {
  width: 100%;
  height: 100%;
  display: block;
  overflow: visible;
}

.orbit-node {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background-color: #ffffff;
  box-shadow:
    0 0 6px 1px rgba(255, 255, 255, 0.72),
    0 0 12px 2px rgba(255, 255, 255, 0.22);
  pointer-events: none;
  will-change: transform;
}

.orbit-node.is-faint {
  opacity: 0.65;
  box-shadow:
    0 0 5px 1px rgba(255, 255, 255, 0.48),
    0 0 10px 1.5px rgba(255, 255, 255, 0.14);
}

.orbit-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 20;
  pointer-events: none;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.cosmic-headline {
  font-family: var(--font-sans);
  font-size: clamp(13px, calc(var(--stage) * 0.0345), 25px);
  font-weight: 600;
  line-height: 1.09;
  letter-spacing: -0.032em;
  color: var(--cosmic-white);
  text-align: center;
  white-space: nowrap;
  text-shadow: 0 2px 18px rgba(0, 0, 0, 0.6);
  margin: 0;
}

.cosmic-sublabel {
  font-family: var(--font-sans);
  font-size: clamp(7.5px, calc(var(--stage) * 0.0128), 10px);
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--cosmic-sub);
  white-space: nowrap;
  margin-top: clamp(6px, calc(var(--stage) * 0.014), 11px);
}

.portraits-layer {
  position: absolute;
  inset: 0;
  z-index: 10;
}

.orbit-portrait {
  position: absolute;
  top: 50%;
  left: 50%;
  border-radius: 50%;
  overflow: hidden;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background-color: #16161a;
  box-shadow:
    0 8px 22px rgba(0, 0, 0, 0.62),
    inset 0 0 10px rgba(0, 0, 0, 0.45);
  cursor: pointer;
  outline: none;
  will-change: transform;
  transition:
    border-color 0.24s ease,
    box-shadow 0.24s ease,
    opacity 0.24s ease;
}

.orbit-portrait svg {
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
}

.orbit-portrait.is-hovered {
  z-index: 25;
  border-color: rgba(255, 255, 255, 0.85);
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.35),
    0 0 22px rgba(255, 255, 255, 0.2),
    0 14px 30px rgba(0, 0, 0, 0.78);
}

.portraits-layer.has-hover .orbit-portrait:not(.is-hovered) {
  opacity: 0.45;
}

.member-tooltip {
  position: absolute;
  z-index: 40;
  pointer-events: none;
  opacity: 0;
  transform: translate(-50%, 6px) scale(0.96);
  transition:
    opacity 0.18s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
  padding: 8px 13px;
  border-radius: 10px;
  background: rgba(18, 18, 22, 0.88);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.7);
  white-space: nowrap;
  text-align: left;
}

.member-tooltip.is-visible {
  opacity: 1;
  transform: translate(-50%, 0) scale(1);
}

.tooltip-name {
  font-size: 12.5px;
  font-weight: 500;
  color: #f4f4f6;
  letter-spacing: -0.01em;
}

.tooltip-role {
  margin-top: 2px;
  font-size: 11px;
  color: #a1a1aa;
}

.tooltip-discipline {
  margin-top: 3px;
  font-size: 9.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
}

@media (max-width: 820px) {
  .about-section {
    grid-template-columns: 1fr;
  }

  .panel-left,
  .panel-right {
    min-height: clamp(360px, 92vw, 560px);
  }
}
`;

const GLOBE_CX = 14;
const GLOBE_CY = 14;
const GLOBE_R = 10.8;
const GLOBE_TILT = (12 * Math.PI) / 180;
const COS_T = Math.cos(GLOBE_TILT);
const SIN_T = Math.sin(GLOBE_TILT);
const LAT_ANGLES = [(-38 * Math.PI) / 180, 0, (38 * Math.PI) / 180];
const MERIDIAN_COUNT = 6;
const SAMPLES = 44;
const GLOBE_SPEED = 1.0;

const RING_DIAMETER_RATIO = { 1: 0.42, 2: 0.57, 3: 0.72, 4: 0.88 };
const RING_ANGULAR_SPEED = {
  1: (Math.PI * 2) / 64,
  2: -(Math.PI * 2) / 80,
  3: (Math.PI * 2) / 108,
  4: -(Math.PI * 2) / 138,
};

const ORBIT_NODES = [
  { ring: 1, angle: 0.35, faint: false },
  { ring: 1, angle: 0.35 + Math.PI, faint: false },
  { ring: 2, angle: 1.9, faint: false },
  { ring: 2, angle: 5.0, faint: false },
  { ring: 3, angle: 0.25, faint: false },
  { ring: 3, angle: 3.35, faint: false },
  { ring: 4, angle: 0.9, faint: true },
  { ring: 4, angle: 4.1, faint: true },
];

const STAR_COUNT = 360;
const NEAR_Z = 24;
const MAX_Z = 1000;
const BASE_STAR_SPEED = 40;

const LOADER_DOTS = [
  { cx: "16.00", cy: "4.80", r: "2.05" },
  { cx: "23.92", cy: "8.08", r: "1.90" },
  { cx: "27.20", cy: "16.00", r: "1.75" },
  { cx: "23.92", cy: "23.92", r: "1.60" },
  { cx: "16.00", cy: "27.20", r: "1.45" },
  { cx: "8.08", cy: "23.92", r: "1.30" },
  { cx: "4.80", cy: "16.00", r: "1.18" },
  { cx: "8.08", cy: "8.08", r: "1.06" },
];

const MEMBERS = [
  {
    name: "Niko Rantanen", role: "AI Workflows Architect", discipline: "Systems & AI",
    ring: 2, angleDeg: 28, sizeRatio: 0.058,
    portrait: {
      keyLeft: true, bgTop: "#44444d", bgMid: "#222228", garment: "#18181c", headTilt: -2,
      hairFront: <path d="M41.5 44c1-13.5 9-19.5 18.5-19.5s17.5 6 18.5 19.5c-5-6.5-11-9.5-18.5-9.5s-13.5 3-18.5 9.5z" fill="#141418" />,
      collar: <path d="M47 83h26v12H47z" fill="#232329" />,
    },
  },
  {
    name: "Aria Nowak", role: "Interaction Designer", discipline: "Motion & Craft",
    ring: 2, angleDeg: -152, sizeRatio: 0.062,
    portrait: {
      keyLeft: false, bgTop: "#4f4f58", bgMid: "#25252c", garment: "#1d1d22", headTilt: 2.5,
      hairBack: <path d="M36 48c0-18 11-26 24-26s24 8 24 26l4 32H32l4-32z" fill="#15151a" />,
      hairFront: <path d="M42 45c2-13.5 9-18.5 18-18.5s16 5 18 18.5c-6-6-11-8.5-18-8.5s-12 2.5-18 8.5z" fill="#111115" />,
      collar: <path d="M44 85c5 5.5 10.5 8 16 8s11-2.5 16-8" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.3" />,
    },
  },
  {
    name: "Marcus Lind", role: "Staff Design Systems", discipline: "Architecture",
    ring: 3, angleDeg: -36, sizeRatio: 0.072,
    portrait: {
      keyLeft: true, bgTop: "#4c4c56", bgMid: "#212127", garment: "#19191e", headShiftX: -1,
      hairFront: <path d="M41.5 42.5c1.5-13 9.5-19 18.5-19s17 6 18.5 19c-4-5.5-10-8.5-18.5-8.5s-14.5 3-18.5 8.5z" fill="#16161b" />,
      glasses: <g stroke="#141418" strokeWidth="1.8" fill="rgba(255,255,255,0.08)"><rect x="46.5" y="45" width="11.5" height="7" rx="2" /><rect x="62" y="45" width="11.5" height="7" rx="2" /><line x1="58" y1="48" x2="62" y2="48" /></g>,
      collar: <path d="M46 82l14 16 14-16" fill="none" stroke="#5b5b64" strokeWidth="1.8" />,
    },
  },
  {
    name: "Clara Meyer", role: "Motion & 3D Lead", discipline: "Creative Direction",
    ring: 3, angleDeg: 54, sizeRatio: 0.076,
    portrait: {
      keyLeft: false, bgTop: "#555560", bgMid: "#26262d", garment: "#202026", headTilt: -2,
      hairBack: <path d="M35 47c0-18 11-26.5 25-26.5s25 8.5 25 26.5c0 16-3 34-6 42H41c-3-8-6-26-6-42z" fill="#18181d" />,
      hairFront: <path d="M41 44c2-14.5 10-20 19-20s17 5.5 19 20c-6-6-12-9-19-9s-13 3-19 9z" fill="#121216" />,
      collar: <path d="M45 84c6 4 10 5.5 15 5.5s9-1.5 15-5.5" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.4" />,
    },
  },
  {
    name: "Lucas Dubois", role: "Senior Visual Designer", discipline: "Brand & UI",
    ring: 3, angleDeg: 142, sizeRatio: 0.068,
    portrait: {
      keyLeft: true, bgTop: "#464650", bgMid: "#202025", garment: "#17171c", headTilt: 1.5,
      hairFront: <path d="M42 42c1-13 9-19 18-19s17 6 18 19c-5-4.5-11-7-18-7s-13 2.5-18 7z" fill="#141418" />,
      collar: <path d="M48 82c4 5 8 7 12 7s8-2 12-7" fill="none" stroke="#6f6f78" strokeWidth="1.6" />,
    },
  },
  {
    name: "Freya Weber", role: "Content Strategist", discipline: "Editorial & UX",
    ring: 3, angleDeg: -124, sizeRatio: 0.07,
    portrait: {
      keyLeft: false, bgTop: "#52525c", bgMid: "#24242b", garment: "#1e1e24",
      hairBack: <path d="M37 47c0-17 10-26 23-26s23 9 23 26l3 30H34l3-30z" fill="#17171c" />,
      hairFront: <path d="M42 44c2-13.5 9.5-19 18-19s16 5.5 18 19c-6-6.5-11.5-9.5-18-9.5s-12 3-18 9.5z" fill="#111115" />,
    },
  },
  {
    name: "Elena Kovacs", role: "Principal Product Designer", discipline: "Product Leadership",
    ring: 4, angleDeg: -96, sizeRatio: 0.088,
    portrait: {
      keyLeft: true, bgTop: "#d6d6dc", bgMid: "#9c9ca4", bgBot: "#5c5c64",
      skinHi: "#f2f2f5", skinMid: "#b6b6be", skinLow: "#4a4a52", garment: "#1c1c21", vignette: 0.24,
      hairBack: <path d="M35 48c0-18 11-27 25-27s25 9 25 27c0 16-3 33-7 41H42c-4-8-7-25-7-41z" fill="#19191d" />,
      hairFront: <path d="M41 44c2-14 10-20 19-20s17 6 19 20c-5-7-12-10-19-10s-14 3-19 10z" fill="#131317" />,
      collar: <path d="M47 84c4 6.5 9 9.5 13 9.5s9-3 13-9.5" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" />,
    },
  },
  {
    name: "Sofia Alvarez", role: "Lead Brand Designer", discipline: "Visual Identity",
    ring: 4, angleDeg: -10, sizeRatio: 0.078,
    portrait: {
      keyLeft: false, bgTop: "#54545e", bgMid: "#24242a", garment: "#1f1f25",
      hairBack: <circle cx="60" cy="27" r="9.5" fill="#151519" />,
      hairFront: <path d="M42.5 44c1.5-13.5 8.5-19.5 17.5-19.5s16 6 17.5 19.5c-5-7.5-10.5-11-17.5-11s-12.5 3.5-17.5 11z" fill="#121216" />,
      collar: <path d="M44 85c6 3.5 11 4.5 16 4.5s10-1 16-4.5" fill="none" stroke="rgba(255,255,255,0.34)" strokeWidth="1.4" />,
    },
  },
  {
    name: "Henrik Berg", role: "Staff Design Engineer", discipline: "Frontend & WebGL",
    ring: 4, angleDeg: 78, sizeRatio: 0.088,
    portrait: {
      keyLeft: true, bgTop: "#f0f0f3", bgMid: "#e8e8ec", bgBot: "#cacad0",
      skinHi: "#dadade", skinMid: "#8c8c94", skinLow: "#2a2a30", garment: "#141418", vignette: 0.16,
      hairFront: <path d="M42 42c1.5-13.5 9-19 18-19s16.5 5.5 18 19c-5-5-11-8-18-8s-13 3-18 8z" fill="#121215" />,
      shoulders: (<><path d="M16 122c3-24 19-39 44-39s41 15 44 39z" fill="#141418" /><rect x="47" y="79" width="26" height="14" rx="4" fill="#141418" /></>),
    },
  },
  {
    name: "Maja Petrova", role: "Lead UX Researcher", discipline: "Strategy & Insights",
    ring: 4, angleDeg: 118, sizeRatio: 0.076,
    portrait: {
      keyLeft: false, bgTop: "#4f4f58", bgMid: "#222228", garment: "#1c1c22",
      hairBack: <path d="M36 51c0-19 11-28 24-28s24 9 24 28c0 15-5 32-9 40H45c-4-8-9-25-9-40z" fill="#16161a" />,
      hairFront: <path d="M42 45c1.5-14 9.5-20 18-20s16.5 6 18 20c-4.5-6.5-10.5-9.5-18-9.5s-13.5 3-18 9.5z" fill="#101014" />,
    },
  },
  {
    name: "Mateo Silva", role: "Creative Technologist", discipline: "Prototyping",
    ring: 4, angleDeg: 176, sizeRatio: 0.078,
    portrait: {
      keyLeft: true, bgTop: "#4a4a53", bgMid: "#202026", garment: "#18181d",
      hairFront: <path d="M41.5 42.5c1.5-13.5 9.5-20 18.5-20s17 6.5 18.5 20c-5-6-11-9-18.5-9s-13.5 3-18.5 9z" fill="#131317" />,
      glasses: <g stroke="#18181d" strokeWidth="1.6" fill="rgba(255,255,255,0.06)"><circle cx="52" cy="49" r="5.2" /><circle cx="68" cy="49" r="5.2" /><line x1="57.2" y1="49" x2="62.8" y2="49" /></g>,
      collar: <path d="M48 82l12 13 12-13" fill="none" stroke="#62626b" strokeWidth="1.6" />,
    },
  },
];

function projectPoint(lat, lon) {
  const cosLat = Math.cos(lat);
  const x = cosLat * Math.sin(lon);
  const y0 = Math.sin(lat);
  const z0 = cosLat * Math.cos(lon);
  const y = y0 * COS_T - z0 * SIN_T;
  const z = y0 * SIN_T + z0 * COS_T;
  return { x: GLOBE_CX + GLOBE_R * x, y: GLOBE_CY - GLOBE_R * y, z };
}

function buildClippedPath(pts) {
  let d = "";
  let drawing = false;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    if (p.z >= 0) {
      d += drawing ? `L${p.x.toFixed(2)} ${p.y.toFixed(2)}` : `M${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
      drawing = true;
    } else {
      drawing = false;
    }
  }
  return d;
}

function createStar(panelW, panelH, randomDepth) {
  const angle = Math.random() * Math.PI * 2;
  const spread = 0.12 + Math.pow(Math.random(), 0.72) * 1.15;
  const maxSpan = Math.max(panelW, panelH, 600) * 0.78;
  const isForeground = Math.random() < 0.08;
  const z = randomDepth ? NEAR_Z + Math.random() * (MAX_Z - NEAR_Z) : MAX_Z * (0.86 + Math.random() * 0.14);
  return {
    x: Math.cos(angle) * spread * maxSpan,
    y: Math.sin(angle) * spread * maxSpan,
    z,
    pz: z,
    speedMult: isForeground ? 1.38 + Math.random() * 0.45 : 0.75 + Math.random() * 0.45,
    sizeMult: isForeground ? 1.45 + Math.random() * 0.45 : 0.78 + Math.random() * 0.4,
    isForeground,
    twinkleSpeed: 0.5 + Math.random() * 1.1,
    phase: Math.random() * Math.PI * 2,
    rgb: "255, 255, 255",
  };
}

function PortraitSVG({ cfg, gid, filmGrainId }) {
  const keyX = cfg.keyLeft ? "26%" : "74%";
  const bgTop = cfg.bgTop || "#323238";
  const bgMid = cfg.bgMid || "#1b1b20";
  const bgBot = cfg.bgBot || "#0c0c0f";
  const skinHi = cfg.skinHi || "#dedee2";
  const skinMid = cfg.skinMid || "#888890";
  const skinLow = cfg.skinLow || "#26262c";
  const garment = cfg.garment || "#17171b";
  const headShiftX = cfg.headShiftX || 0;
  const headTilt = cfg.headTilt || 0;
  const rimColor = cfg.rimColor || "rgba(255,255,255,0.45)";
  const vignette = cfg.vignette ?? 0.42;

  return (
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" filter={`url(#${filmGrainId})`}>
      <defs>
        <radialGradient id={`${gid}-bg`} cx={keyX} cy="24%" r="82%">
          <stop offset="0%" stopColor={bgTop} />
          <stop offset="56%" stopColor={bgMid} />
          <stop offset="100%" stopColor={bgBot} />
        </radialGradient>
        <linearGradient id={`${gid}-skin`} x1={cfg.keyLeft ? "0" : "1"} y1="0" x2={cfg.keyLeft ? "1" : "0"} y2="1">
          <stop offset="0%" stopColor={skinHi} />
          <stop offset="48%" stopColor={skinMid} />
          <stop offset="100%" stopColor={skinLow} />
        </linearGradient>
        <linearGradient id={`${gid}-rim`} x1={cfg.keyLeft ? "0" : "1"} y1="0" x2={cfg.keyLeft ? "1" : "0"} y2="0.4">
          <stop offset="0%" stopColor={rimColor} />
          <stop offset="40%" stopColor="rgba(255,255,255,0.06)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
        <radialGradient id={`${gid}-vig`} cx="50%" cy="50%" r="54%">
          <stop offset="68%" stopColor="rgba(0,0,0,0)" />
          <stop offset="100%" stopColor={`rgba(0,0,0,${vignette})`} />
        </radialGradient>
      </defs>
      <rect width="120" height="120" fill={`url(#${gid}-bg)`} />
      <g transform={`translate(${headShiftX},0) rotate(${headTilt} 60 54)`}>
        {cfg.hairBack}
        <path d="M51 64h18l2 22H49z" fill={`url(#${gid}-skin)`} opacity="0.88" />
        {cfg.shoulders || <path d="M16 122c3-24 20-38 44-38s41 14 44 38z" fill={garment} />}
        {cfg.collar}
        <path d="M60 28c-10.5 0-17.5 8.5-17.5 21.5 0 11.8 6.5 22.8 17.5 22.8s17.5-11 17.5-22.8C77.5 36.5 70.5 28 60 28z" fill={`url(#${gid}-skin)`} />
        <path d="M60 28c-10.5 0-17.5 8.5-17.5 21.5 0 11.8 6.5 22.8 17.5 22.8s17.5-11 17.5-22.8C77.5 36.5 70.5 28 60 28z" fill={`url(#${gid}-rim)`} />
        <path d="M46.5 58.5c3.2 8.2 8.2 12.2 13.5 12.2s10.3-4 13.5-12.2" fill="none" stroke="rgba(0,0,0,0.22)" strokeWidth="2.2" />
        {cfg.hairFront}
        {cfg.glasses}
      </g>
      <rect width="120" height="120" fill={`url(#${gid}-vig)`} />
    </svg>
  );
}

export default function BoutiqueAboutUs() {
  const uid = useId().replace(/:/g, "");
  const filmGrainId = `filmGrain-${uid}`;
  const ring1ArcGradId = `ring1ArcGrad-${uid}`;

  const cosmicPanelRef = useRef(null);
  const starfieldCanvasRef = useRef(null);
  const orbitStageRef = useRef(null);
  const ring1ArcWrapRef = useRef(null);
  const tooltipRef = useRef(null);
  const latPathRefs = useRef([]);
  const lonPathRefs = useRef([]);
  const orbitNodeRefs = useRef([]);
  const portraitBtnRefs = useRef([]);

  const hoveredIdxRef = useRef(null);
  const ringMultiplierRef = useRef({
    1: { current: 1, target: 1 },
    2: { current: 1, target: 1 },
    3: { current: 1, target: 1 },
    4: { current: 1, target: 1 },
  });
  const portraitStatesRef = useRef(
    MEMBERS.map((m) => ({
      angleRad: (m.angleDeg * Math.PI) / 180,
      currentScale: 1,
      targetScale: 1,
    }))
  );

  const [hoveredIdx, setHoveredIdx] = useState(null);

  const positionTooltip = (idx) => {
    const cosmicPanel = cosmicPanelRef.current;
    const btn = portraitBtnRefs.current[idx];
    const tooltip = tooltipRef.current;
    if (!cosmicPanel || !btn || !tooltip) return;
    const panelRect = cosmicPanel.getBoundingClientRect();
    const elRect = btn.getBoundingClientRect();
    const cx = elRect.left - panelRect.left + elRect.width / 2;
    const cy = elRect.top - panelRect.top;
    const placeBelow = cy < 76;
    const top = placeBelow ? cy + elRect.height + 10 : cy - 66;
    const halfTooltip = Math.min(115, panelRect.width * 0.42);
    const left = Math.max(halfTooltip, Math.min(panelRect.width - halfTooltip, cx));
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  };

  const handlePortraitEnter = (idx) => {
    const member = MEMBERS[idx];
    hoveredIdxRef.current = idx;
    ringMultiplierRef.current[member.ring].target = 0;
    portraitStatesRef.current[idx].targetScale = 1.18;
    setHoveredIdx(idx);
    positionTooltip(idx);
  };

  const handlePortraitLeave = (idx) => {
    const member = MEMBERS[idx];
    ringMultiplierRef.current[member.ring].target = 1;
    portraitStatesRef.current[idx].targetScale = 1;
    if (hoveredIdxRef.current === idx) {
      hoveredIdxRef.current = null;
      setHoveredIdx(null);
    }
  };

  useEffect(() => {
    const cosmicPanel = cosmicPanelRef.current;
    const starfieldCanvas = starfieldCanvasRef.current;
    const orbitStage = orbitStageRef.current;
    const ring1ArcWrap = ring1ArcWrapRef.current;
    if (!cosmicPanel || !starfieldCanvas || !orbitStage || !ring1ArcWrap) return undefined;

    const starCtx = starfieldCanvas.getContext("2d");
    if (!starCtx) return undefined;

    const nodeAngles = ORBIT_NODES.map((n) => n.angle);
    ringMultiplierRef.current = {
      1: { current: 1, target: 1 },
      2: { current: 1, target: 1 },
      3: { current: 1, target: 1 },
      4: { current: 1, target: 1 },
    };
    portraitStatesRef.current = MEMBERS.map((m) => ({
      angleRad: (m.angleDeg * Math.PI) / 180,
      currentScale: 1,
      targetScale: 1,
    }));

    let globeAngle = 0;
    let ring1ArcAngleDeg = 0;
    let panelW = 0;
    let panelH = 0;
    let stageSize = 520;
    let stars = [];
    let targetPX = 0;
    let targetPY = 0;
    let currentPX = 0;
    let currentPY = 0;

    function updateGlobe(dt) {
      globeAngle += dt * GLOBE_SPEED;
      for (let i = 0; i < LAT_ANGLES.length; i++) {
        const el = latPathRefs.current[i];
        if (!el) continue;
        const pts = [];
        for (let s = 0; s <= SAMPLES; s++) {
          pts.push(projectPoint(LAT_ANGLES[i], (s / SAMPLES) * Math.PI * 2));
        }
        el.setAttribute("d", buildClippedPath(pts));
      }
      for (let m = 0; m < MERIDIAN_COUNT; m++) {
        const el = lonPathRefs.current[m];
        if (!el) continue;
        const lon = globeAngle + (m * Math.PI * 2) / MERIDIAN_COUNT;
        const pts = [];
        for (let s = 0; s <= SAMPLES; s++) {
          pts.push(projectPoint(-Math.PI / 2 + (s / SAMPLES) * Math.PI, lon));
        }
        el.setAttribute("d", buildClippedPath(pts));
      }
    }

    function resizeCosmic() {
      const rect = cosmicPanel.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      panelW = Math.max(1, rect.width);
      panelH = Math.max(1, rect.height);
      stageSize = Math.min(panelW, panelH) * 0.94;
      cosmicPanel.style.setProperty("--stage", `${stageSize.toFixed(1)}px`);
      starfieldCanvas.width = Math.floor(panelW * dpr);
      starfieldCanvas.height = Math.floor(panelH * dpr);
      starCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: STAR_COUNT }, () => createStar(panelW, panelH, true));
    }

    const handleMouseMove = (e) => {
      const rect = cosmicPanel.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetPX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetPY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const handleMouseLeave = () => {
      targetPX = 0;
      targetPY = 0;
    };

    cosmicPanel.addEventListener("mousemove", handleMouseMove);
    cosmicPanel.addEventListener("mouseleave", handleMouseLeave);
    resizeCosmic();

    let ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => {
        const rect = cosmicPanel.getBoundingClientRect();
        if (Math.abs(rect.width - panelW) > 0.5 || Math.abs(rect.height - panelH) > 0.5) {
          resizeCosmic();
        }
      });
      ro.observe(cosmicPanel);
    } else {
      window.addEventListener("resize", resizeCosmic);
    }

    let lastTime = 0;
    let rafId = 0;

    function frame(now) {
      const dt = lastTime === 0 ? 0 : Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      updateGlobe(dt);

      currentPX += (targetPX - currentPX) * 0.06;
      currentPY += (targetPY - currentPY) * 0.06;
      orbitStage.style.transform = `translate3d(${(currentPX * 6).toFixed(2)}px, ${(currentPY * 6).toFixed(2)}px, 0)`;

      starCtx.clearRect(0, 0, panelW, panelH);
      const cx = panelW / 2 + currentPX * -10;
      const cy = panelH / 2 + currentPY * -10;
      const focal = Math.min(panelW, panelH) * 0.52;
      const clearRadius = stageSize * 0.14;
      const fadeOutRadius = stageSize * 0.3;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.pz = s.z;
        s.z -= BASE_STAR_SPEED * s.speedMult * dt;
        s.phase += s.twinkleSpeed * dt;

        if (s.z <= NEAR_Z) {
          stars[i] = createStar(panelW, panelH, false);
          continue;
        }
        const sx = cx + (s.x / s.z) * focal;
        const sy = cy + (s.y / s.z) * focal;
        const px = cx + (s.x / s.pz) * focal;
        const py = cy + (s.y / s.pz) * focal;

        if (sx < -40 || sx > panelW + 40 || sy < -40 || sy > panelH + 40) {
          stars[i] = createStar(panelW, panelH, false);
          continue;
        }

        const depth = 1 - s.z / MAX_Z;
        const distFromCenter = Math.hypot(sx - cx, sy - cy);
        const centerEnvelope =
          distFromCenter <= clearRadius
            ? 0
            : Math.min(1, (distFromCenter - clearRadius) / (fadeOutRadius - clearRadius));
        const smoothCenter = centerEnvelope * centerEnvelope * (3 - 2 * centerEnvelope);
        const twinkle = 0.82 + 0.18 * Math.sin(s.phase);
        const alpha = Math.min(0.92, (0.12 + depth * 0.86) * smoothCenter * twinkle);
        if (alpha <= 0.01) continue;

        const dx = sx - px;
        const dy = sy - py;
        const trailLen = Math.hypot(dx, dy);
        if (trailLen > 0.35) {
          const stretch = s.isForeground ? 2.6 : 1.9;
          const tx = sx - dx * stretch;
          const ty = sy - dy * stretch;
          const trailGrad = starCtx.createLinearGradient(tx, ty, sx, sy);
          trailGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
          trailGrad.addColorStop(1, `rgba(255, 255, 255, ${(alpha * 0.62).toFixed(3)})`);
          starCtx.strokeStyle = trailGrad;
          starCtx.lineWidth = Math.max(0.4, (0.35 + depth * 1.15) * s.sizeMult * 0.72);
          starCtx.lineCap = "round";
          starCtx.beginPath();
          starCtx.moveTo(tx, ty);
          starCtx.lineTo(sx, sy);
          starCtx.stroke();
        }

        const radius = (0.35 + depth * 1.55) * s.sizeMult;
        starCtx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        starCtx.beginPath();
        starCtx.arc(sx, sy, radius, 0, Math.PI * 2);
        starCtx.fill();

        if (s.isForeground && depth > 0.45) {
          starCtx.fillStyle = `rgba(255, 255, 255, ${(alpha * 0.18).toFixed(3)})`;
          starCtx.beginPath();
          starCtx.arc(sx, sy, radius * 2.4, 0, Math.PI * 2);
          starCtx.fill();
        }
      }

      const maskGrad = starCtx.createRadialGradient(panelW / 2, panelH / 2, 0, panelW / 2, panelH / 2, stageSize * 0.24);
      maskGrad.addColorStop(0, "rgba(11, 11, 14, 0.78)");
      maskGrad.addColorStop(0.55, "rgba(11, 11, 14, 0.36)");
      maskGrad.addColorStop(1, "rgba(11, 11, 14, 0)");
      starCtx.fillStyle = maskGrad;
      starCtx.fillRect(0, 0, panelW, panelH);

      ring1ArcAngleDeg = (ring1ArcAngleDeg + (360 / 64) * dt) % 360;
      ring1ArcWrap.style.transform = `translate(-50%, -50%) rotate(${ring1ArcAngleDeg.toFixed(2)}deg)`;

      const multipliers = ringMultiplierRef.current;
      for (const r of [1, 2, 3, 4]) {
        multipliers[r].current += (multipliers[r].target - multipliers[r].current) * 0.09;
      }

      for (let i = 0; i < ORBIT_NODES.length; i++) {
        const n = ORBIT_NODES[i];
        const el = orbitNodeRefs.current[i];
        if (!el) continue;
        nodeAngles[i] += RING_ANGULAR_SPEED[n.ring] * dt * multipliers[n.ring].current;
        const radius = stageSize * (RING_DIAMETER_RATIO[n.ring] / 2);
        const x = Math.cos(nodeAngles[i]) * radius;
        const y = Math.sin(nodeAngles[i]) * radius;
        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(2)}px), 0)`;
      }

      const portraitStates = portraitStatesRef.current;
      for (let i = 0; i < MEMBERS.length; i++) {
        const m = MEMBERS[i];
        const el = portraitBtnRefs.current[i];
        if (!el) continue;
        const p = portraitStates[i];
        p.angleRad += RING_ANGULAR_SPEED[m.ring] * dt * multipliers[m.ring].current;
        p.currentScale += (p.targetScale - p.currentScale) * 0.14;
        const radius = stageSize * (RING_DIAMETER_RATIO[m.ring] / 2);
        const x = Math.cos(p.angleRad) * radius;
        const y = Math.sin(p.angleRad) * radius;
        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(2)}px), 0) scale(${p.currentScale.toFixed(3)})`;
      }

      if (hoveredIdxRef.current !== null) {
        positionTooltip(hoveredIdxRef.current);
      }

      rafId = requestAnimationFrame(frame);
    }

    updateGlobe(0);
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      cosmicPanel.removeEventListener("mousemove", handleMouseMove);
      cosmicPanel.removeEventListener("mouseleave", handleMouseLeave);
      if (ro) ro.disconnect();
      else window.removeEventListener("resize", resizeCosmic);
    };
  }, []);

  const activeMember = hoveredIdx !== null ? MEMBERS[hoveredIdx] : null;

  return (
    <div id="about-section" className="about-page">
      <style>{STYLES}</style>
      <svg width="0" height="0" style={{ position: "absolute", pointerEvents: "none" }} aria-hidden="true">
        <defs>
          <filter id={filmGrainId} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" stitchTiles="stitch" result="noise" />
            <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
            <feComponentTransfer in="grayNoise" result="softNoise">
              <feFuncA type="linear" slope="0.065" />
            </feComponentTransfer>
            <feBlend in="SourceGraphic" in2="softNoise" mode="overlay" />
          </filter>
        </defs>
      </svg>

      <div className="about-wrapper">
        <section className="about-section" aria-label="About Us">
          <article className="panel-left">
            <div className="editorial-top">
              <p className="eyebrow">ABOUT US</p>
              <h1 className="editorial-headline">
                A boutique design team
                <br className="lb" /> that turns ideas into
                <br className="lb" /> powerful digital
                <br className="lb" /> experiences
              </h1>
              <p className="editorial-body">
                We&apos;re not a freelancer who disappears after delivery. Not a 200-person
                <br className="lb" /> agency where you&apos;ll never meet a senior. We&apos;re a boutique, embedded
                <br className="lb" /> design team and the longer we work together, the sharper we get.
              </p>
            </div>

            <div className="highlights-row">
              <div className="highlight-item">
                <svg className="icon-globe" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <circle cx="14" cy="14" r="10.8" stroke="#eceae5" strokeWidth="1.25" />
                  <g stroke="#eceae5" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" fill="none">
                    {LAT_ANGLES.map((_, i) => (
                      <path key={`lat-${i}`} ref={(el) => { latPathRefs.current[i] = el; }} />
                    ))}
                    {Array.from({ length: MERIDIAN_COUNT }, (_, i) => (
                      <path key={`lon-${i}`} ref={(el) => { lonPathRefs.current[i] = el; }} />
                    ))}
                  </g>
                </svg>
                <div className="highlight-copy">
                  <h3 className="highlight-title">Europe based</h3>
                  <p className="highlight-sub">Remote-friendly team growing fast</p>
                </div>
              </div>

              <div className="highlight-item">
                <svg className="icon-loader" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  {LOADER_DOTS.map((dot, i) => (
                    <circle key={i} cx={dot.cx} cy={dot.cy} r={dot.r} fill="#eceae5" />
                  ))}
                </svg>
                <div className="highlight-copy">
                  <h3 className="highlight-title">Senior team, lasting results</h3>
                  <p className="highlight-sub">We focus on quality over quantity</p>
                </div>
              </div>
            </div>
          </article>

          <section className="panel-right" ref={cosmicPanelRef} aria-label="Senior team orbital showcase">
            <canvas className="starfield" ref={starfieldCanvasRef} aria-hidden="true" />

            <div className="orbit-stage" ref={orbitStageRef}>
              <div className="rings-layer" aria-hidden="true">
                <div
                  className="orbit-ring orbit-ring-1"
                  style={{
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    boxShadow: "none",
                  }}
                />
                <div
                  className="orbit-ring orbit-ring-2"
                  style={{
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    boxShadow: "none",
                  }}
                />
                <div
                  className="orbit-ring orbit-ring-3"
                  style={{
                    border: "1px solid rgba(255, 255, 255, 0.065)",
                    boxShadow: "none",
                  }}
                />
                <div
                  className="orbit-ring orbit-ring-4"
                  style={{
                    border: "1px solid rgba(255, 255, 255, 0.05)",
                    boxShadow: "none",
                  }}
                />

                <div className="ring-1-arc-wrap" ref={ring1ArcWrapRef}>
                  <svg className="ring-1-arc-svg" viewBox="0 0 200 200" fill="none">
                    <defs>
                      <linearGradient id={ring1ArcGradId} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                        <stop offset="45%" stopColor="rgba(255,255,255,0.28)" />
                        <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 100 0 A 100 100 0 0 1 196.6 74.1"
                      stroke={`url(#${ring1ArcGradId})`}
                      strokeWidth="1.35"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                {ORBIT_NODES.map((n, i) => (
                  <div
                    key={i}
                    ref={(el) => { orbitNodeRefs.current[i] = el; }}
                    className={`orbit-node${n.faint ? " is-faint" : ""}`}
                  />
                ))}
              </div>

              <div className="orbit-center">
                <h2 className="cosmic-headline">
                  Real humans,
                  <br />
                  amplified with AI
                </h2>
                <p className="cosmic-sublabel">SENIOR TEAM, AI-SPEED</p>
              </div>

              <div className={`portraits-layer${hoveredIdx !== null ? " has-hover" : ""}`}>
                {MEMBERS.map((m, idx) => (
                  <button
                    key={m.name}
                    ref={(el) => { portraitBtnRefs.current[idx] = el; }}
                    type="button"
                    className={`orbit-portrait${hoveredIdx === idx ? " is-hovered" : ""}`}
                    aria-label={`${m.name} — ${m.role}`}
                    style={{
                      width: `calc(var(--stage) * ${m.sizeRatio})`,
                      height: `calc(var(--stage) * ${m.sizeRatio})`,
                    }}
                    onMouseEnter={() => handlePortraitEnter(idx)}
                    onMouseLeave={() => handlePortraitLeave(idx)}
                    onFocus={() => handlePortraitEnter(idx)}
                    onBlur={() => handlePortraitLeave(idx)}
                  >
                    <PortraitSVG cfg={m.portrait} gid={`ptg-${uid}-${idx}`} filmGrainId={filmGrainId} />
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`member-tooltip${activeMember ? " is-visible" : ""}`}
              ref={tooltipRef}
              role="tooltip"
              aria-hidden={!activeMember}
            >
              <div className="tooltip-name">{activeMember?.name ?? ""}</div>
              <div className="tooltip-role">{activeMember?.role ?? ""}</div>
              <div className="tooltip-discipline">{activeMember?.discipline ?? ""}</div>
            </div>
          </section>
        </section>
      </div>
    </div>
  );
}