'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  LayoutDashboard,
  ShieldCheck,
  Users,
  LogOut,
  Building2,
} from 'lucide-react'

export default function AdminSidebar({
  activeTab,
  onTabChange,
  user,
  pendingCount = 0,
  totalUsers = 0,
  logout,
}) {
  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col justify-between shrink-0 fixed inset-y-0 left-0 z-40">
      <div>
        {/* Logo Section */}
        <div className="p-6 border-b border-slate-100">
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
        </div>

        {/* Admin Identity Badge */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-slate-900 text-white font-bold flex items-center justify-center text-sm shadow-sm shrink-0">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
          </div>
          <div className="overflow-hidden">
            <h4 className="text-sm font-bold text-slate-900 truncate">
              {user?.name || 'Super Admin'}
            </h4>
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full inline-block mt-0.5">
              Admin Portal
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="p-4 space-y-1">
          <button
            onClick={() => onTabChange('overview')}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-velvet-800 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            <span>Overview</span>
          </button>

          <button
            onClick={() => onTabChange('approvals')}
            className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              activeTab === 'approvals'
                ? 'bg-velvet-800 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <Building2 className="w-4 h-4 shrink-0" />
              <span>Property Approvals</span>
            </div>
            {pendingCount > 0 && (
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  activeTab === 'approvals'
                    ? 'bg-white text-velvet-900'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {pendingCount}
              </span>
            )}
          </button>

          <button
            onClick={() => onTabChange('users')}
            className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              activeTab === 'users'
                ? 'bg-velvet-800 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <Users className="w-4 h-4 shrink-0" />
              <span>Users & Hosts</span>
            </div>
            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                activeTab === 'users'
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-200/80 text-slate-700'
              }`}
            >
              {totalUsers}
            </span>
          </button>
        </nav>
      </div>

      {/* Footer Actions */}
      <div className="p-4 border-t border-slate-100 space-y-2">
        <Link
          href="/"
          className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-600 hover:text-velvet-800 hover:bg-slate-50 rounded-lg transition"
        >
          Back to Public Site
        </Link>
        <button
          onClick={() => logout && logout()}
          className="w-full flex items-center gap-3 px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl transition cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}
