import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FiX } from "react-icons/fi"

const QuoteFormModal = ({ isLight, isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    carBrand: "",
    carModel: "",
    year: "",
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Quote request submitted:", formData)
    setSubmitted(true)
  }

  const handleClose = () => {
    onClose()
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: "", phone: "", carBrand: "", carModel: "", year: "" })
    }, 300)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex items-center justify-center p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
           className={`w-full max-w-md rounded-2xl p-6 pt-12 relative max-h-[85vh] overflow-y-auto ${isLight ? "bg-white" : "bg-zinc-900"}`}
          >
            

            {!submitted ? (
              <>
                <h3 className={`text-2xl font-bold mb-1 ${isLight ? "text-black" : "text-white"}`}>
                  Get Your Free Quote
                </h3>
                <p className={`text-sm mb-6 ${isLight ? "text-gray-500" : "text-gray-400"}`}>
                  Tell us about your car and we'll get back to you within 24 hours.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={`px-4 py-3 rounded-xl text-sm outline-none border ${isLight ? "bg-gray-50 border-gray-200 text-black" : "bg-zinc-800 border-white/10 text-white"}`}
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className={`px-4 py-3 rounded-xl text-sm outline-none border ${isLight ? "bg-gray-50 border-gray-200 text-black" : "bg-zinc-800 border-white/10 text-white"}`}
                  />

                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      name="carBrand"
                      placeholder="Car brand"
                      value={formData.carBrand}
                      onChange={handleChange}
                      required
                      className={`px-4 py-3 rounded-xl text-sm outline-none border ${isLight ? "bg-gray-50 border-gray-200 text-black" : "bg-zinc-800 border-white/10 text-white"}`}
                    />
                    <input
                      type="text"
                      name="carModel"
                      placeholder="Model"
                      value={formData.carModel}
                      onChange={handleChange}
                      required
                      className={`px-4 py-3 rounded-xl text-sm outline-none border ${isLight ? "bg-gray-50 border-gray-200 text-black" : "bg-zinc-800 border-white/10 text-white"}`}
                    />
                  </div>

                  <input
                    type="number"
                    name="year"
                    placeholder="Year (e.g. 2019)"
                    value={formData.year}
                    onChange={handleChange}
                    required
                    className={`px-4 py-3 rounded-xl text-sm outline-none border ${isLight ? "bg-gray-50 border-gray-200 text-black" : "bg-zinc-800 border-white/10 text-white"}`}
                  />

                  <button
                    type="submit"
                    className="tbg-red-600 hover:bg-red-700 text-white py-3.5 rounded-xl text-sm font-semibold mt-2"
                  >
                    Submit Request
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-6">
                <div className="w-14 h-14 rounded-full tbg-red-600/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">✓</span>
                </div>
                <h3 className={`text-xl font-bold mb-2 ${isLight ? "text-black" : "text-white"}`}>
                  Request Sent!
                </h3>
                <p className={`text-sm ${isLight ? "text-gray-500" : "text-gray-400"}`}>
                  We'll contact you within 24 hours with your free quote.
                </p>
              </div>
            )}

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default QuoteFormModal