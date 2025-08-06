"use client"

import { useEffect, useState } from "react"

export default function ValuesSection() {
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

    const element = document.getElementById("values-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const values = [
    {
      icon: "🎬",
      title: "Cinematic Excellence",
      description:
        "Every frame is crafted with the precision and artistry of cinema, ensuring your story is told with visual poetry.",
    },
    {
      icon: "💡",
      title: "Creative Innovation",
      description:
        "We push boundaries and explore new techniques to deliver fresh, innovative content that stands out.",
    },
    {
      icon: "🤝",
      title: "Client Partnership",
      description:
        "Your vision is our mission. We work closely with you to ensure every detail aligns with your expectations.",
    },
    {
      icon: "⚡",
      title: "Technical Mastery",
      description:
        "State-of-the-art equipment combined with years of expertise delivers professional results every time.",
    },
  ]

  return (
    <section id="values-section" className="py-20 bg-beige">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-dark-green mb-6">Our Values</h2>
          <p className="text-xl text-olive max-w-2xl mx-auto">
            The principles that guide every project and define our commitment to excellence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className={`text-center group hover:transform hover:scale-105 transition-smooth ${
                isVisible ? `animate-fade-in-up delay-${(index + 1) * 100}` : "opacity-0"
              }`}
            >
              <div className="text-6xl mb-6 group-hover:animate-float">{value.icon}</div>
              <h3 className="text-2xl font-bold text-dark-green mb-4 group-hover:text-olive transition-smooth">
                {value.title}
              </h3>
              <p className="text-olive leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
