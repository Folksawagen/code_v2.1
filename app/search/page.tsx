"use client"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from 'next/navigation'
import Image from "next/image"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AnimatedSection } from "@/components/animated-section"
import { Skeleton } from "@/components/ui/skeleton"

const products = [
  { id: 1, name: "URBAN LUX HIGH CHAIR", price: 2668.15, image: "modern black chair", rating: 5, category: "Chair" },
  { id: 2, name: "MORDERN BLACK HANGING LIGHT", price: 1595.6, image: "geometric pendant light", rating: 5, category: "Hanging Light" },
  { id: 3, name: "METRO FUSION TABLE", price: 2238.30, image: "minimalist table", rating: 5, category: "Table" },
  { id: 4, name: "LUXIN DESK LAMP", price: 477.80, image: "desk lamp", rating: 5, category: "Lamp" },
  { id: 5, name: "TIMELESS EDGE CLOCK", price: 1071.6, image: "wall clock", rating: 5, category: "Decoration" },
  { id: 6, name: "ZENITH PENDANT LIGHT", price: 2069.59, image: "cone pendant", rating: 5, category: "Hanging Light" },
]

function SearchResults() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""
  const [results, setResults] = useState(products)

  useEffect(() => {
    if (query) {
      const filtered = products.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
      )
      setResults(filtered)
    } else {
      setResults(products)
    }
  }, [query])

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <AnimatedSection>
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">
              {query ? `Search results for "${query}"` : "All Products"}
            </h1>
            <p className="text-muted-foreground">
              Found {results.length} {results.length === 1 ? "product" : "products"}
            </p>
          </div>
        </AnimatedSection>

        {results.length === 0 ? (
          <AnimatedSection delay={100}>
            <div className="text-center py-16">
              <p className="text-2xl font-semibold mb-2">No products found</p>
              <p className="text-muted-foreground">Try searching with different keywords</p>
            </div>
          </AnimatedSection>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {results.map((product, i) => (
              <AnimatedSection key={product.id} delay={i * 50}>
                <Link href={`/product/${product.id}`} className="group">
                  <div className="card-hover bg-muted/20 rounded-lg overflow-hidden">
                    <div className="aspect-square flex items-center justify-center p-8 bg-muted/10 overflow-hidden">
                      <Image
                        src={`/.jpg?height=300&width=300&query=${product.image}`}
                        alt={product.name}
                        width={300}
                        height={300}
                        className="w-full h-auto image-zoom"
                      />
                    </div>
                    <div className="p-4 text-center space-y-2">
                      <h3 className="font-bold text-sm line-clamp-2">{product.name}</h3>
                      <div className="flex justify-center gap-1">
                        {[...Array(product.rating)].map((_, i) => (
                          <span key={i} className="text-yellow-500 text-sm">★</span>
                        ))}
                      </div>
                      <p className="text-lg font-bold">${product.price.toFixed(2)}</p>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchResults />
    </Suspense>
  )
}
