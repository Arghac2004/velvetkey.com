'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(undefined)

const STORAGE_KEY = 'velvetkey_user_session'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const syncSession = async () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored) {
          setUser(JSON.parse(stored))
        }

        const res = await fetch('/api/auth/me', { cache: 'no-store' })
        if (res.ok) {
          const data = await res.json()
          if (data.success && data.user) {
            setUser(data.user)
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data.user))
          }
        } else if (res.status === 401) {
          setUser(null)
          localStorage.removeItem(STORAGE_KEY)
        }
      } catch (e) {
        console.error('Failed to sync auth session', e)
      } finally {
        setIsLoading(false)
      }
    }

    syncSession()

    // Keep multiple browser tabs synchronized when switching accounts
    const handleStorageOrFocus = () => {
      syncSession()
    }
    window.addEventListener('focus', handleStorageOrFocus)
    window.addEventListener('storage', handleStorageOrFocus)
    return () => {
      window.removeEventListener('focus', handleStorageOrFocus)
      window.removeEventListener('storage', handleStorageOrFocus)
    }
  }, [])

  const login = async (email, password) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.message || 'Login failed')
      }
      setUser(data.user)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data.user))
      return data
    } catch (error) {
      throw error
    }
  }

  const register = async (userData) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.message || 'Registration failed')
      }
      setUser(data.user)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data.user))
      return data
    } catch (error) {
      throw error
    }
  }

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
    } catch (e) {
      console.error(e)
    } finally {
      setUser(null)
      localStorage.removeItem(STORAGE_KEY)
    }
  }

  const updateUser = (data) => {
    const updated = {
      ...user,
      ...data,
      avatar: data.avatar || data.avatarUrl || user?.avatar || user?.avatarUrl,
      avatarUrl: data.avatarUrl || data.avatar || user?.avatarUrl || user?.avatar,
    }
    setUser(updated)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  }

  const toggleHostMode = async () => {
    if (!user || user.role === 'admin') return
    if (user.role === 'guest') {
      try {
        const res = await fetch('/api/auth/become-host', { method: 'POST' })
        const data = await res.json()
        if (res.ok && data.success && data.user) {
          setUser(data.user)
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data.user))
          return
        }
      } catch (e) {
        console.error('Failed to switch to host role in database:', e)
      }
    }
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, toggleHostMode, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
