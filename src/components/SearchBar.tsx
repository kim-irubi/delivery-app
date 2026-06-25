'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

export default function SearchBar({ initialValue = '' }: { initialValue?: string }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [value, setValue] = useState(initialValue)
  const [focused, setFocused] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  // cleanup pending debounce timer on unmount
  useEffect(() => () => clearTimeout(timerRef.current), [])

  // sync input value with URL when user navigates via browser back/forward
  useEffect(() => {
    clearTimeout(timerRef.current)
    setValue(searchParams.get('search') ?? '')
  }, [searchParams])

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value
    setValue(val)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString())
      if (val) {
        params.set('search', val)
      } else {
        params.delete('search')
      }
      router.push(`/?${params.toString()}`)
    }, 300)
  }

  function handleClear() {
    setValue('')
    clearTimeout(timerRef.current)
    const params = new URLSearchParams(searchParams.toString())
    params.delete('search')
    router.push(`/?${params.toString()}`)
  }

  return (
    <div style={{
      position: 'relative',
      marginBottom: 20,
    }}>
      {/* 돋보기 아이콘 */}
      <span style={{
        position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
        fontSize: 16, color: focused ? '#2AC1BC' : '#AAA',
        transition: 'color 0.15s', pointerEvents: 'none',
      }}>
        🔍
      </span>

      <input
        type="text"
        placeholder="식당 이름이나 메뉴로 검색..."
        value={value}
        onChange={handleChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%',
          height: 50,
          paddingLeft: 44,
          paddingRight: value ? 44 : 16,
          fontSize: 15,
          fontWeight: 500,
          border: `2px solid ${focused ? '#2AC1BC' : '#E8E8E8'}`,
          borderRadius: 50,
          outline: 'none',
          background: 'white',
          transition: 'border-color 0.15s',
          boxShadow: focused ? '0 4px 16px rgba(42,193,188,0.12)' : '0 2px 6px rgba(0,0,0,0.04)',
        }}
      />

      {/* 지우기 버튼 */}
      {value && (
        <button
          onClick={handleClear}
          style={{
            position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
            background: '#DDD', border: 'none', borderRadius: '50%',
            width: 22, height: 22, fontSize: 12, color: '#666',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          ✕
        </button>
      )}
    </div>
  )
}
