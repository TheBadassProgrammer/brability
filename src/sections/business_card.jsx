import { useEffect, useRef, useState, useCallback, useMemo } from 'react';

const CARD_ASPECT = 1.75; // 3.5" x 2"
const FOIL_W = 1050;
const FOIL_H = 600;
const AUTO_ROTATE = 14.5; // deg/s

const COOL = [[146,158,224],[114,174,228],[98,226,226],[117,232,224],[136,182,214],[176,162,232]];
const WARM = [[218,166,156],[232,186,152],[228,212,168],[132,222,198],[204,156,204],[148,142,208]];

// Mulberry32 deterministic PRNG so foil & paper grain never flicker across renders
const createSeededRandom = (a) => () => {
  a = ((a >>> 0) + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Smooth 2D value noise (64x64 wrapped grid) for organic foil contour breaks
const createNoise2D = (seed) => {
  const g = Float32Array.from({ length: 4096 }, createSeededRandom(seed));
  const fade = (t) => t * t * (3 - 2 * t);
  const lerp = (a, b, t) => a + (b - a) * t;
  return (x, y) => {
    const xi = Math.floor(x) & 63, yi = Math.floor(y) & 63;
    const xf = fade(x - Math.floor(x)), yf = fade(y - Math.floor(y));
    const x1 = (xi + 1) & 63, y1 = (yi + 1) & 63;
    return lerp(lerp(g[yi * 64 + xi], g[yi * 64 + x1], xf), lerp(g[y1 * 64 + xi], g[y1 * 64 + x1], xf), yf);
  };
};

const gauss = (v, k) => Math.exp(-v * v * k);
const lerpRgb = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const rgbStr = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

// Shared density map: dense diagonal ridges, lower-left fan, right ripples & dark pockets
const sampleDensity = (nx, ny, n1, n2) => {
  let d = 0.34 + (n1 - 0.5) * 0.42 + (n2 - 0.5) * 0.24
    + gauss(Math.abs((nx - 0.1) * 0.85 - (ny - 0.12) * 0.72), 11) * 0.58
    + gauss(Math.hypot((nx - 0.42) * 1.4, (ny - 0.18) * 2.1), 5.2) * 0.42
    + gauss(Math.hypot((nx - 0.24) * 2.5, (ny - 0.92) * 2.2), 7.5) * 0.55
    - gauss(Math.hypot((nx - 0.62) * 2.4, (ny - 0.56) * 2), 9.5) * 0.52
    - gauss(Math.hypot((nx - 0.42) * 2.1, (ny - 0.92) * 3.2), 11) * 0.48
    - gauss(Math.hypot((nx - 0.05) * 3.2, (ny - 0.05) * 3.2), 12) * 0.42;
  if (nx > 0.72) d += ((nx - 0.72) / 0.28) * 0.42 + Math.sin(ny * Math.PI * 3.5) * 0.14;
  return Math.max(0, Math.min(1, d));
};

// Reusable fine grain texture generator for cotton cardstock and studio limewash
const makeGrainUrl = (size, seed, base, amp, rgbOff, alpha) => {
  try {
    const c = Object.assign(document.createElement('canvas'), { width: size, height: size });
    const ctx = c.getContext('2d');
    if (!ctx) return '';
    const img = ctx.createImageData(size, size);
    const rand = createSeededRandom(seed);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = base + (rand() - 0.5) * amp;
      img.data[i] = v + rgbOff[0];
      img.data[i + 1] = v + rgbOff[1];
      img.data[i + 2] = v + rgbOff[2];
      img.data[i + 3] = alpha;
    }
    ctx.putImageData(img, 0, 0);
    return c.toDataURL('image/png');
  } catch {
    return '';
  }
};

// High-DPI alpha mask for the stamped holographic foil pattern (built once)
function buildFoilMask(w, h) {
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const ctx = c.getContext('2d');
  if (!ctx) return c;
  const rand = createSeededRandom(40917);
  const nA = createNoise2D(1337);
  const nB = createNoise2D(8291);
  let pen = false, len = 0;
  const flush = () => { if (pen) { ctx.stroke(); pen = false; len = 0; } };

  ctx.lineCap = ctx.lineJoin = 'round';
  ctx.fillStyle = ctx.strokeStyle = '#fff';

  // 1) Primary sweeping diagonal ridges (~58° clockwise)
  for (let off = -h * 0.95; off < w * 1.18; off += 12.2) {
    const sx = off + (rand() - 0.5) * 2.6;
    for (let y = -10; y <= h + 10; y += 3.5) {
      const ny = y / h;
      const x = sx + y * 0.61 + Math.sin(ny * Math.PI * 2.35 + off * 0.011) * 24 + Math.cos(ny * Math.PI * 4.2 - off * 0.008) * 9;
      const nx = x / w;
      if (nx < -0.03 || nx > 1.03) { flush(); continue; }
      const n1 = nA(nx * 6.5 + 1.2, ny * 6.5 + 0.7), n2 = nB(nx * 14 + 3.4, ny * 14 + 2.1);
      const d = sampleDensity(nx, ny, n1, n2);
      if (Math.sin(y * 0.095 + off * 0.14 + n2 * 4.2) > 0.52 - d * 0.34 && d > 0.24) {
        if (!pen) {
          ctx.beginPath();
          ctx.lineWidth = Math.max(0.85, 1.15 + d * 1.45 + (n2 - 0.5) * 0.45);
          ctx.moveTo(x, y); pen = true; len = 1;
        } else {
          ctx.lineTo(x, y);
          if (++len > 18 + rand() * 22) flush();
        }
      } else flush();
    }
    flush();
  }

  // 2) Upper-right crossing arcs
  for (let i = 0; i < 12; i++) {
    ctx.beginPath();
    ctx.lineWidth = 1 + (i % 3) * 0.55;
    let draw = false;
    for (let t = 0; t <= 1; t += 0.018) {
      const x = w * (0.56 + i * 0.013) + t * 148 + Math.sin(t * Math.PI * 2.1) * 14;
      const y = h * t * 0.52;
      if (nB(x * 0.02, y * 0.02) > 0.28 && rand() > 0.16) {
        draw ? ctx.lineTo(x, y) : ctx.moveTo(x, y); draw = true;
      } else draw = false;
    }
    ctx.stroke();
  }

  // 3) Lower-left radiating fan burst
  for (let k = 0; k < 20; k++) {
    const ang = -Math.PI * (0.63 + k * 0.0145) + (rand() - 0.5) * 0.008;
    const r0 = 18 + rand() * 24, r1 = 140 + rand() * 140;
    ctx.beginPath();
    ctx.lineWidth = 0.9 + rand() * 1.35;
    ctx.moveTo(w * 0.28 + Math.cos(ang) * r0, h * 1.02 + Math.sin(ang) * r0);
    ctx.lineTo(w * 0.28 + Math.cos(ang) * r1, h * 1.02 + Math.sin(ang) * r1);
    ctx.stroke();
  }

  // 4) Far-right vertical crimped ripple ridges
  for (let col = w * 0.74; col < w - 4; col += 10.5) {
    for (let y = h * 0.32; y < h - 2; y += 4.5) {
      const nx = col / w, ny = y / h;
      const x = col + Math.sin(y * 0.115 + col * 0.08) * 6.5;
      if ((ny > 0.62 || nA(nx * 8, ny * 8) > 0.45) && Math.sin(y * 0.045 + col * 0.12) > -0.35) {
        if (!pen) { ctx.beginPath(); ctx.lineWidth = 1.05 + rand() * 1.1; ctx.moveTo(x, y); pen = true; }
        else ctx.lineTo(x, y);
      } else flush();
    }
    flush();
  }

  // 5) Stippled droplets & 6) crisp micro-ticks
  for (let i = 0; i < 290; i++) {
    const nx = 0.34 + rand() * 0.56, ny = 0.14 + rand() * 0.82;
    const n1 = nA(nx * 7.5 + 2.1, ny * 7.5 + 1.3), n2 = nB(nx * 16, ny * 16);
    const f = Math.exp(-(((nx - 0.63) * 3.1) ** 2) - (((ny - 0.58) * 2.5) ** 2));
    if (rand() > f * 0.78 + n1 * 0.35) continue;
    const rx = 1.6 + rand() * (f * 4.5 + 2), ry = 2.4 + rand() * (f * 6.2 + 2.8);
    ctx.save();
    ctx.translate(nx * w, ny * h);
    ctx.rotate(0.55 + (n2 - 0.5) * 0.9);
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  for (let i = 0; i < 180; i++) {
    const nx = rand(), ny = rand();
    if (sampleDensity(nx, ny, nA(nx * 7, ny * 7), nB(nx * 15, ny * 15)) < 0.25) continue;
    const x = nx * w, y = ny * h, l = 3 + rand() * 8, a = 1.02 + (rand() - 0.5) * 0.25;
    ctx.beginPath(); ctx.lineWidth = 0.85 + rand() * 0.8;
    ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.stroke();
  }
  return c;
}

// Angle-responsive iridescent holographic foil front face
function HolographicFoilCanvas({ rotY, grainUrl }) {
  const canvasRef = useRef(null);
  const assetsRef = useRef(null);

  useEffect(() => {
    try {
      assetsRef.current = {
        mask: buildFoilMask(FOIL_W, FOIL_H),
        scratch: Object.assign(document.createElement('canvas'), { width: FOIL_W, height: FOIL_H }),
      };
    } catch { /* Graceful fallback */ }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current, assets = assetsRef.current;
    const rad = (rotY * Math.PI) / 180;
    if (!canvas || !assets || Math.cos(rad) < -0.15) return;

    try {
      const ctx = canvas.getContext('2d'), sctx = assets.scratch.getContext('2d');
      if (!ctx || !sctx) return;
      const warm = 0.5 + 0.5 * Math.sin(rad * 1.6 + 0.45);
      const shift = Math.sin(rad) * 0.42;
      const tilt = Math.max(-0.5, Math.min(0.5, Math.sin(rad) * 0.35));
      const hi = Math.round(46 + tilt * 14), mid = Math.round(37 + tilt * 8), lo = Math.round(29 + tilt * 5);

      // Matte charcoal cardstock base
      const bg = ctx.createLinearGradient(FOIL_W * 0.92, 0, FOIL_W * 0.08, FOIL_H);
      bg.addColorStop(0, `rgb(${hi + 2},${hi + 2},${hi + 4})`);
      bg.addColorStop(0.52, `rgb(${mid},${mid + 1},${mid + 3})`);
      bg.addColorStop(1, `rgb(${lo},${lo},${lo + 2})`);
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = bg; ctx.fillRect(0, 0, FOIL_W, FOIL_H);

      // Multi-band prismatic gradient + diffraction sheen + specular flare
      sctx.globalCompositeOperation = 'source-over';
      sctx.clearRect(0, 0, FOIL_W, FOIL_H);
      const dx = FOIL_W * 0.28 * Math.sin(rad);
      const fg = sctx.createLinearGradient(-FOIL_W * 0.12 + dx, FOIL_H * 0.85, FOIL_W * 1.12 + dx, FOIL_H * 0.15);
      for (let i = 0; i < 6; i++) {
        const idx = Math.abs(Math.floor((i / 5 + shift * 0.25) * 5 + 10)) % 6;
        fg.addColorStop(i / 5, rgbStr(lerpRgb(COOL[idx], WARM[idx], warm)));
      }
      sctx.fillStyle = fg; sctx.fillRect(0, 0, FOIL_W, FOIL_H);

      const band = sctx.createLinearGradient(0, 0, FOIL_W, FOIL_H);
      const sc = Math.max(0.14, Math.min(0.86, 0.5 + Math.sin(rad * 1.35) * 0.38));
      band.addColorStop(0, 'rgba(255,255,255,0)');
      band.addColorStop(Math.max(0, sc - 0.18), 'rgba(255,255,255,.08)');
      band.addColorStop(sc, 'rgba(248,252,255,.68)');
      band.addColorStop(Math.min(1, sc + 0.14), 'rgba(255,255,255,.12)');
      band.addColorStop(1, 'rgba(255,255,255,0)');
      sctx.fillStyle = band; sctx.fillRect(0, 0, FOIL_W, FOIL_H);

      const fx = FOIL_W * (0.5 - Math.sin(rad) * 0.42), fy = FOIL_H * (0.48 + Math.cos(rad) * 0.12);
      const fc = lerpRgb([118, 245, 240], [250, 212, 168], warm);
      const flare = sctx.createRadialGradient(fx, fy, 10, fx, fy, FOIL_W * 0.42);
      flare.addColorStop(0, rgbStr(fc, 0.46));
      flare.addColorStop(0.55, rgbStr(fc, 0.08));
      flare.addColorStop(1, 'rgba(0,0,0,0)');
      sctx.fillStyle = flare; sctx.fillRect(0, 0, FOIL_W, FOIL_H);

      // Mask foil strictly to etched pattern and composite onto card stock
      sctx.globalCompositeOperation = 'destination-in';
      sctx.drawImage(assets.mask, 0, 0, FOIL_W, FOIL_H);
      ctx.drawImage(assets.scratch, 0, 0, FOIL_W, FOIL_H);

      const vig = ctx.createRadialGradient(FOIL_W * 0.52, FOIL_H * 0.46, FOIL_W * 0.25, FOIL_W * 0.5, FOIL_H * 0.5, FOIL_W * 0.72);
      vig.addColorStop(0, 'rgba(0,0,0,0)'); vig.addColorStop(1, 'rgba(0,0,0,.22)');
      ctx.fillStyle = vig; ctx.fillRect(0, 0, FOIL_W, FOIL_H);
    } catch { /* Preserve previous frame */ }
  }, [rotY]);

  return (
    <div className="relative w-full h-full overflow-hidden rounded-[1px]">
      <canvas ref={canvasRef} width={FOIL_W} height={FOIL_H} className="w-full h-full block" />
      {grainUrl && (
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: `url(${grainUrl})`, backgroundSize: '160px 160px', mixBlendMode: 'overlay', opacity: 0.42 }} />
      )}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]" />
    </div>
  );
}

