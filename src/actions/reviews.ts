'use server'

import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { revalidatePath } from 'next/cache'

export async function createReview(orderId: string, rating: number, content: string) {
  const session = await getSession()
  if (!session) return { error: '로그인이 필요합니다.' }
  if (rating < 1 || rating > 5) return { error: '별점을 선택해주세요.' }
  if (content.trim().length > 500) return { error: '리뷰는 500자 이내로 작성해주세요.' }

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { review: true },
  })
  if (!order || order.userId !== session.userId) return { error: '권한이 없습니다.' }
  if (order.status !== '완료') return { error: '배달 완료 후 리뷰를 작성할 수 있습니다.' }
  if (order.review) return { error: '이미 리뷰를 작성했습니다.' }

  await prisma.review.create({
    data: {
      orderId,
      userId: session.userId,
      restaurantId: order.restaurantId,
      rating,
      content: content.trim() || null,
    },
  })

  revalidatePath('/orders')
  revalidatePath(`/restaurants/${order.restaurantId}`)
  return { success: true }
}
