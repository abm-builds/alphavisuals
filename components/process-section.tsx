"use client"

import { useEffect, useState } from "react"

export default function ProcessSection() {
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

    const element = document.getElementById("process-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const steps = [
    {
      number: "01",
      title: "Discovery",
      description: "We start by understanding your vision, goals, and requirements through detailed consultation.",
    },
    {
      number: "02",
      title: "Planning",
      description: "Strategic planning and creative conceptualization to bring your story to life effectively.",
    },
    {
      number: "03",
      title: "Production",
      description: "Professional filming with state-of-the-art equipment and experienced crew members.",
    },
    {
      number: "04",
      title: "Post-Production",
      description: "Meticulous editing, color grading, and sound design to create the final masterpiece.",
    },
    {
      number: "05",
      title: "Delivery",
      description: "Final delivery in your preferred format with ongoing support and revisions if needed.",
    },
  ]

  return (
    <section id="process-section" className="py-20 bg-olive">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-beige mb-6">Our Process</h2>
          <p className="text-xl text-beige/80 max-w-2xl mx-auto">
            A streamlined approach that ensures quality results and exceptional client experience
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`text-center relative ${
                isVisible ? `animate-fade-in-up delay-${(index + 1) * 100}` : "opacity-0"
              }`}
            >
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-beige rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-smooth">
                  <span className="text-2xl font-bold text-dark-green">{step.number}</span>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-beige/30 transform -translate-y-1/2"></div>
                )}
              </div>
              <h3 className="text-xl font-bold text-beige mb-3">{step.title}</h3>
              <p className="text-beige/80 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
