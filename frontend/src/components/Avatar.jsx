import { useEffect, useState } from 'react'
import { resolveAvatarUrl } from '../lib/avatar'
import { AVATAR_SIZES } from '../config/ui'

/** Accepts a pixel number or a key from `AVATAR_SIZES` ("sm", "lg", ...). */
function resolveSize(size) {
  if (typeof size === 'number') return size
  return AVATAR_SIZES[size] ?? AVATAR_SIZES.md
}

function initialOf(name) {
  return String(name || '').trim().charAt(0).toUpperCase() || 'T'
}

/**
 * Square avatar with an initials fallback. A missing or broken file never
 * leaves an empty hole in the layout.
 */
export default function Avatar({ src, name = '', size = 'md', className = '', style }) {
  const [failed, setFailed] = useState(false)
  const pixels = resolveSize(size)
  const url = resolveAvatarUrl(src)

  useEffect(() => {
    setFailed(false)
  }, [url])

  const radius = 'calc(var(--radius-sm, 12px) * 0.8)'
  const baseStyle = {
    width: pixels,
    height: pixels,
    flexShrink: 0,
    borderRadius: radius,
    ...style,
  }

  if (!url || failed) {
    return (
      <span
        className={`flex items-center justify-center font-bold ${className}`}
        style={{
          ...baseStyle,
          backgroundColor: 'var(--c-accent-soft)',
          color: 'var(--c-accent)',
          fontSize: Math.max(11, Math.round(pixels * 0.36)),
        }}
        aria-label={name ? `Аватар ${name}` : 'Аватар'}
      >
        {initialOf(name)}
      </span>
    )
  }

  return (
    <img
      src={url}
      alt={name ? `Аватар ${name}` : 'Аватар'}
      className={className}
      style={{
        ...baseStyle,
        objectFit: 'cover',
        backgroundColor: 'var(--c-sunken)',
      }}
      onError={() => setFailed(true)}
      draggable={false}
    />
  )
}
