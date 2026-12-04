'use client'

import React from 'react'
import { X, Star } from 'lucide-react'

export default function ViewReviewModal({
  reviewBooking,
  onClose,
}) {
  if (!reviewBooking) return null

  return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-xl border border-slate-200">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Guest Review</h3>
              <button
                onClick={() => onClose()}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 text-xs">
              {reviewBooking.review ? (
                <div className="space-y-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">{reviewBooking.guest?.name || 'Guest'}</span>
                    <div className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-4 h-4 fill-amber-500" />
                      <span>{reviewBooking.review.rating} / 5</span>
                    </div>
                  </div>
                  <p className="text-slate-600 leading-relaxed italic">
                    "{reviewBooking.review.comment}"
                  </p>
                  <div className="text-[10px] text-slate-400 pt-2 border-t border-slate-200">
                    Reviewed on {new Date(reviewBooking.review.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ) : (
                <div className="py-8 text-center text-slate-400">
                  <Star className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                  <p className="font-medium text-slate-600">No review submitted yet.</p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    When the guest checks out and leaves feedback, their rating and comment will appear here.
                  </p>
                </div>
              )}
            </div>

            <div className="flex justify-end pt-4 mt-3 border-t border-slate-100">
              <button
                onClick={() => onClose()}
                className="px-5 py-2 text-xs font-bold bg-slate-900 text-white rounded-full hover:bg-slate-800 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
  )
}
