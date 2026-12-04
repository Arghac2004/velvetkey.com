'use client'

import React from 'react'
import {
  LayoutGrid,
  Home,
  Hotel,
  Building,
  Palmtree,
  Castle,
  Warehouse,
  Sparkles,
} from 'lucide-react'

const GUEST_CATEGORIES = [
  { label: 'All', icon: LayoutGrid },
  { label: 'Villa', icon: Home },
  { label: 'Hotel', icon: Hotel },
  { label: 'Apartment', icon: Building },
  { label: 'Resort', icon: Palmtree },
  { label: 'Mansion', icon: Castle },
  { label: 'Cabin', icon: Warehouse },
  { label: 'Penthouse', icon: Sparkles },
]

export default function CategoryFilterBar({
  selectedCategory = 'All',
  onSelectCategory,
}) {
  return (
    <div className="bg-white border-b border-slate-200/70 pt-10 pb-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Category Tiles */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
          {GUEST_CATEGORIES.map((cat) => {
            const Icon = cat.icon
            const isActive = selectedCategory === cat.label
            return (
              <button
                key={cat.label}
                type="button"
                onClick={() => onSelectCategory(cat.label)}
                className={`flex flex-col items-center justify-center min-w-[78px] px-3 py-2.5 rounded-2xl border transition shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-velvet-50 border-velvet-300 text-velvet-900 shadow-xs'
                    : 'bg-white border-slate-200/80 text-slate-600 hover:bg-slate-50 hover:border-slate-300'
                }`}
              >
                <Icon
                  className={`w-4 h-4 mb-1 ${
                    isActive ? 'text-velvet-800' : 'text-slate-500'
                  }`}
                />
                <span className="text-[11px] font-bold whitespace-nowrap">
                  {cat.label}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
