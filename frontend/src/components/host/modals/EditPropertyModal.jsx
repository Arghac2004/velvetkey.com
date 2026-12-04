'use client'

import React, { useRef } from 'react'
import { X, Upload, Camera } from 'lucide-react'

export default function EditPropertyModal({
  editingProperty,
  setEditingProperty,
  onClose,
  handleSaveEdit,
  editLoading = false,
  editError = '',
}) {
  const editFileInputRef = useRef(null)

  if (!editingProperty) return null

  const keptImages = editingProperty.keptImages || []
  const newImageFiles = editingProperty.newImageFiles || []
  const newImagePreviews = editingProperty.newImagePreviews || []
  const totalImagesCount = keptImages.length + newImageFiles.length

  const handleAddPhotos = (e) => {
    const files = Array.from(e.target.files || [])
    if (!files.length) return

    const remainingSlots = Math.max(0, 10 - totalImagesCount)
    const allowedFiles = files.slice(0, remainingSlots)
    if (!allowedFiles.length) return

    const previews = allowedFiles.map((file) => URL.createObjectURL(file))

    setEditingProperty({
      ...editingProperty,
      newImageFiles: [...newImageFiles, ...allowedFiles],
      newImagePreviews: [...newImagePreviews, ...previews],
    })
    e.target.value = ''
  }

  const handleRemoveKeptImage = (imageId) => {
    setEditingProperty({
      ...editingProperty,
      keptImages: keptImages.filter((img) => img.id !== imageId),
    })
  }

  const handleRemoveNewImage = (index) => {
    setEditingProperty({
      ...editingProperty,
      newImageFiles: newImageFiles.filter((_, i) => i !== index),
      newImagePreviews: newImagePreviews.filter((_, i) => i !== index),
    })
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-xl border border-slate-200">
        <div className="flex justify-between items-center pb-3 border-b border-slate-100 sticky top-0 bg-white z-10">
          <div>
            <h3 className="text-base font-bold text-slate-900">Edit Property, Photos & Price</h3>
            <p className="text-[11px] text-slate-500">Update listing details, pricing, and Cloudinary photos</p>
          </div>
          <button
            type="button"
            onClick={() => onClose()}
            className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {editError && (
          <div className="mt-3 p-2.5 bg-rose-50 text-rose-800 text-xs rounded-xl border border-rose-200">
            {editError}
          </div>
        )}

        <form onSubmit={handleSaveEdit} className="mt-4 space-y-4">
          {/* Property Photos Section */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-xs font-bold text-slate-800">
                  Property Photos ({totalImagesCount}/10)
                </label>
                <p className="text-[11px] text-slate-500">
                  Remove existing photos or upload new ones (saved to Cloudinary)
                </p>
              </div>
              <div>
                <input
                  type="file"
                  ref={editFileInputRef}
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={handleAddPhotos}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => editFileInputRef.current?.click()}
                  disabled={totalImagesCount >= 10}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-velvet-800 hover:bg-velvet-900 text-white text-xs font-bold rounded-full shadow-sm transition cursor-pointer disabled:opacity-50"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Add Photos</span>
                </button>
              </div>
            </div>

            {totalImagesCount === 0 ? (
              <div
                onClick={() => editFileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center cursor-pointer hover:border-velvet-800 transition"
              >
                <Camera className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                <p className="text-xs font-semibold text-slate-600">Click to upload at least 1 property photo</p>
              </div>
            ) : (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                {keptImages.map((img, idx) => (
                  <div
                    key={img.id}
                    className="relative aspect-square rounded-xl overflow-hidden bg-slate-200 border border-slate-200 group"
                  >
                    <img
                      src={img.imageUrl}
                      alt="Property photo"
                      className="w-full h-full object-cover"
                    />
                    {idx === 0 && (
                      <span className="absolute bottom-1.5 left-1.5 bg-black/70 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                        Cover
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleRemoveKeptImage(img.id)}
                      className="absolute top-1.5 right-1.5 p-1 bg-black/70 hover:bg-rose-600 text-white rounded-full transition cursor-pointer"
                      title="Remove photo"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}

                {newImagePreviews.map((preview, idx) => (
                  <div
                    key={`new-${idx}`}
                    className="relative aspect-square rounded-xl overflow-hidden bg-slate-200 border-2 border-velvet-800 group"
                  >
                    <img
                      src={preview}
                      alt="New upload preview"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-1.5 left-1.5 bg-velvet-800 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                      New
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveNewImage(idx)}
                      className="absolute top-1.5 right-1.5 p-1 bg-black/70 hover:bg-rose-600 text-white rounded-full transition cursor-pointer"
                      title="Remove photo"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Property Title</label>
            <input
              type="text"
              required
              value={editingProperty.title}
              onChange={(e) => setEditingProperty({ ...editingProperty, title: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">City</label>
              <input
                type="text"
                required
                value={editingProperty.city}
                onChange={(e) => setEditingProperty({ ...editingProperty, city: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Address</label>
              <input
                type="text"
                required
                value={editingProperty.address}
                onChange={(e) => setEditingProperty({ ...editingProperty, address: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Price per Night (INR)</label>
              <input
                type="number"
                required
                min="1"
                value={editingProperty.pricePerNight}
                onChange={(e) => setEditingProperty({ ...editingProperty, pricePerNight: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800 font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Cleaning Fee (INR)</label>
              <input
                type="number"
                min="0"
                value={editingProperty.cleaningFee}
                onChange={(e) => setEditingProperty({ ...editingProperty, cleaningFee: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Max Guests</label>
              <input
                type="number"
                min="1"
                value={editingProperty.maxGuests}
                onChange={(e) => setEditingProperty({ ...editingProperty, maxGuests: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Bedrooms</label>
              <input
                type="number"
                min="1"
                value={editingProperty.bedrooms}
                onChange={(e) => setEditingProperty({ ...editingProperty, bedrooms: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Bathrooms</label>
              <input
                type="number"
                min="1"
                value={editingProperty.bathrooms}
                onChange={(e) => setEditingProperty({ ...editingProperty, bathrooms: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
            <textarea
              rows={3}
              value={editingProperty.description}
              onChange={(e) => setEditingProperty({ ...editingProperty, description: e.target.value })}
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
              disabled={editLoading}
              className="px-5 py-2 text-xs font-bold bg-velvet-800 text-white rounded-full hover:bg-velvet-900 disabled:opacity-50 cursor-pointer"
            >
              {editLoading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
