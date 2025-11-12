"use client"

import { useEffect, useState } from "react"

const clients = [
  "Builders & Contractors",
  "Home Renovation Teams",
  "Interior Designers",
  "DIY Enthusiasts",
  "Facility Managers",
  "Industrial Partners",
  "Architects",
  "Construction Companies",
]

export default function ClientsCarousel() {
  const [scrollPosition, setScrollPosition] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setScrollPosition((prev) => (prev + 1) % (clients.length * 100))
    }, 30)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-r from-primary/5 via-white to-primary/5 py-12">
      <div className="absolute inset-0 flex items-center">
        <div
          className="flex gap-6 whitespace-nowrap transition-transform"
          style={{
            transform: `translateX(calc(-${scrollPosition}px))`,
          }}
        >
          {[...clients, ...clients, ...clients].map((client, index) => (
            <div
              key={index}
              className="flex-shrink-0 px-8 py-4 rounded-full bg-white shadow-md border-2 border-primary/20 hover:border-primary/50 transition-all hover:shadow-lg text-secondary font-semibold text-sm md:text-base whitespace-nowrap"
            >
              {client}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
