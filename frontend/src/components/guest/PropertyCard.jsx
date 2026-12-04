'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Heart,
  Star,
  MapPin,
  Users,
  Building2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

export default function PropertyCard({
  property,
  isWishlisted = false,
  onToggleWishlist,
}) {
  const images = property.images || []
  const [imgIdx, setImgIdx] = useState(0)

  const handlePrevImage = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setImgIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const handleNextImage = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setImgIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  const handleWishlistClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (onToggleWishlist) onToggleWishlist(property.id)
  }

  return (
    <Link
      href={`/properties/${property.id}`}
      className="group block bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300"
    >
      {/* Photo Container */}
      <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
        {images.length > 0 ? (
          <img
            src={images[imgIdx]?.imageUrl}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
            No Photo Available
          </div>
        )}

        {/* Dark Velvet Property Type Pill */}
        <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-velvet-900/90 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
          <Building2 className="w-3 h-3" />
          <span>{property.propertyType}</span>
        </span>

        {/* Wishlist Heart Button */}
        <button
          type="button"
          onClick={handleWishlistClick}
          className="absolute top-3 right-3 p-2 rounded-full bg-black/35 hover:bg-black/60 border border-white/30 backdrop-blur-xs transition cursor-pointer"
          title={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          <Heart
            className={`w-4 h-4 transition ${
              isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-white'
            }`}
          />
        </button>

        {/* Bottom-left Rating / New Badge on Photo */}
        <div className="absolute bottom-2.5 left-3 inline-flex items-center gap-1 bg-black/65 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
          <Star
            className={`w-3 h-3 ${
              property.averageRating
                ? 'fill-amber-400 text-amber-400'
                : 'text-emerald-400'
            }`}
          />
          <span>
            {property.averageRating
              ? `${property.averageRating} (${property.totalReviews} ${
                  property.totalReviews === 1 ? 'review' : 'reviews'
                })`
              : 'New Listing'}
          </span>
        </div>

        {/* Image Carousel Controls */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrevImage}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 hover:bg-white text-slate-800 flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNextImage}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 hover:bg-white text-slate-800 flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="absolute bottom-3 right-3 flex items-center gap-1">
              {images.slice(0, 5).map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === imgIdx ? 'w-3 bg-white' : 'w-1.5 bg-white/60'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Card Body: Left Details + Right Price & View Details */}
      <div className="p-4 flex items-end justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <h3 className="text-sm font-extrabold text-slate-900 truncate">
            {property.title}
          </h3>
          <p className="text-xs text-slate-500 flex items-center gap-1 truncate">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">
              {property.city}, {property.state}, {property.country}
            </span>
          </p>
          <p className="text-[11px] text-slate-500 flex items-center gap-1 truncate">
            <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>
              {property.maxGuests} guests • {property.bedrooms} bedrooms • {property.bathrooms} baths
            </span>
          </p>
        </div>

        <div className="text-right shrink-0 space-y-1.5">
          <div>
            <span className="text-base font-black text-velvet-900 block leading-none">
              INR {Number(property.pricePerNight).toLocaleString('en-IN')}
            </span>
            <span className="text-[10px] text-slate-400">/ night</span>
          </div>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-slate-200 group-hover:border-velvet-800 group-hover:bg-velvet-800 group-hover:text-white text-[11px] font-bold text-slate-700 transition">
            <span>View Details</span>
            <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    </Link>
  )
}
