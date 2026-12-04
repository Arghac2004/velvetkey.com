'use client'

import React from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Building2,
  MapPin,
  Bed,
  Bath,
  Users,
  Upload,
  X,
  Clock,
  Sparkles,
  PlusCircle,
} from 'lucide-react'
import { PROPERTY_CATEGORIES } from '../hostHelpers'

export default function AddPropertyTab({
  formData,
  handleInputChange,
  selectPropertyType,
  toggleAmenity,
  amenitiesList = [],
  imagePreviews = [],
  handleImageChange,
  handleRemoveImage,
  handleSubmitProperty,
  formSubmitting = false,
  formError = '',
  formSuccess = '',
  fileInputRef,
}) {
  return (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">Add New Property</h1>
                <p className="text-xs text-slate-500 mt-1">
                  Share your amazing luxury property with travelers around the world on VelvetKey.
                </p>
              </div>

              {formError && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>{formError}</span>
                </div>
              )}

              {formSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span>{formSuccess}</span>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Form Column (Left - 7 cols) */}
                <form onSubmit={handleSubmitProperty} className="lg:col-span-7 bg-white p-6 sm:p-7 rounded-2xl border border-slate-200/80 shadow-sm space-y-6">
                  {/* Basic Info: Property Category Selection */}
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      What type of place will guests have? <span className="text-rose-500">*</span>
                    </label>
                    <p className="text-[11px] text-slate-500 mb-3">
                      Select the category that best describes your property.
                    </p>

                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                      {PROPERTY_CATEGORIES.map((cat) => {
                        const Icon = cat.icon
                        const isSelected = formData.propertyType === cat.label
                        return (
                          <button
                            type="button"
                            key={cat.label}
                            onClick={() => selectPropertyType(cat.label)}
                            className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition cursor-pointer text-center ${
                              isSelected
                                ? 'border-velvet-800 bg-velvet-50/50 text-velvet-900 shadow-sm ring-1 ring-velvet-800'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                            }`}
                          >
                            <Icon className={`w-5 h-5 mb-1.5 ${isSelected ? 'text-velvet-800' : 'text-slate-500'}`} />
                            <span className="text-xs font-bold">{cat.label}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Basic Info: Property Title & Description */}
                  <div className="space-y-4 pt-2 border-t border-slate-100">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Property Title <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="title"
                        required
                        value={formData.title}
                        onChange={handleInputChange}
                        placeholder="e.g. Luxury Oceanview Villa with Private Pool"
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Description <span className="text-rose-500">*</span>
                      </label>
                      <textarea
                        name="description"
                        rows={3}
                        value={formData.description}
                        onChange={handleInputChange}
                        placeholder="Describe the atmosphere, scenic views, and special features of your place..."
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
                      />
                    </div>
                  </div>

                  {/* Photo Upload Section */}
                  <div className="pt-2 border-t border-slate-100">
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      Property Photos <span className="text-rose-500">*</span>
                    </label>

                    {/* Drag & Drop Area */}
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-slate-200 hover:border-velvet-800 rounded-2xl p-5 text-center cursor-pointer transition bg-slate-50/50 hover:bg-slate-50"
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                      <Upload className="w-7 h-7 text-velvet-800 mx-auto mb-2" />
                      <p className="text-xs font-bold text-slate-800">Click to upload or drag and drop</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">Up to 10 photos (JPG, PNG, WEBP)</p>
                    </div>

                    {/* Image Thumbnails */}
                    {imagePreviews.length > 0 && (
                      <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5 mt-3">
                        {imagePreviews.map((preview, idx) => (
                          <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-slate-200 bg-slate-100 group">
                            <img src={preview} alt="Upload preview" className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={() => handleRemoveImage(idx)}
                              className="absolute top-1 right-1 bg-black/60 hover:bg-rose-600 text-white p-1 rounded-full transition cursor-pointer"
                              title="Remove photo"
                            >
                              <X className="w-3 h-3" />
                            </button>
                            {idx === 0 && (
                              <span className="absolute bottom-1 left-1 bg-velvet-800 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                                Cover
                              </span>
                            )}
                          </div>
                        ))}
                        {imagePreviews.length < 10 && (
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="aspect-square border border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center text-slate-400 hover:text-velvet-800 hover:border-velvet-800 text-[10px] font-bold transition cursor-pointer"
                          >
                            <PlusCircle className="w-4 h-4 mb-0.5" />
                            <span>Add More</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Location & Address */}
                  <div className="pt-2 border-t border-slate-100">
                    <h4 className="text-xs font-bold text-slate-800 mb-2">Location Details</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Location (City / State) <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="city"
                          required
                          value={formData.city}
                          onChange={handleInputChange}
                          placeholder="e.g. Kolkata, West Bengal"
                          className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Full Address <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="address"
                          required
                          value={formData.address}
                          onChange={handleInputChange}
                          placeholder="e.g. 123 Park Street, Kolkata - 700016"
                          className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Pricing Details */}
                  <div className="pt-2 border-t border-slate-100">
                    <h4 className="text-xs font-bold text-slate-800 mb-2">Pricing</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Price per Night (INR) <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="number"
                          name="pricePerNight"
                          required
                          min="1"
                          value={formData.pricePerNight}
                          onChange={handleInputChange}
                          placeholder="e.g. 5999"
                          className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800 font-bold"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Cleaning Fee (INR)
                        </label>
                        <input
                          type="number"
                          name="cleaningFee"
                          min="0"
                          value={formData.cleaningFee}
                          onChange={handleInputChange}
                          placeholder="0"
                          className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Capacity: Bedrooms, Bathrooms, Max Guests */}
                  <div className="pt-2 border-t border-slate-100">
                    <h4 className="text-xs font-bold text-slate-800 mb-2">Capacity</h4>
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">Bedrooms</label>
                        <select
                          name="bedrooms"
                          value={formData.bedrooms}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800 bg-white"
                        >
                          {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                            <option key={num} value={num}>{num}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">Bathrooms</label>
                        <select
                          name="bathrooms"
                          value={formData.bathrooms}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800 bg-white"
                        >
                          {[1, 2, 3, 4, 5, 6].map((num) => (
                            <option key={num} value={num}>{num}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">Max Guests</label>
                        <select
                          name="maxGuests"
                          value={formData.maxGuests}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800 bg-white"
                        >
                          {[1, 2, 3, 4, 5, 6, 8, 10, 15, 20].map((num) => (
                            <option key={num} value={num}>{num}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Amenities Multi-Select Badges */}
                  <div className="pt-2 border-t border-slate-100">
                    <label className="block text-xs font-bold text-slate-700 mb-2">Amenities</label>
                    <div className="flex flex-wrap gap-2">
                      {amenitiesList.map((amenity) => {
                        const isSelected = formData.selectedAmenities.includes(amenity.id)
                        return (
                          <button
                            type="button"
                            key={amenity.id}
                            onClick={() => toggleAmenity(amenity.id)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer flex items-center gap-1.5 ${
                              isSelected
                                ? 'bg-velvet-800 text-white border-velvet-800 shadow-sm'
                                : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <span>{amenity.name}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Check-in / Check-out Times */}
                  <div className="pt-2 border-t border-slate-100">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">Check-in Time</label>
                        <input
                          type="time"
                          name="checkInTime"
                          value={formData.checkInTime}
                          onChange={handleInputChange}
                          className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800 bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">Check-out Time</label>
                        <input
                          type="time"
                          name="checkOutTime"
                          value={formData.checkOutTime}
                          onChange={handleInputChange}
                          className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800 bg-white"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleTabChange('my-properties')}
                      className="px-5 py-2.5 rounded-full text-xs font-bold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={formSubmitting}
                      className="bg-velvet-800 hover:bg-velvet-900 disabled:opacity-50 text-white text-xs font-bold px-6 py-2.5 rounded-full shadow-sm transition flex items-center gap-2 cursor-pointer"
                    >
                      {formSubmitting ? (
                        <span>Submitting to Database...</span>
                      ) : (
                        <>
                          <PlusCircle className="w-4 h-4" />
                          <span>Add Property</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>

                {/* Right Column (Live Interactive Preview Card - 5 cols) */}
                <div className="lg:col-span-5 sticky top-24 space-y-3">
                  <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-md">
                    {/* Preview Image with Preview Tag */}
                    <div className="aspect-[4/3] w-full bg-slate-100 relative overflow-hidden">
                      {imagePreviews.length > 0 ? (
                        <img
                          src={imagePreviews[0]}
                          alt="Live property preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 p-6 text-center">
                          <Building2 className="w-12 h-12 text-slate-300 mb-2 stroke-1" />
                          <span className="text-xs font-semibold text-slate-400">Photo preview will appear here</span>
                        </div>
                      )}
                      <span className="absolute top-3 right-3 bg-velvet-800 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
                        Preview
                      </span>
                    </div>

                    {/* Preview Details */}
                    <div className="p-5 space-y-3">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-velvet-800 bg-velvet-50 px-2 py-0.5 rounded-full">
                            {formData.propertyType}
                          </span>
                          <span className="text-xs font-bold text-slate-800">New Listing</span>
                        </div>
                        <h3 className="text-base font-extrabold text-slate-900 mt-1 truncate">
                          {formData.title || 'Property Name Preview'}
                        </h3>
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">{formData.city || 'Location, State'}</span>
                        </p>
                      </div>

                      {/* Live Price Display */}
                      <div className="pt-2 border-t border-slate-100 flex items-baseline gap-1">
                        <span className="text-lg font-black text-slate-900">
                          INR {Number(formData.pricePerNight || 0).toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-slate-500 font-normal">/ night</span>
                      </div>

                      {/* Capacity details */}
                      <div className="flex items-center gap-4 text-xs text-slate-600">
                        <div className="flex items-center gap-1">
                          <Bed className="w-3.5 h-3.5 text-slate-400" />
                          <span>{formData.bedrooms} beds</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Bath className="w-3.5 h-3.5 text-slate-400" />
                          <span>{formData.bathrooms} baths</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-slate-400" />
                          <span>{formData.maxGuests} guests</span>
                        </div>
                      </div>

                      {/* Live Description preview */}
                      <p className="text-xs text-slate-500 line-clamp-2 pt-1 border-t border-slate-100">
                        {formData.description || 'A luxurious stay with modern amenities, perfect for guests.'}
                      </p>

                      {/* Bottom Banner */}
                      <div className="bg-velvet-50 text-velvet-800 text-xs font-semibold p-3 rounded-xl text-center border border-velvet-100">
                        This is how your listing will appear to travelers
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
  )
}
