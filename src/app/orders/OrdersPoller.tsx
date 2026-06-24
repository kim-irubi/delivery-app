'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function OrdersPoller({ hasPending }: { hasPending: boolean }) {
  const router = useRouter()

  useEffect(() => {
    if (!hasPending) return
    const id = setInterval(() => router.refresh(), 4000)
    return () => clearInterval(id)
  }, [hasPending, router])

  if (!hasPending) return null

  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      fontSize: 12, color: '#2AC1BC', fontWeight: 600,
      background: '#E6FAFA', padding: '4px 10px', borderRadius: 20,
    }}>
      <span style={{ animation: 'spin 1.5s linear infinite', display: 'inline-block' }}>🔄</span>
      배달 현황 자동 갱신 중
      <style>{`@keyframes spin { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }`}</style>
    </div>
  )
}
