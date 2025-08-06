"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
        <source src="/placeholder-video.mp4" type="video/mp4" />
        {/* Fallback background */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark-green to-olive"></div>
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 video-overlay"></div>

      {/* Content */}
      <div
        className={`relative z-10 text-center text-beige max-w-4xl mx-auto px-6 ${
          isLoaded ? "animate-fade-in-up" : "opacity-0"
        }`}
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Capturing Stories
          <br />
          <span className="text-4xl md:text-6xl font-light">Through Motion</span>
        </h1>

        <p
          className={`text-xl md:text-2xl mb-8 font-light leading-relaxed ${
            isLoaded ? "animate-fade-in-up delay-200" : "opacity-0"
          }`}
        >
          Professional videography that brings your vision to life with cinematic excellence
        </p>

        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center ${
            isLoaded ? "animate-fade-in-up delay-400" : "opacity-0"
          }`}
        >
          <Link
            href="/portfolio"
            className="px-8 py-4 bg-olive text-beige hover:bg-dark-green transition-smooth text-lg font-medium"
          >
            View Portfolio
          </Link>
          <Link
            href="/contact"
            className="px-8 py-4 border-2 border-beige text-beige hover:bg-beige hover:text-dark-green transition-smooth text-lg font-medium"
          >
            Get In Touch
          </Link>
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
