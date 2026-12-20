import { useEffect, useRef } from 'react';

/**
 * Deterministic PRNG for repeatable, ultra-crisp procedural textures
 */
function createRng(seed) {
  let s = seed >>> 0;
  return function () {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Lighting tint palettes matching studio color temperatures
 */
const TONES = {
  neutral: { color: '#f6f6f8', rim: '#f4f4f7', paperRgb: '255, 255, 255' },
  warm: { color: '#ffeccf', rim: '#ffe6c2', paperRgb: '255, 232, 200' },
  cool: { color: '#e2ecff', rim: '#dae6ff', paperRgb: '214, 232, 255' },
};

/**
 * Embedded CSS preserving the exact 3D perspective, studio desk props,
 * matte cotton card slab depth, and SVG typography styling.
 */
const CARD_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Antonio:wght@200;300;400;500&family=Barlow+Condensed:wght@300;400;500&family=Cormorant+Garamond:wght@400;500;600&family=Inter:wght@300;400;500;600&family=Oswald:wght@300;400;500&display=swap');

  .brability-card-scene {
    --card-radius: 3px;
    --specular-tint: 255, 255, 255;
    width: 100%;
    height: clamp(360px, 72vh, 720px);
    background-color: #0e0e10;
    color: #d4d4d8;
    overflow: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    user-select: none;
    -webkit-user-select: none;
  }

  .brability-card-scene {
    perspective: 1650px;
    perspective-origin: 50% 48%;
    background: radial-gradient(
      ellipse at 28% 22%,
      #2b2b2e 0%,
      #18181a 48%,
      #0b0b0c 100%
    );
  }

  .brability-card-scene #slate-bg-canvas {
    pointer-events: none;
  }

  .brability-card-scene .prop-card-stack {
    position: absolute;
    top: -12%;
    left: -8%;
    width: min(44vw, 560px);
    height: min(36vw, 420px);
    transform: rotate(-16deg) skewX(-8deg);
    background: linear-gradient(150deg, #3c3c3f 0%, #242426 42%, #131315 100%);
    box-shadow:
      18px 26px 48px rgba(0, 0, 0, 0.85),
      0 1px 0 rgba(255, 255, 255, 0.08) inset,
      -1px 4px 0 #1e1e20,
      -2px 8px 0 #151517,
      -3px 12px 0 #1c1c1e,
      -4px 16px 0 #111113,
      -5px 20px 0 #19191b,
      -6px 24px 0 #0f0f10,
      -7px 28px 0 #161618,
      -8px 32px 0 #0c0c0d,
      -9px 36px 0 #131314,
      -10px 40px 0 #09090a;
    filter: blur(2.6px);
    opacity: 0.78;
    pointer-events: none;
    transition: opacity 0.6s ease;
  }

  .brability-card-scene .prop-ceramic-vessel {
    position: absolute;
    top: -10%;
    right: -12%;
    width: min(30vw, 390px);
    height: min(42vw, 520px);
    border-radius: 50% 0 0 54% / 44% 0 0 56%;
    background:
      radial-gradient(ellipse at 28% 36%, rgba(165, 165, 172, 0.28) 0%, rgba(70, 70, 74, 0.14) 24%, transparent 52%),
      linear-gradient(108deg, #3a3a3d 0%, #1c1c1e 28%, #0a0a0b 65%, #050506 100%);
    box-shadow:
      inset 14px 18px 42px rgba(255, 255, 255, 0.08),
      -28px 36px 64px rgba(0, 0, 0, 0.88);
    filter: blur(4px);
    opacity: 0.82;
    pointer-events: none;
    transition: opacity 0.6s ease;
  }

  .brability-card-scene .studio-vignette {
    background: radial-gradient(
      ellipse 82% 76% at 50% 50%,
      transparent 40%,
      rgba(5, 5, 6, 0.56) 78%,
      rgba(2, 2, 3, 0.88) 100%
    );
    pointer-events: none;
  }

  .brability-card-scene #card-stage {
    transform-style: preserve-3d;
    will-change: transform;
    transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .brability-card-scene #luxury-card {
    position: relative;
    width: min(91vw, 900px);
    aspect-ratio: 1000 / 572;
    border-radius: var(--card-radius);
    transform-style: preserve-3d;
    will-change: transform;
    background-color: #161618;
    box-shadow:
      0 1px 0 rgba(255, 255, 255, 0.14) inset,
      1px 0 0 rgba(255, 255, 255, 0.09) inset,
      0 -1px 0 rgba(0, 0, 0, 0.72) inset,
      -1px 0 0 rgba(0, 0, 0, 0.58) inset,
      0 1px 0 #1f1f21,
      0 2px 0 #141416,
      0 3px 0 #0e0e0f,
      0 4px 0 #09090a;
  }

  .brability-card-scene #card-shadow {
    position: absolute;
    inset: 2% 1% -2% 1%;
    border-radius: 4px;
    background: rgba(0, 0, 0, 0.85);
    filter: blur(28px);
    transform: translate3d(18px, 28px, -36px);
    pointer-events: none;
    will-change: transform, opacity;
  }

  .brability-card-scene #card-shadow-tight {
    position: absolute;
    inset: 0.5% 0.5% -1% 0.5%;
    border-radius: 3px;
    background: rgba(0, 0, 0, 0.92);
    filter: blur(7px);
    transform: translate3d(6px, 10px, -12px);
    pointer-events: none;
    will-change: transform;
  }

  .brability-card-scene .card-surface {
    position: absolute;
    inset: 0;
    border-radius: var(--card-radius);
    overflow: hidden;
    background: linear-gradient(132deg, #3b3b3e 0%, #242426 42%, #131315 100%);
  }

  .brability-card-scene #paper-grain-canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    mix-blend-mode: overlay;
    opacity: 0.62;
  }

  .brability-card-scene #paper-light-overlay {
    position: absolute;
    inset: 0;
    pointer-events: none;
    mix-blend-mode: soft-light;
    opacity: 0.88;
  }

  .brability-card-scene #paper-ambient-glaze {
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.04) 0%,
      transparent 22%,
      rgba(0, 0, 0, 0.22) 100%
    );
  }

  .brability-card-scene #card-svg {
    position: relative;
    z-index: 2;
    width: 100%;
    height: 100%;
    display: block;
  }

  .brability-card-scene .foil-word-layer {
    font-family: 'Oswald', 'Antonio', 'Barlow Condensed', sans-serif;
    font-weight: 400;
    letter-spacing: 0.038em;
    text-anchor: middle;
    user-select: none;
  }

  .brability-card-scene .ribbon-text-layer {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-anchor: middle;
    user-select: none;
  }

  .brability-card-scene .card-perimeter-bevel {
    position: absolute;
    inset: 0;
    border-radius: var(--card-radius);
    pointer-events: none;
    z-index: 5;
    box-shadow:
      inset 1px 1px 0px rgba(255, 255, 255, 0.19),
      inset -1px -1px 0px rgba(0, 0, 0, 0.85),
      inset 0 0 18px rgba(0, 0, 0, 0.34);
  }

  @media (max-width: 640px) {
    .brability-card-scene .prop-card-stack {
      top: -8%;
      left: -24%;
      width: 72vw;
      height: 46vw;
    }
    .brability-card-scene .prop-ceramic-vessel {
      top: -8%;
      right: -28%;
      width: 56vw;
      height: 58vw;
    }
  }
