'use client'

import { useActionState, useState } from 'react'
import { updateProfile, deleteAccount } from '@/actions/user'
import { useTransition } from 'react'

type User = {
  name: string
  email: string
  isAdmin: boolean
  createdAt: Date
}

type FormState = { error: string | null; success: boolean }
const initialState: FormState = { error: null, success: false }

export default function ProfileForm({ user }: { user: User }) {
  const [state, formAction, isPending] = useActionState(
    async (_prev: FormState, formData: FormData): Promise<FormState> => {
      const result = await updateProfile(formData)
      if (result?.error) return { error: result.error, success: false }
      if (result?.success) return { error: null, success: true }
      return initialState
    },
    initialState
  )
  const [showPasswordFields, setShowPasswordFields] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState(false)
  const [deletePending, startDelete] = useTransition()

  const joinDate = new Date(user.createdAt).toLocaleDateString('ko-KR', {
    year: 'numeric', month: 'long', day: 'numeric',
  })

  return (
    <div style={{ maxWidth: 480 }}>

      {/* 계정 정보 카드 */}
      <div style={{
        background: 'white', borderRadius: 16, padding: 24,
        boxShadow: '0 2px 12px rgba(0,0,0,0.07)', marginBottom: 20,
      }}>
        <h2 style={{ fontSize: 16, fontWeight: 800, color: '#191919', marginBottom: 20 }}>계정 정보</h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, padding: '10px 0', borderBottom: '1px solid #F0F0F0' }}>
            <span style={{ color: '#888' }}>이메일</span>
            <span style={{ fontWeight: 600, color: '#191919' }}>{user.email}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, padding: '10px 0', borderBottom: '1px solid #F0F0F0' }}>
            <span style={{ color: '#888' }}>가입일</span>
            <span style={{ fontWeight: 600, color: '#191919' }}>{joinDate}</span>
          </div>
          {user.isAdmin && (
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, padding: '10px 0', borderBottom: '1px solid #F0F0F0' }}>
              <span style={{ color: '#888' }}>권한</span>
              <span style={{ fontWeight: 700, background: '#191919', color: '#FFDE00', padding: '2px 10px', borderRadius: 6, fontSize: 12 }}>ADMIN</span>
            </div>
          )}
        </div>
      </div>

      {/* 정보 수정 폼 */}
      <div style={{
        background: 'white', borderRadius: 16, padding: 24,
        boxShadow: '0 2px 12px rgba(0,0,0,0.07)', marginBottom: 20,
      }}>
        <h2 style={{ fontSize: 16, fontWeight: 800, color: '#191919', marginBottom: 20 }}>정보 수정</h2>

        <form action={formAction} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#555', marginBottom: 6 }}>이름</label>
            <input
              name="name"
              defaultValue={user.name}
              maxLength={20}
              required
              style={{
                width: '100%', height: 44, padding: '0 14px', fontSize: 15,
                border: '2px solid #E8E8E8', borderRadius: 10, outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div>
            <button
              type="button"
              onClick={() => setShowPasswordFields(!showPasswordFields)}
              style={{
                fontSize: 13, color: '#2AC1BC', background: 'none', border: 'none',
                cursor: 'pointer', fontWeight: 600, padding: 0,
              }}
            >
              {showPasswordFields ? '▲ 비밀번호 변경 닫기' : '▼ 비밀번호 변경'}
            </button>
          </div>

          {showPasswordFields && (
            <>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#555', marginBottom: 6 }}>현재 비밀번호</label>
                <input
                  name="currentPassword"
                  type="password"
                  placeholder="현재 비밀번호 입력"
                  style={{
                    width: '100%', height: 44, padding: '0 14px', fontSize: 15,
                    border: '2px solid #E8E8E8', borderRadius: 10, outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#555', marginBottom: 6 }}>새 비밀번호</label>
                <input
                  name="newPassword"
                  type="password"
                  placeholder="새 비밀번호 (6자 이상)"
                  style={{
                    width: '100%', height: 44, padding: '0 14px', fontSize: 15,
                    border: '2px solid #E8E8E8', borderRadius: 10, outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />
              </div>
            </>
          )}

          {state.error !== null && (
            <div style={{ background: '#FFF0F0', color: '#C0392B', padding: '10px 14px', borderRadius: 8, fontSize: 13 }}>
              {state.error}
            </div>
          )}
          {state.success && (
            <div style={{ background: '#F0FFF4', color: '#1A7A47', padding: '10px 14px', borderRadius: 8, fontSize: 13 }}>
              저장됐습니다.
            </div>
          )}

          <button
            type="submit"
            disabled={isPending}
            style={{
              height: 46, background: '#2AC1BC', color: 'white', border: 'none',
              borderRadius: 10, fontWeight: 700, fontSize: 15, cursor: 'pointer',
              opacity: isPending ? 0.7 : 1,
            }}
          >
            {isPending ? '저장 중...' : '저장'}
          </button>
        </form>
      </div>

      {/* 회원탈퇴 */}
      <div style={{
        background: 'white', borderRadius: 16, padding: 24,
        boxShadow: '0 2px 12px rgba(0,0,0,0.07)',
        border: '1px solid #FFE0E0',
      }}>
        <h2 style={{ fontSize: 16, fontWeight: 800, color: '#C0392B', marginBottom: 8 }}>회원탈퇴</h2>
        <p style={{ fontSize: 13, color: '#888', marginBottom: 16, lineHeight: 1.6 }}>
          탈퇴하면 계정과 모든 주문 내역이 영구적으로 삭제되며 복구할 수 없습니다.
        </p>

        {!deleteConfirm ? (
          <button
            onClick={() => setDeleteConfirm(true)}
            style={{
              height: 42, padding: '0 20px', background: 'white', color: '#C0392B',
              border: '1.5px solid #C0392B', borderRadius: 10, fontWeight: 700,
              fontSize: 14, cursor: 'pointer',
            }}
          >
            탈퇴하기
          </button>
        ) : (
          <div style={{ background: '#FFF5F5', padding: 16, borderRadius: 10 }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: '#C0392B', marginBottom: 14 }}>
              정말로 탈퇴하시겠습니까? 이 작업은 되돌릴 수 없습니다.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                onClick={() => startDelete(async () => { await deleteAccount() })}
                disabled={deletePending}
                style={{
                  height: 42, padding: '0 20px', background: '#C0392B', color: 'white',
                  border: 'none', borderRadius: 10, fontWeight: 700, fontSize: 14,
                  cursor: 'pointer', opacity: deletePending ? 0.7 : 1,
                }}
              >
                {deletePending ? '처리 중...' : '네, 탈퇴합니다'}
              </button>
              <button
                onClick={() => setDeleteConfirm(false)}
                style={{
                  height: 42, padding: '0 20px', background: '#F0F0F0', color: '#555',
                  border: 'none', borderRadius: 10, fontWeight: 600, fontSize: 14,
                  cursor: 'pointer',
                }}
              >
                취소
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
