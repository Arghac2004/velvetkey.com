'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search, SlidersHorizontal, Users, Home } from 'lucide-react'
import AuthNav from '@/components/auth/AuthNav'

export default function GuestNavbar({
  searchQuery = '',
  onSearchChange,
  guestsFilter = '',
  onGuestsChange,
  onOpenFilters,
  activeFilterCount = 0,
  showSearch = true,
}) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="w-full px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
        {/* Left-aligned Brand Logo, Nav Links, and Compact Search */}
        <div className="flex items-center gap-4 lg:gap-6 flex-1 min-w-0">
          <Link href="/" className="shrink-0 flex items-center">
            <Image
              src="/velvetkey-logo.png"
              alt="VelvetKey"
              width={150}
              height={45}
              className="h-9 sm:h-10 w-auto object-contain"
              priority
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-1 shrink-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-velvet-800 text-white text-xs font-bold shadow-xs"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <a
              href="/#popular-stays"
              className="px-3 py-1.5 rounded-full text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition"
            >
              Stays
            </a>
            <Link
              href="/trips"
              className="px-3 py-1.5 rounded-full text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition"
            >
              My Trips
            </Link>
            <Link
              href="/wishlist"
              className="px-3 py-1.5 rounded-full text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition"
            >
              Wishlist
            </Link>
          </nav>

          {/* Left-grouped Search + Filters */}
          {showSearch && (
            <div className="hidden md:flex items-center gap-2 flex-1 max-w-md">
              <div className="flex items-center bg-slate-50 border border-slate-200 rounded-full px-3 py-1.5 flex-1">
                <Search className="w-3.5 h-3.5 text-slate-400 shrink-0 mr-2" />
                <input
                  type="text"
                  placeholder="Search destination, city, or hotel..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
                  className="w-full text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none bg-transparent"
                />
              </div>

              <div className="hidden xl:flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-full px-3 py-1.5 w-24">
                <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <input
                  type="number"
                  min="1"
                  placeholder="Guests"
                  value={guestsFilter}
                  onChange={(e) => onGuestsChange && onGuestsChange(e.target.value)}
                  className="w-full text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none bg-transparent"
                />
              </div>

              <button
                type="button"
                onClick={onOpenFilters}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold shadow-xs transition cursor-pointer relative shrink-0"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-600" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="bg-velvet-800 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Right Auth & Logged-in Profile */}
        <div className="shrink-0">
          <AuthNav />
        </div>
      </div>

      {/* Mobile Search Bar */}
      {showSearch && (
        <div className="md:hidden px-4 pb-3 flex items-center gap-2">
          <div className="flex items-center gap-2 flex-1 bg-slate-50 border border-slate-200 rounded-full px-3.5 py-2">
            <Search className="w-4 h-4 text-velvet-800 shrink-0" />
            <input
              type="text"
              placeholder="Where do you want to go?"
              value={searchQuery}
              onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
              className="w-full text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none bg-transparent"
            />
          </div>
          <button
            type="button"
            onClick={onOpenFilters}
            className="p-2.5 rounded-full border border-slate-200 bg-white text-slate-700 cursor-pointer relative"
            title="Filters"
          >
            <SlidersHorizontal className="w-4 h-4" />
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-velvet-800 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>
      )}
    </header>
  )
}
