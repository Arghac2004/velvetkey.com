'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Heart, ArrowRight } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

import GuestNavbar from '@/components/guest/GuestNavbar'
import PropertyCard from '@/components/guest/PropertyCard'

export default function GuestWishlistPage() {
  const { user, isLoading: authLoading } = useAuth()
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchWishlist = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/wishlist')
      const data = await res.json()
      if (data.success) {
        setProperties(data.properties || [])
      }
    } catch (err) {
      console.error('Failed to load wishlist:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!authLoading && user) {
      fetchWishlist()
    } else if (!authLoading) {
      setLoading(false)
    }
  }, [authLoading, user])

  const handleRemoveWishlist = async (propertyId) => {
    try {
      const res = await fetch('/api/wishlist/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ propertyId }),
      })
      const data = await res.json()
      if (data.success && !data.wishlisted) {
        setProperties((prev) => prev.filter((p) => p.id !== propertyId))
      }
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="flex-1 flex flex-col">
      <GuestNavbar showSearch={false} />

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 flex-1 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Wishlists</h1>
            <p className="text-xs text-slate-500 mt-1">
              Your saved luxury hotels, villas, and favorite destinations
            </p>
          </div>
          <Link href="/" className="text-xs font-bold text-velvet-800 hover:underline">
            Explore More Stays
          </Link>
        </div>

        {!authLoading && !user ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-md mx-auto my-8 space-y-4">
            <Heart className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-900">Sign in to view wishlists</h3>
            <p className="text-xs text-slate-500">
              Save your favorite properties to easily find them later.
            </p>
            <Link
              href="/sign-in?redirect_url=/wishlist"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-velvet-800 text-white text-xs font-bold rounded-full"
            >
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : loading ? (
          <div className="py-20 text-center text-xs text-slate-500">Loading saved stays...</div>
        ) : properties.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-md mx-auto my-8 space-y-4">
            <Heart className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-900">Your wishlist is empty</h3>
            <p className="text-xs text-slate-500">
              Tap the heart icon on any property card to save it here.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-velvet-800 hover:bg-velvet-900 text-white text-xs font-bold rounded-full"
            >
              <span>Browse Stays</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {properties.map((prop) => (
              <PropertyCard
                key={prop.id}
                property={prop}
                isWishlisted={true}
                onToggleWishlist={handleRemoveWishlist}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
