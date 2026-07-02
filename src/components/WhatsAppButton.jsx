import { motion } from "framer-motion"
import { FiMessageCircle } from "react-icons/fi"

const WhatsAppButton = () => {
  const phoneNumber = "94771234567"
  const message = "Hello! I'm interested in a vehicle from K-AIN Private Limited."
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, duration: 0.4, type: "spring" }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white pl-4 pr-5 py-3 rounded-full shadow-lg shadow-green-500/30"
    >
      <FiMessageCircle size={22} />
      <span className="text-sm font-semibold hidden sm:block">Chat with us</span>
    </motion.a>
  )
}

export default WhatsAppButton