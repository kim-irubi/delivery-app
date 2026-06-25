import { CATEGORY_META, getRestaurantImage } from '@/lib/categoryImages'
import Link from 'next/link'
import FoodImage from '@/components/FoodImage'
import SearchBar from '@/components/SearchBar'
import HeroBanner from '@/components/HeroBanner'
import { Suspense } from 'react'
import { getRestaurants, getCategories, getRestaurantCount } from '@/lib/data'

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>
}) {
  const { category, search } = await searchParams

  const [restaurants, categories, totalCount] = await Promise.all([
    getRestaurants(category, search),
    getCategories(),
    getRestaurantCount(),
  ])

  return (
    <div>
      {/* 히어로 배너 — 클라이언트에서 부드럽게 전환 */}
      <HeroBanner totalCount={totalCount} />

      {/* 검색창 */}
      <Suspense fallback={
        <div style={{
          height: 50, background: 'white', borderRadius: 50,
          border: '2px solid #E8E8E8', marginBottom: 20,
          boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
        }} />
      }>
        <SearchBar initialValue={search} />
      </Suspense>

      {/* 카테고리 필터 */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 4 }}>
          <Link href={search ? `/?search=${encodeURIComponent(search)}` : '/'} style={{ textDecoration: 'none', flexShrink: 0 }}>
            <div style={{
              padding: '10px 18px', borderRadius: 50,
              background: !category ? '#2AC1BC' : 'white',
              color: !category ? 'white' : '#555',
              border: `1.5px solid ${!category ? '#2AC1BC' : '#E8E8E8'}`,
              fontSize: 14, fontWeight: 700, whiteSpace: 'nowrap',
            }}>
              🏠 전체
            </div>
          </Link>
          {categories.map((c) => {
            const meta = CATEGORY_META[c.category] ?? { emoji: '🍽️' }
            const isActive = category === c.category
            const href = search
              ? `/?category=${encodeURIComponent(c.category)}&search=${encodeURIComponent(search)}`
              : `/?category=${encodeURIComponent(c.category)}`
            return (
              <Link key={c.category} href={href} style={{ textDecoration: 'none', flexShrink: 0 }}>
                <div style={{
                  padding: '10px 18px', borderRadius: 50,
                  background: isActive ? '#2AC1BC' : 'white',
                  color: isActive ? 'white' : '#555',
                  border: `1.5px solid ${isActive ? '#2AC1BC' : '#E8E8E8'}`,
                  fontSize: 14, fontWeight: 700, whiteSpace: 'nowrap',
                }}>
                  {meta.emoji} {c.category}
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {/* 섹션 타이틀 */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 16 }}>
        <h2 style={{ fontSize: 20, fontWeight: 900, color: '#191919' }}>
          🔥 인기 식당
        </h2>
        <span style={{ fontSize: 13, color: '#AAA' }}>{restaurants.length}개</span>
      </div>

      {/* 식당 그리드 */}
      {restaurants.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 0', color: '#AAA' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#555', marginBottom: 6 }}>
            {search ? `"${search}"에 해당하는 식당이 없어요` : '등록된 식당이 없습니다'}
          </div>
          {search && (
            <Link href="/" style={{ fontSize: 14, color: '#2AC1BC', fontWeight: 600, textDecoration: 'none' }}>
              전체 식당 보기 →
            </Link>
          )}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {restaurants.map((restaurant) => {
            const meta = CATEGORY_META[restaurant.category] ?? { emoji: '🍽️', bg: '#F5F5F5' }
            const imgSrc = getRestaurantImage(restaurant.name, restaurant.category)
            return (
              <Link key={restaurant.id} href={`/restaurants/${restaurant.id}`} style={{ textDecoration: 'none' }}>
                <div
                  className="restaurant-card"
                  style={{
                    background: 'white',
                    borderRadius: 16,
                    overflow: 'hidden',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                    cursor: 'pointer',
                    height: '100%',
                  }}
                >
                  <div style={{ position: 'relative', height: 160, background: meta.bg }}>
                    <FoodImage
                      src={imgSrc}
                      alt={restaurant.name}
                      fallbackEmoji={meta.emoji}
                      fallbackBg={meta.bg}
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div style={{
                      position: 'absolute', top: 10, right: 10,
                      background: 'rgba(0,0,0,0.55)', color: 'white',
                      fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 6,
                      zIndex: 1,
                    }}>
                      {meta.emoji} {restaurant.category}
                    </div>
                  </div>

                  <div style={{ padding: '14px 16px 16px' }}>
                    <div style={{ fontWeight: 800, fontSize: 16, color: '#191919', marginBottom: 4 }}>
                      {restaurant.name}
                    </div>
                    <div style={{ fontSize: 13, color: '#888', marginBottom: 10, lineHeight: 1.4 }} className="line-clamp-2">
                      {restaurant.description}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ fontSize: 12, color: '#2AC1BC', fontWeight: 700 }}>
                        메뉴 {restaurant._count.menuItems}개
                      </div>
                      <div style={{ fontSize: 12, color: '#2AC1BC', fontWeight: 700 }}>
                        주문하기 →
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
