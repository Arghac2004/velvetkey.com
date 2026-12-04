'use client'

import React from 'react'
import { X, Calendar, DollarSign, Users, Copy, Check } from 'lucide-react'
import { renderBookingStatusBadge } from '../hostHelpers'

export default function ReservationDetailsModal({
  selectedBookingDetails,
  onClose,
  copyToClipboard,
  copiedField = '',
}) {
  if (!selectedBookingDetails) return null

  return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-xl border border-slate-200">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">Reservation Details</h3>
                <p className="text-[11px] text-slate-400">Booking Reference: #{selectedBookingDetails.id?.slice(0, 8)}</p>
              </div>
              <button
                onClick={() => onClose()}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              {/* Property Summary */}
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="w-14 h-14 rounded-xl bg-slate-200 overflow-hidden shrink-0">
                  {selectedBookingDetails.property?.images?.[0] ? (
                    <img
                      src={selectedBookingDetails.property.images[0].imageUrl}
                      alt="Property"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-400">No Photo</div>
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{selectedBookingDetails.property?.title}</h4>
                  <p className="text-slate-500 text-[11px]">{selectedBookingDetails.property?.address || selectedBookingDetails.property?.city}</p>
                  <p className="font-semibold text-velvet-800 mt-0.5">
                    INR {Number(selectedBookingDetails.property?.pricePerNight || selectedBookingDetails.totalPrice).toLocaleString('en-IN')} / night
                  </p>
                </div>
              </div>

              {/* Guest & Dates Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 border border-slate-100 rounded-2xl">
                  <span className="text-[11px] text-slate-400 font-medium">Guest Information</span>
                  <div className="font-bold text-slate-900 mt-1">{selectedBookingDetails.guest?.name || 'Guest'}</div>
                  <div className="text-slate-500 text-[11px] mt-0.5 truncate">{selectedBookingDetails.guest?.email}</div>
                  <div className="text-slate-500 text-[11px]">{selectedBookingDetails.guest?.phoneNumber || 'No phone'}</div>
                </div>

                <div className="p-3 border border-slate-100 rounded-2xl">
                  <span className="text-[11px] text-slate-400 font-medium">Schedule</span>
                  <div className="font-bold text-slate-900 mt-1">
                    Check-in: {new Date(selectedBookingDetails.startDate).toLocaleDateString()}
                  </div>
                  <div className="font-bold text-slate-900 mt-0.5">
                    Check-out: {new Date(selectedBookingDetails.endDate).toLocaleDateString()}
                  </div>
                  <div className="text-[11px] text-velvet-800 font-semibold mt-1">
                    {selectedBookingDetails.property?.maxGuests || 2} Guests
                  </div>
                </div>
              </div>

              {/* Pricing Breakdown */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                <div className="flex justify-between text-slate-600">
                  <span>Nightly Rate</span>
                  <span>INR {Number(selectedBookingDetails.property?.pricePerNight || selectedBookingDetails.totalPrice).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Cleaning Fee</span>
                  <span>INR {Number(selectedBookingDetails.property?.cleaningFee || 0).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Status</span>
                  <span>{renderBookingStatusBadge(selectedBookingDetails.status, selectedBookingDetails.startDate, selectedBookingDetails.endDate)}</span>
                </div>
                <div className="pt-2 border-t border-slate-200 flex justify-between font-black text-slate-900 text-sm">
                  <span>Total Paid</span>
                  <span>INR {Number(selectedBookingDetails.totalPrice).toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4 mt-2 border-t border-slate-100">
              <button
                onClick={() => onClose()}
                className="px-5 py-2 text-xs font-bold bg-slate-900 text-white rounded-full hover:bg-slate-800 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
  )
}
