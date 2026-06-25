'use server'

import { prisma } from '@/lib/prisma'
import { getSession, deleteSession, createSession } from '@/lib/session'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import bcrypt from 'bcryptjs'

export async function updateProfile(formData: FormData) {
  const session = await getSession()
  if (!session) redirect('/auth/login')

  const name = (formData.get('name') as string)?.trim()
  const currentPassword = (formData.get('currentPassword') as string) || ''
  const newPassword = (formData.get('newPassword') as string) || ''

  if (!name || name.length === 0) return { error: '이름을 입력해주세요.' }
  if (name.length > 20) return { error: '이름은 20자 이내로 입력해주세요.' }

  // 비밀번호 변경 요청이 있는 경우
  if (newPassword) {
    if (newPassword.length < 6) return { error: '새 비밀번호는 6자 이상이어야 합니다.' }
    if (!currentPassword) return { error: '현재 비밀번호를 입력해주세요.' }

    const user = await prisma.user.findUnique({ where: { id: session.userId } })
    if (!user) return { error: '사용자를 찾을 수 없습니다.' }

    const valid = await bcrypt.compare(currentPassword, user.password)
    if (!valid) return { error: '현재 비밀번호가 올바르지 않습니다.' }

    const hashed = await bcrypt.hash(newPassword, 10)
    await prisma.user.update({
      where: { id: session.userId },
      data: { name, password: hashed },
    })
  } else {
    await prisma.user.update({
      where: { id: session.userId },
      data: { name },
    })
  }

  // JWT 세션 갱신 (이름 변경 반영)
  await createSession(session.userId, session.email, name, session.isAdmin)

  revalidatePath('/profile')
  return { success: true }
}

export async function deleteAccount() {
  const session = await getSession()
  if (!session) redirect('/auth/login')

  const userId = session.userId

  // 삭제 순서: 리뷰 → 주문상품 → 주문 → 유저
  await prisma.review.deleteMany({ where: { userId } })

  const orders = await prisma.order.findMany({
    where: { userId },
    select: { id: true },
  })
  const orderIds = orders.map((o) => o.id)

  if (orderIds.length > 0) {
    await prisma.orderItem.deleteMany({ where: { orderId: { in: orderIds } } })
    await prisma.order.deleteMany({ where: { userId } })
  }

  await prisma.user.delete({ where: { id: userId } })
  await deleteSession()
  redirect('/')
}
