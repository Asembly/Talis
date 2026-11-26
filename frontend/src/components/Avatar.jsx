import { useEffect, useState } from 'react'
import { resolveAvatarUrl } from '../lib/avatar'

function initialOf(name) {
  return String(name || '').trim().charAt(0).toUpperCase() || 'T'
}

/**
 * Square avatar with an initials fallback. A missing or broken file never
 * leaves an empty hole in the layout.
 */
export default function Avatar({ src, name = '', size = 40, className = '', style }) {
  const [failed, setFailed] = useState(false)
  const url = resolveAvatarUrl(src)

  useEffect(() => {
    setFailed(false)
  }, [url])

  const radius = 'calc(var(--radius-sm, 12px) * 0.8)'
  const baseStyle = {
    width: size,
    height: size,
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
          fontSize: Math.max(11, Math.round(size * 0.36)),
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
