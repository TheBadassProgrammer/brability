import { useEffect, useRef, useState, useCallback } from 'react';

/* ── Constants, data & helpers ────────────────────────────────────────────── */
const EMAIL = 'admin@brability.com';
const MAX_STEP = 7;
const SPREAD_MS = 860;

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

const SERVICES = [
  { rank: 'K', suit: 'spade', sym: '♠', motif: 'crown', eye: 'I · ACQUISITION', name: 'Marketing', lines: ['Marketing'], cat: 'Marketing That Finds Buyers', val: 'LEADS & SALES', lbl: 'Full-Funnel Performance', sum: 'Targeted campaigns across Meta, Google, and social engineered to capture qualified buyers — with clear reporting and full account ownership.', items: ['Meta & Google paid acquisition', 'SEO & local search visibility', 'Social content & creative direction', 'Conversion tracking & attribution'] },
  { rank: 'Q', suit: 'club', sym: '♣', motif: 'arch', eye: 'II · COMMERCE', name: 'Websites & Stores', lines: ['Websites', '& Stores'], cat: 'Websites That Convert', val: 'EN · AR', lbl: 'Native Right-to-Left Craft', sum: 'Custom sites, WordPress, and Shopify engineered for speed, conversion, and effortless upkeep — bilingual from day one.', items: ['Custom builds, WordPress & Shopify', 'Native English & Arabic (RTL)', 'Speed & conversion tracking', 'Intuitive client-side editing'] },
  { rank: 'J', suit: 'heart', sym: '♥', motif: 'signal', eye: 'III · PRODUCTS', name: 'Mobile Apps', lines: ['Mobile', 'Apps'], cat: 'Apps People Keep Using', val: 'iOS · ANDROID', lbl: 'End-to-End Product Launch', sum: 'Smooth mobile experiences architected around repeat engagement, clean scalability, and seamless store launch across both platforms.', items: ['UX flows & clickable prototypes', 'iOS & Android development', 'Payments, auth & live sync', 'App Store & Play Store launch'] },
  { rank: '10', suit: 'diamond', sym: '♦', motif: 'neural', eye: 'IV · AUTOMATION', name: 'AI Agents & Chatbots', lines: ['AI Agents', '& Chatbots'], cat: 'Agents That Answer', val: '24 / 7', lbl: 'WhatsApp, Web & CRM', sum: 'Custom assistants trained on your offer and tone to answer instantly, qualify leads around the clock, and route hot buyers to your team.', items: ['WhatsApp, web & social agents', 'Lead capture & booking flows', 'Trained on your docs & tone', 'CRM sync & human handoff'] },
  { rank: 'A', suit: 'spade', sym: '♠', motif: 'ace', eye: 'V · HOSPITALITY', name: 'Restaurant Growth Pack', lines: ['Restaurant', 'Growth Pack'], cat: 'Always Answering', val: '4-IN-1', lbl: 'Complete Hospitality System', sum: 'One unified system built for restaurants — uniting QR dining, instant WhatsApp responses, Google review growth, and repeat-guest offers.', items: ['Bilingual interactive QR menu', 'WhatsApp orders & replies', 'Automated Google review capture', 'Repeat-guest offers & follow-ups'] },
];

const SUITS = {
  spade: 'M0-11C2-6 9-2 9 3.5C9 7.2 5.8 9.2 3 8C1.8 7.5 1 6.5.6 5.6L2.2 11H-2.2L-.6 5.6C-1 6.5-1.8 7.5-3 8C-5.8 9.2-9 7.2-9 3.5C-9-2-2-6 0-11Z',
  club: 'M0-10.5A4.6 4.6 0 1 1-3.8-2.8A4.6 4.6 0 1 1-1.2 5.2L-2.5 11H2.5L1.2 5.2A4.6 4.6 0 1 1 3.8-2.8A4.6 4.6 0 1 1 0-10.5Z',
  heart: 'M0 10C-3 7-9.5 2-9.5-3.5C-9.5-7.5-6-10-2.8-8.8C-1.2-8.2-.3-7 0-5.6C.3-7 1.2-8.2 2.8-8.8C6-10 9.5-7.5 9.5-3.5C9.5 2 3 7 0 10Z',
  diamond: 'M0-11.5L8.2 0 0 11.5-8.2 0Z',
};

