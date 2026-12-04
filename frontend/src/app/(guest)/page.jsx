'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import {
  Building2,
  MapPin,
  Calendar,
  Users,
  Search,
  ArrowRight,
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

import GuestNavbar from '@/components/guest/GuestNavbar'
import CategoryFilterBar from '@/components/guest/CategoryFilterBar'
import PropertyCard from '@/components/guest/PropertyCard'
import SearchFilterModal from '@/components/guest/modals/SearchFilterModal'
import DateInputField from '@/components/guest/DateInputField'

export default function GuestHomePage() {
  const router = useRouter()
  const { user } = useAuth()

  const [properties, setProperties] = useState([])
  const [amenitiesList, setAmenitiesList] = useState([])
  const [wishlistedIds, setWishlistedIds] = useState([])
  const [loading, setLoading] = useState(true)

  const [searchQuery, setSearchQuery] = useState('')
  const [checkInDate, setCheckInDate] = useState('')
  const [checkOutDate, setCheckOutDate] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [guestsFilter, setGuestsFilter] = useState('')
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    bathrooms: '',
    amenities: [],
  })

  const fetchProperties = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (searchQuery.trim()) params.set('search', searchQuery.trim())
      if (selectedCategory && selectedCategory !== 'All') {
        params.set('propertyType', selectedCategory)
      }
      if (guestsFilter) params.set('guests', guestsFilter)
      if (filters.minPrice) params.set('minPrice', filters.minPrice)
      if (filters.maxPrice) params.set('maxPrice', filters.maxPrice)
      if (filters.bedrooms) params.set('bedrooms', filters.bedrooms)
      if (filters.bathrooms) params.set('bathrooms', filters.bathrooms)
      if (filters.amenities?.length > 0) {
        params.set('amenities', filters.amenities.join(','))
      }

      const res = await fetch(`/api/properties?${params.toString()}`)
      const data = await res.json()
      if (data.success) {
        setProperties(data.properties || [])
      }
    } catch (err) {
      console.error('Failed to load properties:', err)
    } finally {
      setLoading(false)
    }
  }, [searchQuery, selectedCategory, guestsFilter, filters])

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProperties()
    }, 250)
    return () => clearTimeout(timer)
  }, [fetchProperties])

  useEffect(() => {
    fetch('/api/properties/amenities/all')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setAmenitiesList(data.amenities || [])
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (!user) {
      setWishlistedIds([])
      return
    }
    fetch('/api/wishlist')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setWishlistedIds(data.propertyIds || [])
      })
      .catch(() => {})
  }, [user])

  const handleToggleWishlist = async (propertyId) => {
    if (!user) {
      router.push('/sign-in')
      return
    }
    try {
      const res = await fetch('/api/wishlist/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ propertyId }),
      })
      const data = await res.json()
      if (data.success) {
        setWishlistedIds((prev) =>
          data.wishlisted
            ? [...prev, propertyId]
            : prev.filter((id) => id !== propertyId)
        )
      }
    } catch (err) {
      console.error('Wishlist toggle error:', err)
    }
  }

  const activeFilterCount =
    (filters.minPrice ? 1 : 0) +
    (filters.maxPrice ? 1 : 0) +
    (filters.bedrooms ? 1 : 0) +
    (filters.bathrooms ? 1 : 0) +
    (filters.amenities?.length || 0)

  const handleResetFilters = () => {
    setFilters({
      minPrice: '',
      maxPrice: '',
      bedrooms: '',
      bathrooms: '',
      amenities: [],
    })
    setSearchQuery('')
    setCheckInDate('')
    setCheckOutDate('')
    setGuestsFilter('')
    setSelectedCategory('All')
    setIsFilterOpen(false)
  }

  const handleHeroSearchSubmit = (e) => {
    e.preventDefault()
    fetchProperties()
    const el = document.getElementById('popular-stays')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="flex-1 flex flex-col bg-gradient-to-b from-white via-[#FBF9FC] to-[#F3ECF8]">
      <GuestNavbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        guestsFilter={guestsFilter}
        onGuestsChange={setGuestsFilter}
        onOpenFilters={() => setIsFilterOpen(true)}
        activeFilterCount={activeFilterCount}
      />

      {/* Full-Width Luxury Hero Banner */}
      <section className="relative w-full">
        <div
          className="relative w-full min-h-[340px] sm:min-h-[390px] bg-cover bg-center flex items-center overflow-hidden"
          style={{ backgroundImage: "url('/hero-villa-bg.jpg')" }}
        >
          {/* Left-to-right luxury lavender/white fade so headline reads crisply over sunset villa */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F9F6FB]/95 via-[#F6EFFA]/80 to-transparent" />

          <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-8 py-12 sm:py-16">
            <div className="max-w-xl space-y-3">
              <p className="text-base sm:text-lg italic font-semibold text-velvet-800 tracking-wide">
                Discover Your Perfect Stay
              </p>
              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 leading-tight tracking-tight">
                Luxury Hotels &amp; Villas for Every Journey
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed">
                Explore stunning properties, breathtaking views, and unforgettable experiences curated on VelvetKey.
              </p>
              <div className="pt-2">
                <a
                  href="#popular-stays"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-velvet-800 hover:bg-velvet-900 text-white text-xs font-bold rounded-full shadow-md transition"
                >
                  <span>Start Exploring</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Overlapping Search Bar */}
        <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-8 -mt-8">
          <form
            onSubmit={handleHeroSearchSubmit}
            className="bg-white rounded-2xl sm:rounded-full shadow-xl border border-slate-200/90 p-2.5 sm:p-2 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center"
          >
            {/* Where */}
            <div className="sm:col-span-4 flex items-center gap-2.5 px-3 py-1.5 sm:border-r border-slate-200">
              <MapPin className="w-4 h-4 text-velvet-800 shrink-0" />
              <div className="w-full">
                <label className="block text-[10px] font-bold text-slate-800">
                  Where do you want to go?
                </label>
                <input
                  type="text"
                  placeholder="e.g. Shillong, Goa, Dubai..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none bg-transparent"
                />
              </div>
            </div>

            {/* Check In */}
            <div className="sm:col-span-2 flex items-center gap-2 px-3 py-1.5 sm:border-r border-slate-200">
              <div className="w-full">
                <label className="block text-[10px] font-bold text-slate-800">
                  Check In
                </label>
                <DateInputField
                  value={checkInDate}
                  onChange={setCheckInDate}
                  placeholder="DD-MM-YYYY"
                />
              </div>
            </div>

            {/* Check Out */}
            <div className="sm:col-span-2 flex items-center gap-2 px-3 py-1.5 sm:border-r border-slate-200">
              <div className="w-full">
                <label className="block text-[10px] font-bold text-slate-800">
                  Check Out
                </label>
                <DateInputField
                  value={checkOutDate}
                  min={checkInDate || undefined}
                  onChange={setCheckOutDate}
                  placeholder="DD-MM-YYYY"
                />
              </div>
            </div>

            {/* Guests */}
            <div className="sm:col-span-2 flex items-center gap-2 px-3 py-1.5">
              <Users className="w-4 h-4 text-slate-400 shrink-0" />
              <div className="w-full">
                <label className="block text-[10px] font-bold text-slate-800">
                  Guests
                </label>
                <input
                  type="number"
                  min="1"
                  placeholder="1 Guest"
                  value={guestsFilter}
                  onChange={(e) => setGuestsFilter(e.target.value)}
                  className="w-full text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none bg-transparent"
                />
              </div>
            </div>

            {/* Search Button */}
            <div className="sm:col-span-2 flex justify-end">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 px-5 py-3 bg-velvet-800 hover:bg-velvet-900 text-white text-xs font-bold rounded-xl sm:rounded-full shadow-md transition cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Search</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Category Filter Tiles */}
      <CategoryFilterBar
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* Popular Stays Grid (Live PostgreSQL Data Only) */}
      <main
        id="popular-stays"
        className="max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 flex-1"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Popular Stays
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Handpicked stays for your next getaway ({properties.length}{' '}
              {properties.length === 1 ? 'stay' : 'stays'} available)
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1 text-xs font-bold text-velvet-800 hover:underline cursor-pointer self-start sm:self-auto"
          >
            <span>View All Properties</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="bg-white rounded-3xl border border-slate-200/70 overflow-hidden animate-pulse"
              >
                <div className="aspect-[16/10] bg-slate-200" />
                <div className="p-4 space-y-2.5">
                  <div className="h-4 bg-slate-200 rounded w-3/4" />
                  <div className="h-3 bg-slate-100 rounded w-1/2" />
                  <div className="h-4 bg-slate-200 rounded w-1/3 mt-3" />
                </div>
              </div>
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-sm max-w-md mx-auto my-8">
            <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-900 mb-1">
              No Matching Stays Found
            </h3>
            <p className="text-xs text-slate-500 mb-5">
              Try clearing your filters or searching another destination.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-5 py-2.5 bg-velvet-800 hover:bg-velvet-900 text-white text-xs font-bold rounded-full shadow-sm transition cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((prop) => (
              <PropertyCard
                key={prop.id}
                property={prop}
                isWishlisted={wishlistedIds.includes(prop.id)}
                onToggleWishlist={handleToggleWishlist}
              />
            ))}
          </div>
        )}
      </main>

      <SearchFilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        filters={filters}
        setFilters={setFilters}
        amenitiesList={amenitiesList}
        onApply={() => {
          setIsFilterOpen(false)
          fetchProperties()
        }}
        onReset={handleResetFilters}
      />
    </div>
  )
}
