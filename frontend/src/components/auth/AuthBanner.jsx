'use client'

import React from 'react'
import Link from 'next/link'
import { Sparkles, ArrowRight, UserCheck } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

export default function AuthBanner() {
  const { user } = useAuth()

  if (!user) {
    return (
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-md mx-auto">
        <Link
          href="/sign-up"
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-velvet-900 to-velvet-800 hover:from-velvet-950 hover:to-velvet-900 text-white font-semibold rounded-2xl shadow-lg shadow-velvet-800/25 transition active:scale-[0.99]"
        >
          <span>Create Account (Sign Up)</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/sign-in"
          className="w-full sm:w-auto flex items-center justify-center px-6 py-3.5 bg-white border border-slate-200 hover:border-slate-300 text-slate-800 font-semibold rounded-2xl shadow-sm hover:bg-slate-50 transition"
        >
          Sign In
        </Link>
      </div>
    )
  }

  return (
    <div className="w-full max-w-lg mx-auto p-6 bg-white rounded-3xl border border-slate-200/80 shadow-lg text-left">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-2xl bg-velvet-50 flex items-center justify-center text-velvet-800">
          <UserCheck className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-900">Welcome, {user.name}!</h3>
          <p className="text-xs text-slate-500">{user.email}</p>
        </div>
      </div>
      <p className="text-sm text-slate-600 mb-4">
        You are signed in to VelvetKey. You can explore luxury rentals, manage your wishlist, or list your property.
      </p>
      <div className="flex flex-wrap gap-2.5">
        <Link
          href="/host/dashboard"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-velvet-800 hover:bg-velvet-900 text-white text-xs font-semibold rounded-xl transition"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
          <span>Go to Host Dashboard</span>
        </Link>
      </div>
    </div>
  )
}
