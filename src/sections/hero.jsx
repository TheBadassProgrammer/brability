import React, { useContext, useEffect, useRef, useState } from 'react';
import AppContext from '../AppContext.jsx';
import manifestoAudio from '../assets/manifesto.mp3';
import MANIFESTO_WORD_TIMINGS from './manifesto-word-timings.js';
import BrabilityCard from './brability_card.jsx';

function formatPlaybackTime(time) {
  if (!Number.isFinite(time)) return '0:00';
  const totalSeconds = Math.floor(time);
  return `${Math.floor(totalSeconds / 60)}:${String(totalSeconds % 60).padStart(2, '0')}`;
}

function ManifestoSentence({ text, italicWord, wordOffset }) {
  const tokens = text.split(/(\s+)/);
  let nextWordIndex = wordOffset;
  return (
    <>
      {tokens.map((token, idx) => {
        if (!token) return null;
        if (/^\s+$/.test(token)) {
          return <React.Fragment key={idx}>{token}</React.Fragment>;
        }
        const wordIdx = /^[–—-]+$/.test(token)
          ? nextWordIndex - 1
          : nextWordIndex++;
        const isItalic = italicWord && token === italicWord;
        return (
          <span
            key={idx}
            data-word-idx={wordIdx}
            className="manifesto-word"
          >
            {isItalic ? (
              <em className="font-serif italic font-normal text-[1.12em] tracking-[-0.01em]">
                {token}
              </em>
            ) : (
              token
            )}
          </span>
        );
      })}
    </>
  );
}

