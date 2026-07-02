import { useState } from "react"
import { motion } from "framer-motion"
import { FiCalendar, FiClock, FiUser, FiPhone, FiMail, FiCheck } from "react-icons/fi"
import NavBar from "../components/NavBar"
import Footer from "../components/Footer"
import WhatsAppButton from "../components/WhatsAppButton"
import { cars } from "../data"

const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "2:00 PM", "3:00 PM",
  "4:00 PM", "5:00 PM"
]

const steps = [
  {
    number: "01",
    title: "Book Online",
    desc: "Fill in the form with your preferred date, time and vehicle."
  },
  {
    number: "02",
    title: "Get Confirmed",
    desc: "Our team will call you within 2 hours to confirm your booking."
  },
  {
    number: "03",
    title: "Drive Your Dream Car",
    desc: "Visit us at Dharga Town and experience the vehicle firsthand."
  },
]

const TestDrivePage = () => {
  const [isLight, setIsLight] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    car: "",
    date: "",
    time: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Test drive booking:", formData)
    setSubmitted(true)
  }

  const inputClass = `px-4 py-3.5 rounded-xl text-sm outline-none border w-full ${isLight ? "bg-gray-50 border-gray-200 text-black placeholder-gray-400" : "bg-zinc-900 border-white/10 text-white placeholder-gray-500"}`

  return (
    <div className={`min-h-screen ${isLight ? "bg-white" : "bg-zinc-950"}`}>
      <NavBar isLight={isLight} setIsLight={setIsLight} />

      <section className="relative h-80 sm:h-96 overflow-hidden">
        <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8 }}
            className="absolute inset-0"
        >
            <img
            src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1600"
            alt="Book a test drive"
            className="w-full h-full object-cover"
            />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
            <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-3"
            >
            Book a <span className="text-red-600">Test Drive</span>
            </motion.h1>
            <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-300 text-base max-w-xl"
            >
            Experience your dream car before you buy it. It's free and takes 2 minutes to book.
            </motion.p>
        </div>
        </section>

      <section className={`py-16 px-4 sm:px-6 ${isLight ? "bg-gray-50" : "bg-black"}`}>
        <div className="max-w-4xl mx-auto">
          <h2 className={`text-2xl font-bold text-center mb-10 mt-20 ${isLight ? "text-black" : "text-white"}`}>
            How It <span className="text-red-600">Works</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`p-6 rounded-2xl border text-center ${isLight ? "bg-white border-gray-200" : "bg-zinc-900 border-white/10"}`}
              >
                <p className="text-red-600 text-3xl font-bold mb-3">{step.number}</p>
                <h3 className={`font-semibold mb-2 ${isLight ? "text-black" : "text-white"}`}>
                  {step.title}
                </h3>
                <p className={`text-sm leading-relaxed ${isLight ? "text-gray-600" : "text-gray-400"}`}>
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`py-20 px-4 sm:px-6 ${isLight ? "bg-white" : "bg-zinc-950"}`}>
        <div className="max-w-2xl mx-auto">
          <h2 className={`text-2xl font-bold mb-8 text-center ${isLight ? "text-black" : "text-white"}`}>
            Book Your <span className="text-red-600">Slot</span>
          </h2>

          {!submitted ? (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="flex flex-col gap-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative">
                  <FiUser className={`absolute left-4 top-1/2 -translate-y-1/2 ${isLight ? "text-gray-400" : "text-gray-500"}`} size={15} />
                  <input
                    type="text"
                    name="name"
                    placeholder="Full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={`${inputClass} pl-10`}
                  />
                </div>
                <div className="relative">
                  <FiPhone className={`absolute left-4 top-1/2 -translate-y-1/2 ${isLight ? "text-gray-400" : "text-gray-500"}`} size={15} />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>

              <div className="relative">
                <FiMail className={`absolute left-4 top-1/2 -translate-y-1/2 ${isLight ? "text-gray-400" : "text-gray-500"}`} size={15} />
                <input
                  type="email"
                  name="email"
                  placeholder="Email address (optional)"
                  value={formData.email}
                  onChange={handleChange}
                  className={`${inputClass} pl-10`}
                />
              </div>

              <select
                name="car"
                value={formData.car}
                onChange={handleChange}
                required
                className={inputClass}
              >
                <option value="">Select a vehicle to test drive</option>
                {cars.map(car => (
                  <option key={car.id} value={car.name}>
                    {car.name} — {car.price}
                  </option>
                ))}
              </select>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative">
                  <FiCalendar className={`absolute left-4 top-1/2 -translate-y-1/2 ${isLight ? "text-gray-400" : "text-gray-500"}`} size={15} />
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    min={new Date().toISOString().split("T")[0]}
                    className={`${inputClass} pl-10`}
                  />
                </div>
                <div className="relative">
                  <FiClock className={`absolute left-4 top-1/2 -translate-y-1/2 ${isLight ? "text-gray-400" : "text-gray-500"}`} size={15} />
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className={`${inputClass} pl-10`}
                  >
                    <option value="">Select a time slot</option>
                    {timeSlots.map(slot => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl text-sm font-semibold mt-2 w-full"
                >
                Confirm Booking
                </motion.button>
            </motion.form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`rounded-2xl border p-10 text-center ${isLight ? "bg-gray-50 border-gray-200" : "bg-zinc-900 border-white/10"}`}
            >
              <div className="w-16 h-16 rounded-full tbg-red-600/10 flex items-center justify-center mx-auto mb-4">
                <FiCheck className="text-red-600" size={28} />
              </div>
              <h3 className={`text-xl font-bold mb-2 ${isLight ? "text-black" : "text-white"}`}>
                Booking Confirmed!
              </h3>
              <p className={`text-sm mb-2 ${isLight ? "text-gray-600" : "text-gray-400"}`}>
                Thank you, {formData.name}. Your test drive for the
              </p>
              <p className="text-red-600 font-semibold mb-2">{formData.car}</p>
              <p className={`text-sm mb-6 ${isLight ? "text-gray-600" : "text-gray-400"}`}>
                is booked for {formData.date} at {formData.time}. Our team will call you shortly to confirm.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false)
                  setFormData({ name: "", phone: "", email: "", car: "", date: "", time: "" })
                }}
                className="text-red-400 text-sm hover:text-red-400"
              >
                Book another slot
              </button>
            </motion.div>
          )}
        </div>
      </section>

      <Footer isLight={isLight} />
      <WhatsAppButton />
    </div>
  )
}

export default TestDrivePage