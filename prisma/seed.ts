import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import bcrypt from 'bcryptjs'
import 'dotenv/config'

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })

async function main() {
  await prisma.review.deleteMany()
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.menuItem.deleteMany()
  await prisma.restaurant.deleteMany()
  await prisma.user.deleteMany()

  // 관리자 계정
  await prisma.user.create({
    data: {
      name: '관리자',
      email: 'admin@delivery.com',
      password: await bcrypt.hash('admin1234', 10),
      isAdmin: true,
    },
  })
  console.log('✅ Admin account: admin@delivery.com / admin1234')

  const restaurants = [
    // ── 한식 ────────────────────────────────────────────────────────
    {
      name: '맛있는 한식당',
      description: '집밥처럼 따뜻한 한식을 빠르게 배달해드립니다.',
      category: '한식',
      menuItems: [
        { name: '김치찌개', description: '묵은지로 끓인 진한 김치찌개', price: 8000 },
        { name: '된장찌개', description: '구수한 된장으로 끓인 찌개', price: 7000 },
        { name: '제육볶음', description: '매콤달콤한 제육볶음', price: 9000 },
        { name: '비빔밥', description: '신선한 나물과 고추장 비빔밥', price: 8500 },
      ],
    },
    {
      name: '엄마손 반찬가게',
      description: '매일 아침 직접 만드는 정성 가득한 반찬 전문점.',
      category: '한식',
      menuItems: [
        { name: '제육볶음 반찬', description: '매콤달콤 돼지고기 볶음', price: 5000 },
        { name: '계란말이', description: '폭신하고 두툼한 계란말이', price: 3500 },
        { name: '도라지 무침', description: '아삭하고 새콤한 도라지 반찬', price: 2500 },
        { name: '반찬 세트 5종', description: '오늘의 추천 반찬 5가지 구성', price: 12000 },
      ],
    },
    {
      name: '할매 전집',
      description: '30년 전통의 손맛 전 전문점. 명절에만 먹던 그 맛!',
      category: '한식',
      menuItems: [
        { name: '해물파전', description: '통새우·오징어 가득한 바삭한 파전', price: 10000 },
        { name: '김치전', description: '묵은지로 만든 쫄깃한 김치전', price: 8000 },
        { name: '동그랑땡', description: '두부·고기 가득한 동그랑땡', price: 7000 },
        { name: '전 모둠 3종', description: '해물파전·김치전·동그랑땡 세트', price: 18000 },
      ],
    },
    {
      name: '진주 김치찜',
      description: '매콤달콤 돼지고기 김치찜 전문. 밥도둑 보장!',
      category: '한식',
      menuItems: [
        { name: '김치찜 소 (1~2인)', description: '묵은지 + 두툼한 돼지고기 김치찜', price: 12000 },
        { name: '김치찜 대 (3~4인)', description: '넉넉한 양의 김치찜', price: 20000 },
        { name: '김치전골', description: '보글보글 끓여 먹는 김치전골', price: 13000 },
        { name: '공기밥', description: '갓 지은 흰쌀밥', price: 1000 },
      ],
    },
    {
      name: '한우마을 고깃집',
      description: '1++ 등급 한우부터 삼겹살까지. 고기는 역시 여기!',
      category: '한식',
      menuItems: [
        { name: '한우 불고기', description: '부드럽고 달콤한 한우 불고기', price: 18000 },
        { name: '삼겹살 (200g)', description: '두툼하게 썬 국내산 삼겹살', price: 14000 },
        { name: '목살 (200g)', description: '쫄깃한 돼지 목살', price: 13000 },
        { name: '갈비탕', description: '진하게 우린 소갈비탕', price: 12000 },
      ],
    },

    // ── 치킨 ────────────────────────────────────────────────────────
    {
      name: '황금 치킨',
      description: '바삭바삭한 치킨! 항상 신선하게 튀겨드립니다.',
      category: '치킨',
      menuItems: [
        { name: '후라이드 치킨', description: '바삭한 황금빛 후라이드', price: 18000 },
        { name: '양념 치킨', description: '달콤매콤 양념 치킨', price: 19000 },
        { name: '반반 치킨', description: '후라이드 + 양념 반반', price: 19000 },
        { name: '간장 치킨', description: '달달한 간장 소스 치킨', price: 19000 },
      ],
    },
    {
      name: '뿌링클 치킨',
      description: '중독성 있는 치즈 뿌링 파우더 치킨 전문점.',
      category: '치킨',
      menuItems: [
        { name: '뿌링클 치킨 (한 마리)', description: '치즈 파우더가 듬뿍 뿌려진 뿌링클', price: 20000 },
        { name: '뿌링클 순살', description: '뼈 없이 즐기는 순살 뿌링클', price: 21000 },
        { name: '뿌링클 반반', description: '뿌링클 + 후라이드 반반', price: 20000 },
        { name: '치즈볼 (5pcs)', description: '쫄깃한 치즈볼 사이드', price: 3000 },
      ],
    },
    {
      name: '불닭 숯불치킨',
      description: '직화 숯불로 구운 담백한 치킨. 기름 없이 맛있다!',
      category: '치킨',
      menuItems: [
        { name: '숯불 닭다리 구이', description: '숯불에 직화로 구운 닭다리', price: 17000 },
        { name: '마늘 숯불치킨', description: '마늘 양념 숯불 치킨', price: 18000 },
        { name: '숯불 순살', description: '뼈 없는 숯불 순살 치킨', price: 19000 },
        { name: '매운 닭발', description: '불향 가득한 매운 닭발', price: 9000 },
      ],
    },
    {
      name: '크런치 순살',
      description: '겉은 바삭, 속은 촉촉! 순살만 전문으로 합니다.',
      category: '치킨',
      menuItems: [
        { name: '크런치 순살', description: '두툼한 순살을 바삭하게 튀긴 크런치', price: 19000 },
        { name: '허니 크런치 순살', description: '달콤한 허니 소스 크런치 순살', price: 20000 },
        { name: '크런치 반반', description: '크런치 + 허니 반반 구성', price: 19000 },
        { name: '감자튀김', description: '바삭한 사이드 감자튀김', price: 3000 },
      ],
    },

    // ── 피자 ────────────────────────────────────────────────────────
    {
      name: '나폴리 피자',
      description: '이탈리아 정통 화덕 피자를 맛보세요.',
      category: '피자',
      menuItems: [
        { name: '마르게리타 피자', description: '토마토·모짜렐라·바질의 정통 피자', price: 16000 },
        { name: '페퍼로니 피자', description: '풍부한 페퍼로니가 가득', price: 18000 },
        { name: '포테이토 피자', description: '달콤한 고구마 + 감자 피자', price: 17000 },
      ],
    },
    {
      name: '고르곤졸라 피자하우스',
      description: '블루치즈 고르곤졸라와 꿀의 환상 조합!',
      category: '피자',
      menuItems: [
        { name: '고르곤졸라 피자', description: '블루치즈·꿀의 달콤짭짤한 조화', price: 19000 },
        { name: '트러플 버섯 피자', description: '트러플 오일과 모듬 버섯 피자', price: 22000 },
        { name: '포크 BBQ 피자', description: '훈제 포크와 BBQ 소스 피자', price: 18000 },
        { name: '치즈 스틱 (4pcs)', description: '늘어나는 치즈 스틱 사이드', price: 5000 },
      ],
    },
    {
      name: '뉴욕 스타일 피자',
      description: '뉴욕 정통 두꺼운 도우 피자. 한 조각으로 배부릅니다.',
      category: '피자',
      menuItems: [
        { name: '뉴욕 치즈 피자', description: '두꺼운 도우에 치즈 듬뿍', price: 17000 },
        { name: '뉴욕 콤비네이션', description: '페퍼로니·소시지·피망 가득', price: 20000 },
        { name: '버팔로 치킨 피자', description: '매콤한 버팔로 소스 치킨 피자', price: 19000 },
        { name: '갈릭 브레드', description: '바삭한 갈릭 버터 브레드', price: 4000 },
      ],
    },

    // ── 일식 ────────────────────────────────────────────────────────
    {
      name: '도쿄 스시',
      description: '신선한 해산물로 만든 정통 일식.',
      category: '일식',
      menuItems: [
        { name: '연어 초밥 (8pcs)', description: '신선한 노르웨이산 연어 초밥', price: 14000 },
        { name: '참치 초밥 (8pcs)', description: '고급 참치 초밥 세트', price: 16000 },
        { name: '모듬 초밥 (12pcs)', description: '다양한 재료의 모듬 초밥', price: 20000 },
        { name: '우동', description: '쫄깃한 우동 면에 진한 국물', price: 9000 },
      ],
    },
    {
      name: '라멘 본가',
      description: '12시간 우린 돈코츠 육수. 진짜 일본 라멘을 만나보세요.',
      category: '일식',
      menuItems: [
        { name: '돈코츠 라멘', description: '진한 돼지 뼈 육수의 정통 라멘', price: 11000 },
        { name: '간장 라멘', description: '깔끔한 간장 베이스 라멘', price: 10000 },
        { name: '미소 라멘', description: '구수한 된장(미소) 베이스 라멘', price: 10000 },
        { name: '차슈 추가', description: '두툼한 돼지 차슈 2장 추가', price: 2000 },
      ],
    },
    {
      name: '규카츠 돈카츠',
      description: '겉은 바삭 속은 촉촉. 일본식 돈카츠 전문점.',
      category: '일식',
      menuItems: [
        { name: '로스 돈카츠', description: '두툼한 등심 돈카츠 + 밥 + 된장국', price: 12000 },
        { name: '히레 돈카츠', description: '안심으로 만든 부드러운 히레카츠', price: 13000 },
        { name: '치즈 돈카츠', description: '녹아흐르는 치즈가 들어간 돈카츠', price: 13000 },
        { name: '새우 튀김 세트', description: '큼직한 새우 튀김 3마리 + 밥 세트', price: 14000 },
      ],
    },

    // ── 분식 ────────────────────────────────────────────────────────
    {
      name: '분식왕',
      description: '추억의 떡볶이부터 순대까지! 분식의 모든 것.',
      category: '분식',
      menuItems: [
        { name: '떡볶이', description: '쫄깃한 떡과 매콤한 소스', price: 5000 },
        { name: '순대', description: '순대 + 떡볶이 국물', price: 5500 },
        { name: '김말이', description: '바삭한 김말이 튀김', price: 3000 },
        { name: '라볶이', description: '라면 + 떡볶이 콜라보', price: 6000 },
      ],
    },
    {
      name: '엽기 떡볶이',
      description: '엽기적으로 매운 떡볶이. 도전할 수 있겠어?',
      category: '분식',
      menuItems: [
        { name: '엽기 떡볶이 小 (1~2인)', description: '중독성 있는 매콤달콤 떡볶이', price: 8000 },
        { name: '엽기 떡볶이 大 (3~4인)', description: '넉넉한 양의 엽기 떡볶이', price: 13000 },
        { name: '치즈 떡볶이', description: '엽기 소스 + 녹진한 모짜렐라 치즈', price: 9000 },
        { name: '볶음밥 추가', description: '떡볶이 국물에 비벼 먹는 볶음밥', price: 3000 },
      ],
    },
    {
      name: '명동 부대찌개',
      description: '햄·소시지·라면이 듬뿍! 얼큰한 부대찌개 전문.',
      category: '분식',
      menuItems: [
        { name: '부대찌개 1인', description: '햄·소시지·두부가 가득한 부대찌개', price: 9000 },
        { name: '부대찌개 2인', description: '넉넉한 2인용 부대찌개', price: 16000 },
        { name: '라면 사리', description: '쫄깃한 라면 사리 추가', price: 1000 },
        { name: '치즈 사리', description: '진한 슈레드 치즈 추가', price: 2000 },
      ],
    },

    // ── 중식 ────────────────────────────────────────────────────────
    {
      name: '용궁 중화요리',
      description: '정통 중화요리 전문점. 깊은 불향이 일품입니다.',
      category: '중식',
      menuItems: [
        { name: '짜장면', description: '춘장으로 만든 진한 짜장면', price: 7000 },
        { name: '짬뽕', description: '해물이 가득한 매콤한 짬뽕', price: 8000 },
        { name: '탕수육', description: '바삭한 돼지고기 탕수육', price: 16000 },
        { name: '볶음밥', description: '불향 가득한 중화 볶음밥', price: 8000 },
      ],
    },
    {
      name: '마라탕 왕',
      description: '정통 사천식 마라탕. 얼얼한 마라 향이 중독됩니다.',
      category: '중식',
      menuItems: [
        { name: '마라탕 보통 (400g)', description: '사천 마라 육수 + 선택 재료 400g', price: 9000 },
        { name: '마라탕 대 (600g)', description: '넉넉한 사천 마라탕 600g', price: 13000 },
        { name: '마라샹궈', description: '볶아내는 방식의 건식 마라 볶음', price: 14000 },
        { name: '탕후루 (딸기)', description: '달콤바삭한 딸기 탕후루', price: 3000 },
      ],
    },
    {
      name: '딤섬 하우스',
      description: '홍콩식 정통 딤섬. 찜기에서 바로 나오는 따끈한 딤섬.',
      category: '중식',
      menuItems: [
        { name: '하가우 (4pcs)', description: '새우 속이 꽉 찬 정통 하가우', price: 8000 },
        { name: '슈마이 (4pcs)', description: '돼지고기·새우 슈마이', price: 7000 },
        { name: '딤섬 모둠 (8pcs)', description: '하가우·슈마이·창펀 모둠', price: 14000 },
        { name: '차슈빠오 (3pcs)', description: 'BBQ 돼지고기 찐빵', price: 6000 },
      ],
    },
  ]

  for (const r of restaurants) {
    await prisma.restaurant.create({
      data: {
        name: r.name,
        description: r.description,
        category: r.category,
        menuItems: {
          create: r.menuItems,
        },
      },
    })
  }

  console.log('✅ Seed data created successfully!')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
