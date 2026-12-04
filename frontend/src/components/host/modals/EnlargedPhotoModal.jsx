'use client'

import React from 'react'
import { X, Camera } from 'lucide-react'

export default function EnlargedPhotoModal({
  isFullAvatarOpen,
  onClose,
  user,
  avatarInputRef,
  avatarUploading = false,
}) {
  if (!isFullAvatarOpen) return null

  return (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
          onClick={() => onClose()}
        >
          <div
            className="relative bg-slate-900 border border-slate-700/60 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Close Button (Clean header without name or text) */}
            <div className="px-5 py-3 flex items-center justify-end border-b border-slate-800/80">
              <button
                onClick={() => onClose()}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition cursor-pointer"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Enlarged Picture Display */}
            <div className="p-4 sm:p-6 flex items-center justify-center bg-black/40">
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center border border-slate-800 shadow-inner">
                {user?.avatar || user?.avatarUrl ? (
                  <img
                    src={user.avatar || user.avatarUrl}
                    alt="Profile picture"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="text-white text-5xl font-black">
                    {(user?.name || 'H').slice(0, 2).toUpperCase()}
                  </div>
                )}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-6 py-3.5 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  avatarInputRef.current?.click();
                }}
                disabled={avatarUploading}
                className="inline-flex items-center gap-2 px-4 py-2 bg-velvet-800 hover:bg-velvet-900 text-white text-xs font-bold rounded-xl transition cursor-pointer shadow"
              >
                <Camera className="w-4 h-4" />
                <span>{avatarUploading ? 'Uploading...' : 'Change Picture'}</span>
              </button>

              <button
                type="button"
                onClick={() => onClose()}
                className="px-4 py-2 text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
  )
}