// Reusable 3D business card with ~600gsm cotton cardstock extrusion and BRABILITY typography
export function BusinessCard({
  name = 'BRABILITY', tagline = 'We mind your business', phone = '+91 7667871166',
  email = 'admin@brability.com', website = 'brability.com',
  width = 640, thickness = 6, rotX = 0, rotY = 22, rotZ = 0, bobY = 0,
}) {
  const height = width / CARD_ASPECT, halfT = thickness / 2;
  const sinY = Math.sin((rotY * Math.PI) / 180);
  const grainUrl = useMemo(() => makeGrainUrl(160, 9001, 128, 44, [0, 0, 0], 28), []);
  const shade = (s) => `rgba(12,13,16,${Math.max(0, Math.min(0.28, s * 0.22 + 0.04)).toFixed(3)})`;
  const edges = [
    [thickness, height, (width - thickness) / 2, 0, '180deg,#3c3e42,#25272a 50%,#1b1d20', `rotateY(90deg) translateZ(${width / 2}px)`],
    [thickness, height, (width - thickness) / 2, 0, '180deg,#313337,#1f2124 55%,#17181b', `rotateY(-90deg) translateZ(${width / 2}px)`],
    [width, thickness, 0, (height - thickness) / 2, '90deg,#2d2f33,#44474c 55%,#52555b', `rotateX(90deg) translateZ(${height / 2}px)`],
    [width, thickness, 0, (height - thickness) / 2, '90deg,#16171a,#232528 60%,#2b2d31', `rotateX(-90deg) translateZ(${height / 2}px)`],
  ];
  const face = { position: 'absolute', inset: 0, backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', borderRadius: '1px', overflow: 'hidden' };

  return (
    <div style={{
      width, height, position: 'relative', transformStyle: 'preserve-3d', willChange: 'transform',
      transform: `translate3d(0,${bobY}px,0) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg)`,
    }}>
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} aria-hidden="true" className="absolute inset-0 bg-[#1b1d20] rounded-[1px] pointer-events-none"
          style={{ transform: `translateZ(${-halfT + (thickness * (i + 1)) / 7}px)` }} />
      ))}
      {edges.map(([w, h, left, top, grad, transform], i) => (
        <div key={i} aria-hidden="true" style={{
          position: 'absolute', width: w, height: h, left, top,
          background: `linear-gradient(${grad})`, transform, backfaceVisibility: 'hidden',
        }} />
      ))}

      {/* Front face: holographic foil */}
      <div style={{ ...face, transform: `translateZ(${halfT}px)`, backgroundColor: '#25272a' }}>
        <HolographicFoilCanvas rotY={rotY} grainUrl={grainUrl} />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          style={{
            background: 'radial-gradient(ellipse 68% 42% at 50% 50%, rgba(22,24,27,0.78) 0%, rgba(22,24,27,0.44) 52%, rgba(22,24,27,0) 100%)',
            fontFamily: "'Montserrat','Avenir Next','Helvetica Neue',Arial,sans-serif",
          }}>
          <div className="flex flex-col items-center text-center uppercase"
            style={{
              fontSize: width * 0.036,
              lineHeight: 1.48,
              fontWeight: 400,
              letterSpacing: '0.13em',
              color: '#eceeef',
              textShadow: '0 2px 18px rgba(10,11,13,0.96), 0 0 32px rgba(10,11,13,0.82)',
            }}>
            <span className="whitespace-nowrap">Start your project</span>
            <span className="whitespace-nowrap">with {name}</span>
          </div>
        </div>
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundColor: shade(-sinY) }} />
      </div>

      {/* Back face: matte charcoal cardstock + BRABILITY layout */}
      <div style={{
        ...face, transform: `rotateY(180deg) translateZ(${halfT}px)`, color: '#dadbdc',
        background: 'linear-gradient(128deg,#323438,#282a2d 42%,#222326 84%,#1e2022)',
        fontFamily: "'Montserrat','Avenir Next','Helvetica Neue',Arial,sans-serif",
      }}>
        {grainUrl && (
          <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: `url(${grainUrl})`, backgroundSize: '160px 160px', mixBlendMode: 'overlay', opacity: 0.45 }} />
        )}
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_0_1px_rgba(255,255,255,0.055)]" style={{ backgroundColor: shade(sinY) }} />
        <div className="relative w-full h-full flex flex-col justify-between select-none"
          style={{ padding: `${height * 0.148}px ${width * 0.088}px ${height * 0.086}px` }}>
          <div className="flex flex-col items-start">
            <div style={{ fontSize: width * 0.072, lineHeight: 1.05, letterSpacing: '0.032em', color: '#dcdedf' }}>{name}</div>
            <div style={{ marginTop: height * 0.022, fontSize: width * 0.031, lineHeight: 1.2, letterSpacing: '0.042em', textTransform: 'uppercase', color: '#cbcdcf' }}>{tagline}</div>
          </div>
          <div className="flex flex-col items-start" style={{ gap: height * 0.015, fontSize: width * 0.027, lineHeight: 1.25, letterSpacing: '0.02em', color: '#d2d4d6' }}>
            <span>{phone}</span><span>{email}</span><span>{website}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Andrew's monotone chain convex hull for projected shadow corners
