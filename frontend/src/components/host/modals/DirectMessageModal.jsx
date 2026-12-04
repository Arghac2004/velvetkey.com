'use client'

import React from 'react'
import { X, Send } from 'lucide-react'

export default function DirectMessageModal({
  messageGuestBooking,
  onClose,
  messageText = '',
  setMessageText,
  handleSendMessage,
  messageSentNotice = '',
}) {
  if (!messageGuestBooking) return null

  return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xl border border-slate-200">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">Message Guest</h3>
                <p className="text-[11px] text-slate-400">To: {messageGuestBooking.guest?.name || 'Guest User'}</p>
              </div>
              <button
                onClick={() => onClose()}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {messageSentNotice && (
              <div className="mt-3 p-2.5 bg-emerald-50 text-emerald-800 text-xs rounded-xl border border-emerald-200">
                {messageSentNotice}
              </div>
            )}

            <form onSubmit={handleSendMessage} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Message</label>
                <textarea
                  rows={4}
                  required
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Hello, looking forward to hosting you! Let us know if you need assistance with check-in..."
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => onClose()}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-full cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-velvet-800 text-white rounded-full hover:bg-velvet-900 flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </div>
        </div>
  )
}
