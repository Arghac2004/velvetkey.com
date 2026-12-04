'use client'

import React from 'react'
import {
  PlusCircle,
  Building2,
  MapPin,
  Bed,
  Bath,
  Users,
  Edit3,
  Trash2,
} from 'lucide-react'
import { renderStatusBadge } from '../hostHelpers'

export default function MyPropertiesTab({
  filteredProperties = [],
  loading = false,
  searchQuery = '',
  onTabChange,
  openEditModal,
  handleDeleteProperty,
}) {
  return (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">My Properties</h1>
                <p className="text-xs text-slate-500 mt-1">
                  Manage prices, details, review statuses, and availability of your real listings.
                </p>
              </div>

              {loading ? (
                <div className="py-20 text-center text-slate-400 text-xs">Loading properties from database...</div>
              ) : filteredProperties.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-sm max-w-md mx-auto">
                  <Building2 className="w-14 h-14 text-slate-300 mx-auto mb-3" />
                  <h3 className="text-base font-bold text-slate-900 mb-1">No Matching Properties Found</h3>
                  <p className="text-xs text-slate-500 mb-5">
                    {searchQuery ? 'Try adjusting your search terms.' : 'Add your first property to begin hosting on VelvetKey.'}
                  </p>
                  <button
                    onClick={() => onTabChange('add-property')}
                    className="inline-flex items-center gap-1.5 bg-velvet-800 text-white text-xs font-bold px-5 py-2.5 rounded-full shadow cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>List New Property</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProperties.map((prop) => (
                    <div
                      key={prop.id}
                      className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-md transition flex flex-col justify-between"
                    >
                      <div>
                        {/* Property Image & Status */}
                        <div className="aspect-[16/10] w-full bg-slate-100 relative overflow-hidden">
                          {prop.images && prop.images[0] ? (
                            <img
                              src={prop.images[0].imageUrl}
                              alt={prop.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
                              No Image Available
                            </div>
                          )}
                          <div className="absolute top-3 left-3">{renderStatusBadge(prop.status)}</div>
                        </div>

                        {/* Property Content */}
                        <div className="p-4">
                          <div className="flex justify-between items-start mb-1">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-velvet-800 bg-velvet-50 px-2 py-0.5 rounded-full">
                              {prop.propertyType}
                            </span>
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => openEditModal(prop)}
                                className="p-1.5 text-slate-400 hover:text-velvet-800 hover:bg-slate-50 rounded-lg transition cursor-pointer"
                                title="Edit Property"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteProperty(prop.id)}
                                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                                title="Delete Property"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          <h3 className="font-bold text-slate-900 text-sm truncate mt-1">{prop.title}</h3>
                          <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="truncate">{prop.city}, {prop.country}</span>
                          </p>

                          <div className="flex items-center gap-3 text-xs text-slate-500 mt-2 pt-2 border-t border-slate-100">
                            <span>{prop.maxGuests} guests</span>
                            <span>•</span>
                            <span>{prop.bedrooms} beds</span>
                            <span>•</span>
                            <span>{prop.bathrooms} baths</span>
                          </div>

                          {(prop.status === 'rejected' || prop.status === 'suspended') && prop.rejectionReason && (
                            <div className="mt-2.5 p-2.5 bg-rose-50 border border-rose-200 rounded-xl text-[11px] text-rose-800">
                              <span className="font-bold">Admin Note: </span>
                              {prop.rejectionReason}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Price Footer */}
                      <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
                        <span className="text-sm font-black text-slate-900">
                          INR {Number(prop.pricePerNight).toLocaleString('en-IN')}{' '}
                          <span className="text-[11px] font-normal text-slate-500">/ night</span>
                        </span>
                        <button
                          onClick={() => openEditModal(prop)}
                          className="text-xs font-bold text-velvet-800 hover:underline cursor-pointer"
                        >
                          Manage Price
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
  )
}