const convexHull2D = (pts) => {
  if (pts.length <= 2) return pts;
  const s = [...pts].sort((a, b) => a.x - b.x || a.y - b.y);
  const cross = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const half = (arr) => arr.reduce((h, p) => {
    while (h.length >= 2 && cross(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop();
    h.push(p); return h;
  }, []);
  return half(s).slice(0, -1).concat(half([...s].reverse()).slice(0, -1));
};

// Live multi-pass ray-projected floor shadow with subtle holographic color bounce
function FloorShadowCanvas({ cardWidth, pose }) {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx) return;
    const w = 1400, h = 420, ch = cardWidth / CARD_ASPECT;
    const hw = cardWidth / 2, hh = ch / 2, ht = Math.max(4, cardWidth * 0.008);
    const [cx, sx] = [Math.cos((pose.rotX * Math.PI) / 180), Math.sin((pose.rotX * Math.PI) / 180)];
    const ry = (pose.rotY * Math.PI) / 180, [cy, sy] = [Math.cos(ry), Math.sin(ry)];
    const [cz, sz] = [Math.cos((pose.rotZ * Math.PI) / 180), Math.sin((pose.rotZ * Math.PI) / 180)];
    const floorY = -hh - Math.max(48, ch * 0.16);

    const pts = [];
    for (const z0 of [-ht, ht]) for (const [x0, y0] of [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]]) {
      const x1 = x0 * cz - y0 * sz, y1 = x0 * sz + y0 * cz;
      const y2 = y1 * cx - z0 * sx, z2 = y1 * sx + z0 * cx;
      const x = x1 * cy + z2 * sy, y = y2 + pose.bobY, z = -x1 * sy + z2 * cy;
      const t = (floorY - y) / -1;
      pts.push({ x: w * 0.5 + (x - 0.16 * t + cardWidth * 0.035) * 0.96, y: h * 0.54 + (z - 0.14 * t) * 0.28 });
    }
    const hull = convexHull2D(pts);
    ctx.clearRect(0, 0, w, h);
    if (hull.length < 3) return;

    const scale = cardWidth / 640, SHIFT = 3200;
    for (const [col, blur, ox, oy] of [
      ['rgba(34,34,36,.12)', 72, -14, 10],
      ['rgba(26,26,28,.18)', 38, -6, 4],
      ['rgba(18,19,21,.23)', 16, 0, 0],
    ]) {
      ctx.save();
      ctx.shadowColor = ctx.fillStyle = col;
      ctx.shadowBlur = blur * scale;
      ctx.shadowOffsetX = SHIFT + ox * scale;
      ctx.shadowOffsetY = oy * scale;
      ctx.beginPath();
      ctx.moveTo(hull[0].x - SHIFT, hull[0].y);
      for (let i = 1; i < hull.length; i++) ctx.lineTo(hull[i].x - SHIFT, hull[i].y);
      ctx.closePath(); ctx.fill(); ctx.restore();
    }

    const front = Math.max(0, Math.cos(ry));
    if (front > 0.08) {
      const bc = lerpRgb([96, 218, 224], [228, 174, 158], 0.5 + 0.5 * Math.sin(ry * 1.6 + 0.45));
      const g = ctx.createRadialGradient(w * 0.5, h * 0.55, 12 * scale, w * 0.5, h * 0.55, cardWidth * 0.44);
      g.addColorStop(0, rgbStr(bc, (0.045 * front).toFixed(4))); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }
  }, [cardWidth, pose]);

  return <canvas ref={ref} width={1400} height={420} className="pointer-events-none select-none block w-[1400px] h-[420px] max-w-none" />;
}

