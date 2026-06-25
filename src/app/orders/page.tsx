import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import ReviewForm from './ReviewForm'
import OrdersPoller from './OrdersPoller'

const STATUS_META: Record<string, { color: string; bg: string; emoji: string }> = {
  접수:  { color: '#E67700', bg: '#FFF3CD', emoji: '📋' },
  배달중: { color: '#0066CC', bg: '#D6E4FF', emoji: '🛵' },
  완료:  { color: '#2d8a4e', bg: '#D4F5E3', emoji: '✅' },
}

export default async function OrdersPage() {
  const session = await getSession()
  if (!session) redirect('/auth/login')

  const orders = await prisma.order.findMany({
    where: { userId: session.userId },
    include: {
      restaurant: true,
      items: { include: { menuItem: true } },
      review: true,
    },
    orderBy: { createdAt: 'desc' },
  })

  const hasPending = orders.some((o) => o.status !== '완료')

  return (
    <div style={{ maxWidth: 600, margin: '0 auto' }}>
      <div style={{ marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 900, color: '#191919', marginBottom: 4 }}>주문 내역</h1>
          <div style={{ fontSize: 14, color: '#888' }}>총 {orders.length}건의 주문</div>
        </div>
        <OrdersPoller hasPending={hasPending} />
      </div>

      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>📋</div>
          <div style={{ fontSize: 18, fontWeight: 800, color: '#191919', marginBottom: 8 }}>아직 주문 내역이 없어요</div>
          <div style={{ fontSize: 14, color: '#AAA', marginBottom: 24 }}>맛있는 음식을 주문해보세요!</div>
          <Link href="/" style={{
            background: '#2AC1BC', color: 'white', textDecoration: 'none',
            padding: '12px 28px', borderRadius: 12, fontSize: 15, fontWeight: 700,
          }}>
            식당 둘러보기
          </Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {orders.map((order) => {
            const sm = STATUS_META[order.status] ?? STATUS_META['접수']
            return (
              <div key={order.id} style={{
                background: 'white', borderRadius: 20,
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden',
              }}>
                {/* 카드 헤더 */}
                <div style={{
                  padding: '16px 20px', borderBottom: '1px solid #F5F5F5',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                }}>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 17, color: '#191919', marginBottom: 3 }}>
                      {order.restaurant.name}
                    </div>
                    <div style={{ fontSize: 12, color: '#AAA' }}>
                      {new Date(order.createdAt).toLocaleString('ko-KR', {
                        year: 'numeric', month: 'long', day: 'numeric',
                        hour: '2-digit', minute: '2-digit',
                      })}
                    </div>
                  </div>
                  <div style={{
                    background: sm.bg, color: sm.color,
                    fontSize: 13, fontWeight: 800,
                    padding: '6px 14px', borderRadius: 20,
                  }}>
                    {sm.emoji} {order.status}
                  </div>
                </div>

                {/* 상태 타임라인 */}
                <div style={{
                  padding: '14px 20px', borderBottom: '1px solid #F5F5F5',
                  display: 'flex', alignItems: 'center',
                }}>
                  {(() => {
                    const STATUS_ORDER = ['접수', '배달중', '완료'] as const
                    const statusIdx = STATUS_ORDER.indexOf(order.status as typeof STATUS_ORDER[number])
                    return STATUS_ORDER.map((step, i) => {
                      const stepMeta = STATUS_META[step]
                      const isDone = statusIdx >= i
                      return (
                        <div key={step} style={{ display: 'flex', alignItems: 'center', flex: i < 2 ? 1 : 'none' }}>
                          <div style={{ textAlign: 'center', minWidth: 52 }}>
                            <div style={{
                              width: 36, height: 36, borderRadius: '50%',
                              background: isDone ? stepMeta.bg : '#F5F5F5',
                              border: order.status === step ? `2px solid ${stepMeta.color}` : '2px solid transparent',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontSize: 16, margin: '0 auto 4px',
                            }}>
                              {stepMeta.emoji}
                            </div>
                            <div style={{
                              fontSize: 11, fontWeight: order.status === step ? 800 : 500,
                              color: isDone ? stepMeta.color : '#CCC',
                            }}>
                              {step}
                            </div>
                          </div>
                          {/* Bug A fix: connector is blue only when the NEXT step is also reached */}
                          {i < 2 && (
                            <div style={{
                              flex: 1, height: 2, marginBottom: 14,
                              background: statusIdx > i ? '#2AC1BC' : '#F0F0F0',
                            }} />
                          )}
                        </div>
                      )
                    })
                  })()}
                </div>

                {/* 주문 아이템 */}
                <div style={{ padding: '12px 20px', borderBottom: '1px solid #F5F5F5' }}>
                  {order.items.map((item) => (
                    <div key={item.id} style={{
                      display: 'flex', justifyContent: 'space-between', paddingBottom: 5, fontSize: 14,
                    }}>
                      <span style={{ color: '#555' }}>
                        {item.menuItem.name}<span style={{ color: '#CCC' }}> × {item.quantity}</span>
                      </span>
                      <span style={{ fontWeight: 600, color: '#191919' }}>
                        {(item.price * item.quantity).toLocaleString()}원
                      </span>
                    </div>
                  ))}
                </div>

                {/* 합계 */}
                <div style={{ padding: '14px 20px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontSize: 13, color: '#AAA' }}>합계 </span>
                    <span style={{ fontSize: 18, fontWeight: 900, color: '#2AC1BC' }}>
                      {order.totalPrice.toLocaleString()}원
                    </span>
                  </div>
                  {order.status === '완료' && (
                    <div style={{
                      fontSize: 13, color: '#52C41A', fontWeight: 700,
                      background: '#D4F5E3', padding: '7px 14px', borderRadius: 20,
                    }}>
                      배달 완료 🎉
                    </div>
                  )}
                </div>

                {/* 리뷰 영역 — 완료된 주문에만 */}
                {order.status === '완료' && (
                  <div style={{ padding: '0 20px 16px' }}>
                    {order.review ? (
                      <div style={{ background: '#FFFBEB', borderRadius: 12, padding: '12px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                          <span style={{ fontSize: 15 }}>{'⭐'.repeat(order.review.rating)}</span>
                          <span style={{ fontSize: 12, color: '#888' }}>내가 남긴 리뷰</span>
                        </div>
                        {order.review.content && (
                          <div style={{ fontSize: 13, color: '#555' }}>{order.review.content}</div>
                        )}
                      </div>
                    ) : (
                      <ReviewForm orderId={order.id} />
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
