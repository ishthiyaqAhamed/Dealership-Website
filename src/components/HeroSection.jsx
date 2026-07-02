import { motion } from "framer-motion"
import { FiArrowRight, FiChevronDown } from "react-icons/fi"

const HeroSection = ({ isLight }) => {
  return (
    <section className="relative h-screen w-full overflow-hidden">

      <motion.div
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920"
          alt="Luxury car"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className={`absolute inset-0 ${isLight ? "bg-gradient-to-b from-black/40 via-black/20 to-white" : "bg-gradient-to-b from-black/70 via-black/50 to-zinc-950"}`} />

      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/30 mb-8 text-xs font-medium tracking-[0.2em] text-white backdrop-blur-sm"
        >
          <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
          NEW ARRIVALS EVERY WEEK
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="text-5xl sm:text-6xl lg:text-8xl font-bold leading-[0.95] text-white tracking-tight"
        >
          ENGINEERED
          <br />
          FOR <span className="text-red-600">DESIRE</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base lg:text-xl text-gray-300 max-w-xl mt-6 mb-10 font-light tracking-wide"
        >
          Curated collection of the world's most exceptional vehicles, delivered to your door.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="tbg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full text-sm font-semibold tracking-wide transition-colors duration-300 flex items-center justify-center gap-2"
          >
            Explore Collection
            <FiArrowRight size={16} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-full text-sm font-semibold tracking-wide transition-colors duration-300"
          >
            Book a Test Drive
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex gap-12 mt-20"
        >
          {[
            { number: "500+", label: "Cars Available" },
            { number: "12K+", label: "Happy Customers" },
            { number: "15", label: "Years Experience" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-white text-2xl lg:text-4xl font-bold">{stat.number}</p>
              <p className="text-gray-400 text-xs lg:text-sm tracking-wide mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>

      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <FiChevronDown className="text-white/60" size={22} />
        </motion.div>
      </motion.div>

    </section>
  )
}

export default HeroSection