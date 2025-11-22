"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronDown, SlidersHorizontal } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { AnimatedSection } from "@/components/animated-section"

const products = [
  { id: 1, name: "URBAN LUX HIGH CHAIR", price: 2668.15, image: "modern black chair", rating: 5, category: "Chair" },
  { id: 2, name: "MORDERN BLACK HANGING LIGHT", price: 1595.6, image: "geometric pendant light", rating: 5, category: "Hanging Light" },
  { id: 3, name: "METRO FUSION TABLE", price: 2238.30, image: "minimalist table", rating: 5, category: "Table" },
  { id: 4, name: "LUXIN DESK LAMP", price: 477.80, image: "desk lamp", rating: 5, category: "Lamp" },
  { id: 5, name: "TIMELESS EDGE CLOCK", price: 1071.6, image: "wall clock", rating: 5, category: "Decoration" },
  { id: 6, name: "ZENITH PENDANT LIGHT", price: 2069.59, image: "cone pendant", rating: 5, category: "Hanging Light" },
  { id: 7, name: "NORDIC WALL CLOCK", price: 855.41, image: "square clock", rating: 5, category: "Decoration" },
  { id: 8, name: "FLORAL VASE SET", price: 322.5, image: "ceramic vases", rating: 5, category: "Decoration" },
  { id: 9, name: "INDUSTRIAL BAR STOOL", price: 625.99, image: "metal bar stool", rating: 5, category: "Chair" },
]

