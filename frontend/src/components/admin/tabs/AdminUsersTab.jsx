'use client'

import React from 'react'
import { Users, ShieldCheck, CheckCircle2, XCircle, Mail, Phone } from 'lucide-react'

export default function AdminUsersTab({
  users = [],
  loading = false,
  roleFilter = 'all',
  setRoleFilter,
  currentUserId,
  onToggleUserStatus,
  userActionLoadingId = null,
}) {
  const filtered = users.filter((u) =>
    roleFilter === 'all' ? true : u.role === roleFilter
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Users & Hosts Directory</h1>
        <p className="text-xs text-slate-500 mt-1">
          Manage all registered hosts and guests, monitor account activity, and control access.
        </p>
      </div>

      {/* Role Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {['all', 'host', 'guest', 'admin'].map((r) => {
          const count = r === 'all' ? users.length : users.filter((u) => u.role === r).length
          const isActive = roleFilter === r
          return (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold capitalize transition cursor-pointer ${
                isActive
                  ? 'bg-velvet-800 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span>{r === 'all' ? 'All Accounts' : `${r}s`}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {loading ? (
        <div className="py-16 text-center text-xs text-slate-400">Loading users...</div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-sm max-w-md mx-auto">
          <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-900">No Accounts Found</h3>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-4">Account</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Properties / Bookings</th>
                  <th className="px-6 py-4">Joined</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filtered.map((u) => {
                  const isSelf = u.id === currentUserId
                  return (
                    <tr key={u.id} className="hover:bg-slate-50/70 transition">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-velvet-800 text-white font-bold flex items-center justify-center text-xs overflow-hidden shrink-0">
                            {u.avatarUrl ? (
                              <img src={u.avatarUrl} alt={u.name} className="w-full h-full object-cover" />
                            ) : (
                              <span>{(u.name || 'U').slice(0, 2).toUpperCase()}</span>
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">{u.name}</p>
                            <p className="text-[11px] text-slate-500 flex items-center gap-1">
                              <Mail className="w-3 h-3" />
                              {u.email}
                            </p>
                            {u.phoneNumber && (
                              <p className="text-[11px] text-slate-400 flex items-center gap-1">
                                <Phone className="w-3 h-3" />
                                {u.phoneNumber}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                            u.role === 'admin'
                              ? 'bg-amber-50 text-amber-800 border border-amber-200'
                              : u.role === 'host'
                              ? 'bg-velvet-50 text-velvet-800 border border-velvet-200'
                              : 'bg-slate-100 text-slate-700 border border-slate-200'
                          }`}
                        >
                          {u.role === 'admin' && <ShieldCheck className="w-3 h-3" />}
                          {u.role}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        <span className="font-semibold text-slate-900">{u._count?.properties || 0}</span> listings,{' '}
                        <span className="font-semibold text-slate-900">{u._count?.bookings || 0}</span> bookings
                      </td>

                      <td className="px-6 py-4 text-slate-500">
                        {new Date(u.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </td>

                      <td className="px-6 py-4">
                        {u.isActive ? (
                          <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-emerald-200">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            Active
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-800 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-rose-200">
                            <XCircle className="w-3 h-3 text-rose-600" />
                            Deactivated
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-4 text-right">
                        {isSelf ? (
                          <span className="text-[11px] font-semibold text-slate-400">Current Admin</span>
                        ) : (
                          <button
                            onClick={() => onToggleUserStatus(u.id, !u.isActive)}
                            disabled={userActionLoadingId === u.id}
                            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer disabled:opacity-50 ${
                              u.isActive
                                ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
                                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                            }`}
                          >
                            {userActionLoadingId === u.id
                              ? 'Updating...'
                              : u.isActive
                              ? 'Deactivate'
                              : 'Activate'}
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
