'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ShieldAlert, ArrowRight, LogOut } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

// Host Modular Components
import HostSidebar from '@/components/host/HostSidebar'
import HostTopbar from '@/components/host/HostTopbar'

// Tabs
import OverviewTab from '@/components/host/tabs/OverviewTab'
import AddPropertyTab from '@/components/host/tabs/AddPropertyTab'
import MyPropertiesTab from '@/components/host/tabs/MyPropertiesTab'
import ReservationsTab from '@/components/host/tabs/ReservationsTab'
import EarningsTab from '@/components/host/tabs/EarningsTab'
import ProfileTab from '@/components/host/tabs/ProfileTab'

// Modals
import ReservationDetailsModal from '@/components/host/modals/ReservationDetailsModal'
import ContactGuestModal from '@/components/host/modals/ContactGuestModal'
import DirectMessageModal from '@/components/host/modals/DirectMessageModal'
import ViewReviewModal from '@/components/host/modals/ViewReviewModal'
import EditProfileModal from '@/components/host/modals/EditProfileModal'
import EditPropertyModal from '@/components/host/modals/EditPropertyModal'
import EnlargedPhotoModal from '@/components/host/modals/EnlargedPhotoModal'


export default function HostDashboardPage() {
  const router = useRouter()
  const { user, isLoading: authLoading, logout, updateUser } = useAuth()
  const fileInputRef = useRef(null)
  const avatarInputRef = useRef(null)

  // Navigation tab state
  const [activeTab, setActiveTab] = useState('overview')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Real data states from database
  const [properties, setProperties] = useState([])
  const [bookings, setBookings] = useState([])
  const [bookingStats, setBookingStats] = useState({
    total: 0,
    upcoming: 0,
    completed: 0,
    cancelled: 0,
  })
  const [earnings, setEarnings] = useState({
    totalEarnings: 0,
    totalBookings: 0,
    totalProperties: 0,
    pendingProperties: 0,
    approvedProperties: 0,
    averageRating: null,
    totalReviews: 0,
  })
  const [amenitiesList, setAmenitiesList] = useState([])
  const [loading, setLoading] = useState(true)

  // Search filter inside dashboard
  const [searchQuery, setSearchQuery] = useState('')

  // Add Property Form State (All Basic Info + Pricing + Photos + Details)
  const [formData, setFormData] = useState({
    title: '',
    propertyType: 'Villa',
    city: '',
    state: '',
    country: 'India',
    address: '',
    description: '',
    pricePerNight: '',
    cleaningFee: '0',
    bedrooms: '1',
    bathrooms: '1',
    maxGuests: '2',
    checkInTime: '14:00',
    checkOutTime: '11:00',
    selectedAmenities: [],
  })
  const [imageFiles, setImageFiles] = useState([])
  const [imagePreviews, setImagePreviews] = useState([])
  const [formSubmitting, setFormSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const [formSuccess, setFormSuccess] = useState('')

  // Edit Property Modal State
  const [editingProperty, setEditingProperty] = useState(null)
  const [editLoading, setEditLoading] = useState(false)
  const [editError, setEditError] = useState('')

  // Profile Edit State
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false)
  const [profileForm, setProfileForm] = useState({
    name: '',
    phoneNumber: '',
    location: 'Kolkata, West Bengal, India',
    bio: ' Offering the best stays with comfort and luxury care.',
  })
  const [profileSaving, setProfileSaving] = useState(false)
  const [profileMessage, setProfileMessage] = useState('')
  const [avatarUploading, setAvatarUploading] = useState(false)
  const [avatarNotice, setAvatarNotice] = useState('')
  const [isFullAvatarOpen, setIsFullAvatarOpen] = useState(false)

  // Reservations Tab States & Modals
  const [reservationFilter, setReservationFilter] = useState('all')
  const [selectedBookingDetails, setSelectedBookingDetails] = useState(null)
  const [contactGuestBooking, setContactGuestBooking] = useState(null)
  const [messageGuestBooking, setMessageGuestBooking] = useState(null)
  const [messageText, setMessageText] = useState('')
  const [messageSentNotice, setMessageSentNotice] = useState('')
  const [reviewBooking, setReviewBooking] = useState(null)
  const [copiedField, setCopiedField] = useState('')

  // Check URL query param for default tab
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      const tabParam = params.get('tab')
      if (tabParam) {
        setActiveTab(tabParam)
      }
    }
  }, [])

  // Sync profile form with logged-in user
  useEffect(() => {
    if (user) {
      setProfileForm((prev) => ({
        ...prev,
        name: user.name || '',
        phoneNumber: user.phoneNumber || '+91 7003704537',
      }))
    }
  }, [user])

  // Sync tab with URL without reload
  const handleTabChange = (tabName) => {
    setActiveTab(tabName)
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      url.searchParams.set('tab', tabName)
      window.history.replaceState(null, '', url.toString())
    }
  }

  // Fetch real database records on mount
  const fetchDashboardData = async () => {
    setLoading(true)
    try {
      const [propsRes, bookingsRes, earningsRes, amenitiesRes] = await Promise.all([
        fetch('/api/host/my-properties'),
        fetch('/api/host/bookings'),
        fetch('/api/host/earnings'),
        fetch('/api/host/amenities'),
      ])

      const propsData = await propsRes.json()
      if (propsData.success) {
        setProperties(propsData.properties || [])
      }

      const bookingsData = await bookingsRes.json()
      if (bookingsData.success) {
        setBookings(bookingsData.bookings || [])
        if (bookingsData.stats) {
          setBookingStats(bookingsData.stats)
        }
      }

      const earningsData = await earningsRes.json()
      if (earningsData.success && earningsData.stats) {
        setEarnings(earningsData.stats)
      }

      const amenitiesData = await amenitiesRes.json()
      if (amenitiesData.success) {
        setAmenitiesList(amenitiesData.amenities || [])
      }
    } catch (err) {
      console.error('Failed to load dashboard data:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!authLoading && user && user.role !== 'admin') {
      fetchDashboardData()
    }
  }, [authLoading, user?.id, user?.role])

  // Handle Profile Picture Upload and Update 
  const handleAvatarFileSelect = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setAvatarUploading(true)
    setAvatarNotice('Processing and updating profile picture...')

    try {
      const reader = new FileReader()
      reader.onload = async (event) => {
        const rawBase64 = event.target?.result

        // high image resolution before uploading to the server 
        const img = new window.Image()
        img.onload = async () => {
          const maxDim = 1200
          let width = img.width
          let height = img.height

          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width)
              width = maxDim
            } else {
              width = Math.round((width * maxDim) / height)
              height = maxDim
            }
          }

          const canvas = document.createElement('canvas')
          canvas.width = width
          canvas.height = height
          const ctx = canvas.getContext('2d')
          ctx.drawImage(img, 0, 0, width, height)
          const optimizedBase64 = canvas.toDataURL('image/jpeg', 0.92)

          const res = await fetch('/api/auth/profile', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ avatarUrl: optimizedBase64 }),
          })
          const data = await res.json()
          if (!res.ok || !data.success) {
            throw new Error(data.message || 'Failed to update avatar')
          }

          if (updateUser) {
            updateUser({ avatar: optimizedBase64, avatarUrl: optimizedBase64 })
          }

          setAvatarNotice('Profile picture updated successfully.')
          setTimeout(() => setAvatarNotice(''), 3000)
        }
        img.src = rawBase64
      }
      reader.readAsDataURL(file)
    } catch (err) {
      alert('Error updating picture: ' + err.message)
    } finally {
      setAvatarUploading(false)
    }
  }

  // Handle Image Selection for Property
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files || [])
    if (!files.length) return

    const combinedFiles = [...imageFiles, ...files].slice(0, 10)
    setImageFiles(combinedFiles)

    const newPreviews = files.map((file) => URL.createObjectURL(file))
    setImagePreviews((prev) => [...prev, ...newPreviews].slice(0, 10))
  }

  const handleRemoveImage = (index) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== index))
    setImagePreviews((prev) => prev.filter((_, i) => i !== index))
  }

  // Handle Form Change
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // Select Property Type
  const selectPropertyType = (type) => {
    setFormData((prev) => ({ ...prev, propertyType: type }))
  }

  // Toggle Amenity Selection
  const toggleAmenity = (amenityId) => {
    setFormData((prev) => {
      const exists = prev.selectedAmenities.includes(amenityId)
      return {
        ...prev,
        selectedAmenities: exists
          ? prev.selectedAmenities.filter((id) => id !== amenityId)
          : [...prev.selectedAmenities, amenityId],
      }
    })
  }

  // Submit New Property
  const handleSubmitProperty = async (e) => {
    e.preventDefault()
    setFormError('')
    setFormSuccess('')

    if (imageFiles.length === 0) {
      setFormError('Please upload at least 1 image of your property.')
      return
    }

    if (!formData.title || !formData.city || !formData.address || !formData.pricePerNight) {
      setFormError('Please fill in all required fields.')
      return
    }

    setFormSubmitting(true)

    try {
      const data = new FormData()
      data.append('title', formData.title)
      data.append('propertyType', formData.propertyType)
      data.append('country', formData.country)
      data.append('state', formData.state || formData.city)
      data.append('city', formData.city)
      data.append('address', formData.address)
      data.append('description', formData.description || 'Luxurious stay with premium amenities.')
      data.append('pricePerNight', formData.pricePerNight)
      data.append('cleaningFee', formData.cleaningFee || '0')
      data.append('bedrooms', formData.bedrooms)
      data.append('bathrooms', formData.bathrooms)
      data.append('maxGuests', formData.maxGuests)
      data.append('amenities', JSON.stringify(formData.selectedAmenities))

      imageFiles.forEach((file) => {
        data.append('images', file)
      })

      const res = await fetch('/api/host/properties', {
        method: 'POST',
        body: data,
      })

      const result = await res.json()

      if (!res.ok || !result.success) {
        throw new Error(result.message || 'Failed to submit property.')
      }

      setFormSuccess('Property submitted successfully! It is now pending admin review.')

      // Reset form
      setFormData({
        title: '',
        propertyType: 'Villa',
        city: '',
        state: '',
        country: 'India',
        address: '',
        description: '',
        pricePerNight: '',
        cleaningFee: '0',
        bedrooms: '1',
        bathrooms: '1',
        maxGuests: '2',
        checkInTime: '14:00',
        checkOutTime: '11:00',
        selectedAmenities: [],
      })
      setImageFiles([])
      setImagePreviews([])

      // Refresh list & automatically sync both My Properties and Profile Your Properties
      await fetchDashboardData()

      setTimeout(() => {
        handleTabChange('my-properties')
        setFormSuccess('')
      }, 1500)
    } catch (err) {
      setFormError(err.message)
    } finally {
      setFormSubmitting(false)
    }
  }

  // Delete Property
  const handleDeleteProperty = async (id) => {
    if (!confirm('Are you sure you want to delete this property? This action cannot be undone.')) return

    try {
      const res = await fetch(`/api/host/properties/${id}`, {
        method: 'DELETE',
      })
      const data = await res.json()
      if (data.success) {
        setProperties((prev) => prev.filter((p) => p.id !== id))
        fetchDashboardData()
      } else {
        alert(data.message || 'Failed to delete property')
      }
    } catch (err) {
      alert('Error deleting property: ' + err.message)
    }
  }

  // Open Edit Modal
  const openEditModal = (prop) => {
    setEditingProperty({
      id: prop.id,
      title: prop.title || '',
      propertyType: prop.propertyType || 'Villa',
      city: prop.city || '',
      state: prop.state || '',
      country: prop.country || 'India',
      address: prop.address || '',
      description: prop.description || '',
      pricePerNight: prop.pricePerNight,
      cleaningFee: prop.cleaningFee || 0,
      bedrooms: prop.bedrooms,
      bathrooms: prop.bathrooms,
      maxGuests: prop.maxGuests,
      keptImages: prop.images || [],
      newImageFiles: [],
      newImagePreviews: [],
    })
    setEditError('')
  }

  // Save Edited Property
  const handleSaveEdit = async (e) => {
    e.preventDefault()
    setEditError('')

    const totalPhotos =
      (editingProperty.keptImages?.length || 0) + (editingProperty.newImageFiles?.length || 0)
    if (totalPhotos === 0) {
      setEditError('Property must have at least 1 photo. Please upload a new photo before saving.')
      return
    }

    setEditLoading(true)

    try {
      const formPayload = new FormData()
      formPayload.append('title', editingProperty.title)
      formPayload.append('propertyType', editingProperty.propertyType)
      formPayload.append('city', editingProperty.city)
      formPayload.append('state', editingProperty.state)
      formPayload.append('country', editingProperty.country)
      formPayload.append('address', editingProperty.address)
      formPayload.append('description', editingProperty.description)
      formPayload.append('pricePerNight', editingProperty.pricePerNight)
      formPayload.append('cleaningFee', editingProperty.cleaningFee || 0)
      formPayload.append('bedrooms', editingProperty.bedrooms)
      formPayload.append('bathrooms', editingProperty.bathrooms)
      formPayload.append('maxGuests', editingProperty.maxGuests)
      formPayload.append(
        'existingImageIds',
        JSON.stringify((editingProperty.keptImages || []).map((img) => img.id))
      )

      ;(editingProperty.newImageFiles || []).forEach((file) => {
        formPayload.append('images', file)
      })

      const res = await fetch(`/api/host/properties/${editingProperty.id}`, {
        method: 'PUT',
        body: formPayload,
      })
      const data = await res.json()

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to update property.')
      }

      setEditingProperty(null)
      fetchDashboardData()
    } catch (err) {
      setEditError(err.message)
    } finally {
      setEditLoading(false)
    }
  }

  // Save Profile Changes
  const handleSaveProfile = async (e) => {
    e.preventDefault()
    setProfileSaving(true)
    setProfileMessage('')

    try {
      const res = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: profileForm.name,
          phoneNumber: profileForm.phoneNumber,
        }),
      })

      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to update profile.')
      }

      if (updateUser) {
        updateUser({ name: data.user.name, phoneNumber: data.user.phoneNumber })
      }

      setIsEditProfileOpen(false)
    } catch (err) {
      setProfileMessage(err.message)
    } finally {
      setProfileSaving(false)
    }
  }

  // Send Direct Message to Guest
  const handleSendMessage = (e) => {
    e.preventDefault()
    if (!messageText.trim()) return

    setMessageSentNotice('Message delivered successfully to guest.')
    setTimeout(() => {
      setMessageSentNotice('')
      setMessageText('')
      setMessageGuestBooking(null)
    }, 1500)
  }

  // Copy helper
  const copyToClipboard = (text, fieldName) => {
    navigator.clipboard.writeText(text)
    setCopiedField(fieldName)
    setTimeout(() => setCopiedField(''), 2000)
  }

  // Filtered properties
  const filteredProperties = properties.filter((p) => {
    const q = searchQuery.toLowerCase()
    return (
      p.title?.toLowerCase().includes(q) ||
      p.city?.toLowerCase().includes(q) ||
      p.propertyType?.toLowerCase().includes(q)
    )
  })

  // Filtered bookings
  const filteredBookings = bookings.filter((b) => {
    const now = new Date()
    const start = new Date(b.startDate)
    const end = new Date(b.endDate)

    if (reservationFilter === 'upcoming') {
      return start > now && b.status !== 'cancelled'
    }
    if (reservationFilter === 'completed') {
      return end < now || b.status === 'completed'
    }
    if (reservationFilter === 'cancelled') {
      return b.status === 'cancelled'
    }
    if (reservationFilter === 'confirmed') {
      return b.status === 'confirmed' || (start <= now && end >= now)
    }
    return true
  })

  const handleHostLogout = async () => {
    if (logout) await logout()
    router.push('/sign-in')
  }

  const handleSwitchToHostAccount = async () => {
    if (logout) await logout()
    router.push('/sign-in?redirect_url=/host/dashboard')
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-xs font-semibold text-slate-500">
        Verifying your account session...
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-lg max-w-md w-full p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-velvet-50 text-velvet-800 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h1 className="text-xl font-black text-slate-900">Host Sign In Required</h1>
          <p className="text-xs text-slate-500 leading-relaxed">
            Please sign in with your Host account to manage your properties, reservations, and earnings.
          </p>
          <div className="pt-2 flex flex-col gap-2.5">
            <Link
              href="/sign-in?redirect_url=/host/dashboard"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-velvet-800 hover:bg-velvet-900 text-white text-xs font-bold rounded-full shadow-sm transition"
            >
              <span>Sign in to Host Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/"
              className="w-full px-5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-full transition"
            >
              Return to Home
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (user.role === 'admin') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-lg max-w-md w-full p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h1 className="text-xl font-black text-slate-900">Signed In as Super Admin</h1>
          <p className="text-xs text-slate-500 leading-relaxed">
            Your browser is currently logged in as <span className="font-bold text-slate-800">{user.email}</span> (Admin). Because Admin and Host sessions cannot share the same browser login, please switch to your Host account to view your properties.
          </p>
          <div className="pt-2 flex flex-col gap-2.5">
            <button
              onClick={handleSwitchToHostAccount}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-velvet-800 hover:bg-velvet-900 text-white text-xs font-bold rounded-full shadow-sm transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout Admin & Sign In as Host</span>
            </button>
            <Link
              href="/admin/dashboard"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-full transition"
            >
              <span>Go to Admin Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Hidden File Input for Profile Picture Upload */}
      <input
        type="file"
        ref={avatarInputRef}
        accept="image/jpeg,image/png,image/webp"
        onChange={handleAvatarFileSelect}
        className="hidden"
      />

      {/* Modular Sidebar + Mobile Drawer + Mobile Bottom Bar */}
      <HostSidebar
        activeTab={activeTab}
        onTabChange={handleTabChange}
        user={user}
        propertiesCount={properties.length}
        bookingsCount={bookings.length}
        onOpenFullAvatar={() => setIsFullAvatarOpen(true)}
        logout={handleHostLogout}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen min-w-0">
        {/* Modular Topbar */}
        <HostTopbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onAddPropertyClick={() => handleTabChange('add-property')}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        {/* Dynamic Tab Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8">
          {activeTab === 'overview' && (
            <OverviewTab
              user={user}
              properties={properties}
              bookings={bookings}
              earnings={earnings}
              loading={loading}
              onTabChange={handleTabChange}
            />
          )}

          {activeTab === 'add-property' && (
            <AddPropertyTab
              formData={formData}
              handleInputChange={handleInputChange}
              selectPropertyType={selectPropertyType}
              toggleAmenity={toggleAmenity}
              amenitiesList={amenitiesList}
              imagePreviews={imagePreviews}
              handleImageChange={handleImageChange}
              handleRemoveImage={handleRemoveImage}
              handleSubmitProperty={handleSubmitProperty}
              formSubmitting={formSubmitting}
              formError={formError}
              formSuccess={formSuccess}
              fileInputRef={fileInputRef}
            />
          )}

          {activeTab === 'my-properties' && (
            <MyPropertiesTab
              filteredProperties={filteredProperties}
              loading={loading}
              searchQuery={searchQuery}
              onTabChange={handleTabChange}
              openEditModal={openEditModal}
              handleDeleteProperty={handleDeleteProperty}
            />
          )}

          {activeTab === 'bookings' && (
            <ReservationsTab
              bookingStats={bookingStats}
              bookings={bookings}
              reservationFilter={reservationFilter}
              setReservationFilter={setReservationFilter}
              filteredBookings={filteredBookings}
              loading={loading}
              setSelectedBookingDetails={setSelectedBookingDetails}
              setContactGuestBooking={setContactGuestBooking}
              setMessageGuestBooking={setMessageGuestBooking}
              setReviewBooking={setReviewBooking}
            />
          )}

          {activeTab === 'earnings' && (
            <EarningsTab
              earnings={earnings}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileTab
              user={user}
              profileForm={profileForm}
              avatarNotice={avatarNotice}
              setIsEditProfileOpen={setIsEditProfileOpen}
              setIsFullAvatarOpen={setIsFullAvatarOpen}
              avatarInputRef={avatarInputRef}
              avatarUploading={avatarUploading}
              properties={properties}
              bookings={bookings}
              earnings={earnings}
              onTabChange={handleTabChange}
            />
          )}
        </main>
      </div>

      {/* Modular Modals */}
      <ReservationDetailsModal
        selectedBookingDetails={selectedBookingDetails}
        onClose={() => setSelectedBookingDetails(null)}
        copyToClipboard={copyToClipboard}
        copiedField={copiedField}
      />

      <ContactGuestModal
        contactGuestBooking={contactGuestBooking}
        onClose={() => setContactGuestBooking(null)}
        copyToClipboard={copyToClipboard}
        copiedField={copiedField}
      />

      <DirectMessageModal
        messageGuestBooking={messageGuestBooking}
        onClose={() => setMessageGuestBooking(null)}
        messageText={messageText}
        setMessageText={setMessageText}
        handleSendMessage={handleSendMessage}
        messageSentNotice={messageSentNotice}
      />

      <ViewReviewModal
        reviewBooking={reviewBooking}
        onClose={() => setReviewBooking(null)}
      />

      <EditProfileModal
        isEditProfileOpen={isEditProfileOpen}
        onClose={() => setIsEditProfileOpen(false)}
        profileForm={profileForm}
        setProfileForm={setProfileForm}
        handleSaveProfile={handleSaveProfile}
        profileSaving={profileSaving}
        profileMessage={profileMessage}
        user={user}
        avatarInputRef={avatarInputRef}
        avatarUploading={avatarUploading}
      />

      <EditPropertyModal
        editingProperty={editingProperty}
        setEditingProperty={setEditingProperty}
        onClose={() => setEditingProperty(null)}
        handleSaveEdit={handleSaveEdit}
        editLoading={editLoading}
        editError={editError}
      />

      <EnlargedPhotoModal
        isFullAvatarOpen={isFullAvatarOpen}
        onClose={() => setIsFullAvatarOpen(false)}
        user={user}
        avatarInputRef={avatarInputRef}
        avatarUploading={avatarUploading}
      />
    </div>
  )
}
