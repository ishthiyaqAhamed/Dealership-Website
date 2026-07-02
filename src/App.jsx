import { BrowserRouter, Routes, Route } from "react-router-dom"
import HomePage from './pages/HomePage'
import CarsPage from './pages/CarsPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import TestDrivePage from './pages/TestDrivePage'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/cars" element={<CarsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/test-drive" element={<TestDrivePage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App