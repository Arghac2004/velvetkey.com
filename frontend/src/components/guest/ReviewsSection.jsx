'use client'

import React from 'react'
import { Star } from 'lucide-react'

export default function ReviewsSection({
  reviews = [],
  averageRating = null,
  totalReviews = 0,
}) {
  return (
    <div className="pt-8 border-t border-slate-200 space-y-6">
      <div className="flex items-center gap-2">
        <Star
          className={`w-5 h-5 ${
            averageRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
          }`}
        />
        <h3 className="text-lg font-extrabold text-slate-900">
          {averageRating
            ? `${averageRating} • ${totalReviews} ${totalReviews === 1 ? 'Review' : 'Reviews'}`
            : 'No reviews yet'}
        </h3>
      </div>

      {reviews.length === 0 ? (
        <p className="text-xs text-slate-500">
          Be the first guest to stay at this property and share your experience.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-velvet-800 text-white font-bold flex items-center justify-center text-xs overflow-hidden shrink-0">
                    {rev.user?.avatarUrl ? (
                      <img
                        src={rev.user.avatarUrl}
                        alt={rev.user.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span>{(rev.user?.name || 'G').slice(0, 2).toUpperCase()}</span>
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      {rev.user?.name || 'Verified Guest'}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {new Date(rev.createdAt).toLocaleDateString('en-IN', {
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span className="text-[11px] font-bold text-amber-900">{rev.rating}</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">{rev.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
