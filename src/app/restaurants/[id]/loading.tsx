export default function RestaurantLoading() {
  return (
    <div>
      {/* 뒤로가기 스켈레톤 */}
      <div className="skeleton" style={{ height: 16, width: 100, marginBottom: 16 }} />

      {/* 식당 헤더 카드 */}
      <div style={{ background: 'white', borderRadius: 20, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: 20 }}>
        <div className="skeleton" style={{ height: 200, borderRadius: 0 }} />
        <div style={{ padding: '16px 24px 20px' }}>
          <div className="skeleton" style={{ height: 14, width: '80%', marginBottom: 8 }} />
          <div className="skeleton" style={{ height: 14, width: '60%', marginBottom: 16 }} />
          <div style={{ display: 'flex', gap: 20 }}>
            <div className="skeleton" style={{ height: 13, width: 70 }} />
            <div className="skeleton" style={{ height: 13, width: 70 }} />
            <div className="skeleton" style={{ height: 13, width: 70 }} />
          </div>
        </div>
      </div>

      {/* 메뉴 + 사이드바 레이아웃 */}
      <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
        {/* 메뉴 목록 */}
        <div style={{ flex: 1 }}>
          <div className="skeleton" style={{ height: 22, width: 80, marginBottom: 16 }} />
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} style={{
              background: 'white', borderRadius: 14, padding: '16px',
              boxShadow: '0 2px 6px rgba(0,0,0,0.05)', marginBottom: 10,
              display: 'flex', gap: 14,
            }}>
              <div className="skeleton" style={{ width: 80, height: 80, borderRadius: 10, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div className="skeleton" style={{ height: 16, width: '50%', marginBottom: 8 }} />
                <div className="skeleton" style={{ height: 13, width: '80%', marginBottom: 4 }} />
                <div className="skeleton" style={{ height: 13, width: '60%', marginBottom: 12 }} />
                <div className="skeleton" style={{ height: 15, width: 70 }} />
              </div>
            </div>
          ))}
        </div>

        {/* 사이드바 */}
        <div style={{ width: 300, flexShrink: 0 }}>
          <div style={{ background: 'white', borderRadius: 16, padding: 20, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <div className="skeleton" style={{ height: 20, width: 80, marginBottom: 16 }} />
            <div className="skeleton" style={{ height: 48, borderRadius: 12 }} />
          </div>
        </div>
      </div>
    </div>
  )
}
