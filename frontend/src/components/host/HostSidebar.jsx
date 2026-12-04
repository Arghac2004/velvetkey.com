'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  LayoutDashboard,
  Building2,
  PlusCircle,
  Calendar,
  DollarSign,
  User,
  LogOut,
  X,
} from 'lucide-react'

export default function HostSidebar({
  activeTab,
  onTabChange,
  user,
  propertiesCount = 0,
  bookingsCount = 0,
  onOpenFullAvatar,
  logout,
  mobileOpen = false,
  onCloseMobile,
}) {
  const handleNavClick = (tab) => {
    onTabChange(tab)
    if (onCloseMobile) onCloseMobile()
  }

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full bg-white">
      <div>
        {/* Logo Section */}
        <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center justify-between">
          <Link href="/" className="inline-block">
            <Image
              src="/velvetkey-logo.png"
              alt="VelvetKey"
              width={150}
              height={45}
              className="h-9 w-auto object-contain"
              priority
            />
          </Link>
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="lg:hidden p-1.5 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Host Profile Badge */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center gap-3">
          <div className="relative group">
            <div
              onClick={() => {
                if (onOpenFullAvatar) onOpenFullAvatar()
                if (onCloseMobile) onCloseMobile()
              }}
              className="w-12 h-12 rounded-full bg-velvet-800 text-white font-bold flex items-center justify-center text-sm shadow-sm overflow-hidden shrink-0 cursor-pointer hover:ring-2 hover:ring-velvet-800 transition"
              title="Click to view full picture"
            >
              {user?.avatar || user?.avatarUrl ? (
                <img
                  src={user.avatar || user.avatarUrl}
                  alt={user.name || 'Host'}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span>{(user?.name || 'H').slice(0, 2).toUpperCase()}</span>
              )}
            </div>
          </div>
          <div className="overflow-hidden">
            <h4 className="text-sm font-bold text-slate-900 truncate">
              {user?.name || 'Host Account'}
            </h4>
            <span className="text-[11px] font-semibold text-velvet-800 bg-velvet-50 px-2 py-0.5 rounded-full inline-block mt-0.5 capitalize">
              {user?.role || 'Host'}
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="p-4 space-y-1">
          <button
            onClick={() => handleNavClick('overview')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-velvet-800 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => handleNavClick('my-properties')}
            className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              activeTab === 'my-properties'
                ? 'bg-velvet-800 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <Building2 className="w-4 h-4 shrink-0" />
              <span>My Properties</span>
            </div>
            <span
              className={`text-[10px] px-2 py-0.5 rounded-full ${
                activeTab === 'my-properties'
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-200/80 text-slate-700'
              }`}
            >
              {propertiesCount}
            </span>
          </button>

          <button
            onClick={() => handleNavClick('add-property')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              activeTab === 'add-property'
                ? 'bg-velvet-800 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <PlusCircle className="w-4 h-4 shrink-0" />
            <span>Add Property</span>
          </button>

          <button
            onClick={() => handleNavClick('bookings')}
            className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              activeTab === 'bookings'
                ? 'bg-velvet-800 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Reservations</span>
            </div>
            <span
              className={`text-[10px] px-2 py-0.5 rounded-full ${
                activeTab === 'bookings'
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-200/80 text-slate-700'
              }`}
            >
              {bookingsCount}
            </span>
          </button>

          <button
            onClick={() => handleNavClick('earnings')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              activeTab === 'earnings'
                ? 'bg-velvet-800 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <DollarSign className="w-4 h-4 shrink-0" />
            <span>Earnings</span>
          </button>

          <button
            onClick={() => handleNavClick('profile')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              activeTab === 'profile'
                ? 'bg-velvet-800 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <User className="w-4 h-4 shrink-0" />
            <span>Profile</span>
          </button>
        </nav>
      </div>

      {/* Footer Actions */}
      <div className="p-4 border-t border-slate-100 space-y-2">
        <Link
          href="/"
          className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-600 hover:text-velvet-800 hover:bg-slate-50 rounded-lg transition"
        >
          Switch to Guest View
        </Link>
        <button
          onClick={() => logout && logout()}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl transition cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-slate-200 flex-col justify-between shrink-0 fixed inset-y-0 left-0 z-40">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 lg:hidden flex"
          onClick={onCloseMobile}
        >
          <aside
            className="w-72 max-w-[82vw] bg-white h-full shadow-2xl border-r border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Mobile Native-Style Bottom Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-slate-200 z-40 px-2 py-1.5 flex items-center justify-around shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">
        <button
          type="button"
          onClick={() => onTabChange('overview')}
          className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-bold transition cursor-pointer ${
            activeTab === 'overview' ? 'text-velvet-800' : 'text-slate-500'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span>Home</span>
        </button>

        <button
          type="button"
          onClick={() => onTabChange('my-properties')}
          className={`relative flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-bold transition cursor-pointer ${
            activeTab === 'my-properties' ? 'text-velvet-800' : 'text-slate-500'
          }`}
        >
          <Building2 className="w-5 h-5" />
          <span>Listings</span>
        </button>

        <button
          type="button"
          onClick={() => onTabChange('add-property')}
          className="flex flex-col items-center justify-center -mt-4 bg-velvet-800 text-white w-12 h-12 rounded-full shadow-lg border-4 border-white cursor-pointer"
          title="Add Property"
        >
          <PlusCircle className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => onTabChange('bookings')}
          className={`relative flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-bold transition cursor-pointer ${
            activeTab === 'bookings' ? 'text-velvet-800' : 'text-slate-500'
          }`}
        >
          <Calendar className="w-5 h-5" />
          <span>Bookings</span>
          {bookingsCount > 0 && (
            <span className="absolute top-0.5 right-2 w-2 h-2 rounded-full bg-velvet-800" />
          )}
        </button>

        <button
          type="button"
          onClick={() => onTabChange('profile')}
          className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-bold transition cursor-pointer ${
            activeTab === 'profile' ? 'text-velvet-800' : 'text-slate-500'
          }`}
        >
          <User className="w-5 h-5" />
          <span>Profile</span>
        </button>
      </nav>
    </>
  )
}
