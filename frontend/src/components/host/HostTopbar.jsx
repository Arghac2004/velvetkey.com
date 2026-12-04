'use client'

import React from 'react'
import { Search, PlusCircle, Menu } from 'lucide-react'

export default function HostTopbar({
  searchQuery,
  onSearchChange,
  onAddPropertyClick,
  onOpenMobileMenu,
}) {
  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-8 py-3 flex items-center justify-between gap-3 sticky top-0 z-30">
      <div className="flex items-center gap-2.5 flex-1 min-w-0">
        {onOpenMobileMenu && (
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="lg:hidden p-2 -ml-1 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 shrink-0 cursor-pointer"
            aria-label="Open host menu"
          >
            <Menu className="w-4 h-4" />
          </button>
        )}

        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search properties, bookings..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-velvet-800 focus:bg-white transition"
          />
        </div>
      </div>

      <div className="flex items-center shrink-0">
        <button
          onClick={onAddPropertyClick}
          className="flex items-center gap-1.5 bg-velvet-800 hover:bg-velvet-900 text-white text-xs font-bold px-3.5 sm:px-4 py-2 rounded-full shadow-sm transition cursor-pointer whitespace-nowrap"
        >
          <PlusCircle className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">Add Property</span>
          <span className="sm:hidden">Add</span>
        </button>
      </div>
    </header>
  )
}
