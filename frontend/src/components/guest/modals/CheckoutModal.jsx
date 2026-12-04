'use client'

import React, { useState } from 'react'
import { X, ShieldCheck, CreditCard, Smartphone, Landmark, Lock } from 'lucide-react'

const PAYMENT_METHODS = [
  { id: 'UPI', label: 'UPI (GPay / PhonePe / Paytm)', icon: Smartphone },
  { id: 'Card', label: 'Credit / Debit Card', icon: CreditCard },
  { id: 'NetBanking', label: 'NetBanking', icon: Landmark },
]

export default function CheckoutModal({
  isOpen,
  onClose,
  property,
  startDate,
  endDate,
  nights,
  guests,
  subtotal,
  cleaningFee,
  total,
  onConfirmPayment,
  submitting = false,
  error = '',
}) {
  const [paymentMethod, setPaymentMethod] = useState('UPI')
  const [upiId, setUpiId] = useState('')
  const [cardNumber, setCardNumber] = useState('')

  if (!isOpen || !property) return null

  const handlePaySubmit = (e) => {
    e.preventDefault()
    onConfirmPayment(paymentMethod)
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-velvet-800" />
            <h3 className="text-base font-extrabold text-slate-900">
              VelvetKey Secure Checkout
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Property Summary */}
        <div className="mt-4 flex items-center gap-3.5 p-3 bg-slate-50 rounded-2xl border border-slate-100">
          <div className="w-16 h-16 rounded-xl bg-slate-200 overflow-hidden shrink-0">
            {property.images?.[0]?.imageUrl && (
              <img
                src={property.images[0].imageUrl}
                alt={property.title}
                className="w-full h-full object-cover"
              />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-extrabold text-slate-900 truncate">
              {property.title}
            </p>
            <p className="text-[11px] text-slate-500">
              {property.city}, {property.country}
            </p>
            <p className="text-[11px] font-semibold text-velvet-800 mt-0.5">
              {new Date(startDate).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
              })}{' '}
              -{' '}
              {new Date(endDate).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}{' '}
              • {nights} {nights === 1 ? 'night' : 'nights'} • {guests}{' '}
              {guests === 1 ? 'guest' : 'guests'}
            </p>
          </div>
        </div>

        {error && (
          <div className="mt-3 p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-xl">
            {error}
          </div>
        )}

        <form onSubmit={handlePaySubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-2">
              Select Payment Method
            </label>
            <div className="space-y-2">
              {PAYMENT_METHODS.map((m) => {
                const Icon = m.icon
                const active = paymentMethod === m.id
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-2xl border text-left transition cursor-pointer ${
                      active
                        ? 'border-velvet-800 bg-velvet-50/50 text-velvet-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className={`w-4 h-4 ${
                          active ? 'text-velvet-800' : 'text-slate-400'
                        }`}
                      />
                      <span className="text-xs font-bold">{m.label}</span>
                    </div>
                    <span
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        active ? 'border-velvet-800' : 'border-slate-300'
                      }`}
                    >
                      {active && (
                        <span className="w-2 h-2 rounded-full bg-velvet-800" />
                      )}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {paymentMethod === 'UPI' && (
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                UPI ID (Optional for test checkout)
              </label>
              <input
                type="text"
                placeholder="e.g. name@okicici"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
              />
            </div>
          )}

          {paymentMethod === 'Card' && (
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Card Number (Test Mode)
              </label>
              <input
                type="text"
                placeholder="4242 •••• •••• 4242"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-velvet-800"
              />
            </div>
          )}

          {/* Price Breakdown */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>
                INR {Number(property.pricePerNight).toLocaleString('en-IN')} x {nights}{' '}
                {nights === 1 ? 'night' : 'nights'}
              </span>
              <span className="font-semibold">
                INR {subtotal.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Cleaning fee</span>
              <span className="font-semibold">
                INR {cleaningFee.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-200 text-sm font-black text-slate-900">
              <span>Total Payable</span>
              <span className="text-velvet-900">
                INR {total.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 bg-velvet-800 hover:bg-velvet-900 text-white text-xs font-bold rounded-full shadow-md transition cursor-pointer disabled:opacity-50"
          >
            {submitting
              ? 'Processing Payment...'
              : `Pay INR ${total.toLocaleString('en-IN')} & Confirm Booking`}
          </button>

          <p className="text-[10px] text-center text-slate-400 flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Encrypted checkout powered by VelvetKey</span>
          </p>
        </form>
      </div>
    </div>
  )
}
