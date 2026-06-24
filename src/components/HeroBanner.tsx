'use client'

import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { CATEGORY_META } from '@/lib/categoryImages'

type State = { search: string; category: string }

function HeroBannerInner({ totalCount }: { totalCount: number }) {
  const searchParams = useSearchParams()
  const search = searchParams.get('search') ?? ''
  const category = searchParams.get('category') ?? ''

  const [current, setCurrent] = useState<State>({ search, category })
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (search === current.search && category === current.category) return
    setVisible(false)
    const t = setTimeout(() => {
      setCurrent({ search, category })
      setVisible(true)
    }, 180)
    return () => clearTimeout(t)
  }, [search, category])

  const emoji = current.search
    ? '🔍'
    : current.category
      ? (CATEGORY_META[current.category]?.emoji ?? '🍽️')
      : '🍔'

  const title = current.search
    ? `"${current.search}" 검색결과`
    : current.category
      ? `${CATEGORY_META[current.category]?.emoji ?? ''} ${current.category} 식당`
      : null

  return (
    <div style={{
      background: 'linear-gradient(135deg, #2AC1BC 0%, #1fa8a4 100%)',
      borderRadius: 20,
      padding: '32px 28px',
      marginBottom: 28,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      overflow: 'hidden',
      minHeight: 152,
    }}>
      <div style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0px)' : 'translateY(8px)',
        transition: 'opacity 0.2s ease, transform 0.2s ease',
      }}>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', fontWeight: 600, marginBottom: 6 }}>
          🛵 지금 바로 주문하세요
        </div>
        <div style={{ fontSize: 26, fontWeight: 900, color: 'white', lineHeight: 1.3, marginBottom: 4 }}>
          {title ?? (
            <>맛있는 음식을<br />빠르게 배달해드려요</>
          )}
        </div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', marginTop: 8 }}>
          전국 {totalCount}개 식당 운영 중
        </div>
      </div>

      <div style={{
        fontSize: 80,
        lineHeight: 1,
        flexShrink: 0,
        opacity: visible ? 1 : 0,
        transform: visible ? 'scale(1) rotate(0deg)' : 'scale(0.75) rotate(-10deg)',
        transition: 'opacity 0.2s ease, transform 0.25s ease',
      }}>
        {emoji}
      </div>
    </div>
  )
}

// useSearchParams는 Suspense 필요
import { Suspense } from 'react'

function BannerFallback({ totalCount }: { totalCount: number }) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #2AC1BC 0%, #1fa8a4 100%)',
      borderRadius: 20, padding: '32px 28px', marginBottom: 28,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      minHeight: 152,
    }}>
      <div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', fontWeight: 600, marginBottom: 6 }}>
          🛵 지금 바로 주문하세요
        </div>
        <div style={{ fontSize: 26, fontWeight: 900, color: 'white', lineHeight: 1.3, marginBottom: 4 }}>
          맛있는 음식을<br />빠르게 배달해드려요
        </div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', marginTop: 8 }}>
          전국 {totalCount}개 식당 운영 중
        </div>
      </div>
      <div style={{ fontSize: 80, lineHeight: 1, flexShrink: 0 }}>🍔</div>
    </div>
  )
}

export default function HeroBanner({ totalCount }: { totalCount: number }) {
  return (
    <Suspense fallback={<BannerFallback totalCount={totalCount} />}>
      <HeroBannerInner totalCount={totalCount} />
    </Suspense>
  )
}
