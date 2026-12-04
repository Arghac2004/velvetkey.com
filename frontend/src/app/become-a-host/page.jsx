'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function BecomeHostRedirectPage() {
  const router = useRouter()

  useEffect(() => {
    router.replace('/host/dashboard?tab=add-property')
  }, [router])

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 text-center">
      <div className="text-xs text-slate-500 font-semibold">
        Redirecting to VelvetKey Host Dashboard...
      </div>
    </div>
  )
}