/* ── Embedded styles (exact match to Black Foil Services Deck) ────────────── */
const DECK_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600&display=swap');

  :root{
    --stock:linear-gradient(132deg,rgba(78,82,90,.42),rgba(32,34,38,.28) 28%,rgba(12,12,15,.9) 56%,rgba(6,6,8,.98) 85%,rgba(32,34,38,.22)),repeating-linear-gradient(45deg,rgba(255,255,255,.032) 0 1px,transparent 1px 3px),repeating-linear-gradient(-45deg,rgba(255,255,255,.026) 0 1px,rgba(0,0,0,.14) 1px 3px);
    --foil:linear-gradient(112deg,transparent 18%,rgba(255,255,255,.34) 44%,transparent 62%),linear-gradient(180deg,#fff,#e6eaf2 20%,#a9b0be 42%,#e8ecf4 58%,#858d9d 80%,#b8bfc9);
  }
  .font-display{font-family:'Cinzel',Georgia,serif}
  .deck-root{position:relative;width:100%;height:100vh;height:100svh;overflow:hidden;overscroll-behavior:auto;background:#050506;color:#e4e6ea;font-family:'Inter',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
  .table-backdrop{background-color:#050506;background-image:radial-gradient(ellipse 68% 58% at 50% 42%,rgba(56,58,64,.36),rgba(20,21,24,.58) 42%,rgba(5,5,6,.98) 88%),radial-gradient(circle at 18% 12%,rgba(120,124,134,.14),transparent 45%),radial-gradient(circle at 82% 85%,rgba(40,42,48,.18),transparent 50%),linear-gradient(160deg,#101114,#070709 55%,#030304)}
  .table-veins{background-image:repeating-linear-gradient(115deg,transparent 0 48px,rgba(255,255,255,.008) 49px,transparent 50px),repeating-linear-gradient(-28deg,transparent 0 72px,rgba(0,0,0,.25) 73px,transparent 75px)}

  .deck-stage{perspective:1800px;perspective-origin:50% 45%}
  .playing-card,.card-inner,.card-face,.card-stock-core,.card-flip-shade,.card-glare{border-radius:18px}
  .card-face,.card-flip-shade,.card-glare,.card-stock-core,.card-edge-shadow{position:absolute;inset:0}
  .card-table-shadow,.card-stock-core,.card-edge,.card-flip-shade,.card-glare,.card-sweep,.card-edge-shadow{pointer-events:none}
  .card-edge,.card-face{backface-visibility:hidden;-webkit-backface-visibility:hidden}
  .playing-card{position:absolute;left:50%;top:50%;transform-origin:center;cursor:pointer;will-change:transform,opacity;transform-style:preserve-3d;transition:transform .92s cubic-bezier(.22,1,.36,1),opacity .55s ease}
  .playing-card.is-flip-pacing{transition:transform 1.48s cubic-bezier(.22,1,.36,1),opacity .55s ease}
  .playing-card.is-tilting{transition:transform .16s cubic-bezier(.16,1,.3,1);transition-delay:0ms!important}
  .playing-card.is-spreading,.playing-card.is-spreading .card-face{transition:none!important;pointer-events:none!important}
  .card-table-shadow{position:absolute;inset:2%;border-radius:22px;opacity:0;transform:translate3d(0,12px,-24px) scale(.96);background:radial-gradient(ellipse 52% 54% at 50% 50%,rgba(0,0,0,.92),rgba(0,0,0,.56) 44%,rgba(0,0,0,.14) 72%,transparent);will-change:transform,opacity}
  .card-inner{position:relative;width:100%;height:100%;transform-style:preserve-3d;will-change:transform;transform:rotateY(0deg);transition:transform 1.5s cubic-bezier(.22,1,.36,1)}
  .playing-card.is-flipped .card-inner{transform:rotateY(180deg)}

  .card-stock-core{transform:translateZ(0);background:linear-gradient(135deg,#4a4f59,#15161a 48%,#3a3e47);border:1px solid rgba(255,255,255,.2)}
  .card-edge{position:absolute;top:18px;bottom:18px;width:4px;background:linear-gradient(180deg,#262830,#8e94a2 18%,#1d1f24 44%,#d4d9e3 64%,#23262d 84%,#121316);box-shadow:inset 0 0 1px rgba(255,255,255,.35)}
  .card-edge-left{left:-2px;transform:rotateY(-90deg)}
  .card-edge-right{right:-2px;transform:rotateY(90deg)}

  .playing-card.flip-drama-to-back .card-inner{animation:cardFlipToBack 1.85s var(--flip-delay,0ms) both}
  .playing-card.flip-drama-to-front .card-inner{animation:cardFlipToFront 1.62s var(--flip-delay,0ms) both}
  .playing-card.flip-drama-to-back .card-table-shadow{animation:shadowFlipToBack 1.85s var(--flip-delay,0ms) both}
  .playing-card.flip-drama-to-front .card-table-shadow{animation:shadowFlipToFront 1.62s var(--flip-delay,0ms) both}
  .playing-card.flip-drama-to-back .card-front .card-flip-shade{animation:shadeFlipOut 1.85s var(--flip-delay,0ms) both}
  .playing-card.flip-drama-to-back .card-back .card-flip-shade{animation:shadeFlipIn 1.85s var(--flip-delay,0ms) both}
  .playing-card.flip-drama-to-front .card-back .card-flip-shade{animation:shadeFlipOut 1.62s var(--flip-delay,0ms) both}
  .playing-card.flip-drama-to-front .card-front .card-flip-shade{animation:shadeFlipIn 1.62s var(--flip-delay,0ms) both}
  @keyframes cardFlipToBack{
    0%{transform:rotateY(0deg) rotateX(0deg) rotateZ(0deg) translate3d(0,0,0) scale(1);animation-timing-function:cubic-bezier(.32,.04,.62,.36)}
    14%{transform:rotateY(18deg) rotateX(4.5deg) rotateZ(-.8deg) translate3d(0,-6px,28px) scale(1.012);animation-timing-function:cubic-bezier(.28,.48,.42,1)}
    48%{transform:rotateY(90deg) rotateX(9deg) rotateZ(-1.6deg) translate3d(0,-18px,118px) scale(1.04);animation-timing-function:cubic-bezier(.45,.06,.64,.92)}
    76%{transform:rotateY(174deg) rotateX(-2.8deg) rotateZ(.6deg) translate3d(0,1px,22px) scale(1.012);animation-timing-function:cubic-bezier(.22,1,.36,1)}
    87%{transform:rotateY(184.5deg) rotateX(-1.3deg) rotateZ(.25deg) translate3d(0,2px,5px) scale(1.004);animation-timing-function:cubic-bezier(.37,0,.63,1)}
    100%{transform:rotateY(180deg) rotateX(0deg) rotateZ(0deg) translate3d(0,0,0) scale(1)}
  }
  @keyframes cardFlipToFront{
    0%{transform:rotateY(180deg) rotateX(0deg) rotateZ(0deg) translate3d(0,0,0) scale(1);animation-timing-function:cubic-bezier(.32,.04,.62,.36)}
    14%{transform:rotateY(162deg) rotateX(-4deg) rotateZ(.7deg) translate3d(0,-5px,24px) scale(1.01);animation-timing-function:cubic-bezier(.28,.48,.42,1)}
    48%{transform:rotateY(90deg) rotateX(-7.5deg) rotateZ(1.4deg) translate3d(0,-16px,106px) scale(1.035);animation-timing-function:cubic-bezier(.45,.06,.64,.92)}
    76%{transform:rotateY(6deg) rotateX(2.4deg) rotateZ(-.5deg) translate3d(0,1px,18px) scale(1.01);animation-timing-function:cubic-bezier(.22,1,.36,1)}
    88%{transform:rotateY(-3.8deg) rotateX(1deg) rotateZ(-.2deg) translate3d(0,1.5px,4px) scale(1.003);animation-timing-function:cubic-bezier(.37,0,.63,1)}
    100%{transform:rotateY(0deg) rotateX(0deg) rotateZ(0deg) translate3d(0,0,0) scale(1)}
  }
  @keyframes shadowFlipToBack{
    0%,100%{transform:translate3d(0,12px,-24px) scale(.96);opacity:0}
    14%{transform:translate3d(5px,18px,-28px) scaleX(.88) scaleY(.98);opacity:.42}
    48%{transform:translate3d(20px,38px,-36px) scaleX(.3) scaleY(1.06);opacity:.18}
    76%{transform:translate3d(5px,18px,-28px) scaleX(.92) scaleY(.98);opacity:.48}
    87%{transform:translate3d(1px,13px,-25px) scaleX(.97) scaleY(.96);opacity:.34}
  }
  @keyframes shadowFlipToFront{
    0%,100%{transform:translate3d(0,12px,-24px) scale(.96);opacity:0}
    14%{transform:translate3d(-4px,17px,-28px) scaleX(.88) scaleY(.98);opacity:.4}
    48%{transform:translate3d(16px,34px,-34px) scaleX(.32) scaleY(1.05);opacity:.18}
    76%{transform:translate3d(4px,17px,-28px) scaleX(.92) scaleY(.98);opacity:.46}
    88%{transform:translate3d(1px,13px,-25px) scaleX(.97) scaleY(.96);opacity:.32}
  }
  @keyframes shadeFlipOut{0%{opacity:0}34%{opacity:.44}48%,100%{opacity:.62}}
  @keyframes shadeFlipIn{0%{opacity:.68}48%{opacity:.64}76%{opacity:.14}100%{opacity:0}}

  .card-face,.modal-mini-card{background-color:#0b0b0d;background-image:var(--stock)}
  .card-face{overflow:hidden;box-shadow:0 1px 0 rgba(255,255,255,.18) inset,1px 0 0 rgba(255,255,255,.09) inset,0 -1px 0 rgba(0,0,0,.95) inset,-1px 0 0 rgba(0,0,0,.85) inset,0 32px 68px -10px rgba(0,0,0,.92),0 10px 24px -6px rgba(0,0,0,.85),0 0 0 1px rgba(255,255,255,.08);transition:box-shadow .4s ease,filter .6s ease}
  .card-front{transform:rotateY(0deg) translateZ(2px)}
  .card-back{transform:rotateY(180deg) translateZ(2px);background-color:#08080a;background-image:radial-gradient(ellipse 85% 60% at 22% 14%,rgba(68,72,82,.28),transparent 62%),linear-gradient(145deg,rgba(28,30,36,.95),rgba(10,10,13,.98) 46%,#050507),repeating-linear-gradient(45deg,rgba(255,255,255,.022) 0 1px,transparent 1px 3px)}
  .card-flip-shade{z-index:8;opacity:0;background:linear-gradient(118deg,rgba(0,0,0,.72),rgba(0,0,0,.42) 52%,rgba(0,0,0,.85))}
  .card-face::before{content:'';position:absolute;inset:0;border-radius:18px;padding:1.25px;background:linear-gradient(140deg,rgba(220,224,232,.42),rgba(120,124,134,.16) 24%,rgba(20,20,24,.12) 55%,rgba(180,184,194,.2) 86%,rgba(40,42,46,.3));-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none;z-index:6}
  .card-glare{z-index:5;opacity:.72;mix-blend-mode:screen;background:radial-gradient(circle 230px at var(--mx,30%) var(--my,20%),rgba(255,255,255,.16),rgba(210,215,225,.06) 35%,transparent 68%),linear-gradient(122deg,transparent 18%,rgba(255,255,255,.03) 36%,rgba(255,255,255,.11) 46%,rgba(255,255,255,.02) 54%,transparent 72%);transition:opacity .35s ease}
  .card-back-glare{opacity:.42;background:radial-gradient(circle 210px at calc(100% - var(--mx,30%)) var(--my,20%),rgba(255,255,255,.14),rgba(210,215,225,.04) 36%,transparent 68%)}
  .card-sweep{position:absolute;top:-40%;left:-130%;width:75%;height:180%;z-index:7;transform:rotate(22deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.02) 32%,rgba(255,255,255,.18) 50%,rgba(255,255,255,.02) 68%,transparent);mix-blend-mode:screen}
  .playing-card.glint-run .card-front .card-sweep,.playing-card.glint-run-back .card-back .card-sweep{animation:glossSweep 1.05s cubic-bezier(.22,1,.36,1) forwards}
  .playing-card.is-flip-pacing.glint-run .card-front .card-sweep,.playing-card.is-flip-pacing.glint-run-back .card-back .card-sweep{animation:glossSweep 1.48s cubic-bezier(.22,1,.36,1) forwards}
  @keyframes glossSweep{0%{left:-130%;opacity:0}14%,86%{opacity:1}100%{left:165%;opacity:0}}
  .card-edge-shadow{border-radius:inherit;z-index:3;box-shadow:inset 0 0 36px rgba(0,0,0,.62),inset 0 1px 0 rgba(255,255,255,.11)}
  .playing-card.is-hovered .card-face{box-shadow:0 1px 0 rgba(255,255,255,.28) inset,1px 0 0 rgba(255,255,255,.14) inset,0 -1px 0 rgba(0,0,0,.96) inset,0 40px 84px -10px rgba(0,0,0,.96),0 14px 30px -6px rgba(0,0,0,.9),0 0 0 1px rgba(255,255,255,.16)}
  /* Keep outer drop shadow strictly on the first card so stacked cards do not compound it */
  .playing-card:not([data-index="0"]) .card-face{box-shadow:0 1px 0 rgba(255,255,255,.18) inset,1px 0 0 rgba(255,255,255,.09) inset,0 -1px 0 rgba(0,0,0,.95) inset,-1px 0 0 rgba(0,0,0,.85) inset,0 0 0 1px rgba(255,255,255,.08)}
  .playing-card:not([data-index="0"]).is-hovered .card-face{box-shadow:0 1px 0 rgba(255,255,255,.28) inset,1px 0 0 rgba(255,255,255,.14) inset,0 -1px 0 rgba(0,0,0,.96) inset,0 0 0 1px rgba(255,255,255,.16)}
  .playing-card.is-hovered .card-glare{opacity:.94}

  .card-center-plaque{position:absolute;left:5.88%;right:5.88%;top:50%;transform:translateY(-50%);min-height:20.8%;padding:4.6% 5.5%;z-index:4;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;border-top:1px solid rgba(226,230,238,.26);border-bottom:1px solid rgba(226,230,238,.14);background:linear-gradient(118deg,rgba(255,255,255,.055),rgba(255,255,255,.01) 36%,rgba(0,0,0,.22) 66%,rgba(255,255,255,.03)),linear-gradient(180deg,rgba(20,21,25,.95),rgba(7,7,9,.985) 50%,rgba(13,14,17,.96));box-shadow:0 -12px 24px rgba(0,0,0,.8),0 14px 28px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.12),inset 0 -1px 0 rgba(0,0,0,.92)}
  .plaque-eyebrow{font-weight:500;letter-spacing:.24em;color:rgba(196,201,212,.72);line-height:1.2;white-space:nowrap;margin-bottom:.55em}
  .plaque-title{font-family:'Cinzel',Georgia,serif;font-weight:700;letter-spacing:.08em;line-height:1.14;text-transform:uppercase;display:flex;flex-direction:column;align-items:center;justify-content:center;width:100%}
  .plaque-divider{margin-top:.55em;display:flex;align-items:center;justify-content:center;gap:.55em;width:52%;color:rgba(196,202,214,.65)}
  .plaque-divider-line{flex:1;height:1px;background:linear-gradient(90deg,transparent,rgba(206,212,224,.42),transparent)}
  .silver-foil-line,.silver-foil-text{background-image:var(--foil);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent}
  .silver-foil-line{display:block;filter:drop-shadow(0 1px 0 rgba(0,0,0,.92)) drop-shadow(0 3px 6px rgba(0,0,0,.75));transition:filter .35s ease}
  .silver-foil-text{display:inline-block;filter:drop-shadow(0 1px 1px rgba(0,0,0,.85))}
  .playing-card.is-hovered .silver-foil-line{filter:brightness(1.12) drop-shadow(0 1px 0 rgba(0,0,0,.92)) drop-shadow(0 4px 8px rgba(0,0,0,.8))}
  .playing-card .plaque-title{font-size:clamp(13px,calc(var(--card-w,300px)*.068),23px)}
  .playing-card .plaque-title.is-multi-line{font-size:clamp(11.5px,calc(var(--card-w,300px)*.058),20px)}
  .playing-card .plaque-eyebrow{font-size:clamp(6px,calc(var(--card-w,300px)*.025),8.5px)}
  .playing-card .plaque-divider{font-size:clamp(7px,calc(var(--card-w,300px)*.028),10px)}
  .modal-mini-card .card-center-plaque{min-height:62px;padding:8px 10px}
  .modal-mini-card .plaque-eyebrow{font-size:6.2px;letter-spacing:.2em;margin-bottom:4px}
  .modal-mini-card .plaque-title{font-size:13px;letter-spacing:.07em}
  .modal-mini-card .plaque-title.is-multi-line{font-size:11px;line-height:1.18}
  .modal-mini-card .plaque-divider{margin-top:4px;font-size:7px}
  .modal-mini-card .silver-foil-line{filter:drop-shadow(0 1px 0 rgba(0,0,0,.9)) drop-shadow(0 1.5px 2px rgba(0,0,0,.65))}

  .card-back-body{position:relative;z-index:4;width:100%;height:100%;padding:8.2% 9.2% 7.4%;display:flex;flex-direction:column;text-align:left;font-size:calc(var(--card-w,300px)*.036);color:#d4d8e1}
  .card-back-top,.card-back-eyebrow,.card-back-title,.card-back-metric,.card-back-summary,.card-back-scope-label,.card-back-footer{flex-shrink:0}
  .card-back-top{display:flex;align-items:center;justify-content:space-between;padding-bottom:.68em;border-bottom:1px solid rgba(255,255,255,.1)}
  .card-back-badge{display:inline-flex;align-items:center;gap:.4em;padding:.28em .6em;border-radius:999px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.03);font-family:'Cinzel',Georgia,serif;font-weight:600;font-size:.92em;line-height:1;color:#eef0f5}
  .card-back-index{font-size:.72em;letter-spacing:.2em;color:rgba(161,166,178,.72)}
  .card-back-eyebrow{margin-top:.95em;font-size:.68em;font-weight:500;letter-spacing:.22em;text-transform:uppercase;color:rgba(161,166,178,.68)}
  .card-back-title{margin-top:.3em;min-height:2.38em;font-family:'Cinzel',Georgia,serif;font-weight:700;font-size:1.52em;line-height:1.12;letter-spacing:.055em;text-transform:uppercase;display:flex;flex-direction:column;justify-content:center}
  .card-back-metric{margin-top:.7em;padding:.62em 0;border-top:1px solid rgba(255,255,255,.09);border-bottom:1px solid rgba(255,255,255,.09);display:flex;flex-direction:column;gap:.2em}
  .card-back-metric-val{font-family:'Cinzel',Georgia,serif;font-weight:600;font-size:1.08em;letter-spacing:.1em;color:#f3f5f8;line-height:1.15}
  .card-back-metric-label{font-size:.65em;letter-spacing:.18em;text-transform:uppercase;color:rgba(161,166,178,.66);line-height:1.25}
  .card-back-summary{margin:.85em 0 0;font-size:.96em;line-height:1.48;color:rgba(212,216,224,.84);min-height:4.45em}
  .card-back-scope-label{margin-top:.95em;font-size:.66em;font-weight:500;letter-spacing:.22em;text-transform:uppercase;color:rgba(161,166,178,.58)}
  .card-back-list{margin:.48em 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:.42em;flex:1}
  .card-back-list li{display:flex;align-items:baseline;gap:.52em;font-size:.88em;line-height:1.32;color:rgba(232,235,240,.9)}
  .card-back-bullet{font-size:.78em;color:rgba(148,154,168,.72);flex-shrink:0}
  .card-back-footer{margin-top:auto;padding-top:.7em;border-top:1px solid rgba(255,255,255,.12);display:flex;align-items:center;justify-content:space-between;font-size:.72em;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:rgba(238,240,245,.88)}

  .modal-backdrop{opacity:0;pointer-events:none;transition:opacity .34s cubic-bezier(.22,1,.36,1)}
  .modal-backdrop.open{opacity:1;pointer-events:auto}
  .modal-panel{transform:translateY(18px) scale(.975);opacity:0;transition:transform .42s cubic-bezier(.22,1,.36,1),opacity .32s ease}
  .modal-backdrop.open .modal-panel{transform:none;opacity:1}
  .modal-scroll::-webkit-scrollbar{width:5px}
  .modal-scroll::-webkit-scrollbar-thumb{background:rgba(255,255,255,.18);border-radius:999px}
`;

/* ── Reusable SVG & UI subcomponents ──────────────────────────────────────── */
const FoilLines = ({ lines }) => (
  <>
    {lines.map((line, idx) => (
      <span key={idx} className="silver-foil-line">{line}</span>
    ))}
  </>
);

const MotifSVG = ({ motif, u, e }) => {
  switch (motif) {
    case 'crown':
      return (
        <>
          <path d="M128 152L122 108 152 128 170 94 188 128 218 108 212 152Z" fill={u} stroke={e} strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="128" y="156" width="84" height="8" rx="4" fill={u} stroke={e} strokeWidth="1.2" />
          <circle cx="122" cy="105" r="4" fill={u} stroke={e} strokeWidth="1.1" />
          <circle cx="170" cy="90" r="4.8" fill={u} stroke={e} strokeWidth="1.1" />
          <circle cx="218" cy="105" r="4" fill={u} stroke={e} strokeWidth="1.1" />
          <circle cx="148" cy="142" r="3" fill="rgba(218,224,236,.22)" />
          <circle cx="170" cy="138" r="4.2" fill="rgba(218,224,236,.22)" />
          <circle cx="192" cy="142" r="3" fill="rgba(218,224,236,.22)" />
        </>
      );
    case 'arch':
      return (
        <>
          <path d="M122 118L170 92 218 118Z" fill={u} stroke={e} strokeWidth="1.4" strokeLinejoin="round" />
          <rect x="130" y="122" width="80" height="5" rx="2" fill={u} stroke={e} strokeWidth="1" />
          {[138, 157, 175, 194].map((x) => (
            <rect key={x} x={x} y="130" width="8" height="26" rx="2" fill={u} stroke={e} strokeWidth="1" />
          ))}
          <rect x="128" y="159" width="84" height="6" rx="3" fill={u} stroke={e} strokeWidth="1.1" />
        </>
      );
    case 'signal':
      return (
        <>
          <rect x="148" y="96" width="44" height="68" rx="9" fill={u} stroke={e} strokeWidth="1.5" />
          <rect x="154" y="104" width="32" height="48" rx="4" fill="rgba(5,5,7,.72)" stroke={e} strokeWidth=".9" />
          <line x1="163" y1="100" x2="177" y2="100" stroke={e} strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="170" cy="158" r="2.2" fill={e} />
          <path d="M134 114Q124 130 134 146M206 114Q216 130 206 146" fill="none" stroke={e} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M124 106Q110 130 124 154M216 106Q230 130 216 154" fill="none" stroke="rgba(210,216,228,.2)" strokeWidth="1" strokeLinecap="round" />
        </>
      );
    case 'neural':
      return (
        <>
          <polygon points="170,90 208,128 170,166 132,128" fill={u} stroke={e} strokeWidth="1.4" />
          <polygon points="170,104 194,128 170,152 146,128" fill="rgba(6,6,8,.65)" stroke={e} strokeWidth="1" />
          <path d="M170 90V166M132 128H208" stroke="rgba(220,226,238,.26)" strokeWidth=".9" />
          <circle cx="170" cy="128" r="6.5" fill={u} stroke={e} strokeWidth="1.2" />
          {[[170, 90], [208, 128], [170, 166], [132, 128]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill={e} />
          ))}
          <path d="M110 128H129M211 128H230" stroke="rgba(220,226,238,.22)" strokeWidth="1" />
        </>
      );
    default:
      return (
        <>
          <circle cx="170" cy="128" r="35" fill={u} stroke={e} strokeWidth="1.5" />
          <circle cx="170" cy="128" r="27" fill="none" stroke={e} strokeWidth=".9" strokeDasharray="3 3" />
          <circle cx="170" cy="128" r="19" fill="rgba(6,6,8,.58)" stroke={e} strokeWidth="1" />
          <path d="M170 98L176 119 198 128 176 137 170 158 164 137 142 128 164 119Z" fill={u} stroke={e} strokeWidth="1.1" />
          <path d="M118 128Q134 110 138 128Q134 146 118 128ZM222 128Q206 110 202 128Q206 146 222 128Z" fill="none" stroke={e} strokeWidth=".9" />
        </>
      );
  }
};

const FrontSVG = ({ service, uid }) => {
  const sp = SUITS[service.suit];
  const u = `url(#${uid}-u)`;
  const e = `url(#${uid}-e)`;
  const rk = `url(#${uid}-r)`;
  const fs = service.rank.length > 1 ? 26 : 33;

  return (
    <svg viewBox="0 0 340 490" className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <pattern id={`${uid}-l`} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 6H12M6 0V12" stroke="rgba(255,255,255,.045)" strokeWidth=".6" />
          <circle cx="6" cy="6" r=".65" fill="rgba(255,255,255,.05)" />
        </pattern>
        <linearGradient id={`${uid}-u`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3c4048" stopOpacity=".96" />
          <stop offset="28%" stopColor="#141519" stopOpacity=".98" />
          <stop offset="52%" stopColor="#2c3037" stopOpacity=".95" />
          <stop offset="76%" stopColor="#09090c" stopOpacity=".98" />
          <stop offset="100%" stopColor="#252830" stopOpacity=".94" />
        </linearGradient>
        <linearGradient id={`${uid}-e`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(232,236,244,.68)" />
          <stop offset="38%" stopColor="rgba(145,152,166,.34)" />
          <stop offset="68%" stopColor="rgba(55,58,66,.42)" />
          <stop offset="100%" stopColor="rgba(204,210,222,.52)" />
        </linearGradient>
        <linearGradient id={`${uid}-r`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#d2d7e1" />
          <stop offset="45%" stopColor="#4e535e" />
          <stop offset="58%" stopColor="#8b92a1" />
          <stop offset="100%" stopColor="#1e2026" />
        </linearGradient>
      </defs>
      <rect x="10" y="10" width="320" height="470" rx="14" fill="none" stroke={e} strokeWidth="1.3" opacity=".58" />
      <rect x="48" y="48" width="244" height="394" rx="10" fill={`url(#${uid}-l)`} stroke={e} strokeWidth="1.6" opacity=".88" />
      <rect x="53" y="53" width="234" height="384" rx="7" fill="none" stroke="rgba(220,225,235,.12)" strokeWidth=".8" />
      {[48, 292].flatMap((x) =>
        [48, 442].map((y) => (
          <rect key={`${x}-${y}`} x={x - 3.5} y={y - 3.5} width="7" height="7" transform={`rotate(45 ${x} ${y})`} fill={u} stroke={e} strokeWidth=".9" />
        ))
      )}
      <g id={`${uid}-h`}>
        <path d="M56 150A114 82 0 0 1 284 150" fill="none" stroke={e} strokeWidth="1.4" opacity=".72" />
        <path d="M68 148A102 70 0 0 1 272 148" fill="none" stroke="rgba(218,224,236,.22)" strokeWidth=".9" strokeDasharray="4 5" />
        <path d="M48 76A28 28 0 0 0 76 48M292 76A28 28 0 0 1 264 48" fill="none" stroke={e} strokeWidth="1.2" opacity=".65" />
        <path d="M58 128Q84 114 96 86Q112 118 140 112M282 128Q256 114 244 86Q228 118 200 112" fill="none" stroke={e} strokeWidth=".9" opacity=".58" />
        <g transform="translate(86,154) scale(1.08)"><path d={sp} fill={u} stroke={e} strokeWidth="1" /></g>
        <g transform="translate(254,154) scale(1.08)"><path d={sp} fill={u} stroke={e} strokeWidth="1" /></g>
        <MotifSVG motif={service.motif} u={u} e={e} />
      </g>
      <path d="M142 74H158M182 74H198" stroke={e} strokeWidth=".9" opacity=".55" />
      <g transform="translate(170,74) scale(.45)"><path d={sp} fill="rgba(220,226,236,.42)" /></g>
      <path d="M98 142H118" stroke="rgba(220,226,236,.22)" strokeWidth=".9" transform="rotate(-18 98 142)" />
      <path d="M242 142H222" stroke="rgba(220,226,236,.22)" strokeWidth=".9" transform="rotate(18 242 142)" />
      <use href={`#${uid}-h`} transform="rotate(180 170 245)" />
      <g id={`${uid}-i`} transform="translate(28,46)">
        <text textAnchor="middle" fontFamily="Cinzel,Georgia,serif" fontSize={fs} fontWeight="700" fill={rk} stroke={e} strokeWidth=".7">{service.rank}</text>
        <g transform="translate(0,26) scale(1.12)"><path d={sp} fill={u} stroke={e} strokeWidth="1.05" /></g>
      </g>
      <use href={`#${uid}-i`} transform="rotate(180 170 245)" />
    </svg>
  );
};

const CardPlaque = ({ service }) => (
  <div className="card-center-plaque">
    <div className="plaque-eyebrow">{service.eye}</div>
    <div className={`plaque-title ${service.lines.length > 1 ? 'is-multi-line' : ''}`}>
      <FoilLines lines={service.lines} />
    </div>
    <div className="plaque-divider" aria-hidden="true">
      <span className="plaque-divider-line" />
      <span>{service.sym}</span>
      <span className="plaque-divider-line" />
    </div>
  </div>
);

/* ── Main ServicesDeck Component ──────────────────────────────────────────── */
export default function ServicesDeck() {
  const deckRootRef = useRef(null);
  const heroRef = useRef(null);
  const cardsRef = useRef([]);
  const modalOpenRef = useRef(false);
  const showFormRef = useRef(false);

  const stepRef = useRef(0);
  const metricsRef = useRef({});
  const wheelLockRef = useRef(false);
  const wheelAccRef = useRef(0);
  const wheelTRef = useRef(null);
  const touchRef = useRef({ y: 0, x: 0, done: false });
  const spreadRafRef = useRef(null);
  const introFadeEndRef = useRef(0);
  const audioCtxRef = useRef(null);
  const soundOnRef = useRef(false);
  const toastTRef = useRef(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalIdx, setModalIdx] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [deckIsActive, setDeckIsActive] = useState(false);

  useEffect(() => {
    modalOpenRef.current = modalOpen;
    showFormRef.current = showForm;
  }, [modalOpen, showForm]);

  const toast = useCallback((msg) => {
    setToastMsg(msg);
    setToastVisible(true);
    clearTimeout(toastTRef.current);
    toastTRef.current = setTimeout(() => setToastVisible(false), 2400);
  }, []);

  /* Web Audio synthesis (matches original behavior) */
  const getCtx = useCallback(() => {
    try {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      if (!audioCtxRef.current) audioCtxRef.current = new C();
      if (audioCtxRef.current.state === 'suspended') audioCtxRef.current.resume();
      return audioCtxRef.current;
    } catch {
      return null;
    }
  }, []);

  const noiseBurst = useCallback((ctx, off, dur, f0, q, gainPeak, f1) => {
    const n = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, n, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 1.35);
    const src = ctx.createBufferSource();
    const flt = ctx.createBiquadFilter();
    const g = ctx.createGain();
    const t = ctx.currentTime + off;
    src.buffer = buf;
    flt.type = 'bandpass';
    flt.Q.value = q;
    flt.frequency.setValueAtTime(f0, t);
    if (f1) flt.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gainPeak, t + dur * 0.16);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt).connect(g).connect(ctx.destination);
    src.start(t);
    src.stop(t + dur + 0.02);
  }, []);

  const sfxSlide = useCallback((spread) => {
    if (!soundOnRef.current) return;
    try {
      const ctx = getCtx();
      if (!ctx) return;
      if (spread) for (let i = 0; i < 5; i++) noiseBurst(ctx, i * 0.055, 0.24, 1050 + i * 110, 1.6, 0.045, 520);
      else noiseBurst(ctx, 0, 0.22, 1300, 1.8, 0.055, 620);
    } catch (error) {
      console.error('Unable to play the service deck slide sound.', error);
    }
  }, [getCtx, noiseBurst]);

  const sfxFlip = useCallback((toBack) => {
    if (!soundOnRef.current) return;
    try {
      const ctx = getCtx();
      if (!ctx) return;
      const st = toBack ? 0.22 : 0.165;
      const mid = toBack ? 0.56 : 0.46;
      const land = toBack ? 1.4 : 1.24;
      for (let i = 0; i < SERVICES.length; i++) {
        noiseBurst(ctx, i * st + mid, 0.34, 880 + i * 50, 1.3, 0.036, 1450);
        noiseBurst(ctx, i * st + land, 0.09, 320, 2.2, 0.048, 130);
      }
    } catch (error) {
      console.error('Unable to play the service deck flip sound.', error);
    }
  }, [getCtx, noiseBurst]);

  /* Layout metrics & transforms */
  const updateMetrics = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const ratio = 490 / 340;
    const baseW = Math.round(clamp(Math.min(Math.max(255, Math.min(vh - 208, 495)) / ratio, vw < 520 ? vw * 0.78 : Math.min(vw * 0.56, 344)), 198, 999));
    const baseH = Math.round(baseW * ratio);
    const sGap = vw < 520 ? -0.14 : vw < 768 ? 0.03 : 0.065;
    const sW = Math.min(Math.max(260, vw - (vw < 640 ? 22 : vw < 1024 ? 52 : 96)) / (5 + 4 * sGap), Math.max(150, Math.min(vh - 228, 435)) / ratio, 286);
    const fGap = vw < 520 ? -0.16 : vw < 768 ? 0.025 : 0.05;
    const fW = Math.min((vw - (vw < 640 ? 18 : 64)) / (5 + 4 * fGap), Math.max(170, Math.min(vh - 208, 470)) / ratio, 304);

    metricsRef.current = {
      baseW,
      baseH,
      spreadScale: Math.max(0.28, sW / baseW),
      stepX: sW * (1 + sGap),
      fanAngles: vw < 640 ? [-3, -1.5, 0, 1.5, 3] : [-2.4, -1.2, 0, 1.2, 2.4],
      fanArcY: vw < 640 ? [12, 3, 0, 3, 12] : [14, 4, 0, 4, 14],
      flipScale: Math.max(0.3, fW / baseW),
      flipStepX: fW * (1 + fGap),
    };

    cardsRef.current.forEach((c) => {
      if (!c) return;
      c.style.width = `${baseW}px`;
      c.style.height = `${baseH}px`;
      c.style.marginLeft = `${-baseW / 2}px`;
      c.style.marginTop = `${-baseH / 2}px`;
      c.style.setProperty('--card-w', `${baseW}px`);
    });
  }, []);

  const cardTf = useCallback((i, st) => {
    const m = metricsRef.current;
    if (st === 0) return { transform: `translate3d(0px, ${(window.innerHeight / 2 + m.baseH / 2 + (i === 0 ? -26 : 120)).toFixed(2)}px, 0px) scale(0.96) rotate(0deg)`, opacity: i === 0 ? 0.86 : 0, dim: false };
    if (st <= 5) return i < st
      ? { transform: `translate3d(0px, 0px, 0px) scale(${i < st - 1 ? 0.996 : 1}) rotate(0deg)`, opacity: 1, dim: i < st - 1 }
      : { transform: `translate3d(0px, ${(window.innerHeight / 2 + m.baseH / 2 + 130).toFixed(2)}px, 0px) scale(0.98) rotate(0deg)`, opacity: 0, dim: false };
    if (st === 6) return { transform: `translate3d(${((i - 2) * m.stepX).toFixed(2)}px, ${(m.fanArcY[i] || 0).toFixed(2)}px, 0px) scale(${m.spreadScale.toFixed(4)}) rotate(${(m.fanAngles[i] || 0).toFixed(3)}deg)`, opacity: 1, dim: false };
    return { transform: `translate3d(${((i - 2) * m.flipStepX).toFixed(2)}px, 0px, 0px) scale(${m.flipScale.toFixed(4)}) rotate(0deg)`, opacity: 1, dim: false };
  }, []);

  const glint = useCallback((card, ms, back) => {
    const k = back ? '_bt' : '_ft';
    const cls = back ? 'glint-run-back' : 'glint-run';
    clearTimeout(card[k]);
    card.classList.remove(cls);
    card[k] = setTimeout(() => {
      const sw = card.querySelector(back ? '.card-back .card-sweep' : '.card-front .card-sweep');
      if (sw) void sw.offsetWidth;
      card.classList.add(cls);
    }, ms);
  }, []);

  const stopSpread = useCallback((clear) => {
    if (spreadRafRef.current !== null) {
      cancelAnimationFrame(spreadRafRef.current);
      spreadRafRef.current = null;
    }
    cardsRef.current.forEach((c) => {
      if (!c) return;
      c.classList.remove('is-spreading');
      if (clear) clearTimeout(c._ft);
    });
  }, []);

  const spreadDeck = useCallback((prev) => {
    const m = metricsRef.current;
    stopSpread(true);
    const plans = cardsRef.current.map((card, i) => {
      const front = card.querySelector('.card-front');
      const cs = getComputedStyle(card);
      const f = {
        tx: 0,
        ty: prev === 0 ? window.innerHeight / 2 + m.baseH / 2 + (i === 0 ? -26 : 120) : 0,
        tz: 0,
        sc: prev === 0 ? 0.96 : (prev <= 5 && i < prev - 1 ? 0.996 : 1),
        rot: 0,
        op: Number.isFinite(parseFloat(cs.opacity)) ? parseFloat(cs.opacity) : (prev === 0 && i > 0 ? 0 : 1),
        br: prev <= 5 && i < prev - 1 ? 0.55 : 1,
      };
      if (cs.transform && cs.transform !== 'none' && typeof DOMMatrixReadOnly === 'function') {
        try {
          const mx = new DOMMatrixReadOnly(cs.transform);
          const ps = Math.hypot(mx.m11, mx.m12);
          const pr = (Math.atan2(mx.m12, mx.m11) * 180) / Math.PI;
          if (Number.isFinite(mx.m41)) f.tx = mx.m41;
          if (Number.isFinite(mx.m42)) f.ty = mx.m42;
          if (Number.isFinite(mx.m43)) f.tz = mx.m43;
          if (ps > 0.05) f.sc = ps;
          if (Number.isFinite(pr)) f.rot = pr;
        } catch (error) {
          console.error('Unable to read the service card transform.', error);
        }
      }
      const fm = front && getComputedStyle(front).filter.match(/brightness\(([\d.]+)\)/);
      if (fm && Number.isFinite(+fm[1])) f.br = +fm[1];
      return {
        card,
        front,
        f,
        t: { tx: (i - 2) * m.stepX, ty: m.fanArcY[i] || 0, tz: 0, sc: m.spreadScale, rot: m.fanAngles[i] || 0, op: 1, br: 1 },
        end: cardTf(i, 6).transform,
      };
    });

    plans.forEach((p, i) => {
      p.card.classList.add('is-spreading');
      p.card.classList.remove('is-tilting', 'is-hovered', 'is-flip-pacing', 'is-flipped', 'flip-drama-to-back', 'flip-drama-to-front', 'glint-run');
      p.card.style.transitionDelay = '0ms';
      p.card.style.setProperty('--flip-delay', '0ms');
      p.card.style.zIndex = String(10 + i * 10);
      p.card.style.filter = 'none';
      clearTimeout(p.card._ft);
      p.card._ft = setTimeout(() => p.card.classList.add('glint-run'), 260 + i * 95);
    });

    const draw = (e) =>
      plans.forEach(({ card, front, f, t }) => {
        const L = (a, b) => a + (b - a) * e;
        const br = L(f.br, t.br);
        card.style.transform = `translate3d(${L(f.tx, t.tx).toFixed(2)}px, ${L(f.ty, t.ty).toFixed(2)}px, ${L(f.tz, t.tz).toFixed(2)}px) scale(${L(f.sc, t.sc).toFixed(4)}) rotate(${L(f.rot, t.rot).toFixed(3)}deg)`;
        card.style.opacity = L(f.op, t.op).toFixed(3);
        if (front) front.style.filter = br < 0.999 ? `brightness(${br.toFixed(3)})` : 'none';
      });

    draw(0);
    const t0 = performance.now();
    const tick = (now) => {
      const r = clamp((now - t0) / SPREAD_MS, 0, 1);
      if (r < 1) {
        draw(1 - Math.pow(1 - r, 4));
        spreadRafRef.current = requestAnimationFrame(tick);
      } else {
        spreadRafRef.current = null;
        plans.forEach(({ card, front, end }) => {
          card.style.transform = end;
          card.style.opacity = '1';
          if (front) front.style.filter = 'none';
          card.classList.remove('is-spreading');
        });
      }
    };
    spreadRafRef.current = requestAnimationFrame(tick);
  }, [cardTf, stopSpread]);

  const renderDeck = useCallback((prev = stepRef.current) => {
    const step = stepRef.current;
    const flipped = step === MAX_STEP;
    const wasFlipped = prev === MAX_STEP;
    const introWait = prev === 0 && step === 1;
    introFadeEndRef.current = introWait ? performance.now() + 720 : 0;

    if (step === 6 && prev < 6) spreadDeck(prev);
    else {
      stopSpread(false);
      cardsRef.current.forEach((c, i) => {
        if (!c) return;
        const front = c.querySelector('.card-front');
        const st = cardTf(i, step);
        c.classList.remove('is-tilting', 'is-hovered');
        c.style.zIndex = String(10 + i * 10);
        c.style.filter = 'none';
        if (front) front.style.filter = st.dim ? 'brightness(0.55)' : 'none';
        if (flipped && !wasFlipped) {
          const d = i * 220;
          c.classList.add('is-flip-pacing');
          c.style.transitionDelay = `${d}ms`;
          c.style.setProperty('--flip-delay', `${d}ms`);
          c.classList.remove('flip-drama-to-front', 'flip-drama-to-back');
          c.classList.add('is-flipped');
          void c.offsetWidth;
          c.classList.add('flip-drama-to-back');
          glint(c, d + 990, true);
        } else if (!flipped && wasFlipped) {
          const d = step === 6 ? (4 - i) * 165 : 0;
          c.style.transitionDelay = `${d}ms`;
          c.style.setProperty('--flip-delay', `${d}ms`);
          c.classList.remove('flip-drama-to-back', 'is-flipped');
          if (step === 6) {
            c.classList.add('is-flip-pacing');
            c.classList.remove('flip-drama-to-front');
            void c.offsetWidth;
            c.classList.add('flip-drama-to-front');
            glint(c, d + 840, false);
          } else {
            c.classList.remove('flip-drama-to-front', 'is-flip-pacing');
          }
        } else {
          c.style.transitionDelay = introWait && i === 0 ? '720ms' : '0ms';
          c.style.setProperty('--flip-delay', '0ms');
          c.classList.remove('is-flip-pacing');
          if (flipped) c.classList.add('is-flipped');
          else c.classList.remove('is-flipped', 'flip-drama-to-back', 'flip-drama-to-front');
        }
        if (step >= 1 && step <= 5 && step > prev && i === step - 1) glint(c, introWait ? 1040 : 320, false);
        c.style.transform = st.transform;
        c.style.opacity = String(st.opacity);
      });
    }

    if (heroRef.current) {
      heroRef.current.style.opacity = step === 0 ? '1' : '0';
      heroRef.current.style.transform = step === 0 ? 'translateY(0px) scale(1)' : 'translateY(-24px) scale(0.96)';
    }
  }, [cardTf, glint, spreadDeck, stopSpread]);

  const goTo = useCallback((next) => {
    const clamped = clamp(next, 0, MAX_STEP);
    if (clamped === stepRef.current) return;
    const prev = stepRef.current;
    stepRef.current = clamped;
    if (clamped === MAX_STEP && prev !== MAX_STEP) sfxFlip(true);
    else if (prev === MAX_STEP && clamped === 6) sfxFlip(false);
    else sfxSlide(clamped === 6);
    renderDeck(prev);
  }, [renderDeck, sfxFlip, sfxSlide]);

  const stepBy = useCallback((dir) => {
    const target = stepRef.current + dir;
    if (wheelLockRef.current || target < 0 || target > MAX_STEP) return;
    const lockMs = stepRef.current === 0 && target === 1 ? 1400 : target === MAX_STEP ? 1150 : target === 6 ? 980 : 920;
    wheelLockRef.current = true;
    goTo(target);
    setTimeout(() => { wheelLockRef.current = false; }, lockMs);
  }, [goTo]);

  /* Hover tilt, glare & click handlers */
  const onCardMove = useCallback((e, i) => {
    const card = cardsRef.current[i];
    const step = stepRef.current;
    if (!card || e.pointerType === 'touch' || step === 0 || (step <= 5 && i !== step - 1) || spreadRafRef.current !== null || performance.now() < introFadeEndRef.current) return;
    const r = card.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const px = clamp((e.clientX - r.left) / r.width, 0, 1);
    const py = clamp((e.clientY - r.top) / r.height, 0, 1);
    card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    const tx = (0.5 - py) * 10;
    const ty = (px - 0.5) * 11;
    card.style.transitionDelay = '0ms';
    card.classList.add('is-tilting', 'is-hovered');
    if (step >= 6) {
      card.style.zIndex = String(80 + i);
      card.style.transform = `${cardTf(i, step).transform} translate3d(0px, -10px, 28px) rotateX(${tx.toFixed(2)}deg) rotateY(${ty.toFixed(2)}deg) scale(1.045)`;
    } else {
      card.style.transform = `translate3d(0px, -4px, 20px) scale(1.015) rotateX(${tx.toFixed(2)}deg) rotateY(${ty.toFixed(2)}deg)`;
    }
  }, [cardTf]);

  const onCardLeave = useCallback((i) => {
    const card = cardsRef.current[i];
    const step = stepRef.current;
    if (!card || spreadRafRef.current !== null || performance.now() < introFadeEndRef.current) return;
    card.style.transitionDelay = '0ms';
    card.classList.remove('is-tilting', 'is-hovered');
    if (step === 0) return;
    card.style.zIndex = String(10 + i * 10);
    card.style.transform = cardTf(i, step).transform;
  }, [cardTf]);

  const openModal = useCallback((i) => {
    setModalIdx((i + SERVICES.length) % SERVICES.length);
    setShowForm(false);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => setModalOpen(false), []);

  const goToAbout = useCallback(() => {
    const aboutSection = document.getElementById('about-section');
    if (!aboutSection) {
      console.error('Unable to find the About Us section.');
      return;
    }
    aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const onCardClick = useCallback((i) => {
    if (spreadRafRef.current !== null || performance.now() < introFadeEndRef.current) return;
    if (stepRef.current === 0) return goTo(1);
    if (stepRef.current <= 5 && i !== stepRef.current - 1) return goTo(i + 1);
    openModal(i);
  }, [goTo, openModal]);

  const copyEmail = useCallback(() => {
    try {
      const ta = document.createElement('textarea');
      ta.value = EMAIL;
      ta.readOnly = true;
      ta.style.cssText = 'position:fixed;opacity:0;left:-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      toast(`Copied ${EMAIL}`);
    } catch {
      toast(EMAIL);
    }
  }, [toast]);

  const handleBriefSubmit = useCallback((e) => {
    e.preventDefault();
    const nm = SERVICES[modalIdx].name;
    e.currentTarget.reset();
    closeModal();
    toast(`Brief sent for ${nm}`);
  }, [closeModal, modalIdx, toast]);

  /* Global scroll-lock, touch, keyboard & resize listeners */
  useEffect(() => {
    updateMetrics();
    renderDeck(0);

    const isDeckActiveInViewport = () => {
      const root = deckRootRef.current;
      if (!root) return false;
      const rect = root.getBoundingClientRect();
      const navHeight = document.querySelector('header')?.offsetHeight ?? 0;
      return rect.top <= navHeight && rect.bottom >= navHeight;
    };

    const updateDeckVisibility = () => {
      setDeckIsActive(isDeckActiveInViewport());
    };

    const alignDeckToViewport = () => {
      const root = deckRootRef.current;
      if (!root) return;
      const top = root.getBoundingClientRect().top;
      if (Math.abs(top) > 1) {
        window.scrollTo({ top: window.scrollY + top, behavior: 'instant' });
      }
    };

    const onWheel = (e) => {
      if (modalOpenRef.current) return;
      if (!isDeckActiveInViewport()) return;
      const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (!d) return;
      e.preventDefault();
      alignDeckToViewport();
      if ((d > 0 && stepRef.current === MAX_STEP) || (d < 0 && stepRef.current === 0)) {
        wheelAccRef.current = 0;
        return;
      }
      wheelAccRef.current += d;
      clearTimeout(wheelTRef.current);
      wheelTRef.current = setTimeout(() => { wheelAccRef.current = 0; }, 180);
      if (Math.abs(wheelAccRef.current) >= 28) {
        const dir = wheelAccRef.current > 0 ? 1 : -1;
        wheelAccRef.current = 0;
        stepBy(dir);
      }
    };

    const onTouchStart = (e) => {
      if (!modalOpenRef.current && e.touches?.length) {
        touchRef.current = { y: e.touches[0].clientY, x: e.touches[0].clientX, done: false };
      }
    };

    const onTouchMove = (e) => {
      if (modalOpenRef.current || !isDeckActiveInViewport() || !e.touches?.length || touchRef.current.done) return;
      const dy = touchRef.current.y - e.touches[0].clientY;
      const dx = touchRef.current.x - e.touches[0].clientX;
      if (Math.abs(dy) > 36 || Math.abs(dx) > 48) {
        const direction = Math.abs(dy) >= Math.abs(dx) ? (dy > 0 ? 1 : -1) : (dx > 0 ? 1 : -1);
        e.preventDefault();
        touchRef.current.done = true;
        alignDeckToViewport();
        if ((direction > 0 && stepRef.current === MAX_STEP) || (direction < 0 && stepRef.current === 0)) return;
        stepBy(direction);
      }
    };

    const onKeyDown = (e) => {
      if (modalOpenRef.current) {
        if (e.key === 'Escape') closeModal();
        if (!showFormRef.current) {
          if (e.key === 'ArrowRight') setModalIdx((idx) => (idx + 1) % SERVICES.length);
          if (e.key === 'ArrowLeft') setModalIdx((idx) => (idx - 1 + SERVICES.length) % SERVICES.length);
        }
        return;
      }
      if (!isDeckActiveInViewport()) return;
      if (e.defaultPrevented) return;
      if (
        e.target instanceof Element &&
        e.target.closest('button, a, input, textarea, select, [contenteditable="true"]')
      ) {
        return;
      }
      if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(e.key)) {
        e.preventDefault();
        alignDeckToViewport();
        if (stepRef.current < MAX_STEP) stepBy(1);
      } else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) {
        e.preventDefault();
        alignDeckToViewport();
        if (stepRef.current > 0) stepBy(-1);
      }
      else if (e.key === 'Home') { e.preventDefault(); alignDeckToViewport(); goTo(0); }
      else if (e.key === 'End') { e.preventDefault(); alignDeckToViewport(); goTo(MAX_STEP); }
    };

    const onResize = () => {
      stopSpread(true);
      updateMetrics();
      renderDeck(stepRef.current);
      updateDeckVisibility();
    };

    updateDeckVisibility();
    window.addEventListener('scroll', updateDeckVisibility, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      stopSpread(true);
      clearTimeout(wheelTRef.current);
      clearTimeout(toastTRef.current);
      window.removeEventListener('scroll', updateDeckVisibility);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [closeModal, goTo, renderDeck, stepBy, stopSpread, updateMetrics]);

  const activeService = SERVICES[modalIdx];

  return (
    <div id="services-section" ref={deckRootRef} className="deck-root table-backdrop">
      <style>{DECK_STYLES}</style>

      {/* Stone veining & vignette layers */}
      <div className="pointer-events-none absolute inset-0 table-veins opacity-75" />
      <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 48%,transparent 38%,rgba(0,0,0,.72))' }} />

      {/* Top navigation */}
      <header className="absolute top-0 inset-x-0 z-40 px-4 sm:px-8 py-4 sm:py-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => goTo(0)}
          aria-label="Return to start"
          className="group flex items-center gap-3 text-left p-1.5 -ml-1.5 rounded-xl hover:bg-white/[0.03] transition"
        >
          <span className="w-8 h-8 rounded-lg border border-white/15 bg-white/[0.03] flex items-center justify-center font-display text-sm font-semibold text-zinc-200 group-hover:border-white/35 transition">B</span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-xs sm:text-[13px] tracking-[0.26em] text-zinc-100 uppercase">Brability</span>
          </span>
        </button>
      </header>

      {/* Step 00 hero intro */}
      <section
        ref={heroRef}
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center transition-all duration-700 ease-out"
      >
        <h1 className="font-display font-semibold text-4xl sm:text-6xl md:text-[68px] leading-[1.06] tracking-[0.06em] uppercase">
          <span className="silver-foil-text">Our Services</span>
        </h1>
        <p className="mt-5 max-w-md text-xs sm:text-sm md:text-[15px] leading-relaxed text-zinc-400 font-light tracking-wide">
          Five disciplines engineered to attract buyers, convert faster, and scale without friction.
        </p>
      </section>

      {/* 3D deck stage */}
      <main className="deck-stage absolute inset-0 z-10 overflow-hidden" aria-live="polite">
        {SERVICES.map((s, i) => (
          <div
            key={s.name}
            ref={(el) => { cardsRef.current[i] = el; }}
            className="playing-card"
            data-index={i}
            role="button"
            tabIndex={0}
            aria-label={`${s.name} — view details`}
            onPointerMove={(e) => onCardMove(e, i)}
            onPointerLeave={() => onCardLeave(i)}
            onClick={() => onCardClick(i)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onCardClick(i); } }}
          >
            <div className="card-table-shadow" />
            <div className="card-inner">
              <div className="card-stock-core" />
              <div className="card-edge card-edge-left" />
              <div className="card-edge card-edge-right" />
              <div className="card-face card-front">
                <FrontSVG service={s} uid={`c${i}`} />
                <CardPlaque service={s} />
                <div className="card-edge-shadow" />
                <div className="card-glare" />
                <div className="card-sweep" />
                <div className="card-flip-shade" />
              </div>
              <div className="card-face card-back">
                <svg viewBox="0 0 340 490" className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <rect x="11" y="11" width="318" height="468" rx="13" fill="none" stroke="rgba(220,225,235,.12)" strokeWidth="1.1" />
                  <rect x="16" y="16" width="308" height="458" rx="10" fill="none" stroke="rgba(220,225,235,.06)" strokeWidth=".7" />
                  <g transform="translate(245,365) scale(11.5)" opacity=".035">
                    <path d={SUITS[s.suit]} fill="#e6eaf2" />
                  </g>
                </svg>
                <div className="card-back-body">
                  <div className="card-back-top">
                    <span className="card-back-badge"><span>{s.rank}</span><span>{s.sym}</span></span>
                    <span className="card-back-index">{`0${i + 1} / 05`}</span>
                  </div>
                  <div className="card-back-eyebrow">{s.eye}</div>
                  <div className="card-back-title"><FoilLines lines={s.lines} /></div>
                  <div className="card-back-metric">
                    <span className="card-back-metric-val">{s.val}</span>
                    <span className="card-back-metric-label">{s.lbl}</span>
                  </div>
                  <p className="card-back-summary">{s.sum}</p>
                  <div className="card-back-scope-label">Scope</div>
                  <ul className="card-back-list">
                    {s.items.map((t) => (
                      <li key={t}><span className="card-back-bullet">{s.sym}</span><span>{t}</span></li>
                    ))}
                  </ul>
                  <div className="card-back-footer">
                    <span>Start a Brief</span>
                    <span>&rarr;</span>
                  </div>
                </div>
                <div className="card-edge-shadow" />
                <div className="card-glare card-back-glare" />
                <div className="card-sweep" />
                <div className="card-flip-shade" />
              </div>
            </div>
          </div>
        ))}
      </main>

      <button
        type="button"
        onClick={goToAbout}
        aria-label="Continue to About Us"
        className={`${deckIsActive ? 'fixed' : 'absolute'} bottom-5 left-1/2 z-40 inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/20 bg-black/45 px-5 py-3 text-[10px] font-medium tracking-[0.2em] uppercase text-zinc-200 backdrop-blur-md transition hover:border-white/45 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white`}
      >
        Next
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 5v14m-7-7 7 7 7-7" />
        </svg>
      </button>

      {/* Locked-dimension service detail & brief modal */}
      <div
        className={`modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/78 backdrop-blur-md ${modalOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalServiceTitle"
        onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
      >
        <div className="modal-panel relative w-full max-w-[820px] max-h-[92vh] overflow-y-auto modal-scroll rounded-[26px] border border-white/15 bg-[#09090b]/96 shadow-[0_40px_100px_rgba(0,0,0,0.95)]">
          <div className="flex items-center justify-between gap-4 px-6 sm:px-8 py-4 sm:py-5 border-b border-white/12">
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="w-[68px] h-[32px] shrink-0 rounded-full border border-white/20 bg-white/[0.03] inline-flex items-center justify-center gap-1.5 font-display text-xs font-semibold tracking-wider text-zinc-100">
                <span>{activeService.rank}</span><span>{activeService.sym}</span>
              </span>
              <span className="text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-zinc-400 truncate">{activeService.cat}</span>
            </div>
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close dialog"
              className="w-10 h-10 shrink-0 rounded-full border border-white/20 bg-white/[0.02] flex items-center justify-center text-zinc-300 hover:text-white hover:border-white/45 hover:bg-white/10 transition"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
            </button>
          </div>

          <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-[204px_1fr] gap-6 md:gap-8 items-stretch md:h-[460px]">
            <div className="flex flex-col items-center md:items-stretch justify-between md:h-[396px] shrink-0">
              <div className="modal-mini-card relative w-[204px] h-[294px] shrink-0 rounded-[14px] overflow-hidden border border-white/12 shadow-[0_24px_48px_rgba(0,0,0,0.85)]">
                <FrontSVG service={activeService} uid="mm" />
                <CardPlaque service={activeService} />
                <div className="card-edge-shadow" />
                <div className="card-glare" style={{ '--mx': '28%', '--my': '22%' }} />
              </div>
              <div className="w-[204px] pt-4 mt-4 md:mt-0 border-t border-white/12 text-center shrink-0 h-[72px] flex flex-col justify-center">
                <div className="font-display text-lg tracking-[0.14em] text-zinc-100 leading-tight whitespace-nowrap">{activeService.val}</div>
                <div className="mt-1.5 text-[9.5px] tracking-[0.2em] uppercase text-zinc-400 leading-tight whitespace-nowrap">{activeService.lbl}</div>
              </div>
            </div>

            <div className="min-w-0 md:h-[396px] flex flex-col">
              {!showForm ? (
                <div className="h-full flex flex-col justify-between">
                  <div>
                    <h2 id="modalServiceTitle" className="font-display font-bold text-2xl sm:text-[28px] md:h-[40px] md:whitespace-nowrap leading-tight tracking-[0.07em] uppercase overflow-hidden text-ellipsis">
                      <span className="silver-foil-text">{activeService.name}</span>
                    </h2>
                    <p className="mt-3 md:h-[74px] text-sm sm:text-[15px] leading-[1.6] text-zinc-300 font-light">{activeService.sum}</p>
                    <div className="mt-5 text-[10px] tracking-[0.26em] uppercase text-zinc-500">Scope</div>
                    <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-6">
                      {activeService.items.map((t) => (
                        <li key={t} className="h-[52px] flex items-center gap-2.5 border-b border-white/10 text-[12.5px] sm:text-[13px] leading-snug text-zinc-200">
                          <span className="text-zinc-500 text-[11px] shrink-0">{activeService.sym}</span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-400">
                      <span>Client-owned accounts</span>
                      <span className="text-zinc-600">&middot;</span>
                      <a href="https://wa.me/917667871166" target="_blank" rel="noopener noreferrer" className="text-zinc-300 underline decoration-white/25 underline-offset-4 hover:text-white hover:decoration-white/60 transition">
                        WhatsApp +91 7667871166
                      </a>
                    </div>
                  </div>

                  <div className="pt-4 mt-5 md:mt-0 border-t border-white/12 flex flex-wrap items-center justify-between gap-3 shrink-0 h-[56px]">
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setModalIdx((idx) => (idx - 1 + SERVICES.length) % SERVICES.length)}
                        aria-label="Previous service"
                        className="w-10 h-10 rounded-full border border-white/20 bg-white/[0.02] flex items-center justify-center text-zinc-200 hover:border-white/45 hover:bg-white/10 transition"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => setModalIdx((idx) => (idx + 1) % SERVICES.length)}
                        aria-label="Next service"
                        className="w-10 h-10 rounded-full border border-white/20 bg-white/[0.02] flex items-center justify-center text-zinc-200 hover:border-white/45 hover:bg-white/10 transition"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
                      </button>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="h-10 px-4 sm:px-5 rounded-full border border-white/20 bg-transparent text-[11px] font-medium tracking-[0.16em] uppercase text-zinc-200 hover:border-white/45 hover:bg-white/10 transition whitespace-nowrap shrink-0"
                      >
                        Copy Email
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowForm(true)}
                        className="h-10 px-5 sm:px-6 rounded-full bg-gradient-to-b from-zinc-100 to-zinc-300 text-[11px] font-semibold tracking-[0.16em] uppercase text-black shadow-[0_6px_20px_rgba(255,255,255,0.14)] hover:from-white hover:to-zinc-200 transition whitespace-nowrap shrink-0"
                      >
                        Start a Brief
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBriefSubmit} className="h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-[10px] tracking-[0.26em] uppercase text-zinc-500">One-Minute Brief</div>
                        <h3 className="mt-1 font-display font-bold text-xl sm:text-2xl tracking-[0.06em] uppercase truncate">
                          <span className="silver-foil-text">{activeService.name}</span>
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowForm(false)}
                        className="h-8 px-3 rounded-full border border-white/15 text-[10px] tracking-[0.18em] uppercase text-zinc-300 hover:border-white/40 hover:text-white transition shrink-0"
                      >
                        Back
                      </button>
                    </div>
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="block">
                        <span className="block text-[10px] tracking-[0.18em] uppercase text-zinc-400 mb-1.5">Your Name</span>
                        <input type="text" required placeholder="Full name" className="w-full h-10 px-3.5 rounded-xl bg-white/[0.04] border border-white/14 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-white/40 transition" />
                      </label>
                      <label className="block">
                        <span className="block text-[10px] tracking-[0.18em] uppercase text-zinc-400 mb-1.5">Email or WhatsApp</span>
                        <input type="text" required placeholder="you@company.com" className="w-full h-10 px-3.5 rounded-xl bg-white/[0.04] border border-white/14 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-white/40 transition" />
                      </label>
                    </div>
                    <label className="block mt-3">
                      <span className="block text-[10px] tracking-[0.18em] uppercase text-zinc-400 mb-1.5">Brand &amp; City</span>
                      <input type="text" placeholder="Company name · Bengaluru / Dammam / Remote" className="w-full h-10 px-3.5 rounded-xl bg-white/[0.04] border border-white/14 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-white/40 transition" />
                    </label>
                    <label className="block mt-3">
                      <span className="block text-[10px] tracking-[0.18em] uppercase text-zinc-400 mb-1.5">What should we build?</span>
                      <textarea rows="3" required placeholder="Share goals, timeline, or current links..." className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/14 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-white/40 transition resize-none" />
                    </label>
                  </div>
                  <div className="pt-4 mt-4 md:mt-0 border-t border-white/12 flex items-center justify-between gap-3 shrink-0 h-[56px]">
                    <span className="text-[11px] text-zinc-500 truncate">Reply within 1 business day</span>
                    <button
                      type="submit"
                      className="h-10 px-6 rounded-full bg-gradient-to-b from-zinc-100 to-zinc-300 text-[11px] font-semibold tracking-[0.16em] uppercase text-black shadow-[0_6px_20px_rgba(255,255,255,0.14)] hover:from-white hover:to-zinc-200 transition whitespace-nowrap shrink-0"
                    >
                      Request Quote
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Non-blocking toast */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed top-20 left-1/2 -translate-x-1/2 z-[60] px-5 py-2.5 rounded-full border border-white/20 bg-zinc-950/92 backdrop-blur-md text-xs tracking-[0.14em] uppercase text-zinc-100 shadow-[0_14px_34px_rgba(0,0,0,0.85)] transition-all duration-300 ${toastVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}
      >
        {toastMsg}
      </div>
    </div>
  );
}