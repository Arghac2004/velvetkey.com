'use client'

import React from 'react'
import {
  Clock,
  CheckCircle2,
  Users,
  DollarSign,
  ChevronRight,
  Building2,
  MapPin,
} from 'lucide-react'

export default function AdminOverviewTab({
  stats = {},
  properties = [],
  loading = false,
  onTabChange,
  onApproveProperty,
  onOpenRejectModal,
  actionLoadingId = null,
}) {
  const pendingProperties = properties.filter((p) => p.status === 'pending')

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Admin Overview</h1>
        <p className="text-xs text-slate-500 mt-1">
          Platform-wide governance, pending property verifications, and user activity.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Pending Approvals</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">
            {stats.pendingProperties || 0}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Awaiting admin verification
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Approved Listings</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">
            {stats.approvedProperties || 0}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Out of {stats.totalProperties || 0} total properties
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Platform Users</span>
            <Users className="w-4 h-4 text-velvet-800" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">
            {stats.totalUsers || 0}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {stats.totalHosts || 0} hosts, {stats.totalGuests || 0} guests
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Platform Bookings</span>
            <DollarSign className="w-4 h-4 text-velvet-800" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">
            INR {Number(stats.totalRevenue || 0).toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Across {stats.totalBookings || 0} total reservations
          </div>
        </div>
      </div>

      {/* Quick Pending Verification Queue */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Pending Property Queue</h3>
            <p className="text-xs text-slate-500">
              Properties submitted by hosts waiting for approval to go live
            </p>
          </div>
          <button
            onClick={() => onTabChange('approvals')}
            className="text-xs font-bold text-velvet-800 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Open Full Queue</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-slate-400">
            Loading pending properties...
          </div>
        ) : pendingProperties.length === 0 ? (
          <div className="text-center py-10">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
            <p className="text-xs font-semibold text-slate-700">
              All caught up. No pending properties right now.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {pendingProperties.slice(0, 5).map((prop) => (
              <div
                key={prop.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-16 h-16 rounded-xl bg-slate-100 overflow-hidden shrink-0">
                    {prop.images && prop.images[0] ? (
                      <img
                        src={prop.images[0].imageUrl}
                        alt={prop.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400">
                        <Building2 className="w-5 h-5" />
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-900">{prop.title}</h4>
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-velvet-50 text-velvet-800">
                        {prop.propertyType}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span>
                        {prop.city}, {prop.state}, {prop.country}
                      </span>
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1">
                      Host: <span className="font-semibold text-slate-700">{prop.host?.name}</span> ({prop.host?.email}) —{' '}
                      <span className="font-bold text-slate-900">
                        INR {Number(prop.pricePerNight).toLocaleString('en-IN')} / night
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => onApproveProperty(prop.id)}
                    disabled={actionLoadingId === prop.id}
                    className="px-4 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition cursor-pointer disabled:opacity-50"
                  >
                    {actionLoadingId === prop.id ? 'Updating...' : 'Approve'}
                  </button>
                  <button
                    onClick={() => onOpenRejectModal(prop, 'rejected')}
                    disabled={actionLoadingId === prop.id}
                    className="px-4 py-2 text-xs font-bold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl transition cursor-pointer disabled:opacity-50"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
