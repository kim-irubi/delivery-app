import { getRestaurantWithMenu, getRestaurantReviews } from '@/lib/data'
import { notFound } from 'next/navigation'
import MenuSection from './MenuSection'
import Link from 'next/link'
import FoodImage from '@/components/FoodImage'
import { CATEGORY_META, getRestaurantImage } from '@/lib/categoryImages'

export default async function RestaurantPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const [restaurant, reviews] = await Promise.all([
    getRestaurantWithMenu(id),
    getRestaurantReviews(id),
  ])

  if (!restaurant) notFound()

  const meta = CATEGORY_META[restaurant.category] ?? { emoji: '🍽️', bg: '#F5F5F5' }
  const imgSrc = getRestaurantImage(restaurant.name, restaurant.category)

  const avgRating = reviews.length
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : null

  return (
    <div>
      <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#888', fontSize: 14, textDecoration: 'none', marginBottom: 16 }}>
        ← 식당 목록으로
      </Link>

      {/* 식당 헤더 */}
      <div style={{ background: 'white', borderRadius: 20, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: 20 }}>
        <div style={{ position: 'relative', height: 200, background: meta.bg }}>
          <FoodImage src={imgSrc} alt={restaurant.name} fallbackEmoji={meta.emoji} fallbackBg={meta.bg} priority sizes="(max-width: 1080px) 100vw, 1080px" />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)' }} />
          <div style={{ position: 'absolute', top: 14, right: 14, background: '#2AC1BC', color: 'white', fontSize: 13, fontWeight: 700, padding: '4px 12px', borderRadius: 20 }}>
            {meta.emoji} {restaurant.category}
          </div>
          <div style={{ position: 'absolute', bottom: 16, left: 20, color: 'white' }}>
            <h1 style={{ fontSize: 24, fontWeight: 900, margin: 0, textShadow: '0 1px 4px rgba(0,0,0,0.4)' }}>
              {restaurant.name}
            </h1>
          </div>
        </div>

        <div style={{ padding: '16px 24px 20px' }}>
          <p style={{ fontSize: 14, color: '#888', lineHeight: 1.6, margin: '0 0 14px' }}>
            {restaurant.description}
          </p>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            <div style={{ fontSize: 13, color: '#555', display: 'flex', alignItems: 'center', gap: 4 }}>
              🍽️ <span>메뉴 {restaurant.menuItems.length}개</span>
            </div>
            <div style={{ fontSize: 13, color: '#555', display: 'flex', alignItems: 'center', gap: 4 }}>
              🚀 <span>빠른 배달</span>
            </div>
            <div style={{ fontSize: 13, color: '#555', display: 'flex', alignItems: 'center', gap: 4 }}>
              🆓 <span>배달비 무료</span>
            </div>
            {avgRating !== null && (
              <div style={{ fontSize: 13, color: '#F59E0B', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
                ⭐ <span>{avgRating.toFixed(1)} <span style={{ color: '#AAA', fontWeight: 400 }}>({reviews.length}개 리뷰)</span></span>
              </div>
            )}
          </div>
        </div>
      </div>

      <MenuSection restaurant={restaurant} menuItems={restaurant.menuItems} />

      {/* 리뷰 섹션 */}
      {reviews.length > 0 && (
        <div style={{ marginTop: 24, background: 'white', borderRadius: 20, padding: '20px 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <h2 style={{ fontSize: 18, fontWeight: 900, color: '#191919', margin: 0 }}>리뷰</h2>
            <span style={{ fontSize: 14, color: '#F59E0B', fontWeight: 700 }}>
              ⭐ {avgRating!.toFixed(1)}
            </span>
            <span style={{ fontSize: 13, color: '#AAA' }}>{reviews.length}개</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {reviews.map((review) => (
              <div key={review.id} style={{ borderBottom: '1px solid #F5F5F5', paddingBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: '#191919' }}>{review.user.name}</span>
                    <span style={{ fontSize: 13, color: '#F59E0B' }}>{'⭐'.repeat(review.rating)}</span>
                  </div>
                  <span style={{ fontSize: 11, color: '#CCC' }}>
                    {new Date(review.createdAt).toLocaleDateString('ko-KR')}
                  </span>
                </div>
                {review.content && (
                  <div style={{ fontSize: 13, color: '#666', lineHeight: 1.5 }}>{review.content}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
