'use client'

import React, { useState, useEffect, useRef } from 'react'
import { Calendar } from 'lucide-react'

const formatIsoToDisplay = (iso) => {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return ''
  const [y, m, d] = iso.split('-')
  return `${d}-${m}-${y}`
}

const parseTypedDateToIso = (raw) => {
  const cleaned = raw.trim().replace(/\//g, '-')
  // Match DD-MM-YYYY
  const dmy = cleaned.match(/^(\d{2})-(\d{2})-(\d{4})$/)
  if (dmy) {
    const [, d, m, y] = dmy
    const dt = new Date(`${y}-${m}-${d}T00:00:00`)
    if (!isNaN(dt.getTime()) && dt.getMonth() + 1 === parseInt(m, 10)) {
      return `${y}-${m}-${d}`
    }
  }
  // Match YYYY-MM-DD
  const ymd = cleaned.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (ymd) {
    const dt = new Date(`${cleaned}T00:00:00`)
    if (!isNaN(dt.getTime())) return cleaned
  }
  return null
}

export default function DateInputField({
  value = '',
  onChange,
  min = '',
  placeholder = 'DD-MM-YYYY',
  className = '',
  showIcon = true,
}) {
  const [displayText, setDisplayText] = useState(formatIsoToDisplay(value))
  const pickerRef = useRef(null)

  useEffect(() => {
    const formatted = formatIsoToDisplay(value)
    if (formatted) {
      setDisplayText(formatted)
    } else if (value === '') {
      setDisplayText('')
    }
  }, [value])

  const handleTextChange = (e) => {
    let val = e.target.value

    // Auto-insert hyphens if user types 8 pure digits like 05122026 -> 05-12-2026
    const digitsOnly = val.replace(/\D/g, '')
    if (/^\d{8}$/.test(digitsOnly) && !val.includes('-') && !val.includes('/')) {
      val = `${digitsOnly.slice(0, 2)}-${digitsOnly.slice(2, 4)}-${digitsOnly.slice(4, 8)}`
    }

    setDisplayText(val)

    if (!val.trim()) {
      onChange && onChange('')
      return
    }

    const parsedIso = parseTypedDateToIso(val)
    if (parsedIso) {
      onChange && onChange(parsedIso)
    }
  }

  const handlePickerChange = (e) => {
    const iso = e.target.value
    setDisplayText(formatIsoToDisplay(iso))
    onChange && onChange(iso)
  }

  const openCalendar = () => {
    if (pickerRef.current) {
      if (typeof pickerRef.current.showPicker === 'function') {
        pickerRef.current.showPicker()
      } else {
        pickerRef.current.focus()
        pickerRef.current.click()
      }
    }
  }

  return (
    <div className={`relative flex items-center gap-1.5 w-full ${className}`}>
      <input
        type="text"
        inputMode="numeric"
        placeholder={placeholder}
        value={displayText}
        onChange={handleTextChange}
        className="w-full text-[11px] font-semibold text-slate-700 placeholder:text-slate-400 focus:outline-none bg-transparent"
      />
      {showIcon && (
        <button
          type="button"
          onClick={openCalendar}
          className="p-1 text-slate-400 hover:text-velvet-800 rounded transition cursor-pointer shrink-0"
          title="Open calendar"
        >
          <Calendar className="w-3.5 h-3.5" />
        </button>
      )}
      <input
        ref={pickerRef}
        type="date"
        min={min || undefined}
        value={value}
        onChange={handlePickerChange}
        tabIndex={-1}
        aria-hidden="true"
        className="sr-only"
      />
    </div>
  )
}
