import { useContext } from 'react';
import AppContext from './AppContext.jsx';
import AppProvider from './AppProvider.jsx';
import AppModals from './AppModals.jsx';
import GlobalStyles from './GlobalStyles.jsx';
import Navigation from './Navigation.jsx';
import Hero from './sections/hero.jsx';
import WeAre from './sections/we-are.jsx';
import Works from './sections/works.jsx';
import ClientReferences from './sections/client-references.jsx';
import FromTheFounder from './sections/from-the-founder.jsx';
import ServicesDeck from './sections/services_deck.jsx';
import AboutUs from './sections/about_us.jsx';
import WhyChooseUs from './sections/why-choose-us.jsx';
import Timeline from './sections/timeline.jsx';
import Blog from './sections/blog.jsx';
import Faq from './sections/faq.jsx';
import AskAi from './sections/ask-ai.jsx';
import BusinessCardSection from './sections/business_card.jsx';
import { Footer } from './sections/footer-new.jsx';

function AppContent() {
  const { wowMode } = useContext(AppContext);

  return (
    <div
      className={`min-h-screen bg-[#1C1D20] text-[#F4F4F6] selection:bg-[#FF4522] selection:text-white ${
        wowMode ? 'wow-mode' : ''
      }`}
    >
      <GlobalStyles />
      <Navigation />
      <main>
        <Hero />
        <WeAre />
        <Works />
        <ClientReferences />
        <FromTheFounder />
        <ServicesDeck />
        <AboutUs />
        <WhyChooseUs />
        <Timeline />
        <Blog />
        <Faq />
        <AskAi />
        <BusinessCardSection />
      </main>
      <Footer />
      <AppModals />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
