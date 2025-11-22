"use client"

import React, { createContext, useContext, useState, useEffect } from 'react'
import { toast } from '@/hooks/use-toast'

export interface WishlistItem {
  id: string | number
  name: string
  price: number
  image: string
  inStock: boolean
}

interface WishlistContextType {
  items: WishlistItem[]
  addItem: (item: WishlistItem) => void
  removeItem: (id: string | number) => void
  toggleItem: (item: WishlistItem) => void
  isInWishlist: (id: string | number) => boolean
  clearWishlist: () => void
  itemCount: number
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>([])

  // Load wishlist from localStorage
  useEffect(() => {
    const savedWishlist = localStorage.getItem('wishlist')
    if (savedWishlist) {
      try {
        setItems(JSON.parse(savedWishlist))
      } catch (error) {
        console.error('Failed to load wishlist:', error)
      }
    }
  }, [])

  // Save wishlist to localStorage
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(items))
  }, [items])

  const addItem = (item: WishlistItem) => {
    setItems(current => {
      if (current.some(i => i.id === item.id)) {
        return current
      }
      
      toast({
        title: "Added to wishlist",
        description: `${item.name} has been added to your wishlist`,
      })
      return [...current, item]
    })
  }

  const removeItem = (id: string | number) => {
    setItems(current => current.filter(item => item.id !== id))
    toast({
      title: "Removed from wishlist",
      description: "Item has been removed from your wishlist",
    })
  }

  const toggleItem = (item: WishlistItem) => {
    setItems(current => {
      const exists = current.some(i => i.id === item.id)
      
      if (exists) {
        toast({
          title: "Removed from wishlist",
          description: `${item.name} has been removed from your wishlist`,
        })
        return current.filter(i => i.id !== item.id)
      } else {
        toast({
          title: "Added to wishlist",
          description: `${item.name} has been added to your wishlist`,
        })
        return [...current, item]
      }
    })
  }

  const isInWishlist = (id: string | number) => {
    return items.some(item => item.id === id)
  }

  const clearWishlist = () => {
    setItems([])
    toast({
      title: "Wishlist cleared",
      description: "All items have been removed from your wishlist",
    })
  }

  const itemCount = items.length

  return (
    <WishlistContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        toggleItem,
        isInWishlist,
        clearWishlist,
        itemCount,
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error('useWishlist must be used within WishlistProvider')
  }
  return context
}
