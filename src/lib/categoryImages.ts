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
  // 한식
  '맛있는 한식당':   'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=600&h=400&fit=crop&q=80',
  '엄마손 반찬가게': 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600&h=400&fit=crop&q=80',
  '할매 전집':       'https://images.unsplash.com/photo-1616627077891-a4780e730b7e?w=600&h=400&fit=crop&q=80',
  '진주 김치찜':     'https://images.unsplash.com/photo-1540162621994-4b096ef8523b?w=600&h=400&fit=crop&q=80',
  '한우마을 고깃집': 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop&q=80',
  // 치킨
  '황금 치킨':       'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=600&h=400&fit=crop&q=80',
  '뿌링클 치킨':     'https://images.unsplash.com/photo-1562967914-608f82629710?w=600&h=400&fit=crop&q=80',
  '불닭 숯불치킨':   'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&h=400&fit=crop&q=80',
  '크런치 순살':     'https://images.unsplash.com/photo-1586793783658-261cddf883ef?w=600&h=400&fit=crop&q=80',
  // 피자
  '나폴리 피자':     'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop&q=80',
  '고르곤졸라 피자하우스': 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=400&fit=crop&q=80',
  '뉴욕 스타일 피자': 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=600&h=400&fit=crop&q=80',
  // 일식
  '도쿄 스시':       'https://images.unsplash.com/photo-1553621042-f6e147245754?w=600&h=400&fit=crop&q=80',
  '라멘 본가':       'https://images.unsplash.com/photo-1623341214825-9f4f963727da?w=600&h=400&fit=crop&q=80',
  '규카츠 돈카츠':   'https://images.unsplash.com/photo-1496112774951-bf41010eed5e?w=600&h=400&fit=crop&q=80',
  // 분식
  '분식왕':          'https://images.unsplash.com/photo-1552611052-33e04de081de?w=600&h=400&fit=crop&q=80',
  '엽기 떡볶이':     'https://images.unsplash.com/photo-1679581083578-94eae6e8d7a4?w=600&h=400&fit=crop&q=80',
  '명동 부대찌개':   'https://images.unsplash.com/photo-1614104030967-5ca61a54247b?w=600&h=400&fit=crop&q=80',
  // 중식
  '용궁 중화요리':   'https://images.unsplash.com/photo-1626803774007-f92c2c32cbe7?w=600&h=400&fit=crop&q=80',
  '마라탕 왕':       'https://images.unsplash.com/photo-1703945530505-2f06e3e1cf97?w=600&h=400&fit=crop&q=80',
  '딤섬 하우스':     'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&h=400&fit=crop&q=80',
}

export function getRestaurantImage(name: string, category: string): string {
  return RESTAURANT_IMAGES[name] ?? CATEGORY_META[category]?.img ?? ''
}
