import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import bcrypt from 'bcryptjs'
import 'dotenv/config'

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })

async function main() {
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
