import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Lightbulb, Palette, Ruler, Sparkles } from 'lucide-react'

export default function DesignPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-muted/30 to-muted/10 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              Design Philosophy
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At DOFurniture, we believe that great design is a perfect balance of form and function. 
              Every piece we create tells a story of craftsmanship, innovation, and timeless elegance.
            </p>
          </div>
        </div>
      </section>

      {/* Design Principles */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Design Principles</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Lightbulb,
                title: "Innovation",
                description: "We constantly push boundaries to create furniture that's ahead of its time while maintaining practical functionality."
              },
              {
                icon: Palette,
                title: "Aesthetics",
                description: "Every piece is carefully crafted with attention to color, texture, and form to create visual harmony in your space."
              },
              {
                icon: Ruler,
                title: "Precision",
                description: "Meticulous attention to measurements and proportions ensures perfect fit and comfort in every design."
              },
              {
                icon: Sparkles,
                title: "Quality",
                description: "We use only the finest materials and manufacturing processes to create furniture that lasts generations."
              }
            ].map((principle, i) => (
              <div key={i} className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <principle.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-bold">{principle.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Process */}
      <section className="py-16 bg-muted/10">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Design Process</h2>
          
          <div className="max-w-4xl mx-auto space-y-12">
            {[
              {
                step: "01",
                title: "Research & Inspiration",
                description: "We begin by studying trends, user needs, and cultural influences to find inspiration for each design.",
                image: "modern design research mood board"
              },
              {
                step: "02",
                title: "Concept Development",
                description: "Our designers create multiple sketches and 3D models, refining ideas until we achieve the perfect concept.",
                image: "furniture design sketches and 3d models"
              },
              {
                step: "03",
                title: "Prototyping",
                description: "We build physical prototypes to test ergonomics, durability, and aesthetic appeal in real-world conditions.",
                image: "furniture prototype workshop"
              },
              {
                step: "04",
                title: "Production",
                description: "Once perfected, we bring designs to life using premium materials and skilled craftsmanship.",
                image: "modern furniture manufacturing"
              }
            ].map((process, i) => (
              <div key={i} className={`grid md:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? 'md:grid-flow-dense' : ''}`}>
                <div className={`space-y-4 ${i % 2 === 1 ? 'md:col-start-2' : ''}`}>
                  <div className="text-4xl font-bold text-muted-foreground/30">{process.step}</div>
                  <h3 className="text-2xl font-bold">{process.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {process.description}
                  </p>
                </div>
                <div className={`bg-muted/30 rounded-lg aspect-[4/3] flex items-center justify-center ${i % 2 === 1 ? 'md:col-start-1 md:row-start-1' : ''}`}>
                  <Image
                    src={`/.jpg?height=400&width=600&query=${process.image}`}
                    alt={process.title}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold">Sustainable Design</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We're committed to creating beautiful furniture that's also kind to our planet. 
                  Our sustainable practices include using responsibly sourced materials, minimizing waste, 
                  and designing for longevity rather than disposability.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-green-500"></div>
                    </div>
                    <span className="text-sm">Eco-friendly materials from certified suppliers</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-green-500"></div>
                    </div>
                    <span className="text-sm">Zero-waste manufacturing processes</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-green-500"></div>
                    </div>
                    <span className="text-sm">Durable designs built to last decades</span>
                  </li>
                </ul>
              </div>
              <div className="bg-muted/30 rounded-lg aspect-square flex items-center justify-center">
                <Image
                  src="/sustainable-furniture-eco-friendly-design.jpg"
                  alt="Sustainable Design"
                  width={500}
                  height={500}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted/10">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold">Experience Our Design</h2>
            <p className="text-muted-foreground">
              Explore our collection and bring thoughtfully designed furniture into your home.
            </p>
            <Button size="lg" asChild>
              <a href="/shop">Browse Collection</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
