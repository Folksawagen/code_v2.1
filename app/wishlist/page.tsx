"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Heart, ShoppingCart, X } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"
import { useWishlist } from "@/contexts/wishlist-context"
import { useCart } from "@/contexts/cart-context"

export default function WishlistPage() {
  const { items: wishlistItems, removeItem, clearWishlist } = useWishlist()
  const { addItem } = useCart()

  const handleAddToCart = (item: any) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">MY WISHLIST</h1>
              <p className="text-sm text-muted-foreground">
                {wishlistItems.length} items saved for later
              </p>
            </div>
            {wishlistItems.length > 0 && (
              <Button variant="outline" onClick={clearWishlist}>
                <Heart className="h-4 w-4 mr-2" />
                Clear All
              </Button>
            )}
          </div>

          {wishlistItems.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <Heart className="h-16 w-16 mx-auto text-muted-foreground" />
              <h2 className="text-2xl font-bold">Your wishlist is empty</h2>
              <p className="text-muted-foreground">
                Save items you love by clicking the heart icon
              </p>
              <Button asChild>
                <Link href="/shop">Start Shopping</Link>
              </Button>
            </div>
          ) : (
            <div className="grid gap-6">
              {wishlistItems.map((item) => (
                <div 
                  key={item.id} 
                  className="bg-card rounded-lg border border-border p-6 flex flex-col sm:flex-row gap-6"
                >
                  <Link href={`/product/${item.id}`} className="shrink-0">
                    <div className="w-full sm:w-32 h-32 bg-muted rounded-lg overflow-hidden">
                      <Image
                        src={`/.jpg?height=128&width=128&query=${item.image}`}
                        alt={item.name}
                        width={128}
                        height={128}
                        className="w-full h-full object-cover hover:scale-105 transition-transform"
                      />
                    </div>
                  </Link>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <Link href={`/product/${item.id}`}>
                        <h3 className="text-lg font-bold hover:text-primary transition-colors">
                          {item.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-muted-foreground mt-1">
                        {item.inStock ? (
                          <span className="text-green-600 font-medium">In Stock</span>
                        ) : (
                          <span className="text-destructive font-medium">Out of Stock</span>
                        )}
                      </p>
                      <p className="text-2xl font-bold mt-3">
                        ${item.price.toFixed(2)}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3 mt-4">
                      <Button 
                        className="flex-1 sm:flex-none"
                        disabled={!item.inStock}
                        onClick={() => handleAddToCart(item)}
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Add to Cart
                      </Button>
                      <Button variant="outline" size="icon" onClick={() => removeItem(item.id)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}
