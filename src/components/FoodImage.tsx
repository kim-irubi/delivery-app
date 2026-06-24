'use client'

import Image from 'next/image'
import { useState } from 'react'

type FoodImageProps = {
  src: string
  alt: string
  fallbackEmoji: string
  fallbackBg: string
  priority?: boolean
  sizes?: string
}

export default function FoodImage({ src, alt, fallbackEmoji, fallbackBg, priority, sizes }: FoodImageProps) {
  const [error, setError] = useState(false)

  if (error) {
    return (
      <div style={{
        width: '100%', height: '100%',
        background: fallbackBg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 64,
      }}>
        {fallbackEmoji}
      </div>
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes ?? '(max-width: 768px) 100vw, 33vw'}
      style={{ objectFit: 'cover' }}
      onError={() => setError(true)}
    />
  )
}
