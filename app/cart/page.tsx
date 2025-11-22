"use client"
import { useState } from "react" 
import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, X } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { useCart } from "@/contexts/cart-context"

export default function CartPage() {
  const { items: cartItems, updateQuantity, removeItem, subtotal, clearCart } = useCart()
  const [couponCode, setCouponCode] = useState("")

  const discount = subtotal * 0.1
  const total = subtotal - discount

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">SHOPING CART</h1>
        <p className="text-muted-foreground mb-8">THIS IS YOUR CART BASED ON WHAT YOU WANTED TO BUY</p>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {[
              { step: 1, label: "CART", sublabel: "Review all your product and edit the number" },
              { step: 2, label: "CUSTOMER INFORMATION", sublabel: "Add your name, phone number and address" },
              { step: 3, label: "SHIPPING & PAYMENT", sublabel: "Write your payment method. schedule yours" },
              { step: 4, label: "REVIEW", sublabel: "View all your information before the confirmation" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center flex-1">
                <div className={`h-12 w-12 rounded-full flex items-center justify-center mb-2 ${
                  i === 0 ? "bg-foreground text-background" : "bg-muted text-muted-foreground"
                }`}>
                  {item.step}
                </div>
                <h3 className="font-bold text-xs mb-1">{item.label}</h3>
                <p className="text-[10px] text-muted-foreground max-w-[120px]">{item.sublabel}</p>
              </div>
            ))}
          </div>
          <div className="h-0.5 bg-muted mt-[-60px] mb-16 max-w-3xl mx-auto relative">
            <div className="absolute inset-0 bg-foreground" style={{ width: "25%" }}></div>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-16 space-y-4">
            <h2 className="text-2xl font-bold">Your cart is empty</h2>
            <p className="text-muted-foreground">Add some items to get started</p>
            <Button asChild>
              <Link href="/shop">Start Shopping</Link>
            </Button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1fr_400px] gap-8">
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-muted/20 rounded-lg p-6">
                  <div className="flex gap-6">
                    <div className="w-24 h-24 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                      <Image
                        src={`/.jpg?height=100&width=100&query=${item.image}`}
                        alt={item.name}
                        width={100}
                        height={100}
                        className="w-full h-auto"
                      />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-bold mb-1">{item.name}</h3>
                          <div className="flex items-center gap-1 mb-2">
                            {[...Array(5)].map((_, i) => (
                              <span key={i} className="text-yellow-500 text-xs">★</span>
                            ))}
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeItem(item.id)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-1 text-sm text-muted-foreground">
                          {item.size && <p>Type: {item.size}</p>}
                          {item.color && <p>Color: {item.color}</p>}
                        </div>

                        <div className="flex items-center gap-8">
                          <div className="flex items-center border border-border rounded-md">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="px-4 text-sm font-medium">Number {item.quantity}</span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>

                          <div className="text-right">
                            <p className="text-xl font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-muted/20 rounded-lg p-6 h-fit space-y-6">
              <h2 className="text-xl font-bold">ORDER SUMMARY</h2>
              <p className="text-sm text-muted-foreground">Apply your rewards coupon to get even discount!</p>

              <div className="space-y-2">
                <Input
                  placeholder="Write your code here..."
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                />
              </div>

              <div className="space-y-3 py-4 border-y border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Price:</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Discount 10%:</span>
                  <span className="font-medium text-green-600">-${discount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span>Total Price:</span>
                  <span className="text-destructive">${total.toFixed(2)}</span>
                </div>
              </div>

              <Button className="w-full" size="lg" asChild>
                <Link href="/checkout">PROCEED TO CHECKOUT</Link>
              </Button>
            </div>
          </div>
        )}

        {/* Why Choose Us */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-8 text-center">WHY CHOOSE US?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "GLOBAL DELIVERY", description: "Experience Hassle-Free Shipping and Seamless Global Connectivity with Our Reliable and Efficient Delivery Service, Bringing the World to Your Fingertips." },
              { title: "FREE SHIPPING", description: "Shop to Your Heart's Content Without Worrying About Shipping Costs: Our Free Shipping Service Delivers Your Purchases with a Smile, Straight to Your Doorstep." },
              { title: "24/7 SUPPORTING", description: "Shop with Confidence, Anytime, Anywhere: Our Free Shipping Service Comes with 24/7 Support to Ensure Your Packages Arrive Safely and On Time." },
            ].map((feature, i) => (
              <div key={i} className="text-center space-y-3">
                <div className="flex justify-center">
                  <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                    <div className="h-10 w-10 bg-foreground rounded-full"></div>
                  </div>
                </div>
                <h3 className="font-bold text-sm">{feature.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  )
}
