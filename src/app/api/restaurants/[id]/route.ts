import { prisma } from '@/lib/prisma'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const restaurant = await prisma.restaurant.findUnique({
    where: { id },
    include: { menuItems: true },
  })

  if (!restaurant) {
    return Response.json({ error: '식당을 찾을 수 없습니다.' }, { status: 404 })
  }

  return Response.json(restaurant)
}
