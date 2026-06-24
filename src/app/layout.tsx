import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import { getSession } from '@/lib/session'

export const metadata: Metadata = {
  title: '배달의민족',
  description: '대한민국 1등 배달앱',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession()
  const user = session ? { name: session.name, email: session.email, isAdmin: session.isAdmin } : null

  return (
    <html lang="ko">
      <body>
        <Navbar user={user} />
        <main style={{ maxWidth: 1080, margin: '0 auto', padding: '24px 16px', minHeight: 'calc(100vh - 56px)' }}>
          {children}
        </main>
      </body>
    </html>
  )
}
