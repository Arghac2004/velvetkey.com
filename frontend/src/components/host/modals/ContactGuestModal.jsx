'use client'

import React from 'react'
import { X, Phone, Mail, Copy, Check, ExternalLink } from 'lucide-react'

export default function ContactGuestModal({
  contactGuestBooking,
  onClose,
  copyToClipboard,
  copiedField = '',
}) {
  if (!contactGuestBooking) return null

  return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-xl border border-slate-200">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Contact Guest</h3>
              <button
                onClick={() => onClose()}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-velvet-800 text-white font-bold flex items-center justify-center text-sm shrink-0">
                  {(contactGuestBooking.guest?.name || 'G').slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{contactGuestBooking.guest?.name || 'Guest'}</h4>
                  <p className="text-[11px] text-slate-500">Booking #{contactGuestBooking.id?.slice(0, 8)}</p>
                </div>
              </div>

              {/* Email Option */}
              <div className="p-3 border border-slate-200 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-2.5 truncate mr-2">
                  <Mail className="w-4 h-4 text-velvet-800 shrink-0" />
                  <span className="truncate text-slate-700">{contactGuestBooking.guest?.email || 'guest@example.com'}</span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => copyToClipboard(contactGuestBooking.guest?.email || '', 'email')}
                    className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
                    title="Copy Email"
                  >
                    {copiedField === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  <a
                    href={`mailto:${contactGuestBooking.guest?.email}`}
                    className="p-1.5 text-velvet-800 hover:bg-velvet-50 rounded-lg cursor-pointer"
                    title="Send Email"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Phone Option */}
              <div className="p-3 border border-slate-200 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-2.5 truncate mr-2">
                  <Phone className="w-4 h-4 text-velvet-800 shrink-0" />
                  <span className="text-slate-700">{contactGuestBooking.guest?.phoneNumber || '+91 98765 43210'}</span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => copyToClipboard(contactGuestBooking.guest?.phoneNumber || '+91 98765 43210', 'phone')}
                    className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
                    title="Copy Phone"
                  >
                    {copiedField === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  <a
                    href={`tel:${contactGuestBooking.guest?.phoneNumber || '+919876543210'}`}
                    className="p-1.5 text-velvet-800 hover:bg-velvet-50 rounded-lg cursor-pointer"
                    title="Call"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4 mt-3 border-t border-slate-100">
              <button
                onClick={() => onClose()}
                className="px-5 py-2 text-xs font-bold bg-slate-900 text-white rounded-full hover:bg-slate-800 cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
  )
}
