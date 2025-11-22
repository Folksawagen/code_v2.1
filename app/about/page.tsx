import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Award, Users, Globe, Heart } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-muted/30 to-muted/10 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              About DOFurniture
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              For over two decades, we've been crafting furniture that transforms houses into homes. 
              Our journey began with a simple belief: everyone deserves beautiful, quality furniture.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold">Our Story</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Founded in 2003, DOFurniture started in a small workshop with a vision to create 
                    furniture that combines modern aesthetics with timeless craftsmanship. What began 
                    as a passion project has grown into a trusted name in contemporary furniture design.
                  </p>
                  <p>
                    Today, we work with talented designers and skilled craftspeople from around the world 
                    to bring you collections that are both beautiful and functional. Each piece tells a 
                    story of dedication, innovation, and attention to detail.
                  </p>
                  <p>
                    Our commitment extends beyond just making furniture. We believe in sustainable practices, 
                    fair labor conditions, and creating lasting relationships with our customers.
                  </p>
                </div>
              </div>
              <div className="bg-muted/30 rounded-lg aspect-[4/3] flex items-center justify-center">
                <Image
                  src="/furniture-workshop-craftsman-working.jpg"
                  alt="Our Workshop"
                  width={600}
                  height={500}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-muted/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: "20+", label: "Years Experience" },
              { number: "50K+", label: "Happy Customers" },
              { number: "100+", label: "Product Designs" },
              { number: "30+", label: "Countries Served" }
            ].map((stat, i) => (
              <div key={i} className="text-center space-y-2">
                <div className="text-4xl md:text-5xl font-bold">{stat.number}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Award,
                title: "Excellence",
                description: "We never compromise on quality. Every piece meets our rigorous standards for craftsmanship and durability."
              },
              {
                icon: Users,
                title: "Community",
                description: "Our customers are family. We build lasting relationships through exceptional service and support."
              },
              {
                icon: Globe,
                title: "Sustainability",
                description: "We protect our planet through responsible sourcing, eco-friendly materials, and sustainable practices."
              },
              {
                icon: Heart,
                title: "Passion",
                description: "We love what we do. Our passion for furniture design shows in every detail of every piece we create."
              }
            ].map((value, i) => (
              <div key={i} className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-bold">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-muted/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6 mb-12">
            <h2 className="text-3xl font-bold">Meet Our Team</h2>
            <p className="text-muted-foreground">
              The talented people behind DOFurniture who bring passion and expertise to everything we create.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { name: "Sarah Johnson", role: "Founder & CEO", image: "professional woman ceo portrait" },
              { name: "Michael Chen", role: "Head of Design", image: "professional man designer portrait" },
              { name: "Emma Williams", role: "Operations Director", image: "professional woman operations portrait" },
              { name: "David Brown", role: "Customer Experience", image: "professional man customer service portrait" }
            ].map((member, i) => (
              <div key={i} className="text-center space-y-4">
                <div className="aspect-square bg-muted/30 rounded-lg overflow-hidden">
                  <Image
                    src={`/.jpg?height=400&width=400&query=${member.image}`}
                    alt={member.name}
                    width={400}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-bold">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold">Get In Touch</h2>
            <p className="text-muted-foreground">
              Have questions or want to learn more? We'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <a href="/shop">Shop Now</a>
              </Button>
              <Button size="lg" variant="outline">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
