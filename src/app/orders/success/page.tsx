import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function OrderSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string }>
}) {
  const { orderId } = await searchParams
  const session = await getSession()
  if (!session) redirect('/auth/login')
  if (!orderId) redirect('/')

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      restaurant: true,
      items: { include: { menuItem: true } },
    },
  })

  if (!order || order.userId !== session.userId) redirect('/')

  return (
    <div style={{ maxWidth: 480, margin: '40px auto 0', textAlign: 'center' }}>
      {/* 성공 애니메이션 영역 */}
      <div style={{
        background: 'white',
        borderRadius: 24,
        padding: '48px 32px 40px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
        marginBottom: 16,
      }}>
        {/* 체크 아이콘 */}
        <div style={{
          width: 80, height: 80,
          background: 'linear-gradient(135deg, #2AC1BC, #1fa8a4)',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 20px',
          fontSize: 36,
          boxShadow: '0 8px 24px rgba(42,193,188,0.35)',
        }}>
          ✓
        </div>

        <h1 style={{ fontSize: 22, fontWeight: 900, color: '#191919', marginBottom: 8 }}>
          주문이 접수됐어요!
        </h1>
        <p style={{ fontSize: 14, color: '#888', marginBottom: 32 }}>
          {order.restaurant.name}에서 맛있게 준비 중이에요 🍳
        </p>

        {/* 상태 타임라인 */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 0, marginBottom: 32,
        }}>
          {(['접수', '배달중', '완료'] as const).map((step, i) => {
            const active = step === '접수'
            const colors = { '접수': '#2AC1BC', '배달중': '#4A90E2', '완료': '#52C41A' }
            const emojis = { '접수': '📋', '배달중': '🛵', '완료': '✅' }
            return (
              <div key={step} style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: '50%',
                    background: active ? colors[step] : '#F0F0F0',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 20, margin: '0 auto 6px',
                    boxShadow: active ? `0 4px 12px ${colors[step]}55` : 'none',
                    transition: 'all 0.3s',
                  }}>
                    {emojis[step]}
                  </div>
                  <div style={{
                    fontSize: 12, fontWeight: active ? 800 : 500,
                    color: active ? colors[step] : '#CCC',
                  }}>
                    {step}
                  </div>
                </div>
                {i < 2 && (
                  <div style={{
                    width: 48, height: 2,
                    background: '#F0F0F0',
                    margin: '0 4px', marginTop: -14,
                  }} />
                )}
              </div>
            )
          })}
        </div>

        {/* 주문 요약 */}
        <div style={{
          background: '#F8F8F8', borderRadius: 14,
          padding: '16px 20px', textAlign: 'left',
        }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#555', marginBottom: 10 }}>
            주문 내역
          </div>
          {order.items.map((item) => (
            <div key={item.id} style={{
              display: 'flex', justifyContent: 'space-between',
              fontSize: 13, color: '#666', paddingBottom: 6,
            }}>
              <span>{item.menuItem.name} × {item.quantity}</span>
              <span style={{ fontWeight: 600 }}>{(item.price * item.quantity).toLocaleString()}원</span>
            </div>
          ))}
          <div style={{
            borderTop: '1px dashed #E0E0E0', marginTop: 8, paddingTop: 10,
            display: 'flex', justifyContent: 'space-between',
          }}>
            <span style={{ fontSize: 14, fontWeight: 800, color: '#191919' }}>합계</span>
            <span style={{ fontSize: 16, fontWeight: 900, color: '#2AC1BC' }}>
              {order.totalPrice.toLocaleString()}원
            </span>
          </div>
        </div>
      </div>

      {/* 버튼 */}
      <div style={{ display: 'flex', gap: 10 }}>
        <Link href="/orders" style={{
          flex: 1, padding: '14px',
          background: '#2AC1BC', color: 'white',
          textDecoration: 'none', borderRadius: 12,
          fontWeight: 800, fontSize: 15, textAlign: 'center',
        }}>
          주문 내역 보기
        </Link>
        <Link href="/" style={{
          flex: 1, padding: '14px',
          background: 'white', color: '#555',
          textDecoration: 'none', borderRadius: 12,
          fontWeight: 700, fontSize: 15, textAlign: 'center',
          border: '1.5px solid #E8E8E8',
        }}>
          계속 주문하기
        </Link>
      </div>
    </div>
  )
}
