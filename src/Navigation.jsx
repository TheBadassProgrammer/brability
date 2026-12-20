import { useContext, useEffect, useRef, useState } from 'react';
import AppContext from './AppContext.jsx';
import mobashrinPhoto from './assets/mobashrin.png';

const STUDIO_ROLES = [
  'BRAND VISIBILITY HOUSE',
  'CREATIVE TECH PARTNER',
  'AI PRODUCT STUDIO',
  'CAMPAIGN & AD AGENCY',
];

const ROLE_CHARACTER_STAGGER_MS = 16;
const ROLE_ANIMATION_DURATION =
  480 +
  (Math.max(...STUDIO_ROLES.map((role) => role.length)) - 1) *
    ROLE_CHARACTER_STAGGER_MS +
  60;

function StudioRoleRoller() {
  const [roleState, setRoleState] = useState({
    currentText: 'PRODUCT DESIGN STUDIO',
    nextIndex: 1,
    previousText: null,
    isAnimating: false,
  });
  const { currentText, previousText, isAnimating } = roleState;

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setRoleState((current) => ({
        currentText: STUDIO_ROLES[current.nextIndex],
        nextIndex: (current.nextIndex + 1) % STUDIO_ROLES.length,
        previousText: current.currentText,
        isAnimating: false,
      }));
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (previousText === null) return undefined;

    let secondFrameId = null;
    const firstFrameId = window.requestAnimationFrame(() => {
      secondFrameId = window.requestAnimationFrame(() => {
        setRoleState((current) =>
          current.previousText === previousText
            ? { ...current, isAnimating: true }
            : current
        );
      });
    });
    const cleanupTimerId = window.setTimeout(() => {
      setRoleState((current) =>
        current.previousText === previousText
          ? { ...current, previousText: null, isAnimating: false }
          : current
      );
    }, ROLE_ANIMATION_DURATION);

    return () => {
      window.cancelAnimationFrame(firstFrameId);
      if (secondFrameId !== null) {
        window.cancelAnimationFrame(secondFrameId);
      }
      window.clearTimeout(cleanupTimerId);
    };
  }, [previousText]);

  const renderCharacters = (text, direction) =>
    [...text].map((character, index) => (
      <span
        key={index}
        className={`role-char${direction ? ` role-char-${direction}` : ''}${
          direction && isAnimating ? ' is-animating' : ''
        }`}
        style={{ transitionDelay: `${index * ROLE_CHARACTER_STAGGER_MS}ms` }}
      >
        {character === ' ' ? '\u00A0' : character}
      </span>
    ));

  return (
    <span className="role-roller-viewport text-sm xl:text-base font-medium tracking-[0.02em] uppercase text-[#F2F2F5]">
      {previousText !== null && (
        <span key={`out-${previousText}`} className="role-line" aria-hidden="true">
          {renderCharacters(previousText, 'out')}
        </span>
      )}
      <span
        className={`role-line${
          previousText !== null ? ' absolute left-0 top-0' : ''
        }`}
        key={`current-${currentText}`}
        aria-hidden={previousText !== null}
      >
        {renderCharacters(currentText, previousText !== null ? 'in' : '')}
      </span>
    </span>
  );
}