export default function Hero() {
  const {
    HERO_PILLARS,
    selectServiceFromNav,
    safeWrapperRef,
    safeDomLockupRef,
    safeDontSlotRef,
    safeWordWhoRef,
    safeWordDontRef,
    safeWordWantRef,
    safeCanvasRef,
    safeLine1Ref,
    safeLine3Ref,
  } = useContext(AppContext);
  const voiceoverRef = useRef(null);
  const manifestoContainerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackError, setPlaybackError] = useState('');
  const renderManifestoSentence = (text, wordOffset, italicWord) => (
    <ManifestoSentence
      text={text}
      italicWord={italicWord}
      wordOffset={wordOffset}
    />
  );

  useEffect(() => {
    const audio = voiceoverRef.current;
    const container = manifestoContainerRef.current;
    if (!audio || !container) return;

    const wordElements = Array.from(
      container.querySelectorAll('.manifesto-word[data-word-idx]')
    );
    let activeWordIndex = -1;
    let highlightedWordIndex = -1;
    let animationFrameId = null;

    const updateWordHighlights = () => {
      const time = audio.currentTime;
      let nextActiveWordIndex = -1;
      let nextHighlightedWordIndex = -1;

      for (let i = 0; i < MANIFESTO_WORD_TIMINGS.length; i++) {
        const [start, end] = MANIFESTO_WORD_TIMINGS[i];
        if (time < start) break;
        nextHighlightedWordIndex = i;
        if (time < end) {
          nextActiveWordIndex = i;
          break;
        }
      }

      if (
        nextActiveWordIndex === activeWordIndex &&
        nextHighlightedWordIndex === highlightedWordIndex
      ) {
        return;
      }

      activeWordIndex = nextActiveWordIndex;
      highlightedWordIndex = nextHighlightedWordIndex;
      wordElements.forEach((element) => {
        const index = Number(element.dataset.wordIdx);
        element.classList.toggle('is-lit', index <= highlightedWordIndex);
        element.classList.toggle('is-active', index === activeWordIndex);
      });
    };

    const animateHighlights = () => {
      updateWordHighlights();
      if (!audio.paused && !audio.ended) {
        animationFrameId = requestAnimationFrame(animateHighlights);
      } else {
        animationFrameId = null;
      }
    };

    const handlePlay = () => {
      setIsPlaying(true);
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }
      animationFrameId = requestAnimationFrame(animateHighlights);
    };

    const handlePause = () => {
      setIsPlaying(false);
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      updateWordHighlights();
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      updateWordHighlights();
    };

    const handleLoadedMetadata = () => {
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
      setCurrentTime(audio.currentTime);
      updateWordHighlights();
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(Number.isFinite(audio.duration) ? audio.duration : audio.currentTime);
      updateWordHighlights();
    };

    const handleError = () => {
      console.error('Failed to load the manifesto voiceover.', audio.error);
      setPlaybackError('The manifesto voiceover could not be loaded.');
      setIsPlaying(false);
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('durationchange', handleLoadedMetadata);
    audio.addEventListener('seeked', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    if (audio.readyState >= 1) {
      handleLoadedMetadata();
    }

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('durationchange', handleLoadedMetadata);
      audio.removeEventListener('seeked', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }
      audio.pause();
    };
  }, []);

  const toggleVoiceover = async () => {
    const audio = voiceoverRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }

    setPlaybackError('');
    if (audio.ended) {
      audio.currentTime = 0;
      setCurrentTime(0);
    }

    try {
      await audio.play();
    } catch (error) {
      console.error('Failed to play the manifesto voiceover.', error);
      setPlaybackError('The manifesto voiceover could not be played. Please try again.');
    }
  };

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const hasFinished = duration > 0 && currentTime >= duration;

  return (
    <>
      {/* =========================================================
             2. HERO SECTION: MONUMENTAL WORDMARK + 4-PILLAR NAVIGATION
             ========================================================= */}
        <section className="pt-4 sm:pt-6 pb-4 sm:pb-6 px-3 sm:px-5 w-full">
          <div className="w-full mb-8 sm:mb-10">
            <h1 className="sr-only">Brability</h1>
            <BrabilityCard />
          </div>

          <nav
            aria-label="Core Capabilities"
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
          >
            {HERO_PILLARS.map((pillar) => (
              <a
                key={pillar.label}
                href="#services-section"
                onClick={() => selectServiceFromNav(pillar.serviceIndex)}
                className="pillar-nav-item text-center"
              >
                <span>{pillar.label}</span>
              </a>
            ))}
          </nav>
        </section>

        {/* =========================================================
             2B. VOICEOVER-SYNCED MANIFESTO + KINETIC LOCKUP + CLIENT LIST
             ========================================================= */}
        <section
          id="manifesto-scroll-section"
          className="pt-3 sm:pt-5 pb-16 sm:pb-24 px-4 sm:px-8 max-w-[1440px] mx-auto"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Column: Voiceover-Synchronized Manifesto */}
            <div
              ref={manifestoContainerRef}
              className="lg:col-span-6 w-full max-w-[560px] space-y-6 sm:space-y-[26px] font-sans text-[19px] sm:text-[21.5px] lg:text-[22.5px] font-medium leading-[1.24] tracking-[-0.025em] select-none"
            >
              <p className="manifesto-para">
                {renderManifestoSentence(
                  'You already know the difference.',
                  0,
                  'difference.'
                )}
                <br className="hidden sm:inline" />{' '}
                {renderManifestoSentence(
                  'Between a brand that fits and one that defines.',
                  5
                )}
              </p>

              <p className="manifesto-para">
                {renderManifestoSentence(
                  "AI now introduces your brand before you've said",
                  14
                )}
                <br className="hidden sm:inline" />{' '}
                {renderManifestoSentence(
                  'a word. Someone asks who to trust, who to hire,',
                  22
                )}
                <br className="hidden sm:inline" />{' '}
                {renderManifestoSentence(
                  "who's worth it. You want to be on that list. But the",
                  32
                )}
                <br className="hidden sm:inline" />{' '}
                {renderManifestoSentence(
                  "click is only the beginning. If the brand doesn't",
                  44
                )}
                <br className="hidden sm:inline" />{' '}
                {renderManifestoSentence("deliver, you're out.", 53)}
              </p>

              <p className="manifesto-para">
                {renderManifestoSentence(
                  'The brands that win get cited, clicked, chosen –',
                  56
                )}
                <br className="hidden sm:inline" />{' '}
                {renderManifestoSentence(
                  'because when someone lands, they find exactly',
                  64
                )}
                <br className="hidden sm:inline" />{' '}
                {renderManifestoSentence('what was promised. And then some.', 71)}
              </p>

              <p className="manifesto-para">
                {renderManifestoSentence(
                  "That's what you're after. Something that stops",
                  77
                )}
                <br className="hidden sm:inline" />{' '}
                {renderManifestoSentence(
                  'people mid-scroll, mid-street, mid-conversation.',
                  84
                )}
                <br className="hidden sm:inline" />{' '}
                {renderManifestoSentence(
                  'A brand that feels like you – on your best day, no',
                  88
                )}
                <br className="hidden sm:inline" />{' '}
                {renderManifestoSentence(
                  'apologies. Something that gets that text.',
                  99
                )}
              </p>

              <p className="manifesto-para">
                {renderManifestoSentence("You can't play it safe now.", 105)}
                <br className="hidden sm:inline" />{' '}
                {renderManifestoSentence('The average is already covered.', 111)}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={toggleVoiceover}
                  aria-label={
                    isPlaying
                      ? 'Pause manifesto voiceover'
                      : hasFinished
                        ? 'Replay manifesto voiceover'
                        : currentTime > 0
                          ? 'Resume manifesto voiceover'
                          : 'Play manifesto voiceover'
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-[#EAE8E3] transition hover:border-white/30 hover:bg-white/[0.08]"
                >
                  <span aria-hidden="true">{isPlaying ? 'Ⅱ' : hasFinished ? '↻' : '▶'}</span>
                  <span>
                    {isPlaying
                      ? 'Pause voiceover'
                      : hasFinished
                        ? 'Replay voiceover'
                        : currentTime > 0
                          ? 'Resume voiceover'
                          : 'Play voiceover'}
                  </span>
                </button>
                <div className="flex min-w-[150px] flex-1 items-center gap-3">
                  <div
                    className="h-1 flex-1 overflow-hidden rounded-full bg-white/15"
                    role="progressbar"
                    aria-label="Voiceover progress"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(progress)}
                  >
                    <span
                      className="block h-full rounded-full bg-[#FF684D] transition-[width] duration-100"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="whitespace-nowrap text-[11px] tabular-nums text-white/50">
                    {formatPlaybackTime(currentTime)} / {formatPlaybackTime(duration)}
                  </span>
                </div>
                {playbackError && (
                  <p className="w-full text-xs text-[#FF8B78]" role="alert">
                    {playbackError}
                  </p>
                )}
                <audio
                  ref={voiceoverRef}
                  src={manifestoAudio}
                  preload="metadata"
                  className="sr-only"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Right Column: Kinetic Typography & Pixel-Mosaic Lockup */}
            <div className="lg:col-span-6 flex items-center justify-center py-8 lg:py-0 select-none">
              <div ref={safeWrapperRef} className="safe-lockup-wrapper">
                <div
                  ref={safeDomLockupRef}
                  className="safe-lockup text-center uppercase font-sans font-extrabold tracking-[-0.04em] leading-[0.92] text-[28px] sm:text-[37px] xl:text-[43px]"
                >
                  <div ref={safeLine1Ref} className="whitespace-nowrap">
                    FOR THOSE
                  </div>
                  <div className="whitespace-nowrap flex items-center justify-center">
                    <span ref={safeWordWhoRef} className="safe-word-who">
                      WHO
                    </span>
                    <span ref={safeDontSlotRef} className="safe-dont-slot">
                      <em
                        ref={safeWordDontRef}
                        className="font-serif italic lowercase font-normal text-[1.18em] tracking-[-0.01em] px-[0.23em] inline-block"
                      >
                        don't
                      </em>
                    </span>
                    <span ref={safeWordWantRef} className="safe-word-want">
                      WANT
                    </span>
                  </div>
                  <div ref={safeLine3Ref} className="whitespace-nowrap">
                    TO PLAY IT SAFE.
                  </div>
                </div>
                <canvas
                  ref={safeCanvasRef}
                  className="pointer-events-none absolute inset-0 z-10"
                />
              </div>
            </div>
          </div>

          {/* Bottom Client Logo Strip */}
          <div className="mt-14 sm:mt-20 pt-8 border-t border-white/[0.06]">
            <div className="flex flex-wrap items-center justify-between gap-x-7 gap-y-6 text-white/55">
              <div
                className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center text-[11px] font-bold text-white/85 hover:text-white transition-colors"
                title="Partner"
              >
                N
              </div>
              <div className="inline-flex items-start gap-0.5 text-[11px] font-medium tracking-tight hover:text-white transition-colors">
                <span>Czech News Center</span>
                <span className="text-[9px] leading-none">↗</span>
              </div>
              <div className="font-serif italic text-xl tracking-tight text-white/60 hover:text-white transition-colors">
                Linet<span className="text-xs not-italic ml-0.5">°</span>
              </div>
              <div className="h-6 overflow-hidden">
                <div className="client-slot-track">
                  <div className="h-6 flex items-center justify-center text-xs font-bold tracking-[0.14em] uppercase text-white/70">
                    MAGU°
                  </div>
                  <div className="h-6 flex items-center justify-center gap-1.5 text-xs font-medium text-white/75">
                    <span className="text-white/90">✳</span>
                    <span>Creative Dock</span>
                  </div>
                </div>
              </div>
              <div className="text-2xl font-bold tracking-tighter text-white/75 hover:text-white transition-colors leading-none">
                O<sub className="text-xs font-semibold">2</sub>
              </div>
              <div className="px-1.5 py-1 bg-white/15 rounded text-[9px] font-bold leading-none tracking-tight text-white/85">
                <div>CPI</div>
                <div className="text-[6px] font-normal opacity-75 mt-0.5">
                  GROUP
                </div>
              </div>
              <div className="text-sm font-extrabold tracking-[0.08em] uppercase text-white/70 hover:text-white transition-colors">
                CBRE
              </div>
              <div className="text-xs font-semibold tracking-[0.28em] uppercase text-white/70 hover:text-white transition-colors">
                LINET
              </div>
              <div className="text-xs font-semibold tracking-[0.22em] uppercase text-white/70 hover:text-white transition-colors">
                ANECT
              </div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-white/65 hover:text-white transition-colors">
                <span className="text-xs">❖</span>
                <span>SEBA BANK</span>
              </div>
              <div className="text-xs font-bold tracking-[0.1em] uppercase text-white/70 hover:text-white transition-colors">
                McCANN
              </div>
            </div>
          </div>
        </section>
    </>
  );
}
