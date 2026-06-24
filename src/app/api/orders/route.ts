import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'

export async function GET() {
  const session = await getSession()
  if (!session) {
    return Response.json({ error: '로그인이 필요합니다.' }, { status: 401 })
  }

  const orders = await prisma.order.findMany({
    where: { userId: session.userId },
    include: {
      restaurant: true,
      items: { include: { menuItem: true } },
    },
    orderBy: { createdAt: 'desc' },
  })

  return Response.json(orders)
}
