'use client'

import React from 'react'
import { X } from 'lucide-react'

export default function SearchFilterModal({
  isOpen,
  onClose,
  filters,
  setFilters,
  amenitiesList = [],
  onApply,
  onReset,
}) {
  if (!isOpen) return null

  const toggleAmenity = (id) => {
    const current = filters.amenities || []
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id]
    setFilters({ ...filters, amenities: next })
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 className="text-base font-bold text-slate-900">Filters</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {/* Price Range */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-2">
              Price Range per Night (INR)
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-[11px] text-slate-500 block mb-1">Minimum (INR)</span>
                <input
                  type="number"
                  min="0"
                  placeholder="e.g. 500"
                  value={filters.minPrice}
                  onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
                />
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block mb-1">Maximum (INR)</span>
                <input
                  type="number"
                  min="0"
                  placeholder="e.g. 25000"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
                />
              </div>
            </div>
          </div>

          {/* Rooms & Capacity */}
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Minimum Bedrooms
              </label>
              <input
                type="number"
                min="0"
                placeholder="Any"
                value={filters.bedrooms}
                onChange={(e) => setFilters({ ...filters, bedrooms: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Minimum Bathrooms
              </label>
              <input
                type="number"
                min="0"
                placeholder="Any"
                value={filters.bathrooms}
                onChange={(e) => setFilters({ ...filters, bathrooms: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
              />
            </div>
          </div>

          {/* Amenities */}
          {amenitiesList.length > 0 && (
            <div className="pt-3 border-t border-slate-100">
              <label className="block text-xs font-bold text-slate-800 mb-2">
                Amenities
              </label>
              <div className="flex flex-wrap gap-2">
                {amenitiesList.map((amenity) => {
                  const selected = (filters.amenities || []).includes(amenity.id)
                  return (
                    <button
                      type="button"
                      key={amenity.id}
                      onClick={() => toggleAmenity(amenity.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                        selected
                          ? 'bg-velvet-800 text-white border-velvet-800'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {amenity.name}
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-5 mt-6 border-t border-slate-100">
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-bold text-slate-600 hover:text-slate-900 underline cursor-pointer"
          >
            Clear all
          </button>
          <button
            type="button"
            onClick={onApply}
            className="px-6 py-2.5 bg-velvet-800 hover:bg-velvet-900 text-white text-xs font-bold rounded-full shadow-sm transition cursor-pointer"
          >
            Show Stays
          </button>
        </div>
      </div>
    </div>
  )
}
