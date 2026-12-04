'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { MapPin, Calendar, Star, XCircle, CheckCircle2, FileText } from 'lucide-react'
import { renderBookingStatusBadge } from '@/components/host/hostHelpers'

export default function TripCard({
  booking,
  onCancelBooking,
  onSubmitReview,
  onViewReceipt,
  cancellingId = null,
}) {
  const [showReviewBox, setShowReviewBox] = useState(false)
  const [rating, setRating] = useState(booking.userReview?.rating || 5)
  const [comment, setComment] = useState(booking.userReview?.comment || '')
  const [reviewSaving, setReviewSaving] = useState(false)

  const prop = booking.property
  const start = new Date(booking.startDate)
  const end = new Date(booking.endDate)
  const nights = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)))
  const isCancelled = booking.status === 'cancelled'
  const canCancel = !isCancelled && start > new Date()

  const handleReviewForm = async (e) => {
    e.preventDefault()
    if (!comment.trim()) return
    setReviewSaving(true)
    await onSubmitReview(prop.id, rating, comment)
    setReviewSaving(false)
    setShowReviewBox(false)
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row gap-5 justify-between">
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href={`/properties/${prop?.id}`}
            className="w-full sm:w-44 h-36 rounded-2xl bg-slate-100 overflow-hidden shrink-0"
          >
            {prop?.images?.[0]?.imageUrl ? (
              <img
                src={prop.images[0].imageUrl}
                alt={prop.title}
                className="w-full h-full object-cover hover:scale-105 transition duration-300"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
                No Photo
              </div>
            )}
          </Link>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              {renderBookingStatusBadge(booking.status, booking.startDate, booking.endDate)}
              <span className="text-[11px] text-slate-400">
                Booking #{booking.id.slice(0, 8)}
              </span>
            </div>

            <Link
              href={`/properties/${prop?.id}`}
              className="block text-base font-extrabold text-slate-900 hover:text-velvet-800 transition"
            >
              {prop?.title}
            </Link>

            <p className="text-xs text-slate-500 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>
                {prop?.city}, {prop?.country}
              </span>
            </p>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-700 pt-1">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Calendar className="w-3.5 h-3.5 text-velvet-800" />
                {start.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} -{' '}
                {end.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
              <span className="text-slate-400">({nights} {nights === 1 ? 'night' : 'nights'})</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:items-end justify-between gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
          <div className="sm:text-right">
            <span className="text-[11px] text-slate-400 block">Total Paid</span>
            <span className="text-lg font-black text-slate-900">
              INR {Number(booking.totalPrice || 0).toLocaleString('en-IN')}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!isCancelled && onViewReceipt && (
              <button
                type="button"
                onClick={() => onViewReceipt(booking)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Receipt</span>
              </button>
            )}

            {!isCancelled && (
              <button
                type="button"
                onClick={() => setShowReviewBox(!showReviewBox)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-velvet-50 hover:bg-velvet-100 text-velvet-900 text-xs font-bold rounded-xl transition cursor-pointer"
              >
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                <span>{booking.userReview ? 'Edit Review' : 'Write Review'}</span>
              </button>
            )}

            {canCancel && (
              <button
                type="button"
                onClick={() => onCancelBooking(booking.id)}
                disabled={cancellingId === booking.id}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold rounded-xl transition cursor-pointer disabled:opacity-50"
              >
                <XCircle className="w-3.5 h-3.5" />
                <span>{cancellingId === booking.id ? 'Cancelling...' : 'Cancel Trip'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {booking.userReview && !showReviewBox && (
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-600">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>
            Your Review ({booking.userReview.rating}/5): &ldquo;{booking.userReview.comment}&rdquo;
          </span>
        </div>
      )}

      {showReviewBox && (
        <form
          onSubmit={handleReviewForm}
          className="mt-4 pt-4 border-t border-slate-100 space-y-3 bg-slate-50 p-4 rounded-2xl"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800">Rate your stay</span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setRating(num)}
                  className="p-1 cursor-pointer"
                >
                  <Star
                    className={`w-4 h-4 ${
                      num <= rating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <textarea
            rows={2}
            required
            placeholder="Share how your stay was..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-velvet-800"
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowReviewBox(false)}
              className="px-3.5 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-200 rounded-full cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={reviewSaving}
              className="px-4 py-1.5 text-xs font-bold bg-velvet-800 text-white rounded-full hover:bg-velvet-900 disabled:opacity-50 cursor-pointer"
            >
              {reviewSaving ? 'Saving...' : 'Submit Review'}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
