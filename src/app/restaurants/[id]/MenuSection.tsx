'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

type MenuItem = {
  id: string
  name: string
  description: string | null
  price: number
}

type Restaurant = {
  id: string
  name: string
}

type CartItem = {
  menuItemId: string
  name: string
  price: number
  quantity: number
}

export default function MenuSection({
  restaurant,
  menuItems,
}: {
  restaurant: Restaurant
  menuItems: MenuItem[]
}) {
  const router = useRouter()
  const [cart, setCart] = useState<CartItem[]>([])

  function addToCart(item: MenuItem) {
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItemId === item.id)
      if (existing) {
        return prev.map((c) => c.menuItemId === item.id ? { ...c, quantity: c.quantity + 1 } : c)
      }
      return [...prev, { menuItemId: item.id, name: item.name, price: item.price, quantity: 1 }]
    })
  }

  function removeFromCart(menuItemId: string) {
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItemId === menuItemId)
      if (existing && existing.quantity > 1) {
        return prev.map((c) => c.menuItemId === menuItemId ? { ...c, quantity: c.quantity - 1 } : c)
      }
      return prev.filter((c) => c.menuItemId !== menuItemId)
    })
  }

  function getQuantity(menuItemId: string) {
    return cart.find((c) => c.menuItemId === menuItemId)?.quantity ?? 0
  }

  const totalPrice = cart.reduce((sum, c) => sum + c.price * c.quantity, 0)
  const totalItems = cart.reduce((sum, c) => sum + c.quantity, 0)

  function goToCart() {
    if (cart.length === 0) return
    const encoded = encodeURIComponent(JSON.stringify(cart))
    router.push(`/cart?restaurantId=${restaurant.id}&restaurantName=${encodeURIComponent(restaurant.name)}&items=${encoded}`)
  }

  return (
    <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
      {/* 메뉴 목록 */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 18, fontWeight: 800, color: '#191919', marginBottom: 14 }}>
          📋 전체 메뉴
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {menuItems.map((item) => {
            const qty = getQuantity(item.id)
            return (
              <div key={item.id} style={{
                background: 'white',
                borderRadius: 16,
                padding: '16px 18px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, color: '#191919', marginBottom: 3 }}>
                    {item.name}
                  </div>
                  {item.description && (
                    <div style={{ fontSize: 13, color: '#AAA', marginBottom: 6 }}>{item.description}</div>
                  )}
                  <div style={{ fontSize: 16, fontWeight: 800, color: '#2AC1BC' }}>
                    {item.price.toLocaleString()}원
                  </div>
                </div>

                {/* 수량 컨트롤 */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                  {qty > 0 && (
                    <>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        style={{
                          width: 32, height: 32, borderRadius: '50%',
                          border: '2px solid #2AC1BC', background: 'white',
                          color: '#2AC1BC', fontSize: 18, fontWeight: 700,
                          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}
                      >
                        −
                      </button>
                      <span style={{ fontSize: 16, fontWeight: 800, color: '#191919', minWidth: 20, textAlign: 'center' }}>
                        {qty}
                      </span>
                    </>
                  )}
                  <button
                    onClick={() => addToCart(item)}
                    style={{
                      width: 32, height: 32, borderRadius: '50%',
                      border: 'none', background: '#2AC1BC',
                      color: 'white', fontSize: 18, fontWeight: 700,
                      cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    +
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* 장바구니 패널 */}
      <div style={{ width: 280, flexShrink: 0, position: 'sticky', top: 80 }}>
        <div style={{
          background: 'white',
          borderRadius: 20,
          boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
          overflow: 'hidden',
        }}>
          {/* 헤더 */}
          <div style={{ background: '#2AC1BC', padding: '14px 18px' }}>
            <div style={{ color: 'white', fontWeight: 800, fontSize: 16 }}>
              🛒 내 장바구니
            </div>
            <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 2 }}>
              {restaurant.name}
            </div>
          </div>

          <div style={{ padding: '16px 18px' }}>
            {cart.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '24px 0', color: '#CCC' }}>
                <div style={{ fontSize: 36, marginBottom: 8 }}>🛒</div>
                <div style={{ fontSize: 13 }}>담긴 메뉴가 없습니다</div>
              </div>
            ) : (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
                  {cart.map((c) => (
                    <div key={c.menuItemId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ fontSize: 13, color: '#555' }}>
                        <span style={{ fontWeight: 700, color: '#191919' }}>{c.name}</span>
                        <span style={{ color: '#AAA' }}> × {c.quantity}</span>
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: '#191919' }}>
                        {(c.price * c.quantity).toLocaleString()}원
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ borderTop: '1px dashed #EEE', paddingTop: 12, marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: '#191919' }}>합계</span>
                    <span style={{ fontSize: 18, fontWeight: 900, color: '#2AC1BC' }}>
                      {totalPrice.toLocaleString()}원
                    </span>
                  </div>
                </div>
              </>
            )}

            <button
              onClick={goToCart}
              disabled={cart.length === 0}
              style={{
                width: '100%',
                padding: '14px',
                background: cart.length > 0 ? '#FFDE00' : '#F0F0F0',
                color: cart.length > 0 ? '#191919' : '#BBB',
                border: 'none',
                borderRadius: 12,
                fontSize: 15,
                fontWeight: 800,
                cursor: cart.length > 0 ? 'pointer' : 'not-allowed',
                transition: 'background 0.15s',
              }}
            >
              {cart.length > 0 ? `${totalItems}개 · ${totalPrice.toLocaleString()}원 주문하기 🚀` : '메뉴를 선택하세요'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
