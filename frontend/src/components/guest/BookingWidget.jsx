'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Star, ShieldCheck, AlertCircle, CalendarClock } from 'lucide-react'
import DateInputField from './DateInputField'
import CheckoutModal from './modals/CheckoutModal'
import BookingReceiptModal from './modals/BookingReceiptModal'

export default function BookingWidget({ property, user }) {
  const router = useRouter()

  const todayStr = new Date().toISOString().split('T')[0]
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [guests, setGuests] = useState(1)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [confirmedBooking, setConfirmedBooking] = useState(null)

  const existingBookings = property.bookings || []

  const calculateNights = () => {
    if (!startDate || !endDate) return 0
    const s = new Date(startDate)
    const e = new Date(endDate)
    const diff = Math.ceil((e - s) / (1000 * 60 * 60 * 24))
    return diff > 0 ? diff : 0
  }

  const hasDateConflict = () => {
    if (!startDate || !endDate) return false
    const s = new Date(startDate)
    const e = new Date(endDate)
    return existingBookings.some((b) => {
      const bs = new Date(b.startDate)
      const be = new Date(b.endDate)
      return s < be && e > bs
    })
  }

  const nights = calculateNights()
  const conflict = hasDateConflict()
  const nightlyRate = Number(property.pricePerNight || 0)
  const cleaningFee = Number(property.cleaningFee || 0)
  const subtotal = nights * nightlyRate
  const total = nights > 0 ? subtotal + cleaningFee : 0

  const handleOpenCheckout = (e) => {
    e.preventDefault()
    setError('')

    if (!user) {
      router.push(`/sign-in?redirect_url=/properties/${property.id}`)
      return
    }

    if (!startDate || !endDate || nights <= 0) {
      setError('Please enter valid check-in and check-out dates.')
      return
    }

    if (conflict) {
      setError('Selected dates overlap with an existing reservation. Please choose other dates.')
      return
    }

    setIsCheckoutOpen(true)
  }

  const handleConfirmPayment = async (paymentMethod) => {
    setError('')
    setSubmitting(true)
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propertyId: property.id,
          startDate,
          endDate,
          guests,
          paymentMethod,
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to complete reservation.')
      }

      setIsCheckoutOpen(false)
      setConfirmedBooking(data.booking)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <div className="sticky top-24 bg-white rounded-3xl border border-slate-200 shadow-xl p-6 space-y-5">
        <div className="flex items-baseline justify-between">
          <div>
            <span className="text-2xl font-black text-slate-900">
              INR {nightlyRate.toLocaleString('en-IN')}
            </span>
            <span className="text-xs text-slate-500"> / night</span>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-slate-800">
            <Star
              className={`w-3.5 h-3.5 ${
                property.averageRating
                  ? 'fill-amber-400 text-amber-400'
                  : 'text-slate-300'
              }`}
            />
            <span>
              {property.averageRating
                ? `${property.averageRating} (${property.totalReviews})`
                : 'New'}
            </span>
          </div>
        </div>

        {/* Already Booked Dates Notice */}
        {existingBookings.length > 0 && (
          <div className="p-3 bg-amber-50/80 border border-amber-200/80 rounded-2xl space-y-1">
            <p className="text-[11px] font-bold text-amber-900 flex items-center gap-1.5">
              <CalendarClock className="w-3.5 h-3.5 text-amber-700 shrink-0" />
              <span>Unavailable Booked Dates</span>
            </p>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {existingBookings.slice(0, 4).map((b, i) => (
                <span
                  key={i}
                  className="text-[10px] font-semibold bg-white text-amber-900 px-2 py-0.5 rounded-full border border-amber-200"
                >
                  {new Date(b.startDate).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                  })}{' '}
                  -{' '}
                  {new Date(b.endDate).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                  })}
                </span>
              ))}
            </div>
          </div>
        )}

        {(error || conflict) && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>
              {error ||
                'Selected dates overlap with an existing booking. Please pick different dates.'}
            </span>
          </div>
        )}

        <form onSubmit={handleOpenCheckout} className="space-y-4">
          <div className="border border-slate-300 rounded-2xl overflow-hidden">
            <div className="grid grid-cols-2 border-b border-slate-300">
              <div className="p-3 border-r border-slate-300">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Check-in
                </label>
                <div className="mt-1">
                  <DateInputField
                    value={startDate}
                    min={todayStr}
                    onChange={setStartDate}
                    placeholder="DD-MM-YYYY"
                  />
                </div>
              </div>
              <div className="p-3">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Check-out
                </label>
                <div className="mt-1">
                  <DateInputField
                    value={endDate}
                    min={startDate || todayStr}
                    onChange={setEndDate}
                    placeholder="DD-MM-YYYY"
                  />
                </div>
              </div>
            </div>

            <div className="p-3">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Guests (Max {property.maxGuests})
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(parseInt(e.target.value))}
                className="w-full text-xs font-semibold text-slate-900 mt-1 focus:outline-none bg-transparent"
              >
                {Array.from({ length: property.maxGuests || 1 }, (_, i) => i + 1).map(
                  (num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'guest' : 'guests'}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting || conflict}
            className="w-full py-3.5 bg-velvet-800 hover:bg-velvet-900 text-white text-sm font-bold rounded-2xl shadow-md transition cursor-pointer disabled:opacity-50"
          >
            {user ? 'Proceed to Checkout' : 'Sign in to Reserve'}
          </button>
        </form>

        {nights > 0 && (
          <div className="space-y-2.5 pt-3 border-t border-slate-100 text-xs text-slate-700">
            <div className="flex justify-between">
              <span>
                INR {nightlyRate.toLocaleString('en-IN')} x {nights}{' '}
                {nights === 1 ? 'night' : 'nights'}
              </span>
              <span className="font-semibold">
                INR {subtotal.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Cleaning fee</span>
              <span className="font-semibold">
                INR {cleaningFee.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex justify-between pt-2.5 border-t border-slate-200 text-sm font-black text-slate-900">
              <span>Total</span>
              <span>INR {total.toLocaleString('en-IN')}</span>
            </div>
          </div>
        )}

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-1">
          <ShieldCheck className="w-3.5 h-3.5 text-velvet-800" />
          <span>Instant confirmation &amp; receipt on VelvetKey</span>
        </div>
      </div>

      {/* Secure Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        property={property}
        startDate={startDate}
        endDate={endDate}
        nights={nights}
        guests={guests}
        subtotal={subtotal}
        cleaningFee={cleaningFee}
        total={total}
        onConfirmPayment={handleConfirmPayment}
        submitting={submitting}
        error={error}
      />

      {/* Official Booking Receipt Modal */}
      <BookingReceiptModal
        booking={confirmedBooking}
        onClose={() => setConfirmedBooking(null)}
        onGoToTrips={() => {
          setConfirmedBooking(null)
          router.push('/trips')
        }}
      />
    </>
  )
}
