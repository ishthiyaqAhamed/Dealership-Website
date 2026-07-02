import { useState, useRef, useEffect } from "react"

const CarViewer360 = ({ isLight, selectedCar }) => {
  const [currentFrame, setCurrentFrame] = useState(1)
  const isDragging = useRef(false)
  const lastX = useRef(0)

  const totalFrames = 24
  const imageUrl = `/${selectedCar.viewerFolder}/car-${currentFrame}.jpg`

  useEffect(() => {
    setCurrentFrame(1)
  }, [selectedCar])

  const handlePointerDown = (e) => {
    isDragging.current = true
    lastX.current = e.clientX
  }

  const handlePointerMove = (e) => {
    if (!isDragging.current) return

    const deltaX = e.clientX - lastX.current

    if (Math.abs(deltaX) > 8) {
      if (deltaX > 0) {
        setCurrentFrame((prev) => (prev === 1 ? totalFrames : prev - 1))
      } else {
        setCurrentFrame((prev) => (prev === totalFrames ? 1 : prev + 1))
      }
      lastX.current = e.clientX
    }
  }

  const handlePointerUp = () => {
    isDragging.current = false
  }

  return (
    <section className={`py-20 px-6 ${isLight ? "bg-gray-50" : "bg-black"}`}>
      <div className="max-w-5xl mx-auto text-center">

        <h2 className={`text-3xl lg:text-4xl font-bold mb-2 ${isLight ? "text-black" : "text-white"}`}>
          Explore Every <span className="text-red-600">Angle</span>
        </h2>
        <p className={`text-sm lg:text-base mb-2 font-medium ${isLight ? "text-red-600" : "text-red-400"}`}>
          {selectedCar.name}
        </p>
        <p className={`text-sm lg:text-base mb-10 ${isLight ? "text-gray-600" : "text-gray-400"}`}>
          Click and drag to rotate the vehicle 360°
        </p>

        <div
          className="relative w-full max-w-2xl mx-auto aspect-video rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing select-none bg-zinc-900"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          <img
            src={imageUrl}
            alt={`${selectedCar.name} angle ${currentFrame}`}
            draggable={false}
            className="w-full h-full object-cover pointer-events-none"
          />

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-sm text-white text-xs px-4 py-2 rounded-full">
            Drag to rotate — {currentFrame}/{totalFrames}
          </div>
        </div>

      </div>
    </section>
  )
}

export default CarViewer360