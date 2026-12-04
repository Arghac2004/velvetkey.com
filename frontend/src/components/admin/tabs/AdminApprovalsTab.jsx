'use client'

import React from 'react'
import {
  Building2,
  MapPin,
  Bed,
  Bath,
  Users,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Clock,
  Mail,
  Phone,
  Search,
} from 'lucide-react'
import { renderStatusBadge } from '@/components/host/hostHelpers'

const FILTER_TABS = [
  { key: 'pending', label: 'Pending' },
  { key: 'approved', label: 'Approved' },
  { key: 'rejected', label: 'Rejected' },
  { key: 'suspended', label: 'Suspended' },
  { key: 'all', label: 'All Listings' },
]

export default function AdminApprovalsTab({
  properties = [],
  loading = false,
  statusFilter = 'pending',
  setStatusFilter,
  searchQuery = '',
  setSearchQuery,
  onApproveProperty,
  onOpenRejectModal,
  actionLoadingId = null,
}) {
  const filtered = properties.filter((prop) => {
    const matchesStatus = statusFilter === 'all' ? true : prop.status === statusFilter
    const q = searchQuery.trim().toLowerCase()
    const matchesQuery =
      !q ||
      prop.title?.toLowerCase().includes(q) ||
      prop.city?.toLowerCase().includes(q) ||
      prop.state?.toLowerCase().includes(q) ||
      prop.host?.name?.toLowerCase().includes(q) ||
      prop.host?.email?.toLowerCase().includes(q)
    return matchesStatus && matchesQuery
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Property Approvals</h1>
          <p className="text-xs text-slate-500 mt-1">
            Verify property photos, location, pricing, and host details before publishing live.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search hotel, city, or host..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-full text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-velvet-800"
          />
        </div>
      </div>

      {/* Status Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {FILTER_TABS.map((tab) => {
          const count =
            tab.key === 'all'
              ? properties.length
              : properties.filter((p) => p.status === tab.key).length
          const isActive = statusFilter === tab.key
          return (
            <button
              key={tab.key}
              onClick={() => setStatusFilter(tab.key)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
                isActive
                  ? 'bg-velvet-800 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Properties List */}
      {loading ? (
        <div className="py-20 text-center text-xs text-slate-400">
          Loading property submissions...
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-sm max-w-md mx-auto">
          <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-900 mb-1">No Properties Found</h3>
          <p className="text-xs text-slate-500">
            No listings match the selected filter or search query.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {filtered.map((prop) => (
            <div
              key={prop.id}
              className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden p-5 sm:p-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Photos Gallery (4 cols) */}
                <div className="lg:col-span-4 space-y-2">
                  <div className="aspect-[16/10] w-full rounded-2xl bg-slate-100 overflow-hidden relative">
                    {prop.images && prop.images[0] ? (
                      <img
                        src={prop.images[0].imageUrl}
                        alt={prop.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
                        No Cover Photo
                      </div>
                    )}
                    <div className="absolute top-3 left-3">{renderStatusBadge(prop.status)}</div>
                  </div>

                  {prop.images && prop.images.length > 1 && (
                    <div className="grid grid-cols-4 gap-2">
                      {prop.images.slice(1, 5).map((img) => (
                        <div
                          key={img.id}
                          className="aspect-square rounded-xl overflow-hidden bg-slate-100 border border-slate-200"
                        >
                          <img
                            src={img.imageUrl}
                            alt={prop.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Details (5 cols) */}
                <div className="lg:col-span-5 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-velvet-800 bg-velvet-50 px-2.5 py-0.5 rounded-full">
                      {prop.propertyType}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      Submitted {new Date(prop.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">{prop.title}</h3>
                    <p className="text-xs text-slate-600 flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>
                        {prop.address}, {prop.city}, {prop.state}, {prop.country}
                      </span>
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {prop.description}
                  </p>

                  {/* Capacity & Price */}
                  <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-slate-100 text-xs text-slate-700">
                    <span className="flex items-center gap-1 font-semibold">
                      <Bed className="w-3.5 h-3.5 text-slate-400" />
                      {prop.bedrooms} beds
                    </span>
                    <span className="flex items-center gap-1 font-semibold">
                      <Bath className="w-3.5 h-3.5 text-slate-400" />
                      {prop.bathrooms} baths
                    </span>
                    <span className="flex items-center gap-1 font-semibold">
                      <Users className="w-3.5 h-3.5 text-slate-400" />
                      {prop.maxGuests} guests
                    </span>
                  </div>

                  <div className="flex items-baseline gap-3 pt-1">
                    <span className="text-base font-black text-slate-900">
                      INR {Number(prop.pricePerNight).toLocaleString('en-IN')}{' '}
                      <span className="text-xs font-normal text-slate-500">/ night</span>
                    </span>
                    <span className="text-[11px] text-slate-500">
                      (Cleaning fee: INR {Number(prop.cleaningFee || 0).toLocaleString('en-IN')})
                    </span>
                  </div>

                  {prop.amenities && prop.amenities.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {prop.amenities.map((pa) => (
                        <span
                          key={pa.amenityId}
                          className="text-[10px] font-medium bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full"
                        >
                          {pa.amenity?.name}
                        </span>
                      ))}
                    </div>
                  )}

                  {prop.rejectionReason && (
                    <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800">
                      <span className="font-bold">Admin Note: </span>
                      {prop.rejectionReason}
                    </div>
                  )}
                </div>

                {/* Host Info & Admin Actions (3 cols) */}
                <div className="lg:col-span-3 flex flex-col justify-between h-full gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Submitted By Host
                    </span>
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-velvet-800 text-white font-bold flex items-center justify-center text-xs overflow-hidden shrink-0">
                        {prop.host?.avatarUrl ? (
                          <img
                            src={prop.host.avatarUrl}
                            alt={prop.host.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span>{(prop.host?.name || 'H').slice(0, 2).toUpperCase()}</span>
                        )}
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-xs font-bold text-slate-900 truncate">
                          {prop.host?.name}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate flex items-center gap-1">
                          <Mail className="w-3 h-3 shrink-0" />
                          {prop.host?.email}
                        </p>
                      </div>
                    </div>
                    {prop.host?.phoneNumber && (
                      <p className="text-[11px] text-slate-600 flex items-center gap-1.5 pt-1">
                        <Phone className="w-3 h-3 text-slate-400" />
                        {prop.host.phoneNumber}
                      </p>
                    )}
                  </div>

                  {/* Admin Decision Buttons */}
                  <div className="space-y-2 pt-3 border-t border-slate-200/80">
                    {prop.status !== 'approved' && (
                      <button
                        onClick={() => onApproveProperty(prop.id)}
                        disabled={actionLoadingId === prop.id}
                        className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-sm transition cursor-pointer disabled:opacity-50"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          {actionLoadingId === prop.id ? 'Processing...' : 'Approve & Publish'}
                        </span>
                      </button>
                    )}

                    {prop.status !== 'rejected' && (
                      <button
                        onClick={() => onOpenRejectModal(prop, 'rejected')}
                        disabled={actionLoadingId === prop.id}
                        className="w-full flex items-center justify-center gap-1.5 px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold rounded-xl transition cursor-pointer disabled:opacity-50"
                      >
                        <XCircle className="w-4 h-4" />
                        <span>Reject Listing</span>
                      </button>
                    )}

                    {prop.status === 'approved' && (
                      <button
                        onClick={() => onOpenRejectModal(prop, 'suspended')}
                        disabled={actionLoadingId === prop.id}
                        className="w-full flex items-center justify-center gap-1.5 px-4 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold rounded-xl transition cursor-pointer disabled:opacity-50"
                      >
                        <AlertCircle className="w-4 h-4" />
                        <span>Suspend Listing</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
