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

export async function placeOrder(restaurantId: string, items: CartItem[]) {
  const session = await getSession()
  if (!session) redirect('/auth/login')

  if (!items || items.length === 0) {
    return { error: '장바구니가 비어있습니다.' }
  }

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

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
          price: item.price,
        })),
      },
    },
    include: {
      restaurant: true,
      items: { include: { menuItem: true } },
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
