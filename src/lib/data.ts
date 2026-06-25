import { unstable_cache } from 'next/cache'
import { prisma } from './prisma'

export const getCategories = unstable_cache(
  async () =>
    prisma.restaurant.findMany({
      select: { category: true },
      distinct: ['category'],
    }),
  ['categories'],
  { revalidate: 300, tags: ['restaurants'] }
)

export const getRestaurantCount = unstable_cache(
  async () => prisma.restaurant.count(),
  ['restaurant-count'],
  { revalidate: 300, tags: ['restaurants'] }
)

export const getRestaurants = unstable_cache(
  async (category?: string, search?: string) =>
    prisma.restaurant.findMany({
      where: {
        AND: [
          category ? { category } : {},
          search
            ? {
                OR: [
                  { name: { contains: search, mode: 'insensitive' } },
                  { description: { contains: search, mode: 'insensitive' } },
                  { menuItems: { some: { name: { contains: search, mode: 'insensitive' } } } },
                ],
              }
            : {},
        ],
      },
      include: { _count: { select: { menuItems: true } } },
      orderBy: { createdAt: 'asc' },
    }),
  ['restaurants'],
  { revalidate: 60, tags: ['restaurants'] }
)

export const getRestaurantWithMenu = unstable_cache(
  async (id: string) =>
    prisma.restaurant.findUnique({
      where: { id },
      include: { menuItems: { orderBy: { createdAt: 'asc' } } },
    }),
  ['restaurant-detail'],
  { revalidate: 60, tags: ['restaurants'] }
)

export const getRestaurantReviews = unstable_cache(
  async (restaurantId: string) =>
    prisma.review.findMany({
      where: { restaurantId },
      include: { user: { select: { name: true } } },
      orderBy: { createdAt: 'desc' },
      take: 10,
    }),
  ['restaurant-reviews'],
  { revalidate: 30, tags: ['restaurants'] }
)
