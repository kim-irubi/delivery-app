import { getSession } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import ProfileForm from './ProfileForm'

export default async function ProfilePage() {
  const session = await getSession()
  if (!session) redirect('/auth/login')

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { name: true, email: true, isAdmin: true, createdAt: true },
  })
  if (!user) redirect('/auth/login')

  return (
    <div style={{ maxWidth: 560, margin: '0 auto', padding: '32px 16px' }}>
      <h1 style={{ fontSize: 24, fontWeight: 900, color: '#191919', marginBottom: 24 }}>
        내 정보
      </h1>
      <ProfileForm user={user} />
    </div>
  )
}
