'use client'

import React from 'react'

export default function EarningsTab({ earnings = {} }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Earnings & Payouts</h1>
        <p className="text-xs text-slate-500 mt-1">
          Track your revenue generated from confirmed guest reservations.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
          <span className="text-xs font-semibold text-slate-500">Total Net Revenue</span>
          <div className="text-3xl font-black text-slate-900 mt-2">
            INR {Number(earnings.totalEarnings || 0).toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Calculated from confirmed bookings</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
          <span className="text-xs font-semibold text-slate-500">Completed Reservations</span>
          <div className="text-3xl font-black text-slate-900 mt-2">{earnings.totalBookings || 0}</div>
          <p className="text-[11px] text-slate-400 mt-1">Total guest check-outs</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
          <span className="text-xs font-semibold text-slate-500">Active Listings</span>
          <div className="text-3xl font-black text-slate-900 mt-2">{earnings.totalProperties || 0}</div>
          <p className="text-[11px] text-slate-400 mt-1">Properties in your portfolio</p>
        </div>
      </div>
    </div>
  )
}
