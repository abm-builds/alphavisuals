"use client"

import { useEffect, useState } from "react"

export default function AboutHero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
        <source src="/placeholder-video-about.mp4" type="video/mp4" />
        {/* Fallback background */}
        <div className="absolute inset-0 bg-gradient-to-br from-olive to-dark-green"></div>
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 video-overlay"></div>

      {/* Content */}
      <div
        className={`relative z-10 text-center text-beige max-w-5xl mx-auto px-6 ${
          isLoaded ? "animate-fade-in-up" : "opacity-0"
        }`}
      >
        <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
          About
          <br />
          <span className="text-4xl md:text-6xl font-light">Our Vision</span>
        </h1>

        <p
          className={`text-xl md:text-2xl mb-12 font-light leading-relaxed max-w-3xl mx-auto ${
            isLoaded ? "animate-fade-in-up delay-200" : "opacity-0"
          }`}
        >
          We are passionate storytellers who believe every moment deserves to be captured with artistry and precision.
          With over a decade of experience, we transform visions into cinematic reality.
        </p>

        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 ${
            isLoaded ? "animate-fade-in-up delay-400" : "opacity-0"
          }`}
        >
          <div className="text-center">
            <div className="text-4xl font-bold mb-2">500+</div>
            <div className="text-lg font-light">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold mb-2">1000+</div>
            <div className="text-lg font-light">Projects Done</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold mb-2">50+</div>
            <div className="text-lg font-light">Awards Won</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
        <div className="w-6 h-10 border-2 border-beige rounded-full flex justify-center">
          <div className="w-1 h-3 bg-beige rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}
