'use client'

import { useState, useTransition } from 'react'
import { createReview } from '@/actions/reviews'

export default function ReviewForm({ orderId }: { orderId: string }) {
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [content, setContent] = useState('')
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const [pending, startTransition] = useTransition()

  if (done) {
    return (
      <div style={{
        background: '#F0FDF4', borderRadius: 12, padding: '12px 16px',
        fontSize: 13, color: '#2d8a4e', fontWeight: 700, textAlign: 'center',
      }}>
        ✅ 리뷰가 등록됐어요! 감사합니다 😊
      </div>
    )
  }

  function handleSubmit() {
    if (rating === 0) { setError('별점을 선택해주세요.'); return }
    startTransition(async () => {
      const result = await createReview(orderId, rating, content)
      if (result?.error) { setError(result.error); return }
      setDone(true)
    })
  }

  return (
    <div style={{ background: '#FAFAFA', borderRadius: 12, padding: '14px 16px' }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: '#555', marginBottom: 10 }}>
        리뷰 남기기
      </div>

      {/* 별점 */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 10 }}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => setRating(star)}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: 28, padding: '0 2px',
              filter: star <= (hover || rating)
                ? 'drop-shadow(0 0 2px rgba(255,193,7,0.6))'
                : 'grayscale(1) opacity(0.3)',
              transition: 'filter 0.1s',
            }}
          >
            ⭐
          </button>
        ))}
        {rating > 0 && (
          <span style={{ fontSize: 13, color: '#888', alignSelf: 'center', marginLeft: 4 }}>
            {['', '별로예요', '그저 그래요', '괜찮아요', '맛있어요', '최고예요!'][rating]}
          </span>
        )}
      </div>

      {/* 텍스트 */}
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="맛이 어떠셨나요? (선택)"
        rows={2}
        maxLength={500}
        style={{
          width: '100%', padding: '10px 12px', fontSize: 13,
          border: '1.5px solid #E8E8E8', borderRadius: 8, resize: 'none',
          outline: 'none', fontFamily: 'inherit',
        }}
      />

      {error && <div style={{ fontSize: 12, color: '#FF4D4D', marginTop: 4 }}>{error}</div>}

      <button
        onClick={handleSubmit}
        disabled={pending}
        style={{
          marginTop: 8, width: '100%', padding: '10px',
          background: pending ? '#DDD' : '#2AC1BC',
          color: 'white', border: 'none', borderRadius: 8,
          fontWeight: 700, fontSize: 14, cursor: pending ? 'not-allowed' : 'pointer',
        }}
      >
        {pending ? '등록 중...' : '리뷰 등록'}
      </button>
    </div>
  )
}
