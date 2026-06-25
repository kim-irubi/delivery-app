'use server'

import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export type CartItem = {
  menuItemId: string
  name: string
  price: number   // 클라이언트(URL)에서 넘어온 값 — 조작 가능
  quantity: number
}

export async function placeOrder(restaurantId: string, items: CartItem[]) {
  const session = await getSession()
  if (!session) redirect('/auth/login')

  if (!items || items.length === 0) {
    return { error: '장바구니가 비어있습니다.' }
  }

  // ⚠️ 보안 취약점: 클라이언트가 보낸 price를 검증 없이 그대로 사용
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const order = await prisma.order.create({
    data: {
      userId: session.userId,
      restaurantId,
      totalPrice,       // URL에서 조작된 가격이 그대로 저장됨
      status: '접수',
      items: {
        create: items.map((item) => ({
          menuItemId: item.menuItemId,
          quantity: item.quantity,
          price: item.price, // ⚠️ 클라이언트 제공 가격 — 1원으로 바꿔도 통과
        })),
      },
    },
  })

  redirect(`/orders/success?orderId=${order.id}`)
}

export async function updateOrderStatus(orderId: string, nextStatus: string) {
  const session = await getSession()
  if (!session) return { error: '로그인이 필요합니다.' }
  if (!session.isAdmin) return { error: '관리자만 주문 상태를 변경할 수 있습니다.' }

  await prisma.order.update({
    where: { id: orderId },
    data: { status: nextStatus },
  })

  revalidatePath('/admin')
  revalidatePath('/orders')
  return { success: true }
}
