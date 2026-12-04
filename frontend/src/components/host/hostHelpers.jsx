import React from 'react'
import {
  Home,
  Hotel,
  Building,
  Palmtree,
  Castle,
  Warehouse,
  Sparkles,
  CheckCircle2,
  Clock,
  XCircle,
  AlertCircle,
} from 'lucide-react'

export const PROPERTY_CATEGORIES = [
  { label: 'Villa', icon: Home },
  { label: 'Hotel', icon: Hotel },
  { label: 'Apartment', icon: Building },
  { label: 'Resort', icon: Palmtree },
  { label: 'Mansion', icon: Castle },
  { label: 'Cabin', icon: Warehouse },
  { label: 'Penthouse', icon: Sparkles },
]

export const renderStatusBadge = (status) => {
  switch (status) {
    case 'approved':
      return (
        <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-emerald-200">
          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
          Approved
        </span>
      )
    case 'rejected':
      return (
        <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-800 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-rose-200">
          <XCircle className="w-3 h-3 text-rose-600" />
          Rejected
        </span>
      )
    case 'suspended':
      return (
        <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-slate-300">
          <AlertCircle className="w-3 h-3 text-slate-600" />
          Suspended
        </span>
      )
    default:
      return (
        <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-amber-200">
          <Clock className="w-3 h-3 text-amber-600" />
          Pending
        </span>
      )
  }
}

export const renderBookingStatusBadge = (status, startDate, endDate) => {
  const now = new Date()
  const start = new Date(startDate)
  const end = new Date(endDate)

  let computedStatus = status
  if (status !== 'cancelled') {
    if (start > now) computedStatus = 'upcoming'
    else if (end < now) computedStatus = 'completed'
    else computedStatus = 'confirmed'
  }

  switch (computedStatus) {
    case 'upcoming':
      return (
        <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-800 text-[11px] font-bold px-2.5 py-1 rounded-full border border-blue-200">
          <Clock className="w-3 h-3 text-blue-600" />
          Upcoming
        </span>
      )
    case 'completed':
      return (
        <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 text-[11px] font-bold px-2.5 py-1 rounded-full border border-slate-300">
          <CheckCircle2 className="w-3 h-3 text-slate-600" />
          Completed
        </span>
      )
    case 'cancelled':
      return (
        <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-800 text-[11px] font-bold px-2.5 py-1 rounded-full border border-rose-200">
          <XCircle className="w-3 h-3 text-rose-600" />
          Cancelled
        </span>
      )
    default:
      return (
        <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 text-[11px] font-bold px-2.5 py-1 rounded-full border border-emerald-200">
          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
          Confirmed
        </span>
      )
  }
}

export const getCurrentFormattedDate = () => {
  const now = new Date()
  return now.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })
}
