'use client'

import React from 'react'
import {
  Building2,
  Calendar,
  DollarSign,
  Clock,
  ChevronRight,
  PlusCircle,
} from 'lucide-react'
import { renderStatusBadge } from '../hostHelpers'

export default function OverviewTab({
  user,
  properties = [],
  bookings = [],
  earnings = {},
  loading = false,
  onTabChange,
}) {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Host Dashboard</h1>
        <p className="text-xs text-slate-500 mt-1">
          Welcome back, {user?.name}. Manage all your listings, pricing, and guest bookings in one place.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Total Properties</span>
            <Building2 className="w-4 h-4 text-velvet-800" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">{properties.length}</div>
          <div className="text-[11px] text-slate-400 mt-1">
            {earnings.approvedProperties || 0} active, {earnings.pendingProperties || 0} pending review
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Total Bookings</span>
            <Calendar className="w-4 h-4 text-velvet-800" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">{bookings.length}</div>
          <div className="text-[11px] text-slate-400 mt-1">Confirmed guest stays</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Total Earnings</span>
            <DollarSign className="w-4 h-4 text-velvet-800" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">
            INR {Number(earnings.totalEarnings || 0).toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Real-time revenue from bookings</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Approval Status</span>
            <Clock className="w-4 h-4 text-velvet-800" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">
            {properties.filter((p) => p.status === 'pending').length} Pending
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Under verification by VelvetKey</div>
        </div>
      </div>

      {/* Quick Summary of Listed Properties */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Your Current Listings</h3>
            <p className="text-xs text-slate-500">Live properties registered in your database account</p>
          </div>
          <button
            onClick={() => onTabChange('my-properties')}
            className="text-xs font-bold text-velvet-800 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>View All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-slate-400">Loading listings...</div>
        ) : properties.length === 0 ? (
          <div className="text-center py-10">
            <Building2 className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-xs font-medium text-slate-600">No properties registered yet.</p>
            <button
              onClick={() => onTabChange('add-property')}
              className="mt-3 inline-flex items-center gap-1.5 bg-velvet-800 text-white text-xs font-bold px-4 py-2 rounded-full cursor-pointer"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Add First Property</span>
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {properties.slice(0, 3).map((prop) => (
              <div key={prop.id} className="py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl bg-slate-100 overflow-hidden shrink-0 relative">
                    {prop.images && prop.images[0] ? (
                      <img
                        src={prop.images[0].imageUrl}
                        alt={prop.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-400">
                        No Photo
                      </div>
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{prop.title}</h4>
                    <p className="text-[11px] text-slate-500">
                      {prop.city}, {prop.country}
                    </p>
                    <p className="text-xs font-semibold text-slate-800 mt-0.5">
                      INR {Number(prop.pricePerNight).toLocaleString('en-IN')} / night
                    </p>
                  </div>
                </div>
                <div>{renderStatusBadge(prop.status)}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
