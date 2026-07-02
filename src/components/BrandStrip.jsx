const brands = ["BMW", "Mercedes-Benz", "Audi", "Porsche", "Toyota", "Land Rover"]

const BrandStrip = ({ isLight }) => {
  return (
    <section className={`py-12 px-6 border-y ${isLight ? "bg-gray-50 border-gray-200" : "bg-zinc-950 border-white/10"}`}>
      <div className="max-w-7xl mx-auto">

        <p className={`text-center text-xs tracking-[0.2em] font-medium mb-8 ${isLight ? "text-gray-400" : "text-gray-500"}`}>
          TRUSTED BRANDS
        </p>

        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
          {brands.map((brand) => (
            <span
              key={brand}
              className={`text-xl lg:text-2xl font-bold tracking-wide transition-colors duration-300 ${isLight ? "text-gray-300 hover:text-gray-600" : "text-gray-700 hover:text-gray-400"}`}
            >
              {brand}
            </span>
          ))}
        </div>

      </div>
    </section>
  )
}

export default BrandStrip