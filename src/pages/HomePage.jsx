import WhatsAppButton from '../components/WhatsAppButton'
import { useState } from "react"
import NavBar from '../components/NavBar'
import HeroSection from '../components/HeroSection'
import BrandStrip from '../components/BrandStrip'
import CarViewer360 from '../components/CarViewer360'
import FeaturedCars from '../components/FeaturedCars'
import TradeInSection from '../components/TradeInSection'
import QuoteFormModal from '../components/QuoteFormModal'
import Footer from '../components/Footer'

const HomePage = () => {
  const [isLight, setIsLight] = useState(false)
  const [selectedCar, setSelectedCar] = useState({
    name: "BMW M4 Competition",
    viewerFolder: "car-360",
  })
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false)

  return (
    <div className={`min-h-screen ${isLight ? "bg-white" : "bg-zinc-950"}`}>
      <NavBar isLight={isLight} setIsLight={setIsLight} />
      <HeroSection isLight={isLight} />
      <BrandStrip isLight={isLight} />
      <CarViewer360 isLight={isLight} selectedCar={selectedCar} />
      <FeaturedCars isLight={isLight} setSelectedCar={setSelectedCar} />
      <TradeInSection isLight={isLight} onOpenQuoteForm={() => setIsQuoteFormOpen(true)} />
      <Footer isLight={isLight} />
      <QuoteFormModal
        isLight={isLight}
        isOpen={isQuoteFormOpen}
        onClose={() => setIsQuoteFormOpen(false)}
      />
      <WhatsAppButton />
    </div>
  )
}

export default HomePage