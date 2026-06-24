export const CATEGORY_META: Record<string, {
  emoji: string
  bg: string
  img: string
}> = {
  한식: {
    emoji: '🍚',
    bg: '#FFF3E0',
    img: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=600&h=400&fit=crop&q=80',
  },
  치킨: {
    emoji: '🍗',
    bg: '#FFF8E1',
    img: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=600&h=400&fit=crop&q=80',
  },
  피자: {
    emoji: '🍕',
    bg: '#FCE4EC',
    img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop&q=80',
  },
  일식: {
    emoji: '🍣',
    bg: '#E3F2FD',
    img: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=600&h=400&fit=crop&q=80',
  },
  분식: {
    emoji: '🍢',
    bg: '#F3E5F5',
    img: 'https://images.unsplash.com/photo-1552611052-33e04de081de?w=600&h=400&fit=crop&q=80',
  },
  중식: {
    emoji: '🍜',
    bg: '#E8F5E9',
    img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&h=400&fit=crop&q=80',
  },
}

export const RESTAURANT_IMAGES: Record<string, string> = {
  '맛있는 한식당': 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=600&h=400&fit=crop&q=80',
  '황금 치킨':     'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=600&h=400&fit=crop&q=80',
  '나폴리 피자':   'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop&q=80',
  '도쿄 스시':     'https://images.unsplash.com/photo-1553621042-f6e147245754?w=600&h=400&fit=crop&q=80',
  '분식왕':        'https://images.unsplash.com/photo-1552611052-33e04de081de?w=600&h=400&fit=crop&q=80',
  '용궁 중화요리': 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&h=400&fit=crop&q=80',
}

export function getRestaurantImage(name: string, category: string): string {
  return RESTAURANT_IMAGES[name] ?? CATEGORY_META[category]?.img ?? ''
}
