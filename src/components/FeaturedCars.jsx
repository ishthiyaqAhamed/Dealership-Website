import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay } from "swiper/modules"
import "swiper/css"
import "swiper/css/pagination"
import CarCard from "./CarCard"
import { Link } from "react-router-dom"
import { cars } from '../data'


const FeaturedCars = ({ isLight, setSelectedCar }) => {
  return (
    <section className={`py-20 px-6 ${isLight ? "bg-white" : "bg-zinc-950"}`}>
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-12 gap-4">
  <h2 className={`text-3xl lg:text-4xl font-bold ${isLight ? "text-black" : "text-white"}`}>
    Featured <span className="text-red-600">Vehicles</span>
  </h2>
  <Link
  to="/cars"
  className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-full text-sm font-medium"
>
  Explore All Vehicles
  <span>→</span>
</Link>
</div>

        <Swiper
          modules={[ Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1.15}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3500 }}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 24 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
          }}
        >
          {cars.map((car) => (
            <SwiperSlide key={car.id}>
              <CarCard car={car} isLight={isLight} onSelect={setSelectedCar} />
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  )
}

export default FeaturedCars