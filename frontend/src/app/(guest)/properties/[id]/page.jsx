'use client'

import React, { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  MapPin,
  Bed,
  Bath,
  Users,
  CheckCircle2,
  ArrowLeft,
  Heart,
  Sparkles,
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

import GuestNavbar from '@/components/guest/GuestNavbar'
import PropertyGallery from '@/components/guest/PropertyGallery'
import BookingWidget from '@/components/guest/BookingWidget'
import ReviewsSection from '@/components/guest/ReviewsSection'

export default function PropertyDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const propertyId = params?.id

  const [property, setProperty] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isWishlisted, setIsWishlisted] = useState(false)

  useEffect(() => {
    if (!propertyId) return
    setLoading(true)
    fetch(`/api/properties/${propertyId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.property) {
          setProperty(data.property)
        } else {
          setError(data.message || 'Property not found.')
        }
      })
      .catch(() => setError('Failed to load property details.'))
      .finally(() => setLoading(false))
  }, [propertyId])

  useEffect(() => {
    if (!user || !propertyId) return
    fetch('/api/wishlist')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.propertyIds)) {
          setIsWishlisted(data.propertyIds.includes(propertyId))
        }
      })
      .catch(() => {})
  }, [user, propertyId])

  const handleToggleWishlist = async () => {
    if (!user) {
      router.push(`/sign-in?redirect_url=/properties/${propertyId}`)
      return
    }
    try {
      const res = await fetch('/api/wishlist/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ propertyId }),
      })
      const data = await res.json()
      if (data.success) setIsWishlisted(data.wishlisted)
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="flex-1 flex flex-col">
      <GuestNavbar showSearch={false} />

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-8 py-6 flex-1">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-velvet-800 mb-5 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all stays</span>
        </Link>

        {loading ? (
          <div className="py-24 text-center text-xs font-semibold text-slate-500">
            Loading property details...
          </div>
        ) : error || !property ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-md mx-auto my-12">
            <h2 className="text-lg font-bold text-slate-900 mb-2">Stay Unavailable</h2>
            <p className="text-xs text-slate-500 mb-5">{error}</p>
            <Link
              href="/"
              className="px-5 py-2.5 bg-velvet-800 text-white text-xs font-bold rounded-full"
            >
              Browse Other Stays
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Header Row */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-velvet-800 bg-velvet-50 px-2.5 py-0.5 rounded-full">
                    {property.propertyType}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {property.title}
                </h1>
                <p className="text-xs text-slate-600 flex items-center gap-1 mt-1">
                  <MapPin className="w-4 h-4 text-velvet-800 shrink-0" />
                  <span>
                    {property.address}, {property.city}, {property.state}, {property.country}
                  </span>
                </p>
              </div>

              <button
                type="button"
                onClick={handleToggleWishlist}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 rounded-full text-xs font-bold text-slate-800 shadow-xs transition cursor-pointer self-start sm:self-auto"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-slate-600'
                  }`}
                />
                <span>{isWishlisted ? 'Saved' : 'Save to Wishlist'}</span>
              </button>
            </div>

            {/* 5-Photo Mosaic Gallery */}
            <PropertyGallery images={property.images || []} title={property.title} />

            {/* Two Column Layout: Details (Left 7) + Sticky Booking Widget (Right 5) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-8">
                {/* Host Card & Specs */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900">
                      Hosted by {property.host?.name || 'VelvetKey Host'}
                    </h2>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 mt-1.5">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4 text-slate-400" />
                        {property.maxGuests} guests
                      </span>
                      <span className="flex items-center gap-1">
                        <Bed className="w-4 h-4 text-slate-400" />
                        {property.bedrooms} bedrooms
                      </span>
                      <span className="flex items-center gap-1">
                        <Bath className="w-4 h-4 text-slate-400" />
                        {property.bathrooms} bathrooms
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-velvet-800 text-white font-bold flex items-center justify-center text-sm overflow-hidden shrink-0 shadow">
                      {property.host?.avatarUrl ? (
                        <img
                          src={property.host.avatarUrl}
                          alt={property.host.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span>{(property.host?.name || 'H').slice(0, 2).toUpperCase()}</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2 pb-6 border-b border-slate-200">
                  <h3 className="text-base font-bold text-slate-900">About this stay</h3>
                  <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                    {property.description}
                  </p>
                </div>

                {/* Amenities */}
                {property.amenities && property.amenities.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-velvet-800" />
                      <h3 className="text-base font-bold text-slate-900">
                        What this place offers
                      </h3>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {property.amenities.map((pa) => (
                        <div
                          key={pa.amenityId}
                          className="flex items-center gap-2.5 p-3 bg-white rounded-xl border border-slate-200/80 text-xs font-semibold text-slate-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-velvet-800 shrink-0" />
                          <span>{pa.amenity?.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Guest Reviews */}
                <ReviewsSection
                  reviews={property.reviews || []}
                  averageRating={property.averageRating}
                  totalReviews={property.totalReviews}
                />
              </div>

              {/* Sticky Right Column: Reserve Card */}
              <div className="lg:col-span-5">
                <BookingWidget property={property} user={user} />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
