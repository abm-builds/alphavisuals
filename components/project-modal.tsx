"use client"

import type React from "react"

import { useEffect } from "react"

interface Project {
  id: number
  title: string
  category: string
  image: string
  video: string
  client: string
  year: string
  description: string
}

interface ProjectModalProps {
  project: Project
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [])

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div
      className="fixed inset-0 bg-dark-green/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-beige rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-fade-in-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-olive/20">
          <div>
            <h2 className="text-3xl font-bold text-dark-green">{project.title}</h2>
            <p className="text-olive">
              {project.client} • {project.year}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-olive/10 hover:bg-olive hover:text-beige rounded-full flex items-center justify-center transition-smooth"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Video Player */}
          <div className="aspect-video bg-dark-green rounded-lg mb-6 flex items-center justify-center">
            <div className="text-beige text-center">
              <div className="w-20 h-20 bg-beige/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <p>Video Player Placeholder</p>
              <p className="text-sm opacity-75">Click to play {project.title}</p>
            </div>
          </div>

          {/* Project Details */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold text-dark-green mb-4">Project Description</h3>
              <p className="text-olive leading-relaxed mb-6">{project.description}</p>

              <h4 className="text-xl font-bold text-dark-green mb-3">Key Features</h4>
              <ul className="text-olive space-y-2">
                <li>• Professional cinematography with 4K resolution</li>
                <li>• Advanced color grading and post-production</li>
                <li>• Multi-camera setup for comprehensive coverage</li>
                <li>• Professional audio recording and mixing</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold text-dark-green mb-4">Project Info</h4>
              <div className="space-y-4">
                <div>
                  <span className="text-olive font-medium">Client:</span>
                  <p className="text-dark-green">{project.client}</p>
                </div>
                <div>
                  <span className="text-olive font-medium">Year:</span>
                  <p className="text-dark-green">{project.year}</p>
                </div>
                <div>
                  <span className="text-olive font-medium">Category:</span>
                  <p className="text-dark-green capitalize">{project.category}</p>
                </div>
                <div>
                  <span className="text-olive font-medium">Duration:</span>
                  <p className="text-dark-green">3:45 minutes</p>
                </div>
              </div>

              <div className="mt-8">
                <button className="w-full bg-dark-green text-beige py-3 px-6 rounded-lg hover:bg-olive transition-smooth font-medium">
                  View Full Project
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