export default function ShopPage() {
  const [priceRange, setPriceRange] = useState([0, 3000])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([])
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("featured")

  const filteredProducts = useMemo(() => {
    let filtered = [...products]

    if (selectedCategories.length > 0) {
      filtered = filtered.filter(p => selectedCategories.includes(p.category))
    }

    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])

    if (sortBy === "price-low") {
      filtered.sort((a, b) => a.price - b.price)
    } else if (sortBy === "price-high") {
      filtered.sort((a, b) => b.price - a.price)
    } else if (sortBy === "name") {
      filtered.sort((a, b) => a.name.localeCompare(b.name))
    }

    return filtered
  }, [selectedCategories, priceRange, sortBy])

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    )
  }

  return (
    <div className="min-h-screen bg-background page-transition">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Filters Sidebar */}
          <AnimatedSection>
            <aside className="space-y-6">
              <div className="flex items-center justify-between lg:justify-start gap-2">
                <SlidersHorizontal className="h-5 w-5" />
                <h2 className="text-lg font-bold">FILTERS</h2>
              </div>

              {/* Category */}
              <Collapsible defaultOpen>
                <CollapsibleTrigger className="flex items-center justify-between w-full py-2 font-semibold text-sm">
                  CATEGORY
                  <ChevronDown className="h-4 w-4" />
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-3 pt-3">
                  {["Chair", "Table", "Lamp", "Decoration", "Hanging Light"].map((cat) => (
                    <div key={cat} className="flex items-center space-x-2">
                      <Checkbox 
                        id={cat} 
                        checked={selectedCategories.includes(cat)}
                        onCheckedChange={() => toggleCategory(cat)}
                      />
                      <Label htmlFor={cat} className="text-sm font-normal cursor-pointer">{cat}</Label>
                    </div>
                  ))}
                </CollapsibleContent>
              </Collapsible>

              {/* Furniture Type */}
              <Collapsible defaultOpen>
                <CollapsibleTrigger className="flex items-center justify-between w-full py-2 font-semibold text-sm">
                  FURNITURE
                  <ChevronDown className="h-4 w-4" />
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-3 pt-3">
                  {["Sofa", "Chair", "Table", "Shelf"].map((type) => (
                    <div key={type} className="flex items-center space-x-2">
                      <Checkbox id={type} />
                      <Label htmlFor={type} className="text-sm font-normal cursor-pointer">{type}</Label>
                    </div>
                  ))}
                </CollapsibleContent>
              </Collapsible>

              {/* Shipping */}
              <Collapsible defaultOpen>
                <CollapsibleTrigger className="flex items-center justify-between w-full py-2 font-semibold text-sm">
                  SHIPPING
                  <ChevronDown className="h-4 w-4" />
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-3 pt-3">
                  {["Free Shipping", "Express", "Standard"].map((shipping) => (
                    <div key={shipping} className="flex items-center space-x-2">
                      <Checkbox id={shipping} />
                      <Label htmlFor={shipping} className="text-sm font-normal cursor-pointer">{shipping}</Label>
                    </div>
                  ))}
                </CollapsibleContent>
              </Collapsible>

              {/* Materials */}
              <Collapsible defaultOpen>
                <CollapsibleTrigger className="flex items-center justify-between w-full py-2 font-semibold text-sm">
                  MATERIALS
                  <ChevronDown className="h-4 w-4" />
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-3 pt-3">
                  {["Wood", "Metal", "Plastic", "Glass", "Fabric"].map((material) => (
                    <div key={material} className="flex items-center space-x-2">
                      <Checkbox id={material} />
                      <Label htmlFor={material} className="text-sm font-normal cursor-pointer">{material}</Label>
                    </div>
                  ))}
                </CollapsibleContent>
              </Collapsible>

              {/* Price Range */}
              <div className="space-y-4">
                <h3 className="font-semibold text-sm">PRICE</h3>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={3000}
                  step={10}
                  className="w-full"
                />
                <div className="flex items-center justify-between text-sm">
                  <span>${priceRange[0]}</span>
                  <span>${priceRange[1]}</span>
                </div>
              </div>

              {/* Size */}
              <Collapsible>
                <CollapsibleTrigger className="flex items-center justify-between w-full py-2 font-semibold text-sm">
                  SIZE
                  <ChevronDown className="h-4 w-4" />
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-3 pt-3">
                  {["Small", "Medium", "Large", "Extra Large"].map((size) => (
                    <div key={size} className="flex items-center space-x-2">
                      <Checkbox id={size} />
                      <Label htmlFor={size} className="text-sm font-normal cursor-pointer">{size}</Label>
                    </div>
                  ))}
                </CollapsibleContent>
              </Collapsible>
            </aside>
          </AnimatedSection>

          {/* Products Grid */}
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">PRODUCTS</h1>
              <div className="flex items-center gap-4 text-sm">
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border border-border rounded-md bg-background"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                </select>
                <span className="text-muted-foreground">Showing {filteredProducts.length} products</span>
              </div>
            </div>

            {/* Special Offer Banner */}
            <div className="grid md:grid-cols-[1fr_300px] gap-6 bg-gradient-to-r from-amber-100 to-amber-50 dark:from-amber-950 dark:to-amber-900 p-8 rounded-lg">
              <div className="space-y-4">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold">MORDERN BRONZE</h2>
                  <h3 className="text-3xl font-bold">HANGING LIGHT</h3>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-500">★</span>
                    ))}
                  </div>
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="text-sm text-muted-foreground line-through">$3252.41</span>
                  <span className="text-2xl font-bold">$2352.41</span>
                  <span className="bg-destructive text-destructive-foreground px-2 py-1 text-xs font-bold rounded">30%</span>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Image
                  src="/modern-bronze-pendant-lights-cluster.jpg"
                  alt="Bronze Hanging Light"
                  width={200}
                  height={250}
                  className="w-full max-w-[200px] h-auto"
                />
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, i) => (
                <Link href={`/product/${product.id}`} key={product.id} className={`group stagger-item`} style={{ animationDelay: `${i * 0.05}s` }}>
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
                      <h3 className="font-bold text-sm">{product.name}</h3>
                      <div className="flex justify-center gap-1">
                        {[...Array(product.rating)].map((_, i) => (
                          <span key={i} className="text-yellow-500 text-sm">★</span>
                        ))}
                      </div>
                      <p className="text-lg font-bold">${product.price.toFixed(2)}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
