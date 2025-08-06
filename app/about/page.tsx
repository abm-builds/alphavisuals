import ClientsSection from "@/components/clients-section"
import AboutHero from "@/components/about-hero"
import TeamSection from "@/components/team-section"
import ValuesSection from "@/components/values-section"
import ProcessSection from "@/components/process-section"

export default function About() {
  return (
    <div className="pt-20">
      <AboutHero />

      {/* Story Section */}
      <section className="py-20 bg-dark-green text-beige">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in-up">
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Our Story</h2>
              <p className="text-lg leading-relaxed mb-6 text-beige/90">
                Founded with a vision to transform ordinary moments into extraordinary memories, our journey began with
                a simple camera and an unwavering passion for visual storytelling.
              </p>
              <p className="text-lg leading-relaxed mb-8 text-beige/90">
                Today, we've had the privilege of working with diverse clients, from intimate weddings to large-scale
                corporate productions, always maintaining our commitment to excellence and creative innovation.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-beige mb-2">500+</div>
                  <div className="text-beige/80">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-beige mb-2">10+</div>
                  <div className="text-beige/80">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="animate-fade-in-up delay-200">
              <div className="relative">
                <img
                  src="/placeholder.svg?height=500&width=600"
                  alt="Our team at work"
                  className="w-full h-96 object-cover rounded-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-green/50 to-transparent rounded-lg"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-beige text-lg font-medium">Capturing moments that matter</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ValuesSection />
      <ProcessSection />
      <TeamSection />
      <ClientsSection />
    </div>
  )
}