// Seamless cyclorama studio background composed into a single CSS multi-layer surface
const STUDIO_BG = [
  'radial-gradient(42% 42% at 50% 50%, rgba(226,224,220,.42), rgba(201,199,195,.14) 55%, rgba(182,180,176,0))',
  'radial-gradient(92% 86% at 50% 48%, transparent 52%, rgba(74,73,70,.14) 84%, rgba(56,55,53,.26))',
  'radial-gradient(68% 62% at 6% 96%, rgba(68,67,65,.26), rgba(92,91,89,.1) 42%, transparent 72%)',
  'linear-gradient(126deg, rgba(112,111,108,.22), rgba(168,166,162,.06) 28%, rgba(232,230,226,.34) 56%, rgba(238,236,232,.42) 78%, rgba(196,194,190,.08))',
  'linear-gradient(180deg, #b6b4b0, #c1bfbb 34%, #c5c3bf 54%, #bfbdb9 68%, #b3b1ad 84%, #a4a29e)',
].join(',');

// Aurora border, ambient glow, inner wash, and periodic diagonal shine for the CTA button
const CTA_BUTTON_CSS = `
  .brab-cta-wrap {
    position: absolute;
    left: 50%;
    z-index: 20;
    transform: translate(-50%, -50%);
    transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .brab-cta-wrap:hover {
    transform: translate(-50%, calc(-50% - 2px)) scale(1.025);
  }
  .brab-cta-wrap:active {
    transform: translate(-50%, -50%) scale(0.985);
  }
  .brab-cta-glow {
    position: absolute;
    inset: -3px;
    border-radius: 9999px;
    background: linear-gradient(120deg, #62e2e2, #929ee0, #cc9ccc, #e8ba98, #75e8e0, #b0a2e8, #62e2e2);
    background-size: 300% 300%;
    filter: blur(13px);
    opacity: 0.48;
    animation: brab-aurora-shift 6.8s ease-in-out infinite alternate;
    transition: opacity 0.32s ease, filter 0.32s ease;
    pointer-events: none;
  }
  .brab-cta-wrap:hover .brab-cta-glow {
    opacity: 0.82;
    filter: blur(16px);
  }
  .brab-cta-btn {
    position: relative;
    display: block;
    padding: 1.5px;
    border: 0;
    border-radius: 9999px;
    background: linear-gradient(120deg, rgba(98,226,226,0.92), rgba(146,158,224,0.85), rgba(204,156,204,0.85), rgba(232,186,152,0.85), rgba(117,232,224,0.9), rgba(176,162,232,0.85), rgba(98,226,226,0.92));
    background-size: 300% 300%;
    box-shadow: 0 12px 28px rgba(20, 21, 24, 0.28);
    animation: brab-aurora-shift 6.8s ease-in-out infinite alternate;
    cursor: pointer;
    font-family: 'Montserrat','Avenir Next','Helvetica Neue',Arial,sans-serif;
  }
  .brab-cta-btn:focus {
    outline: none;
  }
  .brab-cta-btn:focus-visible {
    box-shadow: 0 12px 28px rgba(20, 21, 24, 0.28), 0 0 0 2px #b7b5b1, 0 0 0 4px rgba(36, 38, 41, 0.72);
  }
  .brab-cta-inner {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border-radius: 9999px;
    background: linear-gradient(135deg, #2b2d31, #1e2023 65%, #17181b);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), inset 0 -1px 0 rgba(0, 0, 0, 0.35);
    color: #f3f5f7;
    white-space: nowrap;
  }
  .brab-cta-wash {
    position: absolute;
    inset: -30%;
    background:
      radial-gradient(58% 125% at 18% 108%, rgba(98, 226, 226, 0.58), transparent 62%),
      radial-gradient(56% 118% at 50% -10%, rgba(176, 162, 232, 0.52), transparent 60%),
      radial-gradient(58% 125% at 86% 104%, rgba(232, 186, 152, 0.46), transparent 62%),
      radial-gradient(50% 108% at 74% 8%, rgba(204, 156, 204, 0.44), transparent 60%);
    filter: blur(8px);
    opacity: 0.38;
    animation: brab-aurora-drift 8.2s ease-in-out infinite alternate;
    transition: opacity 0.32s ease;
    pointer-events: none;
  }
  .brab-cta-wrap:hover .brab-cta-wash {
    opacity: 0.58;
  }
  .brab-cta-shine {
    position: absolute;
    inset: -40% 0;
    z-index: 2;
    background: linear-gradient(
      110deg,
      transparent 30%,
      rgba(255, 255, 255, 0.05) 40%,
      rgba(248, 252, 255, 0.42) 49.5%,
      rgba(132, 236, 236, 0.22) 54%,
      rgba(232, 186, 152, 0.14) 59%,
      transparent 68%
    );
    transform: translateX(-120%) skewX(-18deg);
    animation: brab-shine-sweep 4.6s cubic-bezier(0.22, 1, 0.36, 1) infinite;
    pointer-events: none;
  }
  @keyframes brab-aurora-shift {
    0% { background-position: 0% 50%; }
    100% { background-position: 100% 50%; }
  }
  @keyframes brab-aurora-drift {
    0% { transform: translate3d(-12%, -4%, 0) scale(1.06) rotate(-3deg); }
    50% { transform: translate3d(10%, 6%, 0) scale(1.16) rotate(3deg); }
    100% { transform: translate3d(-6%, 5%, 0) scale(1.1) rotate(-1deg); }
  }
  @keyframes brab-shine-sweep {
    0%, 58% { transform: translateX(-120%) skewX(-18deg); opacity: 0; }
    63% { opacity: 1; }
    85% { transform: translateX(120%) skewX(-18deg); opacity: 1; }
    90%, 100% { transform: translateX(120%) skewX(-18deg); opacity: 0; }
  }
  @media (prefers-reduced-motion: reduce) {
    .brab-cta-glow, .brab-cta-btn, .brab-cta-wash { animation: none; }
    .brab-cta-shine { animation: none; opacity: 0; }
  }
  .brab-modal-backdrop {
    background: radial-gradient(circle at 50% 46%, rgba(28, 30, 35, 0.44), rgba(9, 10, 13, 0.76));
    backdrop-filter: blur(12px) saturate(115%);
    -webkit-backdrop-filter: blur(12px) saturate(115%);
    animation: brab-backdrop-in 0.24s ease-out both;
  }
  .brab-modal-frame {
    position: relative;
    isolation: isolate;
    padding: 1px;
    border-radius: 20px;
    background: linear-gradient(135deg, rgba(117,232,224,0.52), rgba(146,158,224,0.22) 28%, rgba(255,255,255,0.09) 52%, rgba(232,186,152,0.28) 78%, rgba(204,156,204,0.46));
    background-size: 220% 220%;
    box-shadow: 0 38px 90px -18px rgba(0, 0, 0, 0.7), 0 14px 32px -10px rgba(0, 0, 0, 0.48);
    animation: brab-modal-in 0.34s cubic-bezier(0.16, 1, 0.3, 1) both, brab-aurora-shift 12s ease-in-out infinite alternate;
  }
  .brab-modal-frame::before {
    content: '';
    position: absolute;
    inset: -2px;
    z-index: 0;
    border-radius: 22px;
    background: linear-gradient(125deg, #62e2e2, #929ee0, #cc9ccc, #e8ba98, #62e2e2);
    background-size: 260% 260%;
    filter: blur(22px);
    opacity: 0.22;
    animation: brab-aurora-shift 10s ease-in-out infinite alternate;
    pointer-events: none;
  }
  .brab-modal-card {
    position: relative;
    z-index: 1;
    overflow: hidden;
    border-radius: 19px;
    background:
      radial-gradient(ellipse 72% 46% at 12% -6%, rgba(117, 232, 224, 0.11), transparent 64%),
      radial-gradient(ellipse 68% 46% at 94% 108%, rgba(232, 186, 152, 0.1), transparent 64%),
      linear-gradient(148deg, #2d2f34 0%, #232529 48%, #1a1b1f 100%);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.11), inset 0 -1px 0 rgba(0, 0, 0, 0.38);
  }
  .brab-modal-row {
    transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
  }
  .brab-modal-row:hover {
    transform: translateY(-1px);
    background-color: rgba(255, 255, 255, 0.065);
    border-color: rgba(255, 255, 255, 0.16);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.09), 0 10px 22px -12px rgba(0, 0, 0, 0.55);
  }
  .brab-modal-arrow {
    transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease;
  }
  .brab-modal-row:hover .brab-modal-arrow {
    transform: translate(1.5px, -1.5px);
    opacity: 0.9;
  }
  @keyframes brab-backdrop-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes brab-modal-in {
    from { opacity: 0; transform: translateY(14px) scale(0.96); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
  @media (prefers-reduced-motion: reduce) {
    .brab-modal-backdrop, .brab-modal-frame, .brab-modal-frame::before { animation: none; }
    .brab-modal-row, .brab-modal-arrow { transition: none; }
  }
`;

