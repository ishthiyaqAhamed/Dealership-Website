import { motion } from "framer-motion"
import { FiArrowRight, FiCheckCircle, FiTruck } from "react-icons/fi"

const TradeInSection = ({ isLight, onOpenQuoteForm }) => {
  return (
    <section className={`py-20 px-6 overflow-hidden ${isLight ? "bg-white" : "bg-zinc-950"}`}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className={`text-3xl lg:text-5xl font-bold mb-5 leading-tight ${isLight ? "text-black" : "text-white"}`}>
            Thinking of an <span className="text-red-600 underline decoration-4 underline-offset-4">upgrade?</span>
          </h2>

          <p className={`text-base mb-8 max-w-md ${isLight ? "text-gray-600" : "text-gray-400"}`}>
             Get a free quote online to trade-in or sell your car with AJ Lanka. No hidden fees, no pressure.
          </p>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenQuoteForm}
            className="tbg-red-600 hover:bg-red-700 text-white px-6 py-3.5 rounded-full text-sm font-semibold flex items-center gap-2 mb-10"
          >
            Get Me a Quote
            <FiArrowRight size={16} />
          </motion.button>

          <div className="flex gap-10">
            <div className="flex items-start gap-3">
              <FiCheckCircle className="text-red-600 shrink-0 mt-0.5" size={20} />
              <div>
                <p className={`text-xl font-bold ${isLight ? "text-black" : "text-white"}`}>6000+</p>
                <p className={`text-xs ${isLight ? "text-gray-500" : "text-gray-400"}`}>Satisfied customers</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FiTruck className="text-red-600 shrink-0 mt-0.5" size={20} />
              <div>
                <p className={`text-xl font-bold ${isLight ? "text-black" : "text-white"}`}>800+</p>
                <p className={`text-xs ${isLight ? "text-gray-500" : "text-gray-400"}`}>Cars listed</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className={`absolute inset-0 rounded-full blur-3xl opacity-30 ${isLight ? "bg-red-300" : "tbg-red-600"}`} />
          <img
            src="https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=900"
            alt="Trade in your car"
            className="relative w-full rounded-3xl shadow-2xl"
          />
        </motion.div>

      </div>
    </section>
  )
}

export default TradeInSection