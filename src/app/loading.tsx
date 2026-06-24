export default function HomeLoading() {
  return (
    <div>
      {/* 히어로 배너 스켈레톤 — 항상 표시 */}
      <div style={{
        background: 'linear-gradient(135deg, #2AC1BC 0%, #1fa8a4 100%)',
        borderRadius: 20, padding: '32px 28px', marginBottom: 28,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ flex: 1 }}>
          <div style={{ height: 13, width: 120, background: 'rgba(255,255,255,0.3)', borderRadius: 6, marginBottom: 12 }} />
          <div style={{ height: 28, width: 200, background: 'rgba(255,255,255,0.4)', borderRadius: 6, marginBottom: 8 }} />
          <div style={{ height: 28, width: 160, background: 'rgba(255,255,255,0.4)', borderRadius: 6, marginBottom: 14 }} />
          <div style={{ height: 13, width: 100, background: 'rgba(255,255,255,0.25)', borderRadius: 6 }} />
        </div>
        <div style={{ fontSize: 80, opacity: 0.4 }}>🍔</div>
      </div>

      {/* 검색창 스켈레톤 */}
      <div className="skeleton" style={{ height: 50, borderRadius: 50, marginBottom: 20 }} />

      {/* 카테고리 필터 스켈레톤 */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 24, overflow: 'hidden' }}>
        {[80, 72, 72, 72, 72, 72].map((w, i) => (
          <div key={i} className="skeleton" style={{ height: 42, width: w, borderRadius: 50, flexShrink: 0 }} />
        ))}
      </div>

      {/* 섹션 타이틀 스켈레톤 */}
      <div className="skeleton" style={{ height: 26, width: 140, borderRadius: 6, marginBottom: 16 }} />

      {/* 식당 카드 그리드 스켈레톤 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} style={{ background: 'white', borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <div className="skeleton" style={{ height: 160, borderRadius: 0 }} />
            <div style={{ padding: '14px 16px 16px' }}>
              <div className="skeleton" style={{ height: 18, width: '60%', marginBottom: 8 }} />
              <div className="skeleton" style={{ height: 13, width: '90%', marginBottom: 4 }} />
              <div className="skeleton" style={{ height: 13, width: '75%', marginBottom: 12 }} />
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div className="skeleton" style={{ height: 12, width: 60 }} />
                <div className="skeleton" style={{ height: 12, width: 60 }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
