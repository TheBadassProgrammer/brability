export default function GlobalStyles() {
  return (
    <style>{`
        :root {
          --bg-primary: #1C1D20;
          --bg-card: #19191C;
          --border-subtle: rgba(255, 255, 255, 0.08);
          --accent-red: #FF4522;
          --accent-lime: #A6FF00;
        }

        html {
          scroll-behavior: smooth;
          background-color: #1C1D20;
        }

        body {
          background-color: #1C1D20;
          color: #F4F4F6;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          overflow-x: hidden;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .font-sans {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .font-serif {
          font-family: 'Instrument Serif', Georgia, serif;
        }
        .font-mono {
          font-family: 'JetBrains Mono', monospace;
        }
        .font-teko {
          font-family: 'Teko', sans-serif;
        }

        ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        ::-webkit-scrollbar-track {
          background: #0E0E0E;
        }
        ::-webkit-scrollbar-thumb {
          background: #2C2C2C;
          border-radius: 999px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #444444;
        }

        @keyframes scrollVertical {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }

        .reviews-ticker-track {
          animation: scrollVertical 36s linear infinite;
        }
        .reviews-ticker-wrapper:hover .reviews-ticker-track {
          animation-play-state: paused;
        }

        @keyframes orbitSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes orbitReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-orbit-slow {
          animation: orbitSlow 38s linear infinite;
        }
        .animate-orbit-reverse {
          animation: orbitReverse 38s linear infinite;
        }

        .flap-digit {
          position: relative;
          background: linear-gradient(180deg, #252525 0%, #1B1B1B 49.5%, #111111 50.5%, #1F1F1F 100%);
          border: 1px solid rgba(255, 255, 255, 0.09);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.06), 0 4px 12px rgba(0,0,0,0.45);
        }
        .flap-digit::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          top: 50%;
          height: 1px;
          background: rgba(0, 0, 0, 0.85);
          box-shadow: 0 1px 0 rgba(255, 255, 255, 0.06);
        }

        .service-stack-card {
          grid-area: 1 / 1;
          min-height: max(320px, calc(100vh - 240px));
          min-height: max(320px, calc(100svh - 240px));
          transform-origin: top center;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: transform;
        }

        @media (prefers-reduced-motion: reduce) {
          .service-stack-card {
            transition: none;
          }
        }

        .work-stack-card {
          position: sticky;
          top: 84px;
          background-color: #1D1D1F;
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .reference-stack-layer,
        .reference-stack-card {
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;
        }
        .reference-stack-layer-back {
          box-shadow: 0 16px 30px rgba(0, 0, 0, 0.18);
        }
        .reference-stack-layer-mid {
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.2);
        }
        .reference-stack:hover .reference-stack-layer-back {
          transform: translate(22px, 24px) rotate(1deg);
        }
        .reference-stack:hover .reference-stack-layer-mid {
          transform: translate(12px, 14px) rotate(0.5deg);
        }
        .reference-stack:hover .reference-stack-card {
          transform: translate(-2px, -2px);
        }

        .work-metadata-values {
          position: relative;
          min-height: 1.25rem;
        }
        .work-metadata-value {
          position: absolute;
          inset: 0;
          display: block;
        }
        .work-metadata-in {
          animation: workMetadataIn 0.42s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .work-metadata-out {
          animation: workMetadataOut 0.36s ease-in both;
        }
        @keyframes workMetadataIn {
          from { opacity: 0; filter: blur(8px); transform: translateY(6px); }
          to { opacity: 1; filter: blur(0); transform: translateY(0); }
        }
        @keyframes workMetadataOut {
          from { opacity: 1; filter: blur(0); transform: translateY(0); }
          to { opacity: 0; filter: blur(8px); transform: translateY(-6px); }
        }

        .faq-answer {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 0.32s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .faq-item.open .faq-answer {
          grid-template-rows: 1fr;
        }
        .faq-answer-inner {
          overflow: hidden;
        }
        .faq-item.open .faq-plus {
          transform: rotate(45deg);
          color: #FFFFFF;
        }

        .bg-tactical-grid {
          background-image: 
            linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 32px 32px;
        }

        .wow-mode {
          background-image: radial-gradient(circle at 50% 0%, rgba(255, 69, 34, 0.08), transparent 55%);
        }

        @property --aurora-angle {
          syntax: "<angle>";
          initial-value: 0deg;
          inherits: false;
        }

        @keyframes auroraBorderRotate {
          0% { --aurora-angle: 0deg; }
          100% { --aurora-angle: 360deg; }
        }

        .book-call-aurora {
          position: relative;
          border-radius: 12px;
          padding: 1.5px;
          background: conic-gradient(
            from var(--aurora-angle),
            #38BDF8 0%,
            #818CF8 22%,
            #EC4899 48%,
            #F59E0B 72%,
            #2DD4BF 90%,
            #38BDF8 100%
          );
          animation: auroraBorderRotate 5s linear infinite;
          box-shadow: 0 0 18px rgba(168, 85, 247, 0.16);
          transition: transform 0.2s ease, box-shadow 0.25s ease;
        }

        .book-call-aurora:hover {
          box-shadow: 0 0 24px rgba(236, 72, 153, 0.32);
        }

        .book-call-aurora-inner {
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #121214;
          border-radius: 10.5px;
          transition: background-color 0.2s ease;
        }

        .book-call-aurora:hover .book-call-aurora-inner {
          background-color: #18181B;
        }

        .role-roller-viewport {
          position: relative;
          display: inline-block;
          width: 16em;
          height: 1.25rem;
          overflow: hidden;
          perspective: 400px;
        }

        .role-line {
          display: inline-flex;
          white-space: pre;
          line-height: 1.25rem;
        }

        .role-char {
          display: inline-block;
          will-change: transform, opacity;
          transition: transform 0.48s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.38s ease;
        }

        .role-char-out {
          transform: translateY(0) rotateX(0);
          opacity: 1;
        }
        .role-char-out.is-animating {
          transform: translateY(-115%) rotateX(65deg);
          opacity: 0;
        }
        .role-char-in {
          transform: translateY(115%) rotateX(-65deg);
          opacity: 0;
        }
        .role-char-in.is-animating {
          transform: translateY(0) rotateX(0);
          opacity: 1;
        }

        .nav-link-item {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #E4E4E7;
          transition: color 0.25s ease;
        }

        .nav-link-item:hover,
        .group:hover .nav-link-item {
          color: #FFFFFF;
        }

        .nav-link-roll {
          position: relative;
          display: inline-block;
          overflow: hidden;
          line-height: 1.25;
          height: 1.25em;
        }

        .nav-link-text,
        .nav-link-text-clone {
          display: block;
          transition: transform 0.36s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .nav-link-text-clone {
          position: absolute;
          left: 0;
          top: 100%;
          width: 100%;
        }

        .nav-link-item:hover .nav-link-text,
        .group:hover .nav-link-text {
          transform: translateY(-100%);
        }

        .nav-link-item:hover .nav-link-text-clone,
        .group:hover .nav-link-text-clone {
          transform: translateY(-100%);
        }

        .nav-link-dot {
          position: absolute;
          top: 1px;
          right: -8px;
          width: 4px;
          height: 4px;
          border-radius: 9999px;
          background-color: #FFFFFF;
          opacity: 0;
          transform: scale(0.4);
          transition: opacity 0.22s ease, transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
          pointer-events: none;
        }

        .nav-link-item:hover .nav-link-dot {
          opacity: 1;
          transform: scale(1);
        }

        .nav-dropdown-panel {
          background-color: #1E1E22;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.55);
          overflow: hidden;
        }

        .nav-dropdown-link {
          display: block;
          padding: 13px 18px;
          font-size: 13.5px;
          line-height: 1.35;
          color: #E4E4E7;
          transition: background-color 0.18s ease, color 0.18s ease;
        }

        .nav-dropdown-link:hover {
          background-color: rgba(255, 255, 255, 0.045);
          color: #FFFFFF;
        }

        .pillar-nav-item {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 14px 8px 16px;
          color: #E4E4E7;
          font-size: 13.5px;
          font-weight: 500;
          letter-spacing: -0.01em;
          transition: color 0.25s ease;
        }

        .pillar-nav-item::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 1px;
          background-image: linear-gradient(to right, rgba(255, 255, 255, 0.34) 35%, rgba(255, 255, 255, 0) 0%);
          background-position: bottom;
          background-size: 4px 1px;
          background-repeat: repeat-x;
          transition: background-image 0.25s ease;
        }

        .pillar-nav-item:hover {
          color: #FFFFFF;
        }

        .pillar-nav-item:hover::after {
          background-image: linear-gradient(to right, rgba(255, 255, 255, 0.85) 35%, rgba(255, 255, 255, 0) 0%);
        }

        .manifesto-word {
          color: #747478;
          transition: color 0.12s ease-out;
        }

        .manifesto-word.is-lit {
          color: #EAE8E3;
        }

        .manifesto-word.is-active {
          color: #FF684D;
        }

        .safe-lockup-wrapper {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 10px 14px;
        }

        .safe-lockup {
          color: #EAE8E3;
          will-change: opacity;
        }

        .safe-word-who,
        .safe-word-want {
          display: inline-block;
          will-change: transform;
        }

        .safe-dont-slot {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          vertical-align: baseline;
          will-change: width, opacity, transform, clip-path;
          clip-path: inset(0 0% 0 0%);
          opacity: 1;
          transform: translateY(0px);
        }

        .safe-dont-slot.is-collapsed {
          width: 0.23em;
          opacity: 0;
          clip-path: inset(0 50% 0 50%);
          transform: translateY(5px);
        }

        .safe-dont-slot.is-animating {
          transition: width 0.62s cubic-bezier(0.16, 1, 0.3, 1),
                      opacity 0.44s cubic-bezier(0.16, 1, 0.3, 1) 0.1s,
                      clip-path 0.58s cubic-bezier(0.16, 1, 0.3, 1) 0.06s,
                      transform 0.62s cubic-bezier(0.16, 1, 0.3, 1) 0.06s;
        }

        @keyframes clientSlotFlip {
          0%, 42% { transform: translateY(0%); }
          50%, 92% { transform: translateY(-50%); }
          100% { transform: translateY(0%); }
        }

        .client-slot-track {
          display: flex;
          flex-direction: column;
          animation: clientSlotFlip 6s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
      `}</style>
  );
}
