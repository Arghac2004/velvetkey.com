'use client'

import React, { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { LogOut, Home, Heart, Calendar, ChevronDown, LayoutDashboard, ShieldCheck } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

export default function AuthNav() {
  const router = useRouter()
  const { user, logout, toggleHostMode } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleHostingClick = () => {
    if (toggleHostMode) toggleHostMode()
    router.push('/host/dashboard')
  }

  if (!user) {
    return (
      <div className="flex items-center gap-3">
        <Link
          href="/sign-in?redirect_url=/host/dashboard"
          className="text-sm font-semibold text-slate-700 hover:text-slate-900 px-3 py-2 rounded-full hover:bg-slate-100 transition hidden sm:inline-block"
        >
          Become a host
        </Link>
        <Link
          href="/sign-in"
          className="text-sm font-semibold text-slate-700 hover:text-slate-900 px-4 py-2 rounded-full border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition"
        >
          Sign in
        </Link>
        <Link
          href="/sign-up"
          className="text-sm font-semibold text-white bg-velvet-800 hover:bg-velvet-900 px-4 py-2 rounded-full shadow-sm hover:shadow transition"
        >
          Sign up
        </Link>
      </div>
    )
  }

  const initials = user.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'U'

  return (
    <div className="flex items-center gap-4 relative" ref={menuRef}>
      {user.role === 'admin' ? (
        <Link
          href="/admin/dashboard"
          className="text-sm font-semibold text-white bg-velvet-800 hover:bg-velvet-900 px-3.5 py-1.5 rounded-full shadow-sm transition hidden md:inline-flex items-center gap-1.5"
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Admin Panel</span>
        </Link>
      ) : (
        <button
          onClick={handleHostingClick}
          className="text-sm font-semibold text-slate-700 hover:text-slate-900 px-3.5 py-1.5 rounded-full border border-slate-200 hover:bg-slate-50 transition hidden md:inline-flex items-center gap-1.5 cursor-pointer"
        >
          <LayoutDashboard className="w-4 h-4 text-velvet-800" />
          <span>Host Dashboard</span>
        </button>
      )}

      {/* User Profile Button with Dropdown */}
      <div className="relative">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center gap-2 p-1.5 pl-3 border border-slate-200 hover:border-slate-300 rounded-full shadow-sm hover:shadow transition bg-white cursor-pointer"
        >
          <span className="text-xs font-semibold text-slate-800 max-w-[100px] truncate hidden sm:inline">
            {user.name.split(' ')[0]}
          </span>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-velvet-900 to-velvet-700 text-white flex items-center justify-center text-xs font-bold shadow-inner overflow-hidden shrink-0">
            {user.avatar || user.avatarUrl ? (
              <img
                src={user.avatar || user.avatarUrl}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <span>{initials}</span>
            )}
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400 mr-1" />
        </button>

        {menuOpen && (
          <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50">
            <div className="px-4 py-2 border-b border-slate-100">
              <p className="text-sm font-semibold text-slate-900 truncate">{user.name}</p>
              <p className="text-xs text-slate-500 truncate">{user.email}</p>
              <span className="inline-block mt-1 text-[10px] font-bold text-velvet-800 bg-velvet-50 px-2 py-0.5 rounded-full uppercase tracking-wider">
                {user.role === 'admin' ? 'Super Admin' : user.role === 'host' ? 'Host Account' : 'Guest Account'}
              </span>
            </div>

            <div className="py-1">
              {user.role === 'admin' ? (
                <Link
                  href="/admin/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-sm text-velvet-800 font-semibold hover:bg-velvet-50 transition"
                >
                  <ShieldCheck className="w-4 h-4 text-velvet-800" />
                  <span>Admin Dashboard</span>
                </Link>
              ) : (
                <Link
                  href="/host/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-sm text-velvet-800 font-semibold hover:bg-velvet-50 transition"
                >
                  <LayoutDashboard className="w-4 h-4 text-velvet-800" />
                  <span>Host Dashboard</span>
                </Link>
              )}
              <Link
                href="/trips"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition"
              >
                <Calendar className="w-4 h-4 text-slate-400" />
                <span>My Trips</span>
              </Link>
              <Link
                href="/wishlist"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition"
              >
                <Heart className="w-4 h-4 text-slate-400" />
                <span>Wishlists</span>
              </Link>
            </div>

            <div className="border-t border-slate-100 pt-1 mt-1">
              <button
                onClick={async () => {
                  setMenuOpen(false)
                  await logout()
                  router.push('/sign-in')
                }}
                className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 transition cursor-pointer"
              >
                <LogOut className="w-4 h-4 text-rose-500" />
                <span>Log out</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
