'use client'

import { signup } from '@/actions/auth'
import Link from 'next/link'
import { useActionState } from 'react'

export default function RegisterPage() {
  const [state, action, pending] = useActionState(signup, undefined)

  return (
    <div style={{ maxWidth: 420, margin: '40px auto 0' }}>
      {/* 헤더 */}
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div style={{ fontSize: 48, marginBottom: 8 }}>🛵</div>
        <div style={{ fontSize: 26, fontWeight: 900, color: '#2AC1BC' }}>배달의민족</div>
        <div style={{ fontSize: 14, color: '#888', marginTop: 4 }}>회원가입 후 바로 주문하세요!</div>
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
              이름
            </label>
            <input
              name="name"
              type="text"
              required
              placeholder="홍길동"
              className="bm-input"
            />
          </div>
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
              비밀번호 <span style={{ color: '#BBB', fontWeight: 400 }}>(6자 이상)</span>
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
            {pending ? '가입 중...' : '회원가입'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: '#888' }}>
          이미 계정이 있으신가요?{' '}
          <Link href="/auth/login" style={{ color: '#2AC1BC', fontWeight: 700, textDecoration: 'none' }}>
            로그인
          </Link>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: 24, fontSize: 12, color: '#BBB' }}>
        배달의민족 클론 · 과제 프로젝트
      </div>
    </div>
  )
}
