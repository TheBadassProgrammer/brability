import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppModals from './AppModals.jsx'
import AppProvider from './AppProvider.jsx'
import GlobalStyles from './GlobalStyles.jsx'
import Navigation from './Navigation.jsx'
import { Footer } from './sections/footer-new.jsx'
import RestaurantGrowthPack from './sections/restaurant_growth_pack.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
      <div className="min-h-screen bg-[#1C1D20] text-[#F4F4F6]">
        <GlobalStyles />
        <Navigation />
        <RestaurantGrowthPack />
        <Footer />
        <AppModals />
      </div>
    </AppProvider>
  </StrictMode>,
)
