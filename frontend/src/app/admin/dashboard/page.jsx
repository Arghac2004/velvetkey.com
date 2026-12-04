'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ShieldAlert, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

import AdminSidebar from '@/components/admin/AdminSidebar'
import AdminOverviewTab from '@/components/admin/tabs/AdminOverviewTab'
import AdminApprovalsTab from '@/components/admin/tabs/AdminApprovalsTab'
import AdminUsersTab from '@/components/admin/tabs/AdminUsersTab'
import RejectPropertyModal from '@/components/admin/modals/RejectPropertyModal'

export default function AdminDashboardPage() {
  const router = useRouter()
  const { user, isLoading: authLoading, logout } = useAuth()

  const [activeTab, setActiveTab] = useState('overview')
  const [stats, setStats] = useState({})
  const [properties, setProperties] = useState([])
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  const [statusFilter, setStatusFilter] = useState('pending')
  const [searchQuery, setSearchQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')

  const [actionLoadingId, setActionLoadingId] = useState(null)
  const [userActionLoadingId, setUserActionLoadingId] = useState(null)
  const [notice, setNotice] = useState({ type: '', text: '' })

  // Reject / Suspend Modal state
  const [rejectTarget, setRejectTarget] = useState(null)
  const [rejectReason, setRejectReason] = useState('')

  const showNotice = (type, text) => {
    setNotice({ type, text })
    setTimeout(() => setNotice({ type: '', text: '' }), 4000)
  }

  const fetchAdminData = async () => {
    setLoading(true)
    try {
      const [statsRes, propsRes, usersRes] = await Promise.all([
        fetch('/api/admin/stats'),
        fetch('/api/admin/properties?status=all'),
        fetch('/api/admin/users'),
      ])

      const statsData = await statsRes.json()
      if (statsData.success) setStats(statsData.stats || {})

      const propsData = await propsRes.json()
      if (propsData.success) setProperties(propsData.properties || [])

      const usersData = await usersRes.json()
      if (usersData.success) setUsers(usersData.users || [])
    } catch (err) {
      console.error('Failed to fetch admin dashboard data:', err)
      showNotice('error', 'Failed to load admin data from server.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!authLoading && user?.role === 'admin') {
      fetchAdminData()
    }
  }, [authLoading, user])

  const handleApproveProperty = async (propertyId) => {
    setActionLoadingId(propertyId)
    try {
      const res = await fetch(`/api/admin/properties/${propertyId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'approved' }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to approve property.')
      }
      showNotice('success', 'Property approved and published successfully.')
      await fetchAdminData()
    } catch (err) {+
      showNotice('error', err.message)
    } finally {
      setActionLoadingId(null)
    }
  }

  const handleOpenRejectModal = (property, nextStatus = 'rejected') => {
    setRejectTarget({ property, nextStatus })
    setRejectReason('')
  }

  const handleConfirmReject = async (e) => {
    e.preventDefault()
    if (!rejectTarget) return

    const { property, nextStatus } = rejectTarget
    setActionLoadingId(property.id)
    try {
      const res = await fetch(`/api/admin/properties/${property.id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: nextStatus,
          rejectionReason: rejectReason,
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to update property status.')
      }
      setRejectTarget(null)
      setRejectReason('')
      showNotice(
        'success',
        nextStatus === 'suspended'
          ? 'Property listing suspended.'
          : 'Property listing rejected with reason.'
      )
      await fetchAdminData()
    } catch (err) {
      showNotice('error', err.message)
    } finally {
      setActionLoadingId(null)
    }
  }

  const handleToggleUserStatus = async (userId, isActive) => {
    setUserActionLoadingId(userId)
    try {
      const res = await fetch(`/api/admin/users/${userId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive }),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to update account status.')
      }
      showNotice('success', data.message)
      await fetchAdminData()
    } catch (err) {                 
      showNotice('error', err.message)
    } finally {
      setUserActionLoadingId(null)
    }
  }

  const handleAdminLogout = async () => {
    if (logout) await logout()
    router.push('/sign-in')
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-xs font-semibold text-slate-500">
        Verifying admin session...
      </div>
    )
  }

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-lg max-w-md w-full p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h1 className="text-xl font-black text-slate-900">Admin Access Required</h1>
          <p className="text-xs text-slate-500 leading-relaxed">
            This portal is restricted strictly to VelvetKey Super Admin accounts. Please sign in with your administrator credentials to review and approve property listings.
          </p>
          <div className="pt-2 flex flex-col gap-2.5">
            <Link
              href="/sign-in?redirect_url=/admin/dashboard"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-velvet-800 hover:bg-velvet-900 text-white text-xs font-bold rounded-full shadow-sm transition"
            >
              <span>Sign in as Admin</span>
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

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <AdminSidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        user={user}
        pendingCount={stats.pendingProperties || 0}
        totalUsers={stats.totalUsers || users.length}
        logout={handleAdminLogout}
      />

      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-0 z-30">
          <div>
            <h2 className="text-sm font-bold text-slate-900">VelvetKey Administration</h2>
            <p className="text-[11px] text-slate-400">
              Signed in as {user.email}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchAdminData}
              className="px-4 py-1.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full transition cursor-pointer"
            >
              Refresh Data
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 sm:p-8 space-y-6">
          {notice.text && (
            <div
              className={`p-3.5 rounded-2xl border text-xs font-semibold flex items-center gap-2 ${
                notice.type === 'error'
                  ? 'bg-rose-50 border-rose-200 text-rose-800'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-800'
              }`}
            >
              {notice.type === 'error' ? (
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              )}
              <span>{notice.text}</span>
            </div>
          )}

          {activeTab === 'overview' && (
            <AdminOverviewTab
              stats={stats}
              properties={properties}
              loading={loading}
              onTabChange={setActiveTab}
              onApproveProperty={handleApproveProperty}
              onOpenRejectModal={handleOpenRejectModal}
              actionLoadingId={actionLoadingId}
            />
          )}

          {activeTab === 'approvals' && (
            <AdminApprovalsTab
              properties={properties}
              loading={loading}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onApproveProperty={handleApproveProperty}
              onOpenRejectModal={handleOpenRejectModal}
              actionLoadingId={actionLoadingId}
            />
          )}

          {activeTab === 'users' && (
            <AdminUsersTab
              users={users}
              loading={loading}
              roleFilter={roleFilter}
              setRoleFilter={setRoleFilter}
              currentUserId={user.id}
              onToggleUserStatus={handleToggleUserStatus}
              userActionLoadingId={userActionLoadingId}
            />
          )}
        </main>
      </div>

      <RejectPropertyModal
        target={rejectTarget}
        reason={rejectReason}
        setReason={setRejectReason}
        onClose={() => setRejectTarget(null)}
        onConfirm={handleConfirmReject}
        loading={actionLoadingId === rejectTarget?.property?.id}
      />
    </div>
  )
}
