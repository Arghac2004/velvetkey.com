'use client'

import React from 'react'
import {
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  Phone,
  MessageSquare,
  Star,
  Users,
  MapPin,
  Mail,
} from 'lucide-react'
import { renderBookingStatusBadge } from '../hostHelpers'

export default function ReservationsTab({
  bookingStats = {},
  bookings = [],
  reservationFilter = 'all',
  setReservationFilter,
  filteredBookings = [],
  loading = false,
  setSelectedBookingDetails,
  setContactGuestBooking,
  setMessageGuestBooking,
  setReviewBooking,
}) {
  return (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">Reservations</h1>
                <p className="text-xs text-slate-500 mt-1">
                  Manage guest bookings, schedules, communication, and verified guest reviews.
                </p>
              </div>

              {/* 1. Booking Statistics Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-velvet-50 text-velvet-800 flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-2xl font-black text-slate-900">
                      {bookingStats.total || bookings.length}
                    </div>
                    <div className="text-xs text-slate-500 font-semibold">Total Bookings</div>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-2xl font-black text-slate-900">
                      {bookingStats.upcoming || 0}
                    </div>
                    <div className="text-xs text-slate-500 font-semibold">Upcoming</div>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-2xl font-black text-slate-900">
                      {bookingStats.completed || 0}
                    </div>
                    <div className="text-xs text-slate-500 font-semibold">Completed</div>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-rose-50 text-rose-700 flex items-center justify-center shrink-0">
                    <XCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-2xl font-black text-slate-900">
                      {bookingStats.cancelled || 0}
                    </div>
                    <div className="text-xs text-slate-500 font-semibold">Cancelled</div>
                  </div>
                </div>
              </div>

              {/* Filter Tabs for Reservations */}
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                {[
                  { key: 'all', label: 'All Reservations' },
                  { key: 'upcoming', label: 'Upcoming' },
                  { key: 'confirmed', label: 'Confirmed' },
                  { key: 'completed', label: 'Completed' },
                  { key: 'cancelled', label: 'Cancelled' },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setReservationFilter(tab.key)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                      reservationFilter === tab.key
                        ? 'bg-velvet-800 text-white shadow-sm'
                        : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Reservations List */}
              {loading ? (
                <div className="py-20 text-center text-xs text-slate-400">Loading reservations...</div>
              ) : filteredBookings.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-sm max-w-md mx-auto">
                  <Calendar className="w-14 h-14 text-slate-300 mx-auto mb-3" />
                  <h3 className="text-base font-bold text-slate-900 mb-1">No Reservations Found</h3>
                  <p className="text-xs text-slate-500">
                    {reservationFilter !== 'all'
                      ? `No ${reservationFilter} reservations match this filter.`
                      : 'When guests book your properties, reservations and stay details will appear here live from the database.'}
                  </p>
                </div>
              ) : (
                <div className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50/80 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[11px]">
                        <tr>
                          <th className="p-4">Property</th>
                          <th className="p-4">Guest Details</th>
                          <th className="p-4">Dates & Nights</th>
                          <th className="p-4">Total Amount</th>
                          <th className="p-4">Status</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredBookings.map((b) => {
                          const nights = Math.max(
                            1,
                            Math.ceil(
                              (new Date(b.endDate) - new Date(b.startDate)) / (1000 * 60 * 60 * 24)
                            )
                          )
                          return (
                            <tr key={b.id} className="hover:bg-slate-50/60 transition">
                              {/* 2. Property Details */}
                              <td className="p-4">
                                <div className="flex items-center gap-3">
                                  <div className="w-14 h-14 rounded-xl bg-slate-100 overflow-hidden shrink-0 relative">
                                    {b.property?.images && b.property.images[0] ? (
                                      <img
                                        src={b.property.images[0].imageUrl}
                                        alt={b.property.title}
                                        className="w-full h-full object-cover"
                                      />
                                    ) : (
                                      <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-400">
                                        No Image
                                      </div>
                                    )}
                                  </div>
                                  <div>
                                    <h4 className="font-bold text-slate-900 text-xs truncate max-w-[180px]">
                                      {b.property?.title || 'Luxury Property'}
                                    </h4>
                                    <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                                      <MapPin className="w-3 h-3 text-slate-400" />
                                      <span>{b.property?.city || 'City, India'}</span>
                                    </p>
                                    <p className="text-[10px] text-slate-400 mt-0.5 font-medium">
                                      INR {Number(b.property?.pricePerNight || b.totalPrice).toLocaleString('en-IN')} / night
                                    </p>
                                  </div>
                                </div>
                              </td>

                              {/* 3. Guest Details */}
                              <td className="p-4">
                                <div>
                                  <div className="font-bold text-slate-900 text-xs">
                                    {b.guest?.name || 'Guest User'}
                                  </div>
                                  <div className="text-[11px] text-slate-500 truncate max-w-[160px]">
                                    {b.guest?.email || 'guest@example.com'}
                                  </div>
                                  <div className="text-[10px] font-semibold text-velvet-800 bg-velvet-50 px-2 py-0.5 rounded-full inline-block mt-1">
                                    {b.property?.maxGuests || 2} Guests
                                  </div>
                                </div>
                              </td>

                              {/* 4. Booking Dates */}
                              <td className="p-4">
                                <div>
                                  <div className="font-semibold text-slate-800">
                                    {new Date(b.startDate).toLocaleDateString('en-US', {
                                      day: 'numeric',
                                      month: 'short',
                                    })}{' '}
                                    -{' '}
                                    {new Date(b.endDate).toLocaleDateString('en-US', {
                                      day: 'numeric',
                                      month: 'short',
                                      year: 'numeric',
                                    })}
                                  </div>
                                  <div className="text-[11px] text-slate-400 mt-0.5">
                                    {nights} {nights === 1 ? 'night' : 'nights'} stay
                                  </div>
                                </div>
                              </td>

                              {/* Price */}
                              <td className="p-4">
                                <div className="font-black text-slate-900 text-sm">
                                  INR {Number(b.totalPrice).toLocaleString('en-IN')}
                                </div>
                                <div className="text-[10px] text-slate-400">Total Paid</div>
                              </td>

                              {/* 5. Booking Status */}
                              <td className="p-4">
                                {renderBookingStatusBadge(b.status, b.startDate, b.endDate)}
                              </td>

                              {/* 6. Actions */}
                              <td className="p-4 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  <button
                                    onClick={() => setSelectedBookingDetails(b)}
                                    className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 transition cursor-pointer"
                                    title="View Details"
                                  >
                                    <Eye className="w-3.5 h-3.5" />
                                  </button>

                                  <button
                                    onClick={() => setContactGuestBooking(b)}
                                    className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 transition cursor-pointer"
                                    title="Contact Guest"
                                  >
                                    <Phone className="w-3.5 h-3.5" />
                                  </button>

                                  <button
                                    onClick={() => setMessageGuestBooking(b)}
                                    className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 transition cursor-pointer"
                                    title="Message Guest"
                                  >
                                    <MessageSquare className="w-3.5 h-3.5" />
                                  </button>

                                  <button
                                    onClick={() => setReviewBooking(b)}
                                    className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 transition cursor-pointer"
                                    title="View Review"
                                  >
                                    <Star className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
  )
}
