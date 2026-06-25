import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { redirect } from 'next/navigation'
import StatusButton from '@/app/orders/StatusButton'

const STATUS_META: Record<string, { color: string; bg: string; emoji: string }> = {
  접수:  { color: '#E67700', bg: '#FFF3CD', emoji: '📋' },
  배달중: { color: '#0066CC', bg: '#D6E4FF', emoji: '🛵' },
  완료:  { color: '#2d8a4e', bg: '#D4F5E3', emoji: '✅' },
}

const NEXT_STATUS: Record<string, string> = { 접수: '배달중', 배달중: '완료' }
const NEXT_LABEL: Record<string, string> = { 접수: '🛵 배달 시작', 배달중: '✅ 배달 완료' }

export default async function AdminPage() {
  const session = await getSession()
  if (!session) redirect('/auth/login')
  if (!session.isAdmin) redirect('/')

  const orders = await prisma.order.findMany({
    include: {
      user: { select: { name: true, email: true } },
      restaurant: true,
      items: { include: { menuItem: true } },
    },
    orderBy: { createdAt: 'desc' },
  })

  const stats = {
    total: orders.length,
    접수: orders.filter(o => o.status === '접수').length,
    배달중: orders.filter(o => o.status === '배달중').length,
    완료: orders.filter(o => o.status === '완료').length,
  }

  return (
    <div style={{ maxWidth: 760, margin: '0 auto' }}>
      {/* 헤더 */}
      <div style={{
        background: 'linear-gradient(135deg, #191919 0%, #333 100%)',
        borderRadius: 20, padding: '24px 28px', marginBottom: 24, color: 'white',
      }}>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 6 }}>관리자 패널</div>
        <h1 style={{ fontSize: 22, fontWeight: 900, margin: '0 0 16px' }}>주문 관리</h1>
        <div style={{ display: 'flex', gap: 16 }}>
          {[
            { label: '전체', value: stats.total, color: '#AAA' },
            { label: '📋 접수', value: stats.접수, color: '#FFBD2E' },
            { label: '🛵 배달중', value: stats.배달중, color: '#4A90E2' },
            { label: '✅ 완료', value: stats.완료, color: '#52C41A' },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 22, fontWeight: 900, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 주문 목록 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#AAA', fontSize: 16 }}>
            아직 주문이 없습니다
          </div>
        ) : orders.map((order) => {
          const sm = STATUS_META[order.status] ?? STATUS_META['접수']
          const nextStatus = NEXT_STATUS[order.status]
          const nextLabel = NEXT_LABEL[order.status]

          return (
            <div key={order.id} style={{
              background: 'white', borderRadius: 16,
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden',
            }}>
              <div style={{
                padding: '14px 20px', borderBottom: '1px solid #F5F5F5',
                display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
              }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  {/* 상태 뱃지 */}
                  <div style={{
                    background: sm.bg, color: sm.color,
                    fontSize: 12, fontWeight: 800,
                    padding: '5px 12px', borderRadius: 16, whiteSpace: 'nowrap',
                  }}>
                    {sm.emoji} {order.status}
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 15, color: '#191919' }}>
                      {order.restaurant.name}
                    </div>
                    <div style={{ fontSize: 12, color: '#AAA', marginTop: 2 }}>
                      {order.user.name} ({order.user.email}) ·{' '}
                      {new Date(order.createdAt).toLocaleString('ko-KR', {
                        month: 'short', day: 'numeric',
                        hour: '2-digit', minute: '2-digit',
                      })}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                  <span style={{ fontSize: 15, fontWeight: 900, color: '#2AC1BC' }}>
                    {order.totalPrice.toLocaleString()}원
                  </span>
                  {nextStatus && nextLabel ? (
                    <StatusButton orderId={order.id} currentStatus={order.status} label={nextLabel} />
                  ) : (
                    <div style={{
                      fontSize: 12, color: '#52C41A', fontWeight: 700,
                      background: '#D4F5E3', padding: '6px 12px', borderRadius: 16,
                    }}>
                      완료 🎉
                    </div>
                  )}
                </div>
              </div>

              {/* 주문 아이템 요약 */}
              <div style={{ padding: '10px 20px', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {order.items.map(item => (
                  <span key={item.id} style={{
                    fontSize: 12, background: '#F5F5F5', color: '#555',
                    padding: '3px 8px', borderRadius: 6,
                  }}>
                    {item.menuItem.name} ×{item.quantity}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