`;

export default function BrabilityCard() {
  // Core canvas & container refs
  const slateCanvasRef = useRef(null);
  const sceneViewportRef = useRef(null);
  const paperCanvasRef = useRef(null);
  const paperLightOverlayRef = useRef(null);
  const cardStageRef = useRef(null);
  const luxuryCardRef = useRef(null);
  const cardShadowRef = useRef(null);
  const cardShadowTightRef = useRef(null);

  // Typography & ribbon refs
  const heroWordDefRef = useRef(null);
  const ribbonTextDefRef = useRef(null);
  const ribbonClipRectRef = useRef(null);
  const ribbonShadowRectRef = useRef(null);
  const ribbonBodyRectRef = useRef(null);
  const ribbonBevelRectRef = useRef(null);
  const ribbonSheenRectRef = useRef(null);
  const ribbonShOffRef = useRef(null);

  // SVG filter dynamic node refs
  const shadowFarOffsetRef = useRef(null);
  const shadowTightOffsetRef = useRef(null);
  const specularHeightBlurRef = useRef(null);
  const specularLightingRef = useRef(null);
  const specularPointLightRef = useRef(null);
  const rimHiOffsetRef = useRef(null);
  const rimHiFloodRef = useRef(null);
  const rimShOffsetRef = useRef(null);
  const trenchOffsetRef = useRef(null);
  const softboxSweepRectRef = useRef(null);
  const foilStop1Ref = useRef(null);
  const foilStop2Ref = useRef(null);
  const foilStop3Ref = useRef(null);
  const foilStop4Ref = useRef(null);

  // Optical typography pass refs
  const layerTrenchRef = useRef(null);
  const layerShadowFarRef = useRef(null);
  const layerShadowTightRef = useRef(null);
  const layerWallDeepRef = useRef(null);
  const layerWallMidRef = useRef(null);
  const layerSoftboxClipRef = useRef(null);
  const layerSpecular3dRef = useRef(null);
  const layerRimShadowRef = useRef(null);
  const layerRimHighlightRef = useRef(null);

  // Double debossed frame refs
  const frameOuterHiRef = useRef(null);
  const frameOuterShRef = useRef(null);
  const frameInnerHiRef = useRef(null);
  const frameInnerShRef = useRef(null);

  // Mutable animation & material state (kept in ref for jitter-free 60fps updates)
  const stateRef = useRef({
    word: 'BRABILITY',
    ribbonEnabled: true,
    ribbonText: 'WE MIND YOUR BUSINESS',
    finish: 'gloss', // 'gloss' | 'deboss' | 'satin'
    font: 'Oswald', // 'Oswald' | 'Antonio' | 'Barlow Condensed'
    tone: 'neutral', // 'neutral' | 'warm' | 'cool'
    lightMode: 'follow', // 'follow' | 'sweep' | 'locked'
    tiltEnabled: true,
    macroZoom: false,

    targetLightX: -0.62,
    targetLightY: -0.66,
    currentLightX: -0.62,
    currentLightY: -0.66,

    baseTiltZ: -0.7,
    baseTiltX: 1.4,
    baseTiltY: -1.1,

    panX: 0,
    panY: 0,
    currentPanX: 0,
    currentPanY: 0,
    sweepTime: 0,
  });

  useEffect(() => {
    const state = stateRef.current;
    let rafId = null;
    let resizeTimer = null;
    let initTimeout = null;

    /**
     * Generates directional-lit 600gsm matte black cotton paper tooth.
     */
    function renderCottonPaperTexture() {
      try {
        const canvas = paperCanvasRef.current;
        const card = luxuryCardRef.current;
        if (!canvas || !card) return;

        const tileW = 512;
        const tileH = 512;
        const off = document.createElement('canvas');
        off.width = tileW;
        off.height = tileH;
        const octx = off.getContext('2d');
        const img = octx.createImageData(tileW, tileH);
        const data = img.data;

        const height = new Float32Array(tileW * tileH);
        const rng = createRng(91247);

        for (let i = 0; i < height.length; i++) {
          const g = (rng() + rng() + rng()) / 3 - 0.5;
          height[i] = g * 1.15;
        }

        const ridgeCount = 9500;
        for (let k = 0; k < ridgeCount; k++) {
          const x0 = Math.floor(rng() * tileW);
          const y0 = Math.floor(rng() * tileH);
          const len = 2 + Math.floor(rng() * 5);
          const delta = (rng() > 0.48 ? 1 : -1) * (0.28 + rng() * 0.4);
          for (let dx = 0; dx < len; dx++) {
            const idx = y0 * tileW + ((x0 + dx) % tileW);
            height[idx] += delta;
          }
        }

        for (let y = 0; y < tileH; y++) {
          const yPrev = (y - 1 + tileH) % tileH;
          for (let x = 0; x < tileW; x++) {
            const xPrev = (x - 1 + tileW) % tileW;
            const hCur = height[y * tileW + x];
            const hUL = height[yPrev * tileW + xPrev];
            const slope = (hCur - hUL) * 68;
            const micro = hCur * 34;
            const val = Math.max(0, Math.min(255, Math.round(128 + slope + micro)));
            const p = (y * tileW + x) * 4;
            data[p] = val;
            data[p + 1] = val;
            data[p + 2] = val + 2 > 255 ? 255 : val + 2;
            data[p + 3] = 255;
          }
        }
        octx.putImageData(img, 0, 0);

        const rect = card.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(600, Math.round(rect.width * dpr));
        const h = Math.max(344, Math.round(rect.height * dpr));
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        const pattern = ctx.createPattern(off, 'repeat');
        ctx.fillStyle = pattern;
        ctx.fillRect(0, 0, w, h);

        ctx.globalAlpha = 0.045;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 0.75 * dpr;
        const fRng = createRng(55431);
        ctx.beginPath();
        for (let i = 0; i < 1600; i++) {
          const x = fRng() * w;
          const y = fRng() * h;
          const angle = (fRng() - 0.5) * 0.45;
          const len = (2 + fRng() * 7) * dpr;
          ctx.moveTo(x, y);
          ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
      } catch (err) {
        console.warn('Paper texture render fallback:', err);
      }
    }

    /**
     * Renders procedural dark basalt slate table surface.
     */
    function renderSlateBackground() {
      try {
        const canvas = slateCanvasRef.current;
        if (!canvas) return;

        const bounds = sceneViewportRef.current?.getBoundingClientRect();
        if (!bounds) return;
        const vw = bounds.width;
        const vh = bounds.height;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(vw * dpr);
        canvas.height = Math.round(vh * dpr);
        const ctx = canvas.getContext('2d');
        const w = canvas.width;
        const h = canvas.height;

        const baseGrad = ctx.createRadialGradient(
          w * 0.25,
          h * 0.18,
          w * 0.04,
          w * 0.52,
          h * 0.56,
          Math.max(w, h) * 0.92
        );
        baseGrad.addColorStop(0, '#3a3a3d');
        baseGrad.addColorStop(0.35, '#222224');
        baseGrad.addColorStop(0.75, '#121213');
        baseGrad.addColorStop(1, '#09090a');
        ctx.fillStyle = baseGrad;
        ctx.fillRect(0, 0, w, h);

        const tile = document.createElement('canvas');
        tile.width = 480;
        tile.height = 480;
        const tctx = tile.getContext('2d');
        const tImg = tctx.createImageData(480, 480);
        const td = tImg.data;
        const rng = createRng(77219);

        for (let y = 0; y < 480; y++) {
          for (let x = 0; x < 480; x++) {
            const p = (y * 480 + x) * 4;
            const cloud =
              Math.sin(x * 0.026 + Math.sin(y * 0.032) * 1.4) * 10 +
              Math.cos(y * 0.039 + Math.sin(x * 0.019) * 1.8) * 8 +
              Math.sin((x + y) * 0.055) * 5;
            const grit = (rng() - 0.5) * 32;
            const val = Math.max(0, Math.min(255, Math.round(126 + cloud + grit)));
            td[p] = val;
            td[p + 1] = val;
            td[p + 2] = Math.min(255, val + 2);
            td[p + 3] = 255;
          }
        }
        tctx.putImageData(tImg, 0, 0);

        ctx.save();
        ctx.globalCompositeOperation = 'overlay';
        ctx.globalAlpha = 0.28;
        ctx.drawImage(tile, 0, 0, w, h);
        ctx.globalAlpha = 0.22;
        const pat = ctx.createPattern(tile, 'repeat');
        ctx.fillStyle = pat;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();

        ctx.save();
        const fRng = createRng(11893);
        ctx.beginPath();
        let rx = 0;
        let ry = h * 0.78;
        ctx.moveTo(rx, ry);
        while (rx < w * 0.48) {
          rx += 12 + fRng() * 26;
          ry += (fRng() - 0.41) * 11;
          ctx.lineTo(rx, ry);
        }
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.11)';
        ctx.lineWidth = 2.2 * dpr;
        ctx.filter = 'blur(0.6px)';
        ctx.stroke();

        ctx.translate(0, 3 * dpr);
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.72)';
        ctx.lineWidth = 4 * dpr;
        ctx.filter = 'blur(2.5px)';
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.beginPath();
        let sx = w * 0.04;
        let sy = h * 0.9;
        ctx.moveTo(sx, sy);
        while (sx < w * 0.65) {
          sx += 18 + fRng() * 34;
          sy += (fRng() - 0.46) * 10;
          ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
        ctx.lineWidth = 1.6 * dpr;
        ctx.filter = 'blur(1px)';
        ctx.stroke();
        ctx.restore();

        ctx.save();
        for (let i = 0; i < 420; i++) {
          const fx = fRng() * w * 0.85;
          const fy = h * 0.55 + fRng() * h * 0.45;
          const rad = (0.5 + fRng() * 1.4) * dpr;
          ctx.fillStyle =
            fRng() > 0.35
              ? `rgba(255, 255, 255, ${0.03 + fRng() * 0.07})`
              : `rgba(0, 0, 0, ${0.15 + fRng() * 0.25})`;
          ctx.beginPath();
          ctx.arc(fx, fy, rad, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      } catch (err) {
        console.warn('Slate texture render fallback:', err);
      }
    }

    /**
     * Automatically scales & optically centers primary typography inside the
     * double-debossed border and sizes the glossy sub-plate ribbon bar.
     */
    function fitAndCenterTypography() {
      try {
        const textEl = heroWordDefRef.current;
        if (!textEl) return;

        const cleanWord = (state.word || 'BRABILITY').trim() || 'BRABILITY';
        textEl.textContent = cleanWord;
        textEl.style.fontFamily = `'${state.font}', 'Oswald', 'Antonio', sans-serif`;

        let baseFontSize = 212;
        let tracking = '0.038em';
        let scaleY = 1.05;
        if (state.font === 'Antonio') {
          baseFontSize = 198;
          tracking = '0.055em';
          scaleY = 1.02;
        } else if (state.font === 'Barlow Condensed') {
          baseFontSize = 216;
          tracking = '0.032em';
          scaleY = 1.08;
        }
        textEl.style.letterSpacing = tracking;
        textEl.setAttribute('font-size', baseFontSize);
        textEl.setAttribute('transform', '');
        textEl.setAttribute('x', '500');
        textEl.setAttribute('y', '300');

        let bbox = textEl.getBBox();
        if (bbox.width <= 0 || bbox.height <= 0) return;

        const maxTargetW = cleanWord.length <= 5 ? 600 : 805;
        const maxTargetH = state.ribbonEnabled ? 220 : 285;

        const widthScale = maxTargetW / bbox.width;
        const heightScale = maxTargetH / (bbox.height * scaleY);
        const finalScale = Math.min(widthScale, heightScale, 1.55);

        const appliedSize = Math.max(48, Math.round(baseFontSize * finalScale));
        textEl.setAttribute('font-size', appliedSize);

        bbox = textEl.getBBox();
        const targetCenterY = state.ribbonEnabled ? 256 : 286;
        const currentCenterY = bbox.y + bbox.height / 2;
        const deltaY = targetCenterY - currentCenterY;

        textEl.setAttribute('y', (300 + deltaY).toFixed(2));
        if (Math.abs(scaleY - 1.0) > 0.005) {
          textEl.setAttribute(
            'transform',
            `translate(0, ${targetCenterY * (1 - scaleY)}) scale(1, ${scaleY})`
          );
        }

        if (state.ribbonEnabled && ribbonTextDefRef.current) {
          const sub = (state.ribbonText || 'WE MIND YOUR BUSINESS').trim();
          ribbonTextDefRef.current.textContent = sub;
          const rBox = ribbonTextDefRef.current.getBBox();
          const rWidth = Math.max(250, Math.min(540, Math.round(rBox.width + 82)));
          const rx = Math.round(500 - rWidth / 2);
          const ry = 384;
          const rh = 44;

          [
            ribbonClipRectRef.current,
            ribbonShadowRectRef.current,
            ribbonBodyRectRef.current,
          ].forEach((r) => {
            if (!r) return;
            r.setAttribute('x', rx);
            r.setAttribute('y', ry);
            r.setAttribute('width', rWidth);
            r.setAttribute('height', rh);
          });
          if (ribbonBevelRectRef.current) {
            ribbonBevelRectRef.current.setAttribute('x', rx + 0.6);
            ribbonBevelRectRef.current.setAttribute('y', ry + 0.6);
            ribbonBevelRectRef.current.setAttribute('width', rWidth - 1.2);
            ribbonBevelRectRef.current.setAttribute('height', rh - 1.2);
          }
          ribbonTextDefRef.current.setAttribute('y', ry + 27.5);
        }
      } catch (err) {
        console.warn('Typography layout error:', err);
      }
    }

    /**
     * Configures optical SVG filter stack for the active material finish.
     */
    function applyFinishProfile() {
      const toneCfg = TONES[state.tone] || TONES.neutral;
      specularLightingRef.current?.setAttribute('lighting-color', toneCfg.color);
      rimHiFloodRef.current?.setAttribute('flood-color', toneCfg.rim);

      if (state.finish === 'gloss') {
        foilStop1Ref.current?.setAttribute('stop-color', '#1a1a1d');
        foilStop2Ref.current?.setAttribute('stop-color', '#0a0a0c');
        foilStop3Ref.current?.setAttribute('stop-color', '#050506');
        foilStop4Ref.current?.setAttribute('stop-color', '#020203');

        specularHeightBlurRef.current?.setAttribute('stdDeviation', '3.1');
        specularLightingRef.current?.setAttribute('surfaceScale', '7.8');
        specularLightingRef.current?.setAttribute('specularConstant', '1.65');
        specularLightingRef.current?.setAttribute('specularExponent', '22');

        layerTrenchRef.current?.setAttribute('opacity', '0.68');
        layerShadowFarRef.current?.setAttribute('opacity', '0.96');
        layerShadowTightRef.current?.setAttribute('opacity', '0.98');
        layerWallDeepRef.current?.setAttribute('opacity', '0.96');
        layerWallMidRef.current?.setAttribute('opacity', '0.98');
        layerSoftboxClipRef.current?.setAttribute('opacity', '0.86');
        layerSpecular3dRef.current?.setAttribute('opacity', '0.78');
        layerRimShadowRef.current?.setAttribute('opacity', '0.88');
        layerRimHighlightRef.current?.setAttribute('opacity', '0.82');
      } else if (state.finish === 'deboss') {
        foilStop1Ref.current?.setAttribute('stop-color', '#0c0c0e');
        foilStop2Ref.current?.setAttribute('stop-color', '#131315');
        foilStop3Ref.current?.setAttribute('stop-color', '#1b1b1d');
        foilStop4Ref.current?.setAttribute('stop-color', '#242427');

        specularHeightBlurRef.current?.setAttribute('stdDeviation', '2.8');
        specularLightingRef.current?.setAttribute('surfaceScale', '-5.2');
        specularLightingRef.current?.setAttribute('specularConstant', '0.85');
        specularLightingRef.current?.setAttribute('specularExponent', '12');

        layerTrenchRef.current?.setAttribute('opacity', '0.85');
        layerShadowFarRef.current?.setAttribute('opacity', '0.0');
        layerShadowTightRef.current?.setAttribute('opacity', '0.0');
        layerWallDeepRef.current?.setAttribute('opacity', '0.0');
        layerWallMidRef.current?.setAttribute('opacity', '0.0');
        layerSoftboxClipRef.current?.setAttribute('opacity', '0.24');
        layerSpecular3dRef.current?.setAttribute('opacity', '0.45');
        layerRimShadowRef.current?.setAttribute('opacity', '0.95');
        layerRimHighlightRef.current?.setAttribute('opacity', '0.58');
      } else {
        foilStop1Ref.current?.setAttribute('stop-color', '#28282c');
        foilStop2Ref.current?.setAttribute('stop-color', '#18181b');
        foilStop3Ref.current?.setAttribute('stop-color', '#101012');
        foilStop4Ref.current?.setAttribute('stop-color', '#0a0a0b');

        specularHeightBlurRef.current?.setAttribute('stdDeviation', '4.6');
        specularLightingRef.current?.setAttribute('surfaceScale', '5.2');
        specularLightingRef.current?.setAttribute('specularConstant', '1.15');
        specularLightingRef.current?.setAttribute('specularExponent', '10');

        layerTrenchRef.current?.setAttribute('opacity', '0.42');
        layerShadowFarRef.current?.setAttribute('opacity', '0.55');
        layerShadowTightRef.current?.setAttribute('opacity', '0.7');
        layerWallDeepRef.current?.setAttribute('opacity', '0.55');
        layerWallMidRef.current?.setAttribute('opacity', '0.7');
        layerSoftboxClipRef.current?.setAttribute('opacity', '0.62');
        layerSpecular3dRef.current?.setAttribute('opacity', '0.6');
        layerRimShadowRef.current?.setAttribute('opacity', '0.68');
        layerRimHighlightRef.current?.setAttribute('opacity', '0.52');
      }
    }

    /**
     * Synchronizes every optical light cue across the DOM & SVG at 60fps.
     */
    function updateLightingFrame(lx, ly) {
      const toneCfg = TONES[state.tone] || TONES.neutral;
      const isDeboss = state.finish === 'deboss';

      const gradX = 50 + lx * 42;
      const gradY = 50 + ly * 44;
      if (paperLightOverlayRef.current) {
        paperLightOverlayRef.current.style.background = `
          radial-gradient(
            ellipse 92% 90% at ${gradX.toFixed(1)}% ${gradY.toFixed(1)}%,
            rgba(${toneCfg.paperRgb}, 0.34) 0%,
            rgba(${toneCfg.paperRgb}, 0.11) 38%,
            rgba(0, 0, 0, 0.28) 76%,
            rgba(0, 0, 0, 0.56) 100%
          )
        `;
      }

      if (cardShadowRef.current) {
        cardShadowRef.current.style.transform = `translate3d(${(-lx * 24).toFixed(1)}px, ${(-ly * 28).toFixed(1)}px, -36px)`;
      }
      if (cardShadowTightRef.current) {
        cardShadowTightRef.current.style.transform = `translate3d(${(-lx * 8).toFixed(1)}px, ${(-ly * 10).toFixed(1)}px, -12px)`;
      }

      specularPointLightRef.current?.setAttribute('x', (500 + lx * 660).toFixed(1));
      specularPointLightRef.current?.setAttribute('y', (286 + ly * 420).toFixed(1));

      const dirSign = isDeboss ? -1 : 1;
      shadowFarOffsetRef.current?.setAttribute('dx', (-lx * 7.0).toFixed(2));
      shadowFarOffsetRef.current?.setAttribute('dy', (-ly * 8.4).toFixed(2));
      shadowTightOffsetRef.current?.setAttribute('dx', (-lx * 2.8).toFixed(2));
      shadowTightOffsetRef.current?.setAttribute('dy', (-ly * 3.4).toFixed(2));

      layerWallDeepRef.current?.setAttribute(
        'transform',
        `translate(${(-lx * 2.0).toFixed(2)}, ${(-ly * 2.3).toFixed(2)})`
      );
      layerWallMidRef.current?.setAttribute(
        'transform',
        `translate(${(-lx * 1.0).toFixed(2)}, ${(-ly * 1.15).toFixed(2)})`
      );

      rimHiOffsetRef.current?.setAttribute('dx', (-lx * 3.1 * dirSign).toFixed(2));
      rimHiOffsetRef.current?.setAttribute('dy', (-ly * 3.2 * dirSign).toFixed(2));
      rimShOffsetRef.current?.setAttribute('dx', (lx * 3.2 * dirSign).toFixed(2));
      rimShOffsetRef.current?.setAttribute('dy', (ly * 3.4 * dirSign).toFixed(2));
      trenchOffsetRef.current?.setAttribute('dx', (lx * 2.0).toFixed(2));
      trenchOffsetRef.current?.setAttribute('dy', (ly * 2.2).toFixed(2));

      softboxSweepRectRef.current?.setAttribute(
        'transform',
        `translate(${(lx * 220).toFixed(1)}, ${(ly * 45).toFixed(1)})`
      );

      if (state.ribbonEnabled) {
        ribbonSheenRectRef.current?.setAttribute(
          'transform',
          `translate(${(lx * 120).toFixed(1)}, 0)`
        );
        ribbonShOffRef.current?.setAttribute('dx', (-lx * 3.2).toFixed(2));
        ribbonShOffRef.current?.setAttribute('dy', (-ly * 3.8).toFixed(2));
      }

      const grooveOffX = (-lx * 1.55).toFixed(2);
      const grooveOffY = (-ly * 1.55).toFixed(2);
      frameOuterHiRef.current?.setAttribute('transform', `translate(${grooveOffX}, ${grooveOffY})`);
      frameOuterShRef.current?.setAttribute('transform', `translate(${-grooveOffX}, ${-grooveOffY})`);
      frameInnerHiRef.current?.setAttribute(
        'transform',
        `translate(${grooveOffX * 0.85}, ${grooveOffY * 0.85})`
      );
      frameInnerShRef.current?.setAttribute(
        'transform',
        `translate(${-grooveOffX * 0.85}, ${-grooveOffY * 0.85})`
      );
      frameOuterHiRef.current?.setAttribute(
        'stroke-opacity',
        (0.11 + Math.max(0, -lx * 0.08 + -ly * 0.06)).toFixed(3)
      );
      frameInnerHiRef.current?.setAttribute(
        'stroke-opacity',
        (0.10 + Math.max(0, -lx * 0.07 + -ly * 0.05)).toFixed(3)
      );

      let rx = state.baseTiltX;
      let ry = state.baseTiltY;
      const rz = state.baseTiltZ;

      if (state.tiltEnabled && !state.macroZoom) {
        rx = state.baseTiltX + -ly * 4.8;
        ry = state.baseTiltY + lx * 5.8;
      }
      if (luxuryCardRef.current) {
        luxuryCardRef.current.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
      }

      if (cardStageRef.current) {
        if (state.macroZoom) {
          cardStageRef.current.style.transform = `scale(1.88) translate3d(${state.currentPanX.toFixed(1)}px, ${state.currentPanY.toFixed(1)}px, 0)`;
        } else {
          cardStageRef.current.style.transform = 'scale(1) translate3d(0, 0, 0)';
        }
      }
    }

    function tick() {
      try {
        if (state.lightMode === 'sweep') {
          state.sweepTime += 0.0085;
          state.targetLightX = Math.sin(state.sweepTime * 0.92) * 0.82;
          state.targetLightY = -0.45 + Math.cos(state.sweepTime * 0.65) * 0.34;
        } else if (state.lightMode === 'locked') {
          state.targetLightX = -0.62;
          state.targetLightY = -0.66;
        }

        const lerp = state.lightMode === 'sweep' ? 0.14 : 0.09;
        state.currentLightX += (state.targetLightX - state.currentLightX) * lerp;
        state.currentLightY += (state.targetLightY - state.currentLightY) * lerp;

        state.currentPanX += (state.panX - state.currentPanX) * 0.12;
        state.currentPanY += (state.panY - state.currentPanY) * 0.12;

        updateLightingFrame(state.currentLightX, state.currentLightY);
      } catch (err) {
        console.warn('Animation tick error:', err);
      }
      rafId = requestAnimationFrame(tick);
    }

    function handlePointerMove(clientX, clientY) {
      const bounds = sceneViewportRef.current?.getBoundingClientRect();
      if (!bounds) return;
      const vw = bounds.width || 1;
      const vh = bounds.height || 1;
      const nx = ((clientX - bounds.left) / vw) * 2 - 1;
      const ny = ((clientY - bounds.top) / vh) * 2 - 1;

      if (state.lightMode === 'follow') {
        state.targetLightX = Math.max(-1, Math.min(1, nx * 1.12));
        state.targetLightY = Math.max(-1, Math.min(1, ny * 1.05));
      }

      if (state.macroZoom) {
        const maxPanX = Math.min(vw * 0.28, 280);
        const maxPanY = Math.min(vh * 0.24, 175);
        state.panX = -nx * maxPanX;
        state.panY = -ny * maxPanY;
      }
    }

    const sceneViewport = sceneViewportRef.current;
    const onPointerMove = (e) => handlePointerMove(e.clientX, e.clientY);
    const onPointerLeave = () => {
      if (state.lightMode === 'follow') {
        state.targetLightX = -0.62;
        state.targetLightY = -0.66;
      }
      if (state.macroZoom) {
        state.panX = 0;
        state.panY = 0;
      }
    };
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        renderSlateBackground();
        renderCottonPaperTexture();
        fitAndCenterTypography();
      }, 120);
    };

    sceneViewport?.addEventListener('pointermove', onPointerMove, { passive: true });
    sceneViewport?.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('resize', onResize);

    // Initialize canvases, optical filters, and typography
    renderSlateBackground();
    renderCottonPaperTexture();
    applyFinishProfile();
    fitAndCenterTypography();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        fitAndCenterTypography();
      });
    }

    initTimeout = setTimeout(fitAndCenterTypography, 280);
    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      clearTimeout(initTimeout);
      sceneViewport?.removeEventListener('pointermove', onPointerMove);
      sceneViewport?.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <>
      <style>{CARD_STYLES}</style>

      <div
        ref={sceneViewportRef}
        id="scene-viewport"
        className="brability-card-scene relative flex w-full items-center justify-center overflow-hidden p-4 sm:p-8 font-sans text-zinc-200 selection:bg-white/20"
      >
        {/* Procedural basalt slate table surface */}
        <canvas ref={slateCanvasRef} id="slate-bg-canvas" className="absolute inset-0 h-full w-full" />

        {/* Soft-focus studio desk props matching reference atmosphere */}
        <div id="scene-props" className="pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-500">
          <div className="prop-card-stack" />
          <div className="prop-ceramic-vessel" />
        </div>

        {/* Ambient soft vignette grounding the edges */}
        <div className="studio-vignette absolute inset-0" />

        {/* Primary Card Stage */}
        <div ref={cardStageRef} id="card-stage" className="relative z-10 flex items-center justify-center">
          {/* Physical 3D duplexed matte cotton card slab */}
          <div
            ref={luxuryCardRef}
            id="luxury-card"
            role="img"
            aria-label="BRABILITY in raised glossy black foil on matte black cotton cardstock"
          >
            {/* Layered soft directional cast shadows beneath card */}
            <div ref={cardShadowRef} id="card-shadow" />
            <div ref={cardShadowTightRef} id="card-shadow-tight" />

            {/* Front surface container clipping matte stock & optical layers */}
            <div className="card-surface" id="card-surface">
              {/* Procedural 600gsm matte cotton paper tooth canvas */}
              <canvas ref={paperCanvasRef} id="paper-grain-canvas" />

              {/* Dynamic directional key-light wash over matte cardstock */}
              <div ref={paperLightOverlayRef} id="paper-light-overlay" />
              <div id="paper-ambient-glaze" />

              {/* Primary Optical SVG: double-debossed border + raised glossy black foil */}
              <svg
                id="card-svg"
                viewBox="0 0 1000 572"
                preserveAspectRatio="xMidYMid meet"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* Master reusable typography definition */}
                  <text
                    ref={heroWordDefRef}
                    id="hero-word-def"
                    className="foil-word-layer"
                    x="500"
                    y="292"
                    fontSize="202"
                    textAnchor="middle"
                  >
                    BRABILITY
                  </text>

                  {/* Master reusable ribbon subtitle definition */}
                  <text
                    ref={ribbonTextDefRef}
                    id="ribbon-text-def"
                    className="ribbon-text-layer"
                    x="500"
                    y="412"
                    fontSize="18.5"
                    textAnchor="middle"
                  >
                    WE MIND YOUR BUSINESS
                  </text>

                  {/* Clip paths strictly masking glossy softbox reflection */}
                  <clipPath id="hero-word-clip">
                    <use href="#hero-word-def" />
                  </clipPath>
                  <clipPath id="ribbon-bar-clip">
                    <rect ref={ribbonClipRectRef} id="ribbon-clip-rect" x="308" y="384" width="384" height="44" rx="1" />
                  </clipPath>

                  {/* Dynamic foil obsidian surface gradient */}
                  <linearGradient id="foil-obsidian-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop ref={foilStop1Ref} id="foil-stop-1" offset="0%" stopColor="#19191c" />
                    <stop ref={foilStop2Ref} id="foil-stop-2" offset="28%" stopColor="#0b0b0d" />
                    <stop ref={foilStop3Ref} id="foil-stop-3" offset="68%" stopColor="#060607" />
                    <stop ref={foilStop4Ref} id="foil-stop-4" offset="100%" stopColor="#030304" />
                  </linearGradient>

                  {/* Dynamic studio softbox reflection sheen across raised gloss ink */}
                  <linearGradient id="softbox-gloss-grad" x1="0%" y1="0%" x2="100%" y2="85%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.0" />
                    <stop offset="22%" stopColor="#ffffff" stopOpacity="0.24" />
                    <stop offset="34%" stopColor="#f4f4f6" stopOpacity="0.08" />
                    <stop offset="50%" stopColor="#ffffff" stopOpacity="0.0" />
                    <stop offset="68%" stopColor="#ffffff" stopOpacity="0.14" />
                    <stop offset="80%" stopColor="#ffffff" stopOpacity="0.03" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0.0" />
                  </linearGradient>

                  {/* Glossy spot-UV ribbon plate gradient */}
                  <linearGradient id="ribbon-gloss-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#121214" />
                    <stop offset="40%" stopColor="#070708" />
                    <stop offset="100%" stopColor="#040405" />
                  </linearGradient>

                  {/* Diagonal gloss streak on the ribbon bar */}
                  <linearGradient id="ribbon-sheen-grad" x1="0%" y1="0%" x2="100%" y2="40%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
                    <stop offset="35%" stopColor="#ffffff" stopOpacity="0.03" />
                    <stop offset="70%" stopColor="#ffffff" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0.0" />
                  </linearGradient>

                  {/* FILTER 1: FAR AMBIENT CAST SHADOW */}
                  <filter id="cast-shadow-far-filter" filterUnits="userSpaceOnUse" x="0" y="0" width="1000" height="572">
                    <feOffset ref={shadowFarOffsetRef} id="shadow-far-offset" in="SourceAlpha" dx="4.5" dy="6.0" result="off" />
                    <feGaussianBlur in="off" stdDeviation="4.8" result="blur" />
                    <feFlood floodColor="#000000" floodOpacity="0.88" result="col" />
                    <feComposite in="col" in2="blur" operator="in" />
                  </filter>

                  {/* FILTER 2: TIGHT CONTACT SHADOW */}
                  <filter id="cast-shadow-tight-filter" filterUnits="userSpaceOnUse" x="0" y="0" width="1000" height="572">
                    <feOffset ref={shadowTightOffsetRef} id="shadow-tight-offset" in="SourceAlpha" dx="2.0" dy="2.6" result="off" />
                    <feGaussianBlur in="off" stdDeviation="1.35" result="blur" />
                    <feFlood floodColor="#000000" floodOpacity="0.96" result="col" />
                    <feComposite in="col" in2="blur" operator="in" />
                  </filter>

                  {/* FILTER 3: 3D LIQUID-GLOSS SPECULAR EMBOSSED LIGHTING */}
                  <filter id="spot-uv-specular-filter" filterUnits="userSpaceOnUse" x="0" y="0" width="1000" height="572">
                    <feGaussianBlur ref={specularHeightBlurRef} id="specular-height-blur" in="SourceAlpha" stdDeviation="3.1" result="heightMap" />
                    <feSpecularLighting
                      ref={specularLightingRef}
                      id="specular-lighting-node"
                      in="heightMap"
                      surfaceScale="7.8"
                      specularConstant="1.65"
                      specularExponent="22"
                      lightingColor="#ffffff"
                      result="specOut"
                    >
                      <fePointLight ref={specularPointLightRef} id="specular-point-light" x="120" y="60" z="215" />
                    </feSpecularLighting>
                    <feComposite in="specOut" in2="SourceAlpha" operator="in" result="specMasked" />
                  </filter>

                  {/* FILTER 4: SHARP CREST RIM HIGHLIGHT */}
                  <filter id="rim-highlight-filter" filterUnits="userSpaceOnUse" x="0" y="0" width="1000" height="572">
                    <feOffset ref={rimHiOffsetRef} id="rim-hi-offset" in="SourceAlpha" dx="2.2" dy="2.4" result="shifted" />
                    <feComposite in="SourceAlpha" in2="shifted" operator="out" result="crescent" />
                    <feGaussianBlur in="crescent" stdDeviation="0.65" result="softCrescent" />
                    <feFlood ref={rimHiFloodRef} id="rim-hi-flood" floodColor="#f5f5f7" floodOpacity="0.72" result="col" />
                    <feComposite in="col" in2="softCrescent" operator="in" result="coloredRim" />
                    <feComposite in="coloredRim" in2="SourceAlpha" operator="in" />
                  </filter>

                  {/* FILTER 5: INNER RECESSED BEVEL SHADOW */}
                  <filter id="rim-inner-shadow-filter" filterUnits="userSpaceOnUse" x="0" y="0" width="1000" height="572">
                    <feOffset ref={rimShOffsetRef} id="rim-sh-offset" in="SourceAlpha" dx="-2.4" dy="-2.6" result="shifted" />
                    <feComposite in="SourceAlpha" in2="shifted" operator="out" result="crescent" />
                    <feGaussianBlur in="crescent" stdDeviation="1.2" result="softCrescent" />
                    <feFlood floodColor="#000000" floodOpacity="0.95" result="col" />
                    <feComposite in="col" in2="softCrescent" operator="in" />
                  </filter>

                  {/* FILTER 6: SECONDARY OUTER GLOSS HALO */}
                  <filter id="emboss-trench-filter" filterUnits="userSpaceOnUse" x="0" y="0" width="1000" height="572">
                    <feOffset ref={trenchOffsetRef} id="trench-offset" in="SourceAlpha" dx="-1.4" dy="-1.6" result="shifted" />
                    <feGaussianBlur in="shifted" stdDeviation="1.4" result="blur" />
                    <feFlood floodColor="#ffffff" floodOpacity="0.065" result="col" />
                    <feComposite in="col" in2="blur" operator="in" result="glow" />
                    <feComposite in="glow" in2="SourceAlpha" operator="out" />
                  </filter>

                  {/* Ribbon bar drop shadow filter */}
                  <filter id="ribbon-shadow-filter" filterUnits="userSpaceOnUse" x="260" y="340" width="480" height="130">
                    <feOffset ref={ribbonShOffRef} id="ribbon-sh-off" in="SourceAlpha" dx="2.0" dy="2.8" result="off" />
                    <feGaussianBlur in="off" stdDeviation="2.2" result="blur" />
                    <feFlood floodColor="#000000" floodOpacity="0.82" result="col" />
                    <feComposite in="col" in2="blur" operator="in" />
                  </filter>
                </defs>

                {/* LAYER A: DOUBLE DEBOSSED BORDER FRAME */}
                <g id="debossed-frame" fill="none">
                  <rect
                    ref={frameOuterHiRef}
                    id="frame-outer-hi"
                    x="35.6"
                    y="35.6"
                    width="928.8"
                    height="500.8"
                    stroke="#ffffff"
                    strokeOpacity="0.16"
                    strokeWidth="1.3"
                  />
                  <rect
                    ref={frameOuterShRef}
                    id="frame-outer-sh"
                    x="33.8"
                    y="33.8"
                    width="932.4"
                    height="504.4"
                    stroke="#000000"
                    strokeOpacity="0.78"
                    strokeWidth="1.6"
                  />
                  <rect
                    x="34.5"
                    y="34.5"
                    width="931"
                    height="503"
                    stroke="#050506"
                    strokeOpacity="0.88"
                    strokeWidth="1.15"
                  />
                  <rect
                    ref={frameInnerHiRef}
                    id="frame-inner-hi"
                    x="47.2"
                    y="47.2"
                    width="905.6"
                    height="477.6"
                    stroke="#ffffff"
                    strokeOpacity="0.145"
                    strokeWidth="1.2"
                  />
                  <rect
                    ref={frameInnerShRef}
                    id="frame-inner-sh"
                    x="45.5"
                    y="45.5"
                    width="909"
                    height="481"
                    stroke="#000000"
                    strokeOpacity="0.74"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="46.2"
                    y="46.2"
                    width="907.6"
                    height="479.6"
                    stroke="#060607"
                    strokeOpacity="0.85"
                    strokeWidth="1.05"
                  />
                  <rect
                    id="frame-ridge-glow"
                    x="40.3"
                    y="40.3"
                    width="919.4"
                    height="491.4"
                    stroke="#ffffff"
                    strokeOpacity="0.045"
                    strokeWidth="2.2"
                  />
                </g>

                {/* LAYER B: GLOSSY BLACK FOIL SUB-PLATE RIBBON BAR */}
                <g
                  id="optional-ribbon-group"
                  opacity="1"
                  style={{ pointerEvents: 'none', transition: 'opacity 0.35s ease' }}
                >
                  <rect
                    ref={ribbonShadowRectRef}
                    id="ribbon-shadow-rect"
                    x="308"
                    y="384"
                    width="384"
                    height="44"
                    rx="1"
                    fill="#000000"
                    filter="url(#ribbon-shadow-filter)"
                  />
                  <rect
                    ref={ribbonBodyRectRef}
                    id="ribbon-body-rect"
                    x="308"
                    y="384"
                    width="384"
                    height="44"
                    rx="1"
                    fill="url(#ribbon-gloss-grad)"
                    stroke="#2b2b2f"
                    strokeOpacity="0.32"
                    strokeWidth="0.9"
                  />
                  <rect
                    ref={ribbonBevelRectRef}
                    id="ribbon-bevel-rect"
                    x="308.6"
                    y="384.6"
                    width="382.8"
                    height="42.8"
                    rx="0.8"
                    fill="none"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="0.7"
                  />
                  <g clipPath="url(#ribbon-bar-clip)">
                    <rect
                      ref={ribbonSheenRectRef}
                      id="ribbon-sheen-rect"
                      x="220"
                      y="360"
                      width="560"
                      height="90"
                      fill="url(#ribbon-sheen-grad)"
                    />
                  </g>
                  <use href="#ribbon-text-def" fill="#000000" transform="translate(0, 1.1)" opacity="0.85" />
                  <use href="#ribbon-text-def" fill="#9a9aa2" opacity="0.62" />
                </g>

                {/* LAYER C: PRIMARY BRABILITY OPTICAL EMBOSSED GLOSS STACK */}
                <g id="hero-word-stack">
                  <use
                    ref={layerTrenchRef}
                    id="layer-trench"
                    href="#hero-word-def"
                    fill="#ffffff"
                    filter="url(#emboss-trench-filter)"
                    opacity="0.65"
                  />
                  <use
                    ref={layerShadowFarRef}
                    id="layer-shadow-far"
                    href="#hero-word-def"
                    fill="#000000"
                    filter="url(#cast-shadow-far-filter)"
                    opacity="0.95"
                  />
                  <use
                    ref={layerShadowTightRef}
                    id="layer-shadow-tight"
                    href="#hero-word-def"
                    fill="#000000"
                    filter="url(#cast-shadow-tight-filter)"
                    opacity="0.96"
                  />
                  <use
                    ref={layerWallDeepRef}
                    id="layer-wall-deep"
                    href="#hero-word-def"
                    fill="#030304"
                    transform="translate(1.4, 1.7)"
                    opacity="0.95"
                  />
                  <use
                    ref={layerWallMidRef}
                    id="layer-wall-mid"
                    href="#hero-word-def"
                    fill="#050506"
                    transform="translate(0.7, 0.85)"
                    opacity="0.98"
                  />
                  <use
                    id="layer-core-fill"
                    href="#hero-word-def"
                    fill="url(#foil-obsidian-grad)"
                  />
                  <g ref={layerSoftboxClipRef} id="layer-softbox-clip" clipPath="url(#hero-word-clip)" opacity="0.88">
                    <rect
                      ref={softboxSweepRectRef}
                      id="softbox-sweep-rect"
                      x="-180"
                      y="-60"
                      width="1360"
                      height="692"
                      fill="url(#softbox-gloss-grad)"
                      style={{ mixBlendMode: 'screen' }}
                    />
                  </g>
                  <use
                    ref={layerSpecular3dRef}
                    id="layer-specular-3d"
                    href="#hero-word-def"
                    fill="#000000"
                    filter="url(#spot-uv-specular-filter)"
                    opacity="0.72"
                    style={{ mixBlendMode: 'screen' }}
                  />
                  <use
                    ref={layerRimShadowRef}
                    id="layer-rim-shadow"
                    href="#hero-word-def"
                    fill="#000000"
                    filter="url(#rim-inner-shadow-filter)"
                    opacity="0.88"
                  />
                  <use
                    ref={layerRimHighlightRef}
                    id="layer-rim-highlight"
                    href="#hero-word-def"
                    fill="#ffffff"
                    filter="url(#rim-highlight-filter)"
                    opacity="0.78"
                    style={{ mixBlendMode: 'screen' }}
                  />
                </g>
              </svg>
            </div>

            {/* Subtle outer chamfer bevel highlight on physical card edge */}
            <div className="card-perimeter-bevel" />
          </div>
        </div>
      </div>
    </>
  );
}