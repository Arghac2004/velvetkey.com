'use client'

import React from 'react'
import { X, AlertCircle } from 'lucide-react'

export default function RejectPropertyModal({
  target,
  reason,
  setReason,
  onClose,
  onConfirm,
  loading = false,
}) {
  if (!target) return null

  const isSuspend = target.nextStatus === 'suspended'

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <AlertCircle className={`w-5 h-5 ${isSuspend ? 'text-amber-600' : 'text-rose-600'}`} />
            <h3 className="text-base font-bold text-slate-900">
              {isSuspend ? 'Suspend Property Listing' : 'Reject Property Listing'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={onConfirm} className="mt-4 space-y-4">
          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 text-xs">
            <p className="font-bold text-slate-900">{target.property.title}</p>
            <p className="text-slate-500 mt-0.5">
              Host: {target.property.host?.name} ({target.property.host?.email})
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {isSuspend ? 'Suspension Reason' : 'Rejection Reason (visible to host)'}
            </label>
            <textarea
              rows={3}
              required
              placeholder={
                isSuspend
                  ? 'e.g. Temporary suspension pending guest safety verification...'
                  : 'e.g. Please upload clearer interior photos and verify the street address...'
              }
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-velvet-800"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-full cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className={`px-5 py-2 text-xs font-bold text-white rounded-full shadow-sm cursor-pointer disabled:opacity-50 ${
                isSuspend ? 'bg-amber-600 hover:bg-amber-700' : 'bg-rose-600 hover:bg-rose-700'
              }`}
            >
              {loading
                ? 'Saving...'
                : isSuspend
                ? 'Confirm Suspend'
                : 'Confirm Reject'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
