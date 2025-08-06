"use client"

import { useState, useEffect } from "react"
import PortfolioHero from "@/components/portfolio-hero"
import ProjectModal from "@/components/project-modal"

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [isVisible, setIsVisible] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const categories = [
    { id: "all", name: "All Work", count: 24 },
    { id: "weddings", name: "Weddings", count: 8 },
    { id: "corporate", name: "Corporate", count: 6 },
    { id: "documentary", name: "Documentary", count: 5 },
    { id: "commercial", name: "Commercial", count: 5 },
  ]

  const projects = [
    {
      id: 1,
      title: "Elegant Garden Wedding",
      category: "weddings",
      image: "/placeholder.svg?height=500&width=700",
      video: "/placeholder-video.mp4",
      client: "Sarah & Michael",
      year: "2024",
      description:
        "A breathtaking garden wedding captured with cinematic elegance, showcasing the couple's love story through intimate moments and stunning visuals.",
    },
    {
      id: 2,
      title: "Tech Innovation Summit",
      category: "corporate",
      image: "/placeholder.svg?height=500&width=700",
      video: "/placeholder-video.mp4",
      client: "TechCorp Inc.",
      year: "2024",
      description: "Dynamic corporate event coverage highlighting innovation and leadership in the technology sector.",
    },
    {
      id: 3,
      title: "Ocean Conservation Story",
      category: "documentary",
      image: "/placeholder.svg?height=500&width=700",
      video: "/placeholder-video.mp4",
      client: "Ocean Foundation",
      year: "2023",
      description:
        "Powerful documentary exploring marine conservation efforts and the impact of climate change on ocean ecosystems.",
    },
    {
      id: 4,
      title: "Luxury Fashion Campaign",
      category: "commercial",
      image: "/placeholder.svg?height=500&width=700",
      video: "/placeholder-video.mp4",
      client: "Elegance Couture",
      year: "2024",
      description: "High-end fashion commercial showcasing the latest collection with sophisticated cinematography.",
    },
    {
      id: 5,
      title: "Destination Wedding - Tuscany",
      category: "weddings",
      image: "/placeholder.svg?height=500&width=700",
      video: "/placeholder-video.mp4",
      client: "Emma & James",
      year: "2023",
      description:
        "Romantic destination wedding in the rolling hills of Tuscany, capturing the magic of Italian countryside.",
    },
    {
      id: 6,
      title: "Startup Launch Event",
      category: "corporate",
      image: "/placeholder.svg?height=500&width=700",
      video: "/placeholder-video.mp4",
      client: "InnovateLab",
      year: "2024",
      description:
        "Energetic coverage of a groundbreaking startup launch, featuring key moments and stakeholder interviews.",
    },
    {
      id: 7,
      title: "Urban Culture Documentary",
      category: "documentary",
      image: "/placeholder.svg?height=500&width=700",
      video: "/placeholder-video.mp4",
      client: "City Arts Council",
      year: "2023",
      description: "Exploring the vibrant street art and music culture that defines the city's creative landscape.",
    },
    {
      id: 8,
      title: "Automotive Commercial",
      category: "commercial",
      image: "/placeholder.svg?height=500&width=700",
      video: "/placeholder-video.mp4",
      client: "Velocity Motors",
      year: "2024",
      description: "Dynamic automotive commercial showcasing performance and luxury through stunning cinematography.",
    },
    {
      id: 9,
      title: "Intimate Beach Wedding",
      category: "weddings",
      image: "/placeholder.svg?height=500&width=700",
      video: "/placeholder-video.mp4",
      client: "Lisa & David",
      year: "2024",
      description: "Intimate beachside ceremony captured with natural lighting and emotional storytelling.",
    },
  ]

  const filteredProjects =
    selectedCategory === "all" ? projects : projects.filter((project) => project.category === selectedCategory)

  return (
    <div className="pt-20 min-h-screen bg-beige">
      <PortfolioHero />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Category Filter */}
          <div className={`mb-16 ${isVisible ? "animate-fade-in-up delay-200" : "opacity-0"}`}>
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`group px-8 py-4 rounded-full text-lg font-medium transition-smooth relative overflow-hidden ${
                    selectedCategory === category.id
                      ? "bg-dark-green text-beige"
                      : "bg-olive/10 text-olive hover:bg-olive hover:text-beige"
                  }`}
                >
                  <span className="relative z-10 flex items-center space-x-2">
                    <span>{category.name}</span>
                    <span className="text-sm opacity-75">({category.count})</span>
                  </span>
                  {selectedCategory !== category.id && (
                    <div className="absolute inset-0 bg-olive transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className={`group cursor-pointer ${
                  isVisible ? `animate-fade-in-up delay-${((index % 3) + 1) * 100}` : "opacity-0"
                }`}
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden rounded-lg mb-6 aspect-video">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover transition-smooth group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-green/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-smooth"></div>

                  {/* Play button overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth">
                    <div className="w-20 h-20 bg-beige/90 rounded-full flex items-center justify-center transform scale-75 group-hover:scale-100 transition-smooth">
                      <svg className="w-8 h-8 text-dark-green ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>

                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-olive text-beige text-sm font-medium rounded-full capitalize">
                      {project.category}
                    </span>
                  </div>

                  {/* Year badge */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-dark-green/80 text-beige text-sm font-medium rounded-full">
                      {project.year}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-dark-green group-hover:text-olive transition-smooth">
                    {project.title}
                  </h3>
                  <p className="text-olive font-medium">{project.client}</p>
                  <p className="text-olive/80 leading-relaxed line-clamp-2">{project.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          <div className={`text-center mt-16 ${isVisible ? "animate-fade-in-up delay-400" : "opacity-0"}`}>
            <button className="px-8 py-4 bg-dark-green text-beige hover:bg-olive transition-smooth text-lg font-medium rounded-lg">
              Load More Projects
            </button>
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </div>
  )
}
