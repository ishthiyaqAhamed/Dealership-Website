import { FiCalendar, FiDroplet, FiInfo } from "react-icons/fi"

const CarCard = ({ car, isLight, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(car)}
      className={`rounded-2xl overflow-hidden border transition-all duration-300 group cursor-pointer ${isLight ? "bg-white border-gray-200" : "bg-zinc-900 border-white/10"}`}
    >

      <div className={`relative overflow-hidden h-52 ${isLight ? "bg-gray-100" : "bg-zinc-800"}`}>
        <span className="absolute top-3 left-3 z-10 tbg-red-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
          {car.category}
        </span>

        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      <div className="p-5">

        <div className="flex justify-between items-start mb-1">
          <h3 className={`text-lg font-semibold truncate ${isLight ? "text-black" : "text-white"}`}>
            {car.name}
          </h3>
          <span className={`flex items-center gap-1.5 text-xs font-medium shrink-0 ml-2 ${car.inStock ? "text-green-500" : "text-red-400"}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${car.inStock ? "bg-green-500" : "bg-red-400"}`} />
            {car.inStock ? "In Stock" : "Sold"}
          </span>
        </div>

        <p className={`text-sm mb-3 ${isLight ? "text-gray-500" : "text-gray-400"}`}>
          {car.trim}
        </p>

        <div className={`flex items-center gap-4 text-xs mb-4 ${isLight ? "text-gray-500" : "text-gray-400"}`}>
          <span className="flex items-center gap-1.5">
            <FiCalendar size={13} />
            {car.year}
          </span>
          <span className="flex items-center gap-1.5">
            <FiDroplet size={13} />
            {car.fuel}
          </span>
        </div>

        <p className="text-red-600 font-bold text-2xl mb-4">
          {car.price}
        </p>

      </div>

      <div className={`px-5 py-4 border-t ${isLight ? "bg-gray-50 border-gray-200" : "bg-zinc-950/50 border-white/10"}`}>
        <p className={`text-xs mb-1 ${isLight ? "text-gray-500" : "text-gray-400"}`}>
          Down payment
        </p>
        <p className={`text-sm font-semibold mb-2 ${isLight ? "text-black" : "text-white"}`}>
          {car.downPayment}
        </p>
        <p className="flex items-center gap-1.5 text-xs text-red-500">
          <FiInfo size={12} />
          Financing options available
        </p>
      </div>

    </div>
  )
}

export default CarCard