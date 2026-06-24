import { prisma } from '@/lib/prisma'
import { NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const category = searchParams.get('category')

  const restaurants = await prisma.restaurant.findMany({
    where: category ? { category } : undefined,
    include: { menuItems: true },
    orderBy: { createdAt: 'asc' },
  })

  return Response.json(restaurants)
}
