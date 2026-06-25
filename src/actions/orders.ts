'use server'

import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export type CartItem = {
  menuItemId: string
  name: string
  price: number
  quantity: number
}

// 유효한 상태 전이만 허용
const VALID_NEXT_STATUSES: Record<string, string> = {
  '접수': '배달중',
  '배달중': '완료',
}

export async function placeOrder(restaurantId: string, items: CartItem[]) {
  const session = await getSession()
  if (!session) redirect('/auth/login')

  if (!restaurantId) return { error: '식당 정보가 없습니다.' }

  if (!items || items.length === 0) {
    return { error: '장바구니가 비어있습니다.' }
  }

  // 식당이 실제로 존재하는지 확인
  const restaurant = await prisma.restaurant.findUnique({ where: { id: restaurantId } })
  if (!restaurant) return { error: '존재하지 않는 식당입니다.' }

  // DB에서 실제 가격 조회 — 클라이언트가 보낸 가격은 절대 신뢰하지 않음
  const menuItemIds = items.map((i) => i.menuItemId)
  const dbMenuItems = await prisma.menuItem.findMany({
    where: { id: { in: menuItemIds }, restaurantId },
    select: { id: true, price: true },
  })

  if (dbMenuItems.length !== menuItemIds.length) {
    return { error: '유효하지 않은 메뉴가 포함되어 있습니다.' }
  }

  const priceMap = Object.fromEntries(dbMenuItems.map((m) => [m.id, m.price]))
  const totalPrice = items.reduce((sum, item) => sum + priceMap[item.menuItemId] * item.quantity, 0)

  const order = await prisma.order.create({
    data: {
      userId: session.userId,
      restaurantId,
      totalPrice,
      status: '접수',
      items: {
        create: items.map((item) => ({
          menuItemId: item.menuItemId,
          quantity: item.quantity,
          price: priceMap[item.menuItemId], // 서버에서 조회한 실제 가격 저장
        })),
      },
    },
  })

  redirect(`/orders/success?orderId=${order.id}`)
}

export async function updateOrderStatus(orderId: string, currentStatus: string) {
  const session = await getSession()
  if (!session) return { error: '로그인이 필요합니다.' }
  if (!session.isAdmin) return { error: '관리자만 주문 상태를 변경할 수 있습니다.' }

  // 허용된 다음 상태가 없으면 거부 (예: '완료' → 그 이상 없음)
  const nextStatus = VALID_NEXT_STATUSES[currentStatus]
  if (!nextStatus) return { error: '유효하지 않은 상태 변경입니다.' }

  // 실제 DB 상태와 일치하는지 확인 (동시 요청으로 이미 변경된 경우 방지)
  const order = await prisma.order.findUnique({ where: { id: orderId }, select: { status: true } })
  if (!order) return { error: '주문을 찾을 수 없습니다.' }
  if (order.status !== currentStatus) return { error: '이미 상태가 변경된 주문입니다.' }

  await prisma.order.update({
    where: { id: orderId },
    data: { status: nextStatus },
  })

  revalidatePath('/admin')
  revalidatePath('/orders')
  return { success: true }
}