export default function Navigation() {
  const {
    mobileMenuOpen,
    setMobileMenuOpen,
    openBookingModal,
    selectServiceFromNav,
    selectIndustryFromNav,
    setDetailModal,
    setActiveCatalogTab,
  } = useContext(AppContext);
  const [isVisible, setIsVisible] = useState(true);
  const previousScrollY = useRef(0);

  useEffect(() => {
    const updateVisibility = () => {
      const currentScrollY = window.scrollY;
      const scrollDifference = currentScrollY - previousScrollY.current;

      if (currentScrollY <= 80 || scrollDifference < -5) {
        setIsVisible(true);
      } else if (scrollDifference > 5) {
        setIsVisible(false);
      }

      previousScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  return (
    <>
{/* =========================================================
           1. FLOATING STICKY TOP NAVIGATION BAR
           ========================================================= */}
      <header className={`sticky top-0 z-50 pt-3 sm:pt-4 px-2.5 sm:px-[10px] pointer-events-none transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}>
        <div className="pointer-events-auto w-full bg-[#27282C] backdrop-blur-xl rounded-[8px] px-5 sm:px-7 h-[70px] flex items-center justify-between gap-4 shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
          {/* Left: Staggered Vertical-Rolling Studio Descriptor */}
          <a
            href="#"
            className="flex items-center min-w-[205px] sm:min-w-[245px] select-none"
            aria-label="Brability Studio Role"
          >
            <StudioRoleRoller />
          </a>

          {/* Center: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-8 text-[15px] xl:text-[18px] font-normal text-[#E4E4E7]">
            {/* Services Dropdown */}
            <div className="relative group py-5">
              <button type="button" className="nav-link-item">
                <span className="nav-link-roll">
                  <span className="nav-link-text">Services</span>
                  <span className="nav-link-text-clone" aria-hidden="true">
                    Services
                  </span>
                </span>
                <svg
                  className="w-3.5 h-3.5 text-[#A1A1AA] group-hover:text-white group-hover:rotate-180 transition-all duration-200"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-0 top-full pt-2.5 w-[225px] z-50">
                <div className="nav-dropdown-panel divide-y divide-white/[0.07]">
                  <a
                    href="#services-section"
                    onClick={() => selectServiceFromNav(0)}
                    className="nav-dropdown-link"
                  >
                    Product UX/UI Design
                  </a>
                  <a
                    href="#services-section"
                    onClick={() => selectServiceFromNav(2)}
                    className="nav-dropdown-link"
                  >
                    Website Design
                  </a>
                  <a
                    href="#services-section"
                    onClick={() => selectServiceFromNav(3)}
                    className="nav-dropdown-link"
                  >
                    Brand Identity Design
                  </a>
                  <a
                    href="#services-section"
                    onClick={() => selectServiceFromNav(1)}
                    className="nav-dropdown-link"
                  >
                    Frontend &amp; Backend Development
                  </a>
                  <a
                    href="#services-section"
                    onClick={() => selectServiceFromNav(4)}
                    className="nav-dropdown-link"
                  >
                    Website Development
                  </a>
                  <a
                    href="#services-section"
                    onClick={() => selectServiceFromNav(5)}
                    className="nav-dropdown-link"
                  >
                    Web App Development
                  </a>
                  <a
                    href="#services-section"
                    onClick={() => selectServiceFromNav(6)}
                    className="nav-dropdown-link"
                  >
                    Mobile App Design &amp; Development
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      setDetailModal({ open: true, type: 'uxAudit', payload: null })
                    }
                    className="nav-dropdown-link w-full text-left"
                  >
                    UX Audit
                  </button>
                </div>
              </div>
            </div>

            {/* Industries Dropdown */}
            <div className="relative group py-5">
              <button type="button" className="nav-link-item">
                <span className="nav-link-roll">
                  <span className="nav-link-text">Industries</span>
                  <span className="nav-link-text-clone" aria-hidden="true">
                    Industries
                  </span>
                </span>
                <svg
                  className="w-3.5 h-3.5 text-[#A1A1AA] group-hover:text-white group-hover:rotate-180 transition-all duration-200"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-0 top-full pt-2.5 w-[225px] z-50">
                <div className="nav-dropdown-panel divide-y divide-white/[0.07]">
                  {[
                    'Defense & Military Tech',
                    'SaaS',
                    'AI Products',
                    'EdTech',
                    'MedTech',
                    'Gaming',
                    'Web3',
                    'B2B Services',
                    'Wellness',
                    'Nonprofit',
                  ].map((indName, idx) => (
                    <a
                      key={indName}
                      href="#services-section"
                      onClick={() => selectIndustryFromNav(idx)}
                      className="nav-dropdown-link"
                    >
                      {indName}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {[
              { label: 'Works', href: '#works-section' },
              { label: 'About', href: '#about-section' },
              { label: 'Blog', href: '#blog-section' },
              { label: 'Contacts', href: '#footer-section' },
            ].map((item) => (
              <a key={item.label} href={item.href} className="nav-link-item">
                <span className="nav-link-roll">
                  <span className="nav-link-text">{item.label}</span>
                  <span className="nav-link-text-clone" aria-hidden="true">
                    {item.label}
                  </span>
                </span>
                <span className="nav-link-dot" aria-hidden="true" />
              </a>
            ))}
          </nav>

          {/* Right: Contact Mobashrin + Aurora Border "Book a Call" CTA */}
          <div className="flex items-center gap-5 sm:gap-6">
            <button
              type="button"
              onClick={() =>
                openBookingModal('Mobashrin — Business Developer')
              }
              className="hidden sm:flex items-center gap-3 text-left group focus:outline-none"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-[10px] overflow-hidden shrink-0 border border-white/10 shadow-md relative bg-[#2A201B]">
                <img
                  src={mobashrinPhoto}
                  alt="Mobashrin"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="leading-snug">
                <div className="inline-flex items-start gap-1 text-[13.5px] font-medium text-[#F2F2F5] group-hover:text-white transition-colors">
                  <span>Contact Mobashrin</span>
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#22C55E] mt-0.5 shrink-0"
                    title="Online now"
                  />
                </div>
                <div className="text-[13px] text-[#8A8A91] font-normal">
                  Business Developer
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => openBookingModal('Discovery Call')}
              className="book-call-aurora active:scale-[0.98]"
            >
              <span className="book-call-aurora-inner px-5 py-3.5 text-[14px] font-medium text-[#F4F4F6] whitespace-nowrap">
                Book a Call
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Open menu"
              className="lg:hidden p-2.5 rounded-[10px] bg-white/[0.06] border border-white/10 text-white"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 7h16M4 17h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto lg:hidden max-w-[1440px] mx-auto mt-2 rounded-[16px] bg-[#1E1E22] border border-white/10 px-4 py-5 space-y-3 shadow-2xl">
            <div className="grid grid-cols-2 gap-2 text-sm">
              <a
                href="#services-section"
                onClick={() => setMobileMenuOpen(false)}
                className="p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08]"
              >
                Services (7)
              </a>
              <a
                href="#services-section"
                onClick={() => {
                  setActiveCatalogTab('industries');
                  setMobileMenuOpen(false);
                }}
                className="p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08]"
              >
                Industries (10)
              </a>
              <a
                href="#works-section"
                onClick={() => setMobileMenuOpen(false)}
                className="p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08]"
              >
                Selected Works
              </a>
              <a
                href="#about-section"
                onClick={() => setMobileMenuOpen(false)}
                className="p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08]"
              >
                About Studio
              </a>
              <a
                href="#blog-section"
                onClick={() => setMobileMenuOpen(false)}
                className="p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08]"
              >
                Insights Blog
              </a>
              <a
                href="#faq-section"
                onClick={() => setMobileMenuOpen(false)}
                className="p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08]"
              >
                FAQ
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
