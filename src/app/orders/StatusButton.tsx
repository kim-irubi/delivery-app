'use client'

import { useTransition } from 'react'
import { updateOrderStatus } from '@/actions/orders'

type Props = {
  orderId: string
  nextStatus: string
  label: string
}

export default function StatusButton({ orderId, nextStatus, label }: Props) {
  const [pending, startTransition] = useTransition()

  const bgColor = nextStatus === '배달중' ? '#4A90E2' : '#52C41A'

  function handleClick() {
    startTransition(async () => {
      await updateOrderStatus(orderId, nextStatus)
    })
  }

  return (
    <button
      onClick={handleClick}
      disabled={pending}
      style={{
        background: pending ? '#DDD' : bgColor,
        color: 'white',
        border: 'none',
        padding: '8px 16px',
        borderRadius: 20,
        fontSize: 13,
        fontWeight: 700,
        cursor: pending ? 'not-allowed' : 'pointer',
        transition: 'background 0.15s',
        whiteSpace: 'nowrap',
      }}
    >
      {pending ? '처리 중...' : label}
    </button>
  )
}
