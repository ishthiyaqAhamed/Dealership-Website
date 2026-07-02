import { useState } from "react"
import { motion } from "framer-motion"
import { FiMapPin, FiPhone, FiClock, FiMail, FiSend } from "react-icons/fi"
import { FiMessageCircle } from "react-icons/fi"
import NavBar from "../components/NavBar"
import Footer from "../components/Footer"
import WhatsAppButton from "../components/WhatsAppButton"

const contactDetails = [
  {
    icon: FiMapPin,
    title: "Visit Us",
    lines: ["Mathugama Rd,", "Dharga Town 12090, Sri Lanka"],
  },
  {
    icon: FiPhone,
    title: "Call Us",
    lines: ["0771234567"],
  },
  {
    icon: FiClock,
    title: "Opening Hours",
    lines: ["Monday - Saturday: 9AM - 6PM", "Sunday: 10AM - 4PM"],
  },
  {
    icon: FiMessageCircle,
    title: "WhatsApp",
    lines: ["+94 77 123 4567"],
  },
]

const ContactPage = () => {
  const [isLight, setIsLight] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Contact form submitted:", formData)
    setSubmitted(true)
  }

  return (
    <div className={`min-h-screen ${isLight ? "bg-white" : "bg-zinc-950"}`}>
      <NavBar isLight={isLight} setIsLight={setIsLight} />

      <section className="relative h-64 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600"
          alt="Contact K-AIN"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-3"
          >
            Get In <span className="text-red-600">Touch</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-300 text-base max-w-xl"
          >
            We'd love to hear from you. Visit us or send a message below.
          </motion.p>
        </div>
      </section>

      <section className={`py-20 px-4 sm:px-6 ${isLight ? "bg-white" : "bg-zinc-950"}`}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className={`text-2xl font-bold mb-8 ${isLight ? "text-black" : "text-white"}`}>
                Contact <span className="text-red-600">Information</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {contactDetails.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`p-5 rounded-2xl border ${isLight ? "bg-gray-50 border-gray-200" : "bg-zinc-900 border-white/10"}`}
                  >
                    <div className="w-9 h-9 rounded-xl tbg-red-600/10 flex items-center justify-center mb-3">
                      <item.icon className="text-red-600" size={18} />
                    </div>
                    <p className={`text-sm font-semibold mb-1 ${isLight ? "text-black" : "text-white"}`}>
                      {item.title}
                    </p>
                    {item.lines.map((line, i) => (
                      <p key={i} className={`text-sm ${isLight ? "text-gray-600" : "text-gray-400"}`}>
                        {line}
                      </p>
                    ))}
                  </motion.div>
                ))}
              </div>

              <div className="rounded-2xl overflow-hidden border border-white/10 h-80 sm:h-96 lg:h-[420px]">
                <iframe
                    title="AJ Lanka Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.6156179751356!2d80.00739510989754!3d6.443376393521021!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae22d0032c79955%3A0x4b649cc186516066!2sAJ%20LANKA!5e0!3m2!1sen!2slk!4v1783027441174!5m2!1sen!2slk"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                />
                </div>

            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className={`text-2xl font-bold mb-8 ${isLight ? "text-black" : "text-white"}`}>
                Send a <span className="text-red-600">Message</span>
              </h2>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={`px-4 py-3.5 rounded-xl text-sm outline-none border ${isLight ? "bg-gray-50 border-gray-200 text-black placeholder-gray-400" : "bg-zinc-900 border-white/10 text-white placeholder-gray-500"}`}
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className={`px-4 py-3.5 rounded-xl text-sm outline-none border ${isLight ? "bg-gray-50 border-gray-200 text-black placeholder-gray-400" : "bg-zinc-900 border-white/10 text-white placeholder-gray-500"}`}
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email address (optional)"
                    value={formData.email}
                    onChange={handleChange}
                    className={`px-4 py-3.5 rounded-xl text-sm outline-none border ${isLight ? "bg-gray-50 border-gray-200 text-black placeholder-gray-400" : "bg-zinc-900 border-white/10 text-white placeholder-gray-500"}`}
                  />
                  <textarea
                    name="message"
                    placeholder="How can we help you?"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className={`px-4 py-3.5 rounded-xl text-sm outline-none border resize-none ${isLight ? "bg-gray-50 border-gray-200 text-black placeholder-gray-400" : "bg-zinc-900 border-white/10 text-white placeholder-gray-500"}`}
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                    >
                    <FiSend size={16} />
                    Send Message
                    </motion.button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`rounded-2xl border p-10 text-center ${isLight ? "bg-gray-50 border-gray-200" : "bg-zinc-900 border-white/10"}`}
                >
                  <div className="w-16 h-16 rounded-full tbg-red-600/10 flex items-center justify-center mx-auto mb-4">
                    <FiSend className="text-red-600" size={24} />
                  </div>
                  <h3 className={`text-xl font-bold mb-2 ${isLight ? "text-black" : "text-white"}`}>
                    Message Sent!
                  </h3>
                  <p className={`text-sm mb-6 ${isLight ? "text-gray-600" : "text-gray-400"}`}>
                    Thank you for reaching out. Our team will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false)
                      setFormData({ name: "", phone: "", email: "", message: "" })
                    }}
                    className="text-red-400 text-sm hover:text-red-400"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </motion.div>

          </div>
        </div>
      </section>

      <Footer isLight={isLight} />
      <WhatsAppButton />
    </div>
  )
}

export default ContactPage