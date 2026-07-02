import { FiFacebook, FiInstagram, FiTwitter, FiMapPin, FiPhone, FiClock } from "react-icons/fi"
import { Link } from "react-router-dom"

const Footer = ({ isLight }) => {
  return (
    <footer className={`px-6 pt-16 pb-8 border-t ${isLight ? "bg-gray-50 border-gray-200" : "bg-black border-white/10"}`}>
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          <div>
            <h2 className={`text-2xl font-bold tracking-widest mb-4 ${isLight ? "text-black" : "text-white"}`}>
              AJ <span className="text-red-600">LANKA</span>
            </h2>
            <p className={`text-sm leading-relaxed ${isLight ? "text-gray-600" : "text-gray-400"}`}>
              Importers and distributors of all kinds of motor vehicles. Serving Sri Lanka since 2007.
            </p>
            <div className="flex gap-3 mt-6">
              {[FiFacebook, FiInstagram, FiTwitter].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors duration-300 ${isLight ? "border-gray-300 text-gray-600 hover:bg-gray-200" : "border-white/20 text-gray-300 hover:bg-white/10"}`}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {[
                { label: "Home", to: "/" },
                { label: "Cars", to: "/cars" },
                { label: "About", to: "/about" },
                { label: "Contact", to: "/contact" },
            ].map((item) => (
                <Link
                key={item.label}
                to={item.to}
                className={`text-sm transition-colors duration-300 ${isLight ? "text-gray-600 hover:text-black" : "text-gray-400 hover:text-white"}`}
                >
                {item.label}
                </Link>
            ))}
            </div>

          <div>
            <h3 className={`text-sm font-semibold tracking-wide mb-5 ${isLight ? "text-black" : "text-white"}`}>
              CONTACT
            </h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <FiMapPin className="text-red-600 shrink-0 mt-0.5" size={16} />
                <span className={`text-sm ${isLight ? "text-gray-600" : "text-gray-400"}`}>
                  Mathugama Rd,<br />Dharga Town 12090
                </span>
              </div>
              <div className="flex items-center gap-3">
                <FiPhone className="text-red-600 shrink-0" size={16} />
                <span className={`text-sm ${isLight ? "text-gray-600" : "text-gray-400"}`}>
                  077 123 4567
                </span>
              </div>
              <div className="flex items-center gap-3">
                <FiClock className="text-red-600 shrink-0" size={16} />
                <span className={`text-sm ${isLight ? "text-gray-600" : "text-gray-400"}`}>
                  Opens 9 AM daily
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 className={`text-sm font-semibold tracking-wide mb-5 ${isLight ? "text-black" : "text-white"}`}>
              NEWSLETTER
            </h3>
            <p className={`text-sm mb-4 ${isLight ? "text-gray-600" : "text-gray-400"}`}>
              Get notified about new arrivals.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className={`flex-1 min-w-0 px-3 py-2 rounded-lg text-sm outline-none border ${isLight ? "bg-white border-gray-300 text-black placeholder-gray-400" : "bg-zinc-900 border-white/10 text-white placeholder-gray-500"}`}
              />
              <button className="tbg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300 shrink-0">
                Join
              </button>
            </div>
          </div>

        </div>

        <div className={`pt-8 border-t flex flex-col sm:flex-row justify-start items-center gap-4 ${isLight ? "border-gray-200" : "border-white/10"}`}>
          <p className={`text-xs ${isLight ? "text-gray-500" : "text-gray-500"}`}>
            © 2026 AJ Lanka. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className={`text-xs transition-colors duration-300 ${isLight ? "text-gray-500 hover:text-black" : "text-gray-500 hover:text-white"}`}>
              Privacy Policy
            </a>
            <a href="#" className={`text-xs transition-colors duration-300 ${isLight ? "text-gray-500 hover:text-black" : "text-gray-500 hover:text-white"}`}>
              Terms of Service
            </a>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer