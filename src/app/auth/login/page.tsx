'use client'

import { login } from '@/actions/auth'
import Link from 'next/link'
import { useActionState } from 'react'

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, undefined)

  return (
    <div style={{ maxWidth: 420, margin: '40px auto 0' }}>
      {/* 헤더 */}
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div style={{ fontSize: 48, marginBottom: 8 }}>🛵</div>
        <div style={{ fontSize: 26, fontWeight: 900, color: '#2AC1BC' }}>배달의민족</div>
        <div style={{ fontSize: 14, color: '#888', marginTop: 4 }}>로그인하고 주문해보세요</div>
      </div>

      <div style={{ background: 'white', borderRadius: 20, padding: '32px 28px', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }}>
        {state?.error && (
          <div style={{
            background: '#FFF2F2',
            border: '1px solid #FFCCC7',
            color: '#FF4D4D',
            fontSize: 13,
            padding: '12px 14px',
            borderRadius: 10,
            marginBottom: 16,
            fontWeight: 600,
          }}>
            ⚠️ {state.error}
          </div>
        )}

        <form action={action}>
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#555', marginBottom: 6 }}>
              이메일
            </label>
            <input
              name="email"
              type="email"
              required
              placeholder="example@email.com"
              className="bm-input"
            />
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#555', marginBottom: 6 }}>
              비밀번호
            </label>
            <input
              name="password"
              type="password"
              required
              placeholder="비밀번호 입력"
              className="bm-input"
            />
          </div>
          <button
            type="submit"
            disabled={pending}
            className="bm-btn-primary"
            style={{ width: '100%', padding: '14px', fontSize: 16 }}
          >
            {pending ? '로그인 중...' : '로그인'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: '#888' }}>
          계정이 없으신가요?{' '}
          <Link href="/auth/register" style={{ color: '#2AC1BC', fontWeight: 700, textDecoration: 'none' }}>
            회원가입
          </Link>
        </div>
      </div>

      {/* 하단 배민 느낌 */}
      <div style={{ textAlign: 'center', marginTop: 24, fontSize: 12, color: '#BBB' }}>
        배달의민족 클론 · 과제 프로젝트
      </div>
    </div>
  )
}
