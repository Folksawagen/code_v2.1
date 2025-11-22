"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, Heart, Share2 } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AnimatedSection } from "@/components/animated-section"
import { useCart } from "@/contexts/cart-context"
import { useWishlist } from "@/contexts/wishlist-context"

const product = {
  name: "RADIANCE MODERN SOFA",
  price: 2352.41,
  rating: 5,
  reviews: 128,
  description: "Experience ultimate comfort and style with our Radiance Modern Sofa. Crafted with premium materials and contemporary design, this sofa is perfect for any modern living space.",
  colors: ["#60A5FA", "#A78BFA", "#F472B6", "#FBBF24"],
  sizes: ["Small", "Medium", "Large"],
  inStock: true,
}

const relatedProducts = [
  { id: 1, name: "URBAN LUX HIGH CHAIR", price: 2668.15, image: "modern black chair" },
  { id: 2, name: "MORDERN BLACK HANGING LIGHT", price: 1595.6, image: "geometric pendant light" },
  { id: 3, name: "METRO FUSION TABLE", price: 2238.30, image: "minimalist table" },
]

export default function ProductPage() {
  const [quantity, setQuantity] = useState(1)
  const [selectedColor, setSelectedColor] = useState(0)
  const [selectedSize, setSelectedSize] = useState("Medium")
  const [selectedImage, setSelectedImage] = useState(0)
  const [isImageZoomed, setIsImageZoomed] = useState(false)

  const productImages = [
    "/modern-green-velvet-sofa.jpg",
    "/modern-green-velvet-sofa.jpg",
    "/modern-green-velvet-sofa.jpg",
    "/modern-green-velvet-sofa.jpg",
  ]

  const { addItem } = useCart()
  const { addItem: addToWishlist, isInWishlist } = useWishlist()
  const isWishlisted = isInWishlist(product.id)

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: productImages[0],
      quantity: quantity,
      color: product.colors[selectedColor],
      size: selectedSize
    })
  }

  const handleAddToWishlist = () => {
    addToWishlist({
      id: product.id,
      name: product.name,
      price: product.price,
      image: productImages[0],
      rating: product.rating,
      inStock: product.inStock
    })
  }

  return (
    <div className="min-h-screen bg-background page-transition">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <AnimatedSection>
          <div className="text-sm text-muted-foreground mb-8">
            <Link href="/" className="hover:text-foreground">Home</Link>
            {" / "}
            <Link href="/shop" className="hover:text-foreground">Shop</Link>
            {" / "}
            <span className="text-foreground">{product.name}</span>
          </div>
        </AnimatedSection>

        {/* Product Details */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <AnimatedSection>
            <div className="space-y-4">
              <div 
                className="aspect-[4/3] bg-muted/20 rounded-lg overflow-hidden cursor-zoom-in relative"
                onMouseEnter={() => setIsImageZoomed(true)}
                onMouseLeave={() => setIsImageZoomed(false)}
              >
                <Image
                  src={productImages[selectedImage] || "/placeholder.svg"}
                  alt={product.name}
                  width={600}
                  height={450}
                  className={`w-full h-full object-cover transition-transform duration-500 ${isImageZoomed ? 'scale-125' : 'scale-100'}`}
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {productImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`aspect-square bg-muted/20 rounded-lg overflow-hidden transition-all duration-200 ${
                      selectedImage === i ? "ring-2 ring-primary scale-105" : "hover:scale-105"
                    }`}
                  >
                    <Image
                      src={img || "/placeholder.svg"}
                      alt={`${product.name} ${i + 1}`}
                      width={150}
                      height={150}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Info */}
          <AnimatedSection delay={200}>
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    {[...Array(product.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-500">★</span>
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
                </div>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold">${product.price}</span>
                {product.inStock ? (
                  <span className="text-sm text-green-600 dark:text-green-400">In Stock</span>
                ) : (
                  <span className="text-sm text-destructive">Out of Stock</span>
                )}
              </div>

              <p className="text-muted-foreground leading-relaxed">{product.description}</p>

              {/* Color Selection */}
              <div className="space-y-3">
                <label className="text-sm font-semibold">Color</label>
                <div className="flex gap-3">
                  {product.colors.map((color, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(i)}
                      className={`h-10 w-10 rounded-full border-2 ${
                        selectedColor === i ? "border-foreground" : "border-muted"
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="space-y-3">
                <label className="text-sm font-semibold">Size</label>
                <div className="flex gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-2 rounded-md border ${
                        selectedSize === size
                          ? "border-foreground bg-foreground text-background"
                          : "border-border hover:border-foreground"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="space-y-3">
                <label className="text-sm font-semibold">Quantity</label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-border rounded-md">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="px-6 font-medium">{quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Button size="lg" className="flex-1" onClick={handleAddToCart}>
                  ADD TO CART
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={handleAddToWishlist}
                  className={isWishlisted ? "bg-red-50 dark:bg-red-950 border-red-500" : ""}
                >
                  <Heart className={`h-5 w-5 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
                </Button>
                <Button size="lg" variant="outline">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Related Products */}
        <AnimatedSection>
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-8">BEST COMBINED WITH</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((item, i) => (
                <Link href={`/product/${item.id}`} key={item.id} className={`group stagger-item`} style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="card-hover bg-muted/20 rounded-lg overflow-hidden">
                    <div className="aspect-square flex items-center justify-center p-8 overflow-hidden">
                      <Image
                        src={`/.jpg?height=300&width=300&query=${item.image}`}
                        alt={item.name}
                        width={300}
                        height={300}
                        className="w-full h-auto image-zoom"
                      />
                    </div>
                    <div className="p-4 text-center space-y-2">
                      <h3 className="font-bold text-sm">{item.name}</h3>
                      <div className="flex justify-center gap-1">
                        {[...Array(5)].map((_, j) => (
                          <span key={j} className="text-yellow-500 text-sm">★</span>
                        ))}
                      </div>
                      <p className="text-lg font-bold">${item.price}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </AnimatedSection>

        {/* Product Tabs */}
        <AnimatedSection>
          <Tabs defaultValue="details" className="mb-16">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="details">PRODUCT DETAIL</TabsTrigger>
              <TabsTrigger value="delivery">DELIVERY AND RETURNS</TabsTrigger>
            </TabsList>
            <TabsContent value="details" className="mt-8 space-y-4">
              <div>
                <h3 className="font-bold mb-2">DESCRIPTION</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {product.description} Made with premium materials and expert craftsmanship, this piece combines style and functionality to elevate your home decor.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">FEATURES</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Premium quality materials</li>
                  <li>Modern and elegant design</li>
                  <li>Easy to assemble</li>
                  <li>Durable construction</li>
                </ul>
              </div>
            </TabsContent>
            <TabsContent value="delivery" className="mt-8 space-y-4">
              <div>
                <h3 className="font-bold mb-2">RETURNS GUARANTEE</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We offer a 30-day return policy. If you're not satisfied with your purchase, you can return it for a full refund within 30 days of delivery.
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2">SHIPPING</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Free shipping on orders over $1000</li>
                  <li>Express delivery available</li>
                  <li>International shipping available</li>
                  <li>Tracking provided for all orders</li>
                </ul>
              </div>
            </TabsContent>
          </Tabs>
        </AnimatedSection>

        {/* Reviews Section */}
        <AnimatedSection>
          <section>
            <h2 className="text-2xl font-bold mb-8">YOUR REVIEW</h2>
            <div className="space-y-6">
              {[
                { name: "John Cooper", date: "16 Jul 2020 • 08:00 PM", rating: 5, review: "The sofa is not only incredibly stylish, but also very comfortable to lounge on." },
                { name: "Sarah Williams", date: "14 Jul 2020 • 03:30 PM", rating: 5, review: "Amazing quality and fast delivery. Highly recommended!" },
                { name: "Michael Brown", date: "12 Jul 2020 • 11:15 AM", rating: 5, review: "Perfect addition to my living room. Love the modern design." },
              ].map((review, i) => (
                <div key={i} className="border-b border-border pb-6">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                      <div className="h-8 w-8 bg-foreground rounded-full"></div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold">{review.name}</h4>
                        <div className="flex gap-1">
                          {[...Array(review.rating)].map((_, j) => (
                            <span key={j} className="text-yellow-500">★</span>
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">{review.date}</p>
                      <p className="text-sm text-muted-foreground">{review.review}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </AnimatedSection>
      </div>

      <Footer />
    </div>
  )
}
