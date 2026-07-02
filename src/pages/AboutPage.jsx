import { motion } from "framer-motion"
import { FiShield, FiAward, FiUsers, FiTruck } from "react-icons/fi"
import NavBar from "../components/NavBar"
import Footer from "../components/Footer"
import WhatsAppButton from "../components/WhatsAppButton"
import { useState } from "react"
import { Link } from "react-router-dom"

const values = [
  {
    icon: FiShield,
    title: "Trusted Quality",
    desc: "Every vehicle goes through a rigorous inspection process before hitting our lot.",
  },
  {
    icon: FiAward,
    title: "15 Years Experience",
    desc: "Over a decade of serving Sri Lankan customers with premium vehicles.",
  },
  {
    icon: FiUsers,
    title: "12,000+ Happy Customers",
    desc: "Our customers keep coming back — and they bring their friends too.",
  },
  {
    icon: FiTruck,
    title: "Island Wide Delivery",
    desc: "We deliver your dream vehicle straight to your doorstep anywhere in Sri Lanka.",
  },
]

const AboutPage = () => {
  const [isLight, setIsLight] = useState(false)

  return (
    <div className={`min-h-screen ${isLight ? "bg-white" : "bg-zinc-950"}`}>
      <NavBar isLight={isLight} setIsLight={setIsLight} />

      <section className="relative h-72 sm:h-96 overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8 }}
          className="absolute inset-0"
        >
          <img
            src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1600"
            alt="K-AIN showroom"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-3"
          >
            About <span className="text-red-600">Us</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-300 text-base sm:text-lg max-w-xl"
          >
            AJ Lanka - importers and distributors of all kinds of motor vehicles since 2007.
          </motion.p>
        </div>
      </section>

      <section className={`py-20 px-6 ${isLight ? "bg-white" : "bg-zinc-950"}`}>
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className={`text-3xl font-bold mb-6 ${isLight ? "text-black" : "text-white"}`}>
                Our <span className="text-red-600">Story</span>
              </h2>
              <div className={`flex flex-col gap-4 text-sm leading-relaxed ${isLight ? "text-gray-600" : "text-gray-400"}`}>
                <p>
                    AJ Lanka was founded in 2007 with one simple mission — to make quality vehicle ownership accessible to every Sri Lankan family. As importers and distributors of all kinds of motor vehicles, we've grown into one of the most trusted names in the industry.
                </p>
                <p>
                    With nearly two decades of experience, we've helped thousands of customers find their perfect vehicle — from family SUVs to performance coupes, commercial vehicles to luxury sedans.
                </p>
                <p>
                    We believe buying a car should be exciting, not stressful. That's why we handle everything from financing to island-wide delivery — so you can focus on enjoying your new vehicle.
                </p>
                </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800"
                alt="Our dealership"
                className="w-full rounded-2xl"
              />
              <div className={`absolute -bottom-6 -left-6 rounded-2xl p-6 shadow-xl ${isLight ? "bg-white border border-gray-200" : "bg-zinc-900 border border-white/10"}`}>
                <p className="text-red-600 text-3xl font-bold">17+</p>
                <p className={`text-sm ${isLight ? "text-gray-500" : "text-gray-400"}`}>Years in business</p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      <section className={`py-20 px-6 ${isLight ? "bg-gray-50" : "bg-black"}`}>
        <div className="max-w-5xl mx-auto">
          <h2 className={`text-3xl font-bold text-center mb-12 ${isLight ? "text-black" : "text-white"}`}>
            Why Choose <span className="text-red-600">Us</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`p-6 rounded-2xl border ${isLight ? "bg-white border-gray-200" : "bg-zinc-900 border-white/10"}`}
              >
                <div className="w-10 h-10 rounded-xl tbg-red-600/10 flex items-center justify-center mb-4">
                  <item.icon className="text-red-600" size={20} />
                </div>
                <h3 className={`font-semibold mb-2 ${isLight ? "text-black" : "text-white"}`}>
                  {item.title}
                </h3>
                <p className={`text-sm leading-relaxed ${isLight ? "text-gray-600" : "text-gray-400"}`}>
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`py-20 px-6 text-center ${isLight ? "bg-white" : "bg-zinc-950"}`}>
        <div className="max-w-xl mx-auto">
          <h2 className={`text-3xl font-bold mb-4 ${isLight ? "text-black" : "text-white"}`}>
            Ready to Find Your <span className="text-red-600">Dream Car?</span>
          </h2>
          <p className={`text-sm mb-8 ${isLight ? "text-gray-600" : "text-gray-400"}`}>
            Browse our full collection or get in touch with our team today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/cars"
              className="tbg-red-600 hover:bg-red-700 text-white px-8 py-3.5 rounded-full text-sm font-semibold"
            >
              Browse Vehicles
            </Link>
            <Link
              to="/contact"
              className={`px-8 py-3.5 rounded-full text-sm font-semibold border ${isLight ? "border-gray-300 text-gray-700 hover:bg-gray-100" : "border-white/20 text-white hover:bg-white/10"}`}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer isLight={isLight} />
      <WhatsAppButton />
    </div>
  )
}

export default AboutPage