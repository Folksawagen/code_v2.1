import { AnimatedSection } from "@/components/animated-section"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background page-transition">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-muted/30 to-muted/10 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <AnimatedSection className="space-y-6">
              <div className="space-y-4">
                <p className="text-sm font-medium tracking-wider uppercase text-muted-foreground">
                  WELCOME TO OUR
                </p>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                  <span className="block">DO FUNITURE</span>
                  <span className="block">GALLERY</span>
                </h1>
                <div className="h-1 w-24 bg-foreground"></div>
              </div>
              <p className="text-lg text-muted-foreground">
                BROWSE OUR SELECTIONS
              </p>
            </AnimatedSection>

            {/* Hero Image */}
            <AnimatedSection delay={200} className="relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-3/4 bg-yellow-500"></div>
              <div className="pl-8 lg:pl-12">
                <Image
                  src="/modern-blue-armchair-with-wooden-legs.jpg"
                  alt="Modern blue armchair"
                  width={600}
                  height={600}
                  className="w-full h-auto"
                  priority
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <AnimatedSection>
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Hanging Light */}
              <div className="card-hover bg-muted/20 p-8 rounded-lg space-y-4">
                <div className="aspect-square flex items-center justify-center">
                  <Image
                    src="/modern-black-pendant-hanging-light.jpg"
                    alt="Hanging Light"
                    width={300}
                    height={300}
                    className="w-3/4 h-auto image-zoom"
                  />
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-xl font-bold">HANGING LIGHT</h3>
                  <p className="text-sm text-muted-foreground">
                    Upgrade your space with our modern hanging light, featuring sleek lines, energy-efficient LED
                  </p>
                  <Button variant="link" className="group">
                    View more{" "}
                    <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </Button>
                </div>
              </div>

              {/* Designed Sofa */}
              <div className="card-hover bg-emerald-100 dark:bg-emerald-950 p-8 rounded-lg space-y-4">
                <div className="text-center space-y-2">
                  <h3 className="text-xl font-bold text-emerald-950 dark:text-emerald-50">DESIGNED SOFA</h3>
                  <p className="text-sm text-emerald-800 dark:text-emerald-200">
                    Introducing our newest sofa, the perfect combination of style and comfort, designed to elevate your living space and provide ultimate relaxation
                  </p>
                  <Button variant="link" className="group text-emerald-900 dark:text-emerald-100">
                    View more{" "}
                    <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </Button>
                </div>
                <div className="aspect-[4/3] flex items-end justify-center">
                  <Image
                    src="/modern-green-velvet-sofa.jpg"
                    alt="Designed Sofa"
                    width={400}
                    height={300}
                    className="w-full h-auto image-zoom"
                  />
                </div>
              </div>

              {/* Nova Chair */}
              <div className="card-hover bg-muted/20 p-8 rounded-lg space-y-4">
                <div className="text-center space-y-2">
                  <h3 className="text-xl font-bold">NOVA CHAIR</h3>
                  <p className="text-sm text-muted-foreground">
                    A stylish and comfortable addition to any room, with its sleek design and plush cushions creating the ultimate seating experience
                  </p>
                  <Button variant="link" className="group">
                    View more{" "}
                    <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Trust Badges */}
      <AnimatedSection>
        <section className="py-16 bg-muted/10">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-lg font-bold mb-12 tracking-wider">TRUSTED BY</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
              {["JASPER ONLINE", "Common together", "N", "Millissy", "Peppermint", "Pixie Labs"].map((brand, i) => (
                <div key={i} className="text-center font-bold text-sm">
                  {brand}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center mt-8">
              {["N", "Pixie Labs", "Peppermint", "Millissy", "JASPER ONLINE", "Common together"].map((brand, i) => (
                <div key={i} className="text-center font-bold text-sm">
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Featured Products */}
      <AnimatedSection>
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6">FEATURED PRODUCTS</h2>
              <div className="flex justify-center gap-4 flex-wrap">
                <Button variant="ghost" className="font-medium">ALL</Button>
                <Button variant="ghost" className="font-medium">ON SALE</Button>
                <Button variant="ghost" className="font-medium">SOFA</Button>
                <Button variant="ghost" className="font-medium">HANGING LIGHT</Button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { name: "URBAN LUX HIGH CHAIR", price: "$2668.15", image: "modern black chair with wooden legs", rating: 5 },
                { name: "MORDERN BLACK HANGING LIGHT", price: "$1595.6", image: "geometric black pendant light", rating: 5 },
                { name: "METRO FUSION TABLE", price: "$2238.30", image: "minimalist black metal table", rating: 5 },
                { name: "LUXIN DESK LAMP", price: "$477.80", image: "adjustable desk lamp", rating: 5 },
                { name: "TIMELESS EDGE HANGING CLOCK", price: "$1071.6", image: "round wall clock", rating: 5 },
                { name: "ZENITH PENDANT LIGHT", price: "$2069.59", image: "cone pendant light", rating: 5 }
              ].map((product, i) => (
                <Link href={`/product/${i}`} key={i} className="group stagger-item">
                  <div className="card-hover bg-muted/20 rounded-lg overflow-hidden">
                    <div className="aspect-square flex items-center justify-center p-8 overflow-hidden">
                      <Image
                        src={`/.jpg?height=400&width=400&query=${product.image}`}
                        alt={product.name}
                        width={400}
                        height={400}
                        className="w-full h-auto image-zoom"
                      />
                    </div>
                    <div className="p-6 text-center space-y-2">
                      <h3 className="font-bold text-sm">{product.name}</h3>
                      <div className="flex justify-center gap-1">
                        {[...Array(product.rating)].map((_, j) => (
                          <span key={j} className="text-yellow-500">★</span>
                        ))}
                      </div>
                      <p className="text-lg font-bold">{product.price}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Why Choose Us */}
      <AnimatedSection>
        <section className="py-16 bg-muted/10">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-3xl font-bold mb-12">WHY CHOOSE US?</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "GLOBAL DELIVERY",
                  description: "Experience Hassle-Free Shipping and Seamless Global Connectivity with Our Reliable and Efficient Delivery Service, Bringing the World to Your Doorstep."
                },
                {
                  title: "FREE SHIPPING",
                  description: "Shop to Your Heart's Content Without Worrying About Shipping Costs: Our Free Shipping Service Delivers Your Purchases with a Smile, Straight to Your Doorstep."
                },
                {
                  title: "24/7 SUPPORTING",
                  description: "Shop with Confidence, Anytime, Anywhere: Our Free Shipping Service Comes with 24/7 Support to Ensure Your Packages Arrive Safely and On Time."
                },
                {
                  title: "DAILY EMAIL",
                  description: "Stay Up-to-Date with Your Orders: Enjoy the Convenience of Daily Email Updates with Our Free Shipping Service, Making Your Online Shopping Experience Even More Enjoyable."
                },
                {
                  title: "EASY PAYMENT",
                  description: "Shop and Pay with Ease: Our Free Shipping Service Paired with Our Effortless Payment Options, Making Your Shopping Experience a Breeze."
                },
                {
                  title: "MONTHLY VOUCHER",
                  description: "Shop Smarter, Not Harder: Our Service Rewards Your Loyalty with Monthly Vouchers, Giving You More Reasons to Shop and Save on Your Favorite Products!"
                }
              ].map((feature, i) => (
                <div key={i} className="text-center space-y-4">
                  <div className="flex justify-center">
                    <div className="h-16 w-16 rounded-full bg-background border-2 border-border flex items-center justify-center">
                      <div className="h-8 w-8 bg-foreground rounded-full"></div>
                    </div>
                  </div>
                  <h3 className="font-bold text-sm">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Special Offer */}
      <AnimatedSection>
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-4xl font-bold">MORDERN BRONZE</h2>
                  <h3 className="text-4xl font-bold">HANGING LIGHT</h3>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-500 text-lg">★</span>
                    ))}
                  </div>
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="text-sm text-muted-foreground line-through">$3252.41</span>
                  <span className="text-3xl font-bold">$2352.41</span>
                  <span className="bg-destructive text-destructive-foreground px-3 py-1 text-sm font-bold rounded">30%</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Beautiful lighting fixture that combines elegance and functionality. Featuring a sleek and minimalist design, this hanging light is crafted from high-quality bronze and modern materials.
                </p>
                <Button size="lg" className="w-full sm:w-auto">BUY NOW</Button>
              </div>

              <div className="flex items-center justify-center">
                <Image
                  src="/modern-bronze-pendant-lights-cluster.jpg"
                  alt="Bronze Hanging Light"
                  width={400}
                  height={500}
                  className="w-full max-w-md h-auto"
                />
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Customer Reviews */}
      <AnimatedSection>
        <section className="py-16 bg-muted/10">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-2">REVIEWD BY CUSTOMERS</h2>
              <p className="text-sm text-muted-foreground">WHAT OUR CUSTOMERS THINK ABOUT US?</p>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="bg-background rounded-lg p-8 text-center space-y-6">
                <div className="flex justify-center">
                  <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center">
                    <div className="h-12 w-12 bg-foreground rounded-full"></div>
                  </div>
                </div>
                <div className="flex justify-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-500 text-xl">★</span>
                  ))}
                </div>
                <p className="text-sm leading-relaxed italic">
                  "The sofa is not only incredibly stylish, but also very comfortable to lounge on. The clean lines and minimalist design make it a perfect fit for my modern living room, and the neutral color scheme allows me to easily incorporate other accent pieces. The sofa is also very sturdy and well-constructed, so I know it will last me for years to come."
                </p>
                <p className="text-sm font-medium">- Larry Jackson -</p>
              </div>
              
              <div className="flex justify-center gap-2 mt-8">
                <div className="h-2 w-12 bg-foreground rounded-full"></div>
                <div className="h-2 w-2 bg-muted-foreground rounded-full"></div>
                <div className="h-2 w-2 bg-muted-foreground rounded-full"></div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      <Footer />
    </div>
  )
}
