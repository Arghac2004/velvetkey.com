import React from 'react'

export default function GuestLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <div className="flex-1 flex flex-col">{children}</div>
      <footer className="py-5 bg-white border-t border-slate-200/80 text-center text-xs text-slate-500">
        <p>© 2026 VelvetKey.com — 7521Luxury Stays & Boutique Hotels. All rights reserved.</p>
      </footer>
    </div>
  )
}
