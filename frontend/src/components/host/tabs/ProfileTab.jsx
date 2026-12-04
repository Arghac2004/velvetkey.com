'use client'

import React from 'react'
import {
  CheckCircle2,
  Edit3,
  Camera,
  Check,
  Building2,
  Calendar,
  Star,
  DollarSign,
  PlusCircle,
  Eye,
  ArrowRight,
  Clock,
  MapPin,
  User,
  Sparkles,
  Home,
  ChevronRight,
} from 'lucide-react'
import { renderStatusBadge, getCurrentFormattedDate } from '../hostHelpers'

export default function ProfileTab({
  user,
  profileForm,
  avatarNotice = '',
  setIsEditProfileOpen,
  setIsFullAvatarOpen,
  avatarInputRef,
  avatarUploading = false,
  properties = [],
  bookings = [],
  earnings = {},
  onTabChange,
}) {
  const getHostLocation = () => {
    if (properties.length > 0 && properties[0]?.city) {
      return `${properties[0].city}, ${properties[0].country || 'India'}`
    }
    return 'Kolkata, West Bengal, India'
  }

  return (
            <div className="space-y-6">
              {avatarNotice && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-2xl flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{avatarNotice}</span>
                </div>
              )}

              {/* Cover Banner & Host Identity Card */}
              <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm">
                {/* Panoramic Landscape Banner */}
                <div className="relative h-48 sm:h-64 w-full bg-gradient-to-r from-velvet-950 via-velvet-900 to-velvet-800 overflow-hidden">
                  <img
                    src="/welcome-bg.jpg"
                    alt="Luxury villa cover banner"
                    className="w-full h-full object-cover opacity-60"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Edit Profile Button on Banner */}
                  <div className="absolute top-4 right-4">
                    <button
                      onClick={() => setIsEditProfileOpen(true)}
                      className="bg-white/95 hover:bg-white text-slate-900 text-xs font-bold px-4 py-2 rounded-full shadow-md transition flex items-center gap-1.5 cursor-pointer backdrop-blur-sm"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-slate-700" />
                      <span>Edit Profile</span>
                    </button>
                  </div>
                </div>

                {/* Host Info Row Overlapping Banner */}
                <div className="px-6 sm:px-8 pb-6 pt-0">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-16 sm:-mt-20 mb-4">
                    {/* Avatar & Name */}
                    <div className="flex items-end gap-5">
                      <div className="relative group">
                        <div
                          onClick={() => setIsFullAvatarOpen(true)}
                          className="w-32 h-32 sm:w-36 sm:h-36 rounded-full ring-4 ring-white bg-velvet-800 text-white font-extrabold flex items-center justify-center text-3xl sm:text-4xl shadow-xl overflow-hidden shrink-0 cursor-pointer hover:opacity-95 transition"
                          title="Click to view full picture"
                        >
                          {user?.avatar || user?.avatarUrl ? (
                            <img
                              src={user.avatar || user.avatarUrl}
                              alt={user.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span>{(user?.name || 'H').slice(0, 2).toUpperCase()}</span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            avatarInputRef.current?.click()
                          }}
                          disabled={avatarUploading}
                          className="absolute bottom-1.5 right-1.5 bg-slate-900 hover:bg-velvet-800 text-white p-2.5 rounded-full shadow-lg transition cursor-pointer border-2 border-white"
                          title="Upload new picture (Supports up to 25MB)"
                        >
                          <Camera className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="pb-1">
                        <div className="flex items-center gap-2">
                          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                            {user?.name || 'Argha Chakraborty'}
                          </h2>
                          <span title="Verified Host">
                            <CheckCircle2 className="w-5 h-5 text-blue-600 fill-blue-600 text-white" />
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-1">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                            <span>Member since {getCurrentFormattedDate()}</span>
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                            <span>{getHostLocation()}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 4 Stats Cards Row */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
                    <div className="bg-slate-50/70 p-4 rounded-2xl border border-slate-200/70 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xl font-black text-slate-900">{properties.length}</div>
                        <div className="text-[11px] text-slate-500 font-semibold">Properties</div>
                      </div>
                    </div>

                    <div className="bg-slate-50/70 p-4 rounded-2xl border border-slate-200/70 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-purple-50 text-velvet-800 flex items-center justify-center shrink-0">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xl font-black text-slate-900">{bookings.length}</div>
                        <div className="text-[11px] text-slate-500 font-semibold">Total Bookings</div>
                      </div>
                    </div>

                    {/* Average Rating - Live Only, No Fake Default */}
                    <div className="bg-slate-50/70 p-4 rounded-2xl border border-slate-200/70 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                        <Star className="w-5 h-5 text-amber-500" />
                      </div>
                      <div>
                        <div className="text-base sm:text-lg font-black text-slate-900">
                          {earnings.averageRating && earnings.totalReviews > 0
                            ? Number(earnings.averageRating).toFixed(1)
                            : 'No ratings yet'}
                        </div>
                        <div className="text-[11px] text-slate-500 font-semibold">
                          Average Rating ({earnings.totalReviews || 0} reviews)
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50/70 p-4 rounded-2xl border border-slate-200/70 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                        <DollarSign className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-lg font-black text-slate-900 truncate">
                          INR {Number(earnings.totalEarnings || 0).toLocaleString('en-IN')}
                        </div>
                        <div className="text-[11px] text-slate-500 font-semibold">Total Earnings</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Middle Section: Profile Information & Quick Actions */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Profile Information (Left 7 cols) */}
                <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-velvet-800" />
                      <h3 className="text-sm font-bold text-slate-900">Profile Information</h3>
                    </div>
                    <button
                      onClick={() => setIsEditProfileOpen(true)}
                      className="text-xs font-bold text-velvet-800 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="grid grid-cols-3 py-1.5 border-b border-slate-50">
                      <span className="text-slate-400 font-medium">Full Name</span>
                      <span className="col-span-2 text-slate-900 font-bold">: {user?.name || 'Not provided'}</span>
                    </div>

                    <div className="grid grid-cols-3 py-1.5 border-b border-slate-50">
                      <span className="text-slate-400 font-medium">Email Address</span>
                      <span className="col-span-2 text-slate-900 font-medium">: {user?.email || 'Not provided'}</span>
                    </div>

                    <div className="grid grid-cols-3 py-1.5 border-b border-slate-50">
                      <span className="text-slate-400 font-medium">Phone Number</span>
                      <span className="col-span-2 text-slate-900 font-medium">: {user?.phoneNumber || profileForm?.phoneNumber || '+91 7003704537'}</span>
                    </div>

                    <div className="grid grid-cols-3 py-1.5 border-b border-slate-50">
                      <span className="text-slate-400 font-medium">Location</span>
                      <span className="col-span-2 text-slate-900 font-medium">: {getHostLocation()}</span>
                    </div>

                    <div className="grid grid-cols-3 py-1.5">
                      <span className="text-slate-400 font-medium">Bio</span>
                      <span className="col-span-2 text-slate-600 leading-relaxed font-normal">: {profileForm?.bio || 'Passionate host on VelvetKey, offering the best stays with comfort and luxury care.'}</span>
                    </div>
                  </div>
                </div>

                {/* Quick Actions (Right 5 cols) */}
                <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                      <Sparkles className="w-4 h-4 text-velvet-800" />
                      <h3 className="text-sm font-bold text-slate-900">Quick Actions</h3>
                    </div>
                    <p className="text-xs text-slate-500 mt-2">
                      Direct shortcuts to manage your listings, view guest bookings, and analyze earnings.
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <button
                      onClick={() => onTabChange('add-property')}
                      className="w-full flex items-center justify-center gap-2 bg-velvet-800 hover:bg-velvet-900 text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow-sm transition cursor-pointer"
                    >
                      <PlusCircle className="w-4 h-4" />
                      <span>Add New Property</span>
                    </button>

                    <button
                      onClick={() => onTabChange('my-properties')}
                      className="w-full flex items-center justify-center gap-2 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-semibold py-2.5 px-4 rounded-xl border border-slate-200 transition cursor-pointer"
                    >
                      <Building2 className="w-4 h-4 text-slate-500" />
                      <span>View My Properties</span>
                    </button>

                    <button
                      onClick={() => onTabChange('bookings')}
                      className="w-full flex items-center justify-center gap-2 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-semibold py-2.5 px-4 rounded-xl border border-slate-200 transition cursor-pointer"
                    >
                      <Calendar className="w-4 h-4 text-slate-500" />
                      <span>Check Reservations</span>
                    </button>

                    <button
                      onClick={() => onTabChange('earnings')}
                      className="w-full flex items-center justify-center gap-2 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-semibold py-2.5 px-4 rounded-xl border border-slate-200 transition cursor-pointer"
                    >
                      <DollarSign className="w-4 h-4 text-slate-500" />
                      <span>View Earnings</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Section: Grow Hosting Banner + Live Real Properties Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Left Promo Card */}
                <div className="lg:col-span-3 bg-gradient-to-br from-velvet-900 to-velvet-800 rounded-3xl p-6 text-white flex flex-col justify-between shadow-sm">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-4">
                      <Home className="w-6 h-6 text-gold-400" />
                    </div>
                    <h4 className="text-base font-black leading-snug">Grow your hosting business!</h4>
                    <p className="text-xs text-velvet-200 mt-1.5 leading-relaxed">
                      List more properties on VelvetKey and maximize your booking income.
                    </p>
                  </div>

                  <button
                    onClick={() => onTabChange('add-property')}
                    className="mt-6 w-full flex items-center justify-center gap-2 bg-white text-velvet-900 hover:bg-slate-100 text-xs font-bold py-2.5 px-4 rounded-xl shadow transition cursor-pointer"
                  >
                    <span>Add New Property</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Center/Right: Live Real Properties (Automatically syncs when user adds a hotel/property) */}
                <div className="lg:col-span-9 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">Your Properties</h3>
                      <p className="text-[11px] text-slate-400">Live properties registered in your account</p>
                    </div>
                    <button
                      onClick={() => onTabChange('my-properties')}
                      className="text-xs font-bold text-velvet-800 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>View All</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {properties.length === 0 ? (
                    <div className="py-8 text-center">
                      <Building2 className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                      <p className="text-xs text-slate-500">No properties added yet.</p>
                      <button
                        onClick={() => onTabChange('add-property')}
                        className="mt-2 text-xs font-bold text-velvet-800 hover:underline cursor-pointer"
                      >
                        + Add your first property
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {properties.slice(0, 3).map((prop) => (
                        <div
                          key={prop.id}
                          className="group rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md transition bg-white flex flex-col"
                        >
                          <div className="aspect-[4/3] w-full bg-slate-100 relative overflow-hidden">
                            {prop.images && prop.images[0] ? (
                              <img
                                src={prop.images[0].imageUrl}
                                alt={prop.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-400">
                                No Image
                              </div>
                            )}
                            <div className="absolute top-2 left-2">{renderStatusBadge(prop.status)}</div>
                          </div>

                          <div className="p-3">
                            <h4 className="text-xs font-bold text-slate-900 truncate">{prop.title}</h4>
                            <p className="text-[11px] text-slate-500 truncate mt-0.5">
                              {prop.city}, {prop.country || 'India'}
                            </p>
                            <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between">
                              <span className="text-xs font-extrabold text-slate-900">
                                INR {Number(prop.pricePerNight).toLocaleString('en-IN')}{' '}
                                <span className="text-[10px] text-slate-400 font-normal">/ night</span>
                              </span>
                              <span className="text-[10px] font-semibold text-slate-400">
                                {prop.propertyType}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
  )
}
