'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { placeOrder } from '@/actions/orders'
import { Suspense, useState } from 'react'

type CartItem = {
  menuItemId: string
  name: string
  price: number
  quantity: number
}

function CartContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const restaurantId = searchParams.get('restaurantId') ?? ''
  const restaurantName = searchParams.get('restaurantName') ?? '식당'
  const rawItems = searchParams.get('items') ?? '[]'

  let items: CartItem[] = []
  try {
    items = JSON.parse(decodeURIComponent(rawItems))
  } catch {
    items = []
  }

  const totalPrice = items.reduce((sum, c) => sum + c.price * c.quantity, 0)
  const totalQty = items.reduce((sum, c) => sum + c.quantity, 0)

  async function handleOrder() {
    if (!restaurantId || items.length === 0) return
    setLoading(true)
    setError('')
    try {
      const result = await placeOrder(restaurantId, items)
      // placeOrder는 성공 시 redirect() → NEXT_REDIRECT 예외를 던지므로
      // 여기에 도달했다면 반드시 에러 응답
      if (result?.error) {
        setError(result.error)
        setLoading(false) // Bug 4 fix: only reset loading on error, not on redirect
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : ''
      if (msg.includes('NEXT_REDIRECT')) {
        // redirect 중 — 컴포넌트가 곧 언마운트되므로 state 변경 금지
        return
      }
      setError('주문 중 오류가 발생했습니다.')
      setLoading(false) // Bug 4 fix: only reset loading on actual error
    }
  }

  if (items.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 0' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🛒</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: '#191919', marginBottom: 8 }}>장바구니가 비어있어요</div>
        <div style={{ fontSize: 14, color: '#AAA', marginBottom: 24 }}>식당에서 메뉴를 담아주세요</div>
        <button
          onClick={() => router.push('/')}
          style={{ background: '#2AC1BC', color: 'white', border: 'none', padding: '12px 28px', borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: 'pointer' }}
        >
          식당 목록 보기
        </button>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: 520, margin: '0 auto' }}>
      {/* 헤더 */}
      <button
        onClick={() => router.back()}
        style={{ background: 'none', border: 'none', color: '#888', fontSize: 14, cursor: 'pointer', marginBottom: 16, padding: 0 }}
      >
        ← 돌아가기
      </button>
      <h1 style={{ fontSize: 24, fontWeight: 900, color: '#191919', marginBottom: 4 }}>주문 확인</h1>
      <div style={{ fontSize: 14, color: '#888', marginBottom: 24 }}>📍 {restaurantName}</div>

      {/* 주문 아이템 카드 */}
      <div style={{ background: 'white', borderRadius: 20, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: 16, overflow: 'hidden' }}>
        <div style={{ background: '#F8F8F8', padding: '14px 20px', fontWeight: 800, fontSize: 15, color: '#191919', borderBottom: '1px solid #EEE' }}>
          🍽️ 주문 메뉴 ({totalQty}개)
        </div>
        <div style={{ padding: '8px 0' }}>
          {items.map((item) => (
            <div key={item.menuItemId} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '14px 20px',
              borderBottom: '1px solid #F5F5F5',
            }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: '#191919' }}>{item.name}</div>
                <div style={{ fontSize: 13, color: '#AAA', marginTop: 2 }}>
                  {item.price.toLocaleString()}원 × {item.quantity}개
                </div>
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#191919' }}>
                {(item.price * item.quantity).toLocaleString()}원
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 결제 정보 */}
      <div style={{ background: 'white', borderRadius: 20, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: 20, padding: '20px' }}>
        <div style={{ fontWeight: 800, fontSize: 15, color: '#191919', marginBottom: 14 }}>💳 결제 정보</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#555', marginBottom: 8 }}>
          <span>상품 합계</span>
          <span>{totalPrice.toLocaleString()}원</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#555', marginBottom: 12 }}>
          <span>배달비</span>
          <span style={{ color: '#2AC1BC', fontWeight: 700 }}>무료</span>
        </div>
        <div style={{ borderTop: '2px solid #F0F0F0', paddingTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 16, fontWeight: 800, color: '#191919' }}>총 결제금액</span>
          <span style={{ fontSize: 22, fontWeight: 900, color: '#2AC1BC' }}>
            {totalPrice.toLocaleString()}원
          </span>
        </div>
      </div>

      {error && (
        <div style={{
          background: '#FFF2F2', border: '1px solid #FFCCC7', color: '#FF4D4D',
          fontSize: 13, padding: '12px 16px', borderRadius: 10, marginBottom: 16, fontWeight: 600,
        }}>
          ⚠️ {error}
        </div>
      )}

      {/* 주문 버튼 */}
      <button
        onClick={handleOrder}
        disabled={loading}
        style={{
          width: '100%',
          padding: '16px',
          background: loading ? '#DDD' : '#FFDE00',
          color: '#191919',
          border: 'none',
          borderRadius: 14,
          fontSize: 17,
          fontWeight: 900,
          cursor: loading ? 'not-allowed' : 'pointer',
          transition: 'background 0.15s',
        }}
      >
        {loading ? '주문 처리 중... 🔄' : `🚀 ${totalPrice.toLocaleString()}원 결제하기`}
      </button>

      <div style={{ textAlign: 'center', marginTop: 12, fontSize: 12, color: '#CCC' }}>
        주문 후 취소는 매장에 직접 문의해주세요
      </div>
    </div>
  )
}

export default function CartPage() {
  return (
    <Suspense fallback={
      <div style={{ textAlign: 'center', padding: '80px 0', color: '#CCC' }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>⏳</div>
        <div>로딩 중...</div>
      </div>
    }>
      <CartContent />
    </Suspense>
  )
}
