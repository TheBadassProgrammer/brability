import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppModals from './AppModals.jsx'
import AppProvider from './AppProvider.jsx'
import GlobalStyles from './GlobalStyles.jsx'
import Navigation from './Navigation.jsx'
import ServicesDeck from './sections/services_deck.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
      <div className="min-h-screen bg-[#050506] text-[#F4F4F6]">
        <GlobalStyles />
        <Navigation />
        <main>
          <ServicesDeck />
        </main>
        <AppModals />
      </div>
    </AppProvider>
  </StrictMode>,
)
