"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

export default function FeaturedWork() {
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

    const element = document.getElementById("featured-work")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const featuredProjects = [
    {
      title: "Wedding Cinematography",
      description: "Elegant wedding films that capture every precious moment",
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Corporate Videos",
      description: "Professional corporate content that tells your brand story",
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Documentary Work",
      description: "Compelling documentaries that inspire and inform",
      image: "/placeholder.svg?height=400&width=600",
    },
  ]

  return (
    <section id="featured-work" className="py-20 bg-beige">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-dark-green mb-6">Featured Work</h2>
          <p className="text-xl text-olive max-w-2xl mx-auto">A showcase of our most compelling visual stories</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => (
            <div
              key={index}
              className={`group cursor-pointer ${
                isVisible ? `animate-fade-in-up delay-${(index + 1) * 100}` : "opacity-0"
              }`}
            >
              <div className="relative overflow-hidden mb-4">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-64 object-cover transition-smooth group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-dark-green/0 group-hover:bg-dark-green/30 transition-smooth"></div>
              </div>
              <h3 className="text-2xl font-bold text-dark-green mb-2 group-hover:text-olive transition-smooth">
                {project.title}
              </h3>
              <p className="text-olive">{project.description}</p>
            </div>
          ))}
        </div>

        <div className={`text-center mt-12 ${isVisible ? "animate-fade-in-up delay-400" : "opacity-0"}`}>
          <Link
            href="/portfolio"
            className="inline-block px-8 py-4 bg-dark-green text-beige hover:bg-olive transition-smooth text-lg font-medium"
          >
            View All Work
          </Link>
        </div>
      </div>
    </section>
  )
}
