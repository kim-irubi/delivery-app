export default function OrdersLoading() {
  return (
    <div style={{ maxWidth: 600, margin: '0 auto' }}>
      {/* 헤더 */}
      <div style={{ marginBottom: 24 }}>
        <div className="skeleton" style={{ height: 28, width: 100, marginBottom: 8 }} />
        <div className="skeleton" style={{ height: 14, width: 80 }} />
      </div>

      {/* 주문 카드 */}
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} style={{
          background: 'white', borderRadius: 20, overflow: 'hidden',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: 14,
        }}>
          {/* 헤더 */}
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #F5F5F5', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="skeleton" style={{ height: 18, width: 120, marginBottom: 8 }} />
              <div className="skeleton" style={{ height: 12, width: 150 }} />
            </div>
            <div className="skeleton" style={{ height: 30, width: 70, borderRadius: 20 }} />
          </div>

          {/* 타임라인 */}
          <div style={{ padding: '14px 20px', borderBottom: '1px solid #F5F5F5', display: 'flex', alignItems: 'center' }}>
            {[0, 1, 2].map((j) => (
              <div key={j} style={{ display: 'flex', alignItems: 'center', flex: j < 2 ? 1 : 'none' }}>
                <div style={{ textAlign: 'center', minWidth: 52 }}>
                  <div className="skeleton" style={{ width: 36, height: 36, borderRadius: '50%', margin: '0 auto 4px' }} />
                  <div className="skeleton" style={{ height: 10, width: 30, margin: '0 auto' }} />
                </div>
                {j < 2 && <div className="skeleton" style={{ flex: 1, height: 2, marginBottom: 14 }} />}
              </div>
            ))}
          </div>

          {/* 아이템 */}
          <div style={{ padding: '12px 20px', borderBottom: '1px solid #F5F5F5' }}>
            <div className="skeleton" style={{ height: 14, width: '70%', marginBottom: 6 }} />
            <div className="skeleton" style={{ height: 14, width: '50%' }} />
          </div>

          {/* 합계 */}
          <div style={{ padding: '14px 20px' }}>
            <div className="skeleton" style={{ height: 20, width: 100 }} />
          </div>
        </div>
      ))}
    </div>
  )
}
