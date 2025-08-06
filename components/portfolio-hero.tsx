"use client"

import { useEffect, useState } from "react"

export default function PortfolioHero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative py-32 bg-gradient-to-br from-dark-green via-olive to-dark-green overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className={`${isLoaded ? "animate-fade-in-up" : "opacity-0"}`}>
          <h1 className="text-6xl md:text-8xl font-bold text-beige mb-8 leading-tight">
            Our
            <br />
            <span className="text-4xl md:text-6xl font-light">Portfolio</span>
          </h1>

          <p
            className={`text-xl md:text-2xl text-beige/90 mb-12 font-light leading-relaxed max-w-3xl mx-auto ${
              isLoaded ? "animate-fade-in-up delay-200" : "opacity-0"
            }`}
          >
            A curated collection of our finest work, showcasing the art of visual storytelling across diverse projects
            and creative challenges.
          </p>

          <div
            className={`grid grid-cols-1 md:grid-cols-4 gap-8 ${
              isLoaded ? "animate-fade-in-up delay-400" : "opacity-0"
            }`}
          >
            <div className="text-center">
              <div className="text-4xl font-bold text-beige mb-2">500+</div>
              <div className="text-lg font-light text-beige/80">Videos Created</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-beige mb-2">50+</div>
              <div className="text-lg font-light text-beige/80">Awards Won</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-beige mb-2">25+</div>
              <div className="text-lg font-light text-beige/80">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-beige mb-2">10+</div>
              <div className="text-lg font-light text-beige/80">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
