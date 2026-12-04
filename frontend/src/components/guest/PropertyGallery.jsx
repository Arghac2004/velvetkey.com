'use client'

import React, { useState } from 'react'
import { X, ChevronLeft, ChevronRight, Grid } from 'lucide-react'

export default function PropertyGallery({ images = [], title = 'Property' }) {
  const [lightboxIndex, setLightboxIndex] = useState(null)

  if (!images.length) {
    return (
      <div className="aspect-[16/7] w-full rounded-3xl bg-slate-100 flex items-center justify-center text-xs text-slate-400">
        No Photos Available
      </div>
    )
  }

  return (
    <>
      {/* 5-Photo Mosaic Grid */}
      <div className="relative rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-4 gap-2 max-h-[460px]">
        {/* Main Cover Photo */}
        <div
          onClick={() => setLightboxIndex(0)}
          className={`${
            images.length === 1 ? 'md:col-span-4' : 'md:col-span-2'
          } h-72 md:h-[460px] bg-slate-100 cursor-pointer overflow-hidden`}
        >
          <img
            src={images[0].imageUrl}
            alt={title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Side Grid Photos */}
        {images.length > 1 && (
          <div className="hidden md:grid md:col-span-2 grid-cols-2 gap-2 h-[460px]">
            {images.slice(1, 5).map((img, idx) => (
              <div
                key={img.id || idx}
                onClick={() => setLightboxIndex(idx + 1)}
                className="bg-slate-100 cursor-pointer overflow-hidden h-full"
              >
                <img
                  src={img.imageUrl}
                  alt={`${title} photo ${idx + 2}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        )}

        {/* Show All Photos Button */}
        {images.length > 1 && (
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            className="absolute bottom-4 right-4 bg-white/95 hover:bg-white text-slate-900 text-xs font-bold px-4 py-2 rounded-xl shadow-md border border-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Grid className="w-3.5 h-3.5" />
            <span>Show all {images.length} photos</span>
          </button>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            className="relative max-w-4xl w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === 0 ? images.length - 1 : prev - 1
                  )
                }
                className="absolute left-2 p-2.5 rounded-full bg-white/15 hover:bg-white/30 text-white cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <img
              src={images[lightboxIndex]?.imageUrl}
              alt={`${title} ${lightboxIndex + 1}`}
              className="max-h-[82vh] w-auto rounded-2xl object-contain shadow-2xl"
            />

            {images.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === images.length - 1 ? 0 : prev + 1
                  )
                }
                className="absolute right-2 p-2.5 rounded-full bg-white/15 hover:bg-white/30 text-white cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          <div className="absolute bottom-5 text-xs font-semibold text-slate-300">
            {lightboxIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  )
}
