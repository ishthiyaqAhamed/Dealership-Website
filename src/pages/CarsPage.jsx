import { useState, useMemo } from "react"
import { FiX, FiSliders } from "react-icons/fi"
import { cars } from "../data"
import CarCard from "../components/CarCard"
import NavBar from "../components/NavBar"
import Footer from "../components/Footer"
import WhatsAppButton from "../components/WhatsAppButton"

const MAKES = [...new Set(cars.map(c => c.make))]
const CATEGORIES = [...new Set(cars.map(c => c.category))]
const FUELS = [...new Set(cars.map(c => c.fuel))]
const CONDITIONS = [...new Set(cars.map(c => c.condition))]

const defaultFilters = {
  makes: [],
  categories: [],
  fuels: [],
  conditions: [],
  inStock: false,
}

const CarsPage = () => {
  const [isLight, setIsLight] = useState(false)
  const [filters, setFilters] = useState(defaultFilters)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const toggleFilter = (key, value) => {
    setFilters(prev => {
      const current = prev[key]
      const updated = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value]
      return { ...prev, [key]: updated }
    })
  }

  const clearFilters = () => setFilters(defaultFilters)

  const activeFilterCount =
    filters.makes.length +
    filters.categories.length +
    filters.fuels.length +
    filters.conditions.length +
    (filters.inStock ? 1 : 0)

  const filteredCars = useMemo(() => {
    return cars.filter(car => {
      if (filters.makes.length && !filters.makes.includes(car.make)) return false
      if (filters.categories.length && !filters.categories.includes(car.category)) return false
      if (filters.fuels.length && !filters.fuels.includes(car.fuel)) return false
      if (filters.conditions.length && !filters.conditions.includes(car.condition)) return false
      if (filters.inStock && !car.inStock) return false
      return true
    })
  }, [filters])

  const FilterSection = ({ title, filterKey, options, stateKey }) => (
    <div className="mb-6">
      <p className="text-xs font-semibold tracking-widest mb-3 text-gray-400">
        {title}
      </p>
      <div className="flex flex-col gap-2">
        {options.map(option => {
          const count = cars.filter(c => c[filterKey] === option).length
          const checked = filters[stateKey]?.includes(option)
          return (
            <label key={option} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={!!checked}
                onChange={() => toggleFilter(stateKey, option)}
                className="w-4 h-4 text-red-400accent-red-600 cursor-pointer"
              />
              <span className="text-sm flex-1 text-gray-300 group-hover:text-white">
                {option}
              </span>
              <span className="text-xs text-gray-600">
                ({count})
              </span>
            </label>
          )
        })}
      </div>
    </div>
  )

  const SidebarContent = () => (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm font-bold tracking-wide text-white">
          FILTERS
        </p>
        {activeFilterCount > 0 && (
          <button
            onClick={clearFilters}
            className="text-xs text-red-400 hover:text-red-400 flex items-center gap-1"
          >
            <FiX size={12} />
            Clear ({activeFilterCount})
          </button>
        )}
      </div>

      <FilterSection title="MAKE" filterKey="make" options={MAKES} stateKey="makes" />
      <FilterSection title="BODY TYPE" filterKey="category" options={CATEGORIES} stateKey="categories" />
      <FilterSection title="FUEL TYPE" filterKey="fuel" options={FUELS} stateKey="fuels" />
      <FilterSection title="CONDITION" filterKey="condition" options={CONDITIONS} stateKey="conditions" />

      <div className="mb-6">
        <p className="text-xs font-semibold tracking-widest mb-3 text-gray-400">
          STATUS
        </p>
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.inStock}
            onChange={() => setFilters(prev => ({ ...prev, inStock: !prev.inStock }))}
            className="w-4 h-4 text-red-400accent-red-600 cursor-pointer"
          />
          <span className="text-sm text-gray-300">
            In Stock Only
          </span>
        </label>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-zinc-950">
      <NavBar isLight={isLight} setIsLight={setIsLight} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-20">

        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">
              All <span className="text-red-600">Vehicles</span>
            </h1>
            <p className="text-sm mt-1 text-gray-400">
              {filteredCars.length} vehicles found
            </p>
          </div>

          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-white text-sm"
          >
            <FiSliders size={15} />
            Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
          </button>
        </div>

        <div className="flex gap-6">

          <aside className="hidden lg:block w-56 shrink-0">
            <div className="rounded-2xl border border-white/10 bg-zinc-900 sticky top-24 overflow-hidden">
              <SidebarContent />
            </div>
          </aside>

          {sidebarOpen && (
            <div className="fixed inset-0 z-40 lg:hidden">
              <div
                className="absolute inset-0 bg-black/60"
                onClick={() => setSidebarOpen(false)}
              />
              <div className="absolute left-0 top-0 h-full w-72 overflow-y-auto z-50 bg-zinc-900">
                <div className="flex justify-end p-4">
                  <button onClick={() => setSidebarOpen(false)}>
                    <FiX className="text-white" size={20} />
                  </button>
                </div>
                <SidebarContent />
              </div>
            </div>
          )}

          <div className="flex-1 min-w-0">
            {filteredCars.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 gap-4">
                <p className="text-lg font-semibold text-gray-300">
                  No vehicles match your filters
                </p>
                <button
                  onClick={clearFilters}
                  className="tbg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-full text-sm font-medium"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 w-full">
                {filteredCars.map(car => (
                  <CarCard
                    key={car.id}
                    car={car}
                    isLight={isLight}
                    onSelect={() => {}}
                  />
                ))}
              </div>
            )}
          </div>

        </div>
      </div>

      <Footer isLight={isLight} />
      <WhatsAppButton />
    </div>
  )
}

export default CarsPage