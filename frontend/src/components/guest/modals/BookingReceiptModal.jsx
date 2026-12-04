'use client'

import React from 'react'
import { X, CheckCircle2, Printer, ArrowRight, MapPin } from 'lucide-react'

export default function BookingReceiptModal({
  booking,
  onClose,
  onGoToTrips,
}) {
  if (!booking) return null

  const prop = booking.property
  const start = new Date(booking.startDate)
  const end = new Date(booking.endDate)
  const nights = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)))
  const nightlyRate = Number(prop?.pricePerNight || 0)
  const cleaningFee = Number(prop?.cleaningFee || 0)
  const total = Number(booking.totalPrice || 0)

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Booking Receipt &amp; Invoice
              </h3>
              <p className="text-[11px] text-slate-400">
                Invoice #{booking.id?.slice(0, 8).toUpperCase()}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-xs">
          {/* Status Banner */}
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block">
                Payment Status
              </span>
              <span className="text-sm font-black text-emerald-900">
                CONFIRMED &amp; PAID
              </span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-emerald-700 block">Transaction ID</span>
              <span className="text-xs font-bold text-emerald-900">
                {booking.transactionId || `VK-${booking.id?.slice(0, 8).toUpperCase()}`}
              </span>
            </div>
          </div>

          {/* Property Details */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5">
            <p className="text-sm font-extrabold text-slate-900">{prop?.title}</p>
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>
                {prop?.address ? `${prop.address}, ` : ''}
                {prop?.city}, {prop?.country}
              </span>
            </p>
          </div>

          {/* Dates & Payment Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-white rounded-2xl border border-slate-200">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">
                Check-in
              </span>
              <span className="font-bold text-slate-900">
                {start.toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </span>
            </div>
            <div className="p-3 bg-white rounded-2xl border border-slate-200">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">
                Check-out
              </span>
              <span className="font-bold text-slate-900">
                {end.toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </span>
            </div>
            <div className="p-3 bg-white rounded-2xl border border-slate-200">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">
                Guests &amp; Duration
              </span>
              <span className="font-bold text-slate-900">
                {booking.guestsCount || 1} Guests • {nights}{' '}
                {nights === 1 ? 'Night' : 'Nights'}
              </span>
            </div>
            <div className="p-3 bg-white rounded-2xl border border-slate-200">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">
                Payment Method
              </span>
              <span className="font-bold text-slate-900">
                {booking.paymentMethod || 'UPI'}
              </span>
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            {nightlyRate > 0 && (
              <div className="flex justify-between text-slate-600">
                <span>
                  Stay ({nights} {nights === 1 ? 'night' : 'nights'} x INR{' '}
                  {nightlyRate.toLocaleString('en-IN')})
                </span>
                <span className="font-semibold">
                  INR {(nightlyRate * nights).toLocaleString('en-IN')}
                </span>
              </div>
            )}
            {cleaningFee > 0 && (
              <div className="flex justify-between text-slate-600">
                <span>Cleaning fee</span>
                <span className="font-semibold">
                  INR {cleaningFee.toLocaleString('en-IN')}
                </span>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t border-slate-200 text-sm font-black text-slate-900">
              <span>Total Amount Paid</span>
              <span className="text-velvet-900">
                INR {total.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-full transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Receipt</span>
            </button>

            {onGoToTrips ? (
              <button
                type="button"
                onClick={onGoToTrips}
                className="inline-flex items-center gap-1.5 px-5 py-2 bg-velvet-800 hover:bg-velvet-900 text-white text-xs font-bold rounded-full shadow-sm transition cursor-pointer"
              >
                <span>Go to My Trips</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 bg-slate-900 text-white text-xs font-bold rounded-full cursor-pointer"
              >
                Close
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
