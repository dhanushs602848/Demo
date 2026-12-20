import Hero from './components/Hero'
import LocationFooter from './components/LocationFooter'
import MenuSection from './components/MenuSection'
import MobileStickyBar from './components/MobileStickyBar'
import Navbar from './components/Navbar'
import ReservationSection from './components/ReservationSection'
import StoryAmbiance from './components/StoryAmbiance'

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-espresso">
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <StoryAmbiance />
        <ReservationSection />
      </main>
      <LocationFooter />
      <MobileStickyBar />
    </div>
  )
}
