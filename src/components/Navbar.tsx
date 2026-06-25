'use client'

import Link from 'next/link'
import { logout } from '@/actions/auth'
import { useTransition } from 'react'

type NavbarProps = {
  user: { name: string; email: string; isAdmin: boolean } | null
}

export default function Navbar({ user }: NavbarProps) {
  const [isPending, startTransition] = useTransition()

  function handleLogout() {
    startTransition(async () => { await logout() })
  }

  return (
    <header style={{ background: 'white', borderBottom: '1px solid #EEEEEE', position: 'sticky', top: 0, zIndex: 50 }}>
      <div style={{ maxWidth: 1080, margin: '0 auto', padding: '0 16px', height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* 로고 */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 6, textDecoration: 'none' }}>
          <span style={{ fontSize: 28 }}>🛵</span>
          <span style={{ fontWeight: 900, fontSize: 20, color: '#2AC1BC', letterSpacing: '-0.5px' }}>배달의민족</span>
          <span style={{ fontSize: 11, background: '#FFDE00', color: '#191919', fontWeight: 700, padding: '1px 6px', borderRadius: 6, marginLeft: 2 }}>CLONE</span>
        </Link>

        {/* 네비 */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {user ? (
            <>
              <span style={{ fontSize: 14, color: '#555', marginRight: 4 }}>
                👋 <strong style={{ color: '#191919' }}>{user.name}</strong>님
                {user.isAdmin && (
                  <span style={{
                    marginLeft: 6, fontSize: 11, background: '#191919', color: '#FFDE00',
                    fontWeight: 700, padding: '1px 6px', borderRadius: 6,
                  }}>ADMIN</span>
                )}
              </span>
              {user.isAdmin && (
                <Link href="/admin" style={{
                  fontSize: 13, color: 'white', textDecoration: 'none',
                  padding: '5px 12px', borderRadius: 8, fontWeight: 700,
                  background: '#191919',
                }}>
                  관리자
                </Link>
              )}
              <Link href="/orders" style={{ fontSize: 14, color: '#191919', textDecoration: 'none', padding: '6px 12px', borderRadius: 8, fontWeight: 600 }}>
                주문내역
              </Link>
              <Link href="/profile" style={{ fontSize: 14, color: '#191919', textDecoration: 'none', padding: '6px 12px', borderRadius: 8, fontWeight: 600 }}>
                내 정보
              </Link>
              <button
                onClick={handleLogout}
                disabled={isPending}
                style={{ fontSize: 14, background: '#F5F5F5', color: '#555', border: 'none', padding: '6px 16px', borderRadius: 8, cursor: 'pointer', fontWeight: 600 }}
              >
                {isPending ? '...' : '로그아웃'}
              </button>
            </>
          ) : (
            <>
              <Link href="/auth/login" style={{ fontSize: 14, color: '#191919', textDecoration: 'none', padding: '6px 16px', borderRadius: 8, fontWeight: 600 }}>
                로그인
              </Link>
              <Link href="/auth/register" style={{ fontSize: 14, background: '#2AC1BC', color: 'white', textDecoration: 'none', padding: '7px 18px', borderRadius: 8, fontWeight: 700 }}>
                회원가입
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