export default function BusinessCardSection() {
  const [cardWidth, setCardWidth] = useState(640);
  const [pose, setPose] = useState({ rotX: 0, rotY: 22, rotZ: 0, bobY: 0 });
  const [contactOpen, setContactOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);
  const stateRef = useRef({ rotY: 22, velY: 0, last: null, drag: false, id: null, x: 0, t: 0 });
  const copyTimerRef = useRef(null);
  const plasterUrl = useMemo(() => makeGrainUrl(220, 7731, 132, 30, [0, -1, -3], 16), []);

  useEffect(() => {
    if (!contactOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setContactOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [contactOpen]);

  useEffect(() => () => { if (copyTimerRef.current) clearTimeout(copyTimerRef.current); }, []);

  const handleCopy = useCallback(async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      try {
        const ta = Object.assign(document.createElement('textarea'), { value });
        ta.style.cssText = 'position:fixed;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      } catch { /* Silent fallback if clipboard is unavailable */ }
    }
    setCopiedKey(key);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedKey(null), 1600);
  }, []);

  useEffect(() => {
    try {
      if (!document.getElementById('brability-montserrat-font')) {
        document.head.appendChild(Object.assign(document.createElement('link'), {
          id: 'brability-montserrat-font', rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500&display=swap',
        }));
      }
    } catch { /* Fallback to system sans-serif */ }
  }, []);

  useEffect(() => {
    const onResize = () => setCardWidth(Math.max(260, Math.min(window.innerWidth * 0.74, window.innerHeight * 0.5 * CARD_ASPECT, 760)));
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Upright Y-axis auto-rotation with inertia decay (rotX, rotZ, bobY locked at 0)
  useEffect(() => {
    const s = stateRef.current;
    let raf;
    const tick = (now) => {
      const dt = Math.min(0.05, (now - (s.last ?? now)) / 1000);
      s.last = now;
      if (!s.drag) {
        if (Math.abs(s.velY) > 0.25) { s.rotY += s.velY * dt; s.velY *= Math.pow(0.06, dt); }
        else { s.velY = 0; s.rotY += AUTO_ROTATE * dt; }
      }
      setPose({ rotX: 0, rotY: s.rotY, rotZ: 0, bobY: 0 });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); s.last = null; };
  }, []);

  const onPointerDown = useCallback((e) => {
    Object.assign(stateRef.current, { drag: true, id: e.pointerId, x: e.clientX, t: performance.now(), velY: 0 });
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* Optional */ }
  }, []);

  const onPointerMove = useCallback((e) => {
    const s = stateRef.current;
    if (!s.drag || (s.id !== null && e.pointerId !== s.id)) return;
    const now = performance.now(), delta = (e.clientX - s.x) * 0.48;
    s.rotY += delta;
    s.velY = delta / Math.max(0.004, (now - s.t) / 1000);
    s.x = e.clientX; s.t = now;
  }, []);

  const onPointerUp = useCallback((e) => {
    const s = stateRef.current;
    if (!s.drag) return;
    s.drag = false; s.id = null;
    s.velY = Math.max(-220, Math.min(220, s.velY));
    try { e.currentTarget.releasePointerCapture(e.pointerId); } catch { /* Optional */ }
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden select-none bg-[#b7b5b1]">
      <style>{CTA_BUTTON_CSS}</style>
      <div className="absolute inset-0 pointer-events-none" style={{ background: STUDIO_BG }} />
      {plasterUrl && (
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: `url(${plasterUrl})`, backgroundSize: '220px 220px', mixBlendMode: 'soft-light', opacity: 0.72 }} />
      )}
      <div className="pointer-events-none select-none absolute z-0 left-1/2 flex items-center justify-center"
        style={{ top: `calc(50% + ${Math.round((cardWidth / CARD_ASPECT) * 0.68)}px)`, transform: 'translate(-50%,-50%)' }}>
        <FloorShadowCanvas cardWidth={cardWidth} pose={pose} />
      </div>
      <div className="relative z-10 w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y"
        style={{ perspective: '1750px' }}
        onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
        <BusinessCard width={cardWidth} thickness={Math.max(5, Math.round(cardWidth * 0.01))} {...pose} />
      </div>

      <div
        className="brab-cta-wrap"
        style={{
          top: `min(calc(50% + ${Math.max(Math.round((cardWidth / CARD_ASPECT) * 0.88), Math.round((cardWidth / CARD_ASPECT) * 0.68) + 74)}px), calc(100% - 50px))`,
        }}
      >
        <div className="brab-cta-glow" aria-hidden="true" />
        <button
          type="button"
          onClick={() => setContactOpen(true)}
          className="brab-cta-btn"
        >
          <span className="brab-cta-inner px-9 py-3.5 sm:px-11 sm:py-4 min-h-[52px] text-[13px] sm:text-[13.5px] font-medium tracking-[0.18em] uppercase">
            <span className="brab-cta-wash" aria-hidden="true" />
            <span className="brab-cta-shine" aria-hidden="true" />
            <span className="relative z-[1]" style={{ textShadow: '0 1px 10px rgba(0,0,0,0.45)' }}>
              Get in touch
            </span>
          </span>
        </button>
      </div>

      {contactOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="brab-contact-title"
          onClick={() => setContactOpen(false)}
          className="brab-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ fontFamily: "'Montserrat','Avenir Next','Helvetica Neue',Arial,sans-serif" }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="brab-modal-frame w-full max-w-[392px]"
          >
            <div className="brab-modal-card p-6 sm:p-7 text-[#dcdedf]">
              {plasterUrl && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{ backgroundImage: `url(${plasterUrl})`, backgroundSize: '180px 180px', mixBlendMode: 'soft-light', opacity: 0.32 }}
                />
              )}

              <button
                type="button"
                aria-label="Close contact dialog"
                onClick={() => setContactOpen(false)}
                className="absolute top-5 right-5 z-10 flex items-center justify-center w-9 h-9 rounded-full border border-white/[0.08] bg-white/[0.03] text-[#a7abb2] hover:text-white hover:bg-white/[0.1] hover:border-white/[0.18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#75e8e0]/60 transition-all duration-200 cursor-pointer"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>

              <div className="relative z-[1] pr-11">
                <div className="inline-flex items-center gap-2 mb-2.5">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#75e8e0]"
                    style={{ boxShadow: '0 0 8px rgba(117,232,224,0.75)' }}
                  />
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#a8adb4]">Start your project</span>
                </div>
                <h2 id="brab-contact-title" className="text-[22px] font-normal tracking-[0.12em] leading-tight text-[#f1f3f5]">
                  BRABILITY
                </h2>
                <p className="mt-1.5 text-[11.5px] tracking-[0.04em] text-[#9a9ea6]">We mind your business</p>
              </div>

              <div
                aria-hidden="true"
                className="relative z-[1] my-5 h-px w-full"
                style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.02), rgba(255,255,255,0.12) 42%, rgba(255,255,255,0.02))' }}
              />

              <div className="relative z-[1] flex flex-col gap-3">
                {[
                  {
                    key: 'phone',
                    label: 'WhatsApp',
                    value: '+91 7667871166',
                    href: 'https://wa.me/917667871166',
                    external: true,
                    badgeStyle: {
                      background: 'linear-gradient(135deg, rgba(52, 211, 153, 0.16), rgba(98, 226, 226, 0.08))',
                      borderColor: 'rgba(110, 231, 183, 0.24)',
                      color: '#7ef0be',
                    },
                    icon: (
                      <>
                        <path d="M3.5 20.5l1.32-4.45A8.5 8.5 0 1 1 7.93 18.96Z" />
                        <path d="M8.9 7.8c-.3.3-.6.8-.6 1.5 0 1.4 1 3 2.4 4.4s3 2.4 4.4 2.4c.7 0 1.2-.3 1.5-.6l.5-.5a.6.6 0 0 0 0-.9l-1.3-1a.6.6 0 0 0-.8.1l-.5.4c-.2.2-.5.2-.8.1a6.2 6.2 0 0 1-2.5-2.5c-.1-.3-.1-.6.1-.8l.4-.5a.6.6 0 0 0 .1-.8l-1-1.3a.6.6 0 0 0-.9 0Z" />
                      </>
                    ),
                  },
                  {
                    key: 'email',
                    label: 'Email',
                    value: 'admin@brability.com',
                    href: 'mailto:admin@brability.com',
                    badgeStyle: {
                      background: 'linear-gradient(135deg, rgba(146, 158, 224, 0.18), rgba(204, 156, 204, 0.09))',
                      borderColor: 'rgba(165, 180, 240, 0.26)',
                      color: '#c2cff8',
                    },
                    icon: (
                      <>
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </>
                    ),
                  },
                ].map(({ key, label, value, href, external, badgeStyle, icon }) => {
                  const isCopied = copiedKey === key;
                  return (
                    <div
                      key={key}
                      className="brab-modal-row flex items-center justify-between gap-2.5 p-2.5 pr-3 rounded-2xl bg-white/[0.035] border border-white/[0.08]"
                    >
                      <a
                        href={href}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noopener noreferrer' : undefined}
                        className="flex items-center gap-3.5 min-w-0 flex-1 min-h-[48px] text-left rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#75e8e0]/60"
                      >
                        <span
                          className="shrink-0 flex items-center justify-center w-11 h-11 rounded-xl border"
                          style={badgeStyle}
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
                            {icon}
                          </svg>
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-1 text-[9.5px] uppercase tracking-[0.16em] text-[#9aa0a8]">
                            {label}
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="brab-modal-arrow opacity-45">
                              <path d="M7 17 17 7M9 7h8v8" />
                            </svg>
                          </span>
                          <span className="mt-0.5 block text-[13.5px] sm:text-[14px] tracking-[0.025em] text-[#eef0f2] tabular-nums truncate">
                            {value}
                          </span>
                        </span>
                      </a>
                      <button
                        type="button"
                        aria-label={`Copy ${label}`}
                        onClick={() => handleCopy(key, value)}
                        className={`shrink-0 inline-flex items-center gap-1.5 min-h-[34px] px-3 rounded-lg text-[10px] uppercase tracking-[0.12em] border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#75e8e0]/60 cursor-pointer ${
                          isCopied
                            ? 'border-[#75e8e0]/40 bg-[#75e8e0]/12 text-[#8bf0e6]'
                            : 'border-white/[0.1] bg-white/[0.03] text-[#c7cbd1] hover:text-white hover:bg-white/[0.1] hover:border-white/[0.2]'
                        }`}
                      >
                        <svg width="11.5" height="11.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                          {isCopied ? (
                            <path d="M20 6 9 17l-5-5" />
                          ) : (
                            <>
                              <rect x="9" y="9" width="13" height="13" rx="2" />
                              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                            </>
                          )}
                        </svg>
                        {isCopied ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  );
                })}
              </div>

              <p className="relative z-[1] mt-5 text-center text-[10px] tracking-[0.12em] uppercase text-[#7f848c]">
                Tap to connect · Copy anytime
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}