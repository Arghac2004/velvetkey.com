'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Calendar, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

import GuestNavbar from '@/components/guest/GuestNavbar'
import TripCard from '@/components/guest/TripCard'
import BookingReceiptModal from '@/components/guest/modals/BookingReceiptModal'

export default function GuestTripsPage() {
  const { user, isLoading: authLoading } = useAuth()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [cancellingId, setCancellingId] = useState(null)
  const [receiptBooking, setReceiptBooking] = useState(null)
  const [notice, setNotice] = useState({ type: '', text: '' })

  const showNotice = (type, text) => {
    setNotice({ type, text })
    setTimeout(() => setNotice({ type: '', text: '' }), 3500)
  }

  const fetchTrips = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/bookings/my-trips')
      const data = await res.json()
      if (data.success) {
        setBookings(data.bookings || [])
      }
    } catch (err) {
      console.error('Failed to load trips:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!authLoading && user) {
      fetchTrips()
    } else if (!authLoading) {
      setLoading(false)
    }
  }, [authLoading, user])

  const handleCancelBooking = async (bookingId) => {
    if (!confirm('Are you sure you want to cancel this reservation?')) return
    setCancellingId(bookingId)
    try {
      const res = await fetch(`/api/bookings/${bookingId}/cancel`, {
        method: 'PATCH',
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Could not cancel booking.')
      }
      showNotice('success', 'Reservation cancelled successfully.')
      await fetchTrips()
    } catch (err) {
      showNotice('error', err.message)
    } finally {
      setCancellingId(null)
    }
  }

  const handleSubmitReview = async (propertyId, rating, comment) => {
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ propertyId, rating, comment }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to submit review.')
      }
      showNotice('success', ' Your review has been published.')
      await fetchTrips()
    } catch (err) {
      showNotice('error', err.message)
    }
  }

  return (
    <div className="flex-1 flex flex-col">
      <GuestNavbar showSearch={false} />

      <main className="max-w-5xl w-full mx-auto px-4 sm:px-8 py-8 flex-1 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">My Trips</h1>
            <p className="text-xs text-slate-500 mt-1">
              View your upcoming stays, past bookings, and leave guest reviews
            </p>
          </div>
          <Link
            href="/"
            className="text-xs font-bold text-velvet-800 hover:underline"
          >
            Explore Stays
          </Link>
        </div>

        {notice.text && (
          <div
            className={`p-3.5 rounded-2xl border text-xs font-semibold flex items-center gap-2 ${
              notice.type === 'error'
                ? 'bg-rose-50 border-rose-200 text-rose-800'
                : 'bg-emerald-50 border-emerald-200 text-emerald-800'
            }`}
          >
            {notice.type === 'error' ? (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            )}
            <span>{notice.text}</span>
          </div>
        )}

        {!authLoading && !user ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-md mx-auto my-8 space-y-4">
            <Calendar className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-900">Sign in to view your trips</h3>
            <p className="text-xs text-slate-500">
              Access your confirmed reservations, check-in details, and past stays.
            </p>
            <Link
              href="/sign-in?redirect_url=/trips"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-velvet-800 text-white text-xs font-bold rounded-full"
            >
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : loading ? (
          <div className="py-20 text-center text-xs text-slate-500">Loading your trips...</div>
        ) : bookings.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-md mx-auto my-8 space-y-4">
            <Calendar className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-900">No trips booked yet</h3>
            <p className="text-xs text-slate-500">
              Time to dust off your bags and start planning your next luxury getaway.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-velvet-800 hover:bg-velvet-900 text-white text-xs font-bold rounded-full"
            >
              <span>Start Exploring</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {bookings.map((booking) => (
              <TripCard
                key={booking.id}
                booking={booking}
                onCancelBooking={handleCancelBooking}
                onSubmitReview={handleSubmitReview}
                onViewReceipt={setReceiptBooking}
                cancellingId={cancellingId}
              />
            ))}
          </div>
        )}
      </main>

      <BookingReceiptModal
        booking={receiptBooking}
        onClose={() => setReceiptBooking(null)}
      />
    </div>
  )
}
