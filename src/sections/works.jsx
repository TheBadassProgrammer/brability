import { useContext, useEffect, useRef, useState } from 'react';
import AppContext from '../AppContext.jsx';
import bravo1alphaPreview from '../assets/works/bravo1alpha.jpg';
import loamlyPreview from '../assets/works/loamly.jpg';
import plyPreview from '../assets/works/ply.jpg';
import seatwizPreview from '../assets/works/seatwiz.jpg';
import serenxPreview from '../assets/works/serenx.jpg';

const works = [
  {
    id: 'serenx',
    name: 'SerenX',
    year: '2026',
    niche: 'Defense & Military Tech',
    image: serenxPreview,
  },
  {
    id: 'bravo1alpha',
    name: 'Bravo1Alpha',
    year: '2026',
    niche: 'Defense & Military Tech',
    image: bravo1alphaPreview,
  },
  {
    id: 'loamly',
    name: 'Loamly',
    year: '2025',
    niche: 'SaaS',
    image: loamlyPreview,
  },
  {
    id: 'ply',
    name: 'Ply',
    year: '2025',
    niche: 'SaaS',
    image: plyPreview,
  },
  {
    id: 'seatwiz',
    name: 'Seatwiz',
    year: '2026',
    niche: 'Hospitality and Travel',
    image: seatwizPreview,
  },
];

function WorkMetadata({ label, value, outgoingValue, align = 'left' }) {
  return (
    <div className={align === 'right' ? 'text-right' : 'text-left'}>
      <div className="text-[10px] font-mono uppercase tracking-widest text-white/40">
        {label}
      </div>
      <div className="work-metadata-values text-xs font-semibold text-white mt-0.5">
        {outgoingValue && (
          <span
            key={`out-${label}-${outgoingValue.id}`}
            className="work-metadata-value work-metadata-out"
          >
            {outgoingValue[label.toLowerCase()]}
          </span>
        )}
        <span
          key={`in-${label}-${value.id}`}
          className="work-metadata-value work-metadata-in"
        >
          {value[label.toLowerCase()]}
        </span>
      </div>
    </div>
  );
}

export default function Works() {
  const { setDetailModal } = useContext(AppContext);
  const cardRefs = useRef([]);
  const displayedIndexRef = useRef(0);
  const outgoingTimeoutRef = useRef(null);
  const [displayedIndex, setDisplayedIndex] = useState(0);
  const [outgoingIndex, setOutgoingIndex] = useState(null);
  const currentWork = works[displayedIndex];
  const outgoingWork =
    outgoingIndex === null ? null : works[outgoingIndex];

  useEffect(() => {
    let frameId;
    const updateActiveWork = () => {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(() => {
        let nextIndex = 0;
        cardRefs.current.forEach((card, index) => {
          if (card && card.getBoundingClientRect().top <= 86) {
            nextIndex = index;
          }
        });

        if (nextIndex !== displayedIndexRef.current) {
          const previousIndex = displayedIndexRef.current;
          displayedIndexRef.current = nextIndex;
          setOutgoingIndex(previousIndex);
          setDisplayedIndex(nextIndex);
          window.clearTimeout(outgoingTimeoutRef.current);
          outgoingTimeoutRef.current = window.setTimeout(
            () => setOutgoingIndex(null),
            420,
          );
        }
      });
    };

    window.addEventListener('scroll', updateActiveWork, { passive: true });
    window.addEventListener('resize', updateActiveWork);
    updateActiveWork();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(outgoingTimeoutRef.current);
      window.removeEventListener('scroll', updateActiveWork);
      window.removeEventListener('resize', updateActiveWork);
    };
  }, []);

  const renderMetadata = (label, align = 'left') => (
    <WorkMetadata
      label={label}
      value={currentWork}
      outgoingValue={outgoingWork}
      align={align}
    />
  );

  return (
    <section
      id="works-section"
      className="border-t border-white/[0.06] bg-[#1C1D20] px-4 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-14 text-center">
          <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/45 mb-3">
            WORKS
          </div>
          <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.02em] text-white">
            Selected works
          </h2>
        </div>

        <div className="space-y-12 sm:space-y-16">
          {works.map((work, index) => (
            <article
              key={work.id}
              ref={(element) => {
                cardRefs.current[index] = element;
              }}
              onClick={() =>
                setDetailModal({
                  open: true,
                  type: 'work',
                  payload: work.id,
                })
              }
              className="work-stack-card cursor-pointer group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4">
                <div className="hidden lg:block lg:col-span-2">
                  {renderMetadata('YEAR')}
                </div>

                <div className="lg:col-span-8 relative aspect-video min-h-[360px] max-h-[720px] rounded-[28px] overflow-hidden border border-white/15 bg-[#121212] shadow-[0_25px_70px_rgba(0,0,0,0.85)]">
                  <img
                    src={work.image}
                    alt={`${work.name} project preview`}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="hidden lg:block lg:col-span-2">
                  {renderMetadata('NICHE', 'right')}
                </div>

                <div className="lg:hidden col-span-1 flex justify-between gap-4">
                  {renderMetadata('YEAR')}
                  {renderMetadata('NICHE', 'right')}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 text-center">
          <button
            type="button"
            onClick={() =>
              setDetailModal({ open: true, type: 'allWorks', payload: null })
            }
            className="rounded-xl border border-white/15 bg-[#F0EFEC] px-8 py-4 text-sm font-medium text-[#161616] transition-colors hover:bg-white"
          >
            View All Works
          </button>
        </div>
      </div>
    </section>
  );
}
