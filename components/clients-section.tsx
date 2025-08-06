"use client"

import { useEffect, useState } from "react"

export default function ClientsSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("clients-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const clients = [
    { name: "Netflix", logo: "/placeholder.svg?height=80&width=120" },
    { name: "Apple", logo: "/placeholder.svg?height=80&width=120" },
    { name: "Google", logo: "/placeholder.svg?height=80&width=120" },
    { name: "Microsoft", logo: "/placeholder.svg?height=80&width=120" },
    { name: "Amazon", logo: "/placeholder.svg?height=80&width=120" },
    { name: "Tesla", logo: "/placeholder.svg?height=80&width=120" },
    { name: "Nike", logo: "/placeholder.svg?height=80&width=120" },
    { name: "Coca Cola", logo: "/placeholder.svg?height=80&width=120" },
  ]

  return (
    <section id="clients-section" className="py-20 bg-olive overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-beige mb-6">Trusted by Industry Leaders</h2>
          <p className="text-xl text-beige/80">
            We've had the honor of working with some of the world's most recognized brands
          </p>
        </div>

        {/* Animated client logos */}
        <div className="relative">
          <div className="flex space-x-12 animate-slide-right">
            {[...clients, ...clients].map((client, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-32 h-20 flex items-center justify-center bg-beige rounded-lg opacity-80 hover:opacity-100 transition-smooth"
              >
                <img
                  src={client.logo || "/placeholder.svg"}
                  alt={client.name}
                  className="max-w-full max-h-full object-contain filter grayscale hover:grayscale-0 transition-smooth"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
