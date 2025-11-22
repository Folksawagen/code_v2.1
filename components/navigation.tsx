"use client"

import { ThemeToggle } from "@/components/theme-toggle"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCart } from '@/contexts/cart-context'
import { useWishlist } from '@/contexts/wishlist-context'
import { Heart, Menu, Search, ShoppingCart, X } from 'lucide-react'
import Link from "next/link"
import { useEffect, useState } from 'react'

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [badgeAnimate, setBadgeAnimate] = useState(false)
  
  const { itemCount: cartCount } = useCart()
  const { itemCount: wishlistCount } = useWishlist()

  useEffect(() => {
    setBadgeAnimate(true)
    const timer = setTimeout(() => setBadgeAnimate(false), 400)
    return () => clearTimeout(timer)
  }, [cartCount, wishlistCount])

  return (
    <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 transition-all duration-300">
      <div className="container mx-auto px-4 lg:px-6 py-3 md:py-4">
        <div className="flex items-center justify-between gap-4 md:gap-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0 group">
            <div className="flex flex-col transition-transform group-hover:scale-105">
              <div className="flex gap-0.5">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex flex-col gap-0.5">
                    {[...Array(3)].map((_, j) => (
                      <div key={j} className="h-1 w-1.5 bg-foreground" />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-bold leading-tight">DOFurniture®</span>
              <span className="font-thai text-[10px] md:text-[11.8px] hidden sm:block font-medium">อนาคตใหม่ของการแต่งบ้าน</span>
            </div>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search something"
                className="pl-10 bg-muted/50 h-10 transition-all focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            <Link href="/" className="text-sm font-semibold hover:text-primary transition-colors relative group">
              HOME
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
            </Link>
            <Link href="/shop" className="text-sm font-semibold hover:text-primary transition-colors relative group">
              SHOP
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
            </Link>
            <Link href="/design" className="text-sm font-semibold hover:text-primary transition-colors relative group">
              DESIGN
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
            </Link>
            <Link href="/about" className="text-sm font-semibold hover:text-primary transition-colors relative group">
              ABOUT US
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
            </Link>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <Button variant="ghost" size="icon" className="relative hidden sm:inline-flex hover:scale-110 transition-transform" asChild>
              <Link href="/wishlist">
                <Heart className="h-5 w-5" />
                {wishlistCount > 0 && (
                  <Badge className={`absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] ${badgeAnimate ? 'badge-bounce' : ''}`}>
                    {wishlistCount}
                  </Badge>
                )}
              </Link>
            </Button>
            
            <Button variant="ghost" size="icon" className="relative hidden sm:inline-flex hover:scale-110 transition-transform" asChild>
              <Link href="/cart">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <Badge className={`absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] ${badgeAnimate ? 'badge-bounce' : ''}`}>
                    {cartCount}
                  </Badge>
                )}
              </Link>
            </Button>
            
            <ThemeToggle />
            
            <Button asChild className="h-10 px-4 md:px-6 font-semibold hidden sm:inline-flex hover:scale-105 transition-transform">
              <Link href="/login">SIGN IN</Link>
            </Button>

            <Button 
              variant="ghost" 
              size="icon" 
              className="lg:hidden hover:scale-110 transition-transform"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        <div className="md:hidden mt-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search something"
              className="pl-10 bg-muted/50 transition-all focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background animate-in slide-in-from-top-5 duration-300">
          <div className="container mx-auto px-4 py-4 space-y-4">
            <Link 
              href="/" 
              className="block py-2 text-sm font-semibold hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              HOME
            </Link>
            <Link 
              href="/shop" 
              className="block py-2 text-sm font-semibold hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              SHOP
            </Link>
            <Link 
              href="/design" 
              className="block py-2 text-sm font-semibold hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              DESIGN
            </Link>
            <Link 
              href="/about" 
              className="block py-2 text-sm font-semibold hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              ABOUT US
            </Link>
            
            <div className="pt-4 border-t border-border space-y-3">
              <Button asChild className="w-full" variant="outline">
                <Link href="/wishlist" onClick={() => setMobileMenuOpen(false)}>
                  <Heart className="h-4 w-4 mr-2" />
                  Wishlist ({wishlistCount})
                </Link>
              </Button>
              <Button asChild className="w-full" variant="outline">
                <Link href="/cart" onClick={() => setMobileMenuOpen(false)}>
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Cart ({cartCount})
                </Link>
              </Button>
              <Button asChild className="w-full">
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  SIGN IN
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
