"use client"

import { useEffect, useState } from "react"

export default function TeamSection() {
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

    const element = document.getElementById("team-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const team = [
    {
      name: "Alex Rodriguez",
      role: "Creative Director",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Award-winning filmmaker with 15+ years of experience in cinematic storytelling.",
    },
    {
      name: "Sarah Chen",
      role: "Lead Cinematographer",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Master of visual composition with expertise in both traditional and modern filming techniques.",
    },
    {
      name: "Marcus Johnson",
      role: "Post-Production Specialist",
      image: "/placeholder.svg?height=400&width=400",
      bio: "Technical wizard who brings stories to life through expert editing and color grading.",
    },
  ]

  return (
    <section id="team-section" className="py-20 bg-beige">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-dark-green mb-6">Meet Our Team</h2>
          <p className="text-xl text-olive max-w-2xl mx-auto">
            Talented professionals dedicated to bringing your vision to life
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {team.map((member, index) => (
            <div
              key={index}
              className={`text-center group ${
                isVisible ? `animate-fade-in-up delay-${(index + 1) * 200}` : "opacity-0"
              }`}
            >
              <div className="relative mb-6 overflow-hidden rounded-full w-64 h-64 mx-auto">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover transition-smooth group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-dark-green/0 group-hover:bg-dark-green/20 transition-smooth"></div>
              </div>
              <h3 className="text-2xl font-bold text-dark-green mb-2 group-hover:text-olive transition-smooth">
                {member.name}
              </h3>
              <p className="text-olive font-medium mb-4">{member.role}</p>
              <p className="text-olive/80 leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
