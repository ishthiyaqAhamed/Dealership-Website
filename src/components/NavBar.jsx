import { useState } from "react"
import { FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi"
import { Link } from "react-router-dom"

const NavBar = ({ isLight, setIsLight }) => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className={`fixed w-full z-50 backdrop-blur-md border-b ${isLight ? "bg-white/80 border-black/10" : "bg-black/80 border-white/10"}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

      <Link to="/" className={`text-2xl font-bold tracking-widest ${isLight ? "text-black" : "text-white"}`}>
        AJ <span className="text-red-600">LANKA</span>
      </Link>

        <div className="hidden md:flex gap-8">
          <Link to="/" className={`text-sm tracking-wide font-medium ${isLight ? "text-gray-600 hover:text-black" : "text-gray-300 hover:text-white"}`}>Home</Link>
          <Link to="/cars" className={`text-sm tracking-wide font-medium ${isLight ? "text-gray-600 hover:text-black" : "text-gray-300 hover:text-white"}`}>Cars</Link>
          <Link to="/about" className={`text-sm tracking-wide font-medium ${isLight ? "text-gray-600 hover:text-black" : "text-gray-300 hover:text-white"}`}>About</Link>
          <Link to="/contact" className={`text-sm tracking-wide font-medium ${isLight ? "text-gray-600 hover:text-black" : "text-gray-300 hover:text-white"}`}>Contact</Link>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsLight(!isLight)}
            className={`w-9 h-9 rounded-full flex items-center justify-center border ${isLight ? "border-gray-300 text-gray-800 hover:bg-gray-100" : "border-white/20 text-white hover:bg-white/10"}`}
          >
            {isLight ? <FiMoon size={16} /> : <FiSun size={16} />}
          </button>

          <Link
            to="/test-drive"
            className="hidden md:block tbg-red-600 hover:bg-white text-red-600 px-6 py-2 rounded-full text-sm font-medium"
          >
            Book a Test Drive
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden w-9 h-9 rounded-full flex items-center justify-center border ${isLight ? "border-gray-300 text-gray-800" : "border-white/20 text-white"}`}
          >
            {menuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>

      </div>

      {menuOpen && (
        <div className={`md:hidden px-6 py-4 flex flex-col gap-4 border-t ${isLight ? "bg-white border-black/10" : "bg-black border-white/10"}`}>
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className={`text-sm font-medium tracking-wide ${isLight ? "text-gray-600 hover:text-black" : "text-gray-300 hover:text-white"}`}
          >
            Home
          </Link>
          <Link
            to="/cars"
            onClick={() => setMenuOpen(false)}
            className={`text-sm font-medium tracking-wide ${isLight ? "text-gray-600 hover:text-black" : "text-gray-300 hover:text-white"}`}
          >
            Cars
          </Link>
          <Link
            to="/about"
            onClick={() => setMenuOpen(false)}
            className={`text-sm font-medium tracking-wide ${isLight ? "text-gray-600 hover:text-black" : "text-gray-300 hover:text-white"}`}
          >
            About
          </Link>
          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className={`text-sm font-medium tracking-wide ${isLight ? "text-gray-600 hover:text-black" : "text-gray-300 hover:text-white"}`}
          >
            Contact
          </Link>
          <Link
            to="/test-drive"
            onClick={() => setMenuOpen(false)}
            className="tbg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full text-sm font-medium text-center"
          >
            Book a Test Drive
          </Link>
        </div>
      )}

    </nav>
  )
}

export default NavBar