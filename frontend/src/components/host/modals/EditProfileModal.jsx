'use client'

import React from 'react'
import { X, Camera } from 'lucide-react'

export default function EditProfileModal({
  isEditProfileOpen,
  onClose,
  profileForm,
  setProfileForm,
  handleSaveProfile,
  profileSaving = false,
  profileMessage = '',
  user,
  avatarInputRef,
  avatarUploading = false,
}) {
  if (!isEditProfileOpen) return null

  return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xl border border-slate-200">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Edit Host Profile</h3>
              <button
                onClick={() => onClose()}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {profileMessage && (
              <div className="mt-3 p-2.5 bg-rose-50 text-rose-800 text-xs rounded-xl border border-rose-200">
                {profileMessage}
              </div>
            )}

            <form onSubmit={handleSaveProfile} className="mt-4 space-y-4">
              {/* Profile Photo Upload Option */}
              <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="w-16 h-16 rounded-full bg-velvet-800 text-white font-bold flex items-center justify-center text-xl shadow-md overflow-hidden shrink-0">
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
                <div>
                  <button
                    type="button"
                    onClick={() => avatarInputRef.current?.click()}
                    disabled={avatarUploading}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 hover:border-slate-300 text-slate-800 rounded-xl text-xs font-bold shadow-sm transition cursor-pointer"
                  >
                    <Camera className="w-3.5 h-3.5 text-velvet-800" />
                    <span>{avatarUploading ? 'Uploading...' : 'Change Picture'}</span>
                  </button>
                  <p className="text-[10px] text-slate-400 mt-1">Supports high-res JPG, PNG, WEBP up to 25MB</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={profileForm.phoneNumber}
                  onChange={(e) => setProfileForm({ ...profileForm, phoneNumber: e.target.value })}
                  placeholder="+91 7003704537"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Location</label>
                <input
                  type="text"
                  value={profileForm.location}
                  onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Bio</label>
                <textarea
                  rows={3}
                  value={profileForm.bio}
                  onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => onClose()}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-full cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={profileSaving}
                  className="px-5 py-2 text-xs font-bold bg-velvet-800 text-white rounded-full hover:bg-velvet-900 disabled:opacity-50 cursor-pointer"
                >
                  {profileSaving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
  )
}
