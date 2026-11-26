import { API_BASE_URL } from '../api/client'

// Spring Boot's default multipart limit is 1 MB per file.
export const AVATAR_MAX_BYTES = 1024 * 1024

const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif']
const IMAGE_EXTENSIONS = ['png', 'jpg', 'jpeg', 'webp', 'gif']

/**
 * The backend stores only the file name in `avatarUrl` and serves uploads from
 * `/api/v1/files/**`, so relative names must be expanded against the API base.
 */
export function resolveAvatarUrl(value) {
  if (!value) return null

  const raw = String(value).trim()
  if (!raw) return null

  if (/^(https?:)?\/\//i.test(raw) || raw.startsWith('data:') || raw.startsWith('blob:')) {
    return raw
  }

  if (raw.startsWith('/')) return raw

  return `${API_BASE_URL}/files/${encodeURIComponent(raw)}`
}

export function validateAvatarFile(file) {
  if (!file) return 'Выберите изображение.'

  const name = String(file.name || '')
  const extension = name.includes('.') ? name.split('.').pop().toLowerCase() : ''

  if (file.type) {
    if (!IMAGE_TYPES.includes(file.type)) return 'Поддерживаются PNG, JPEG, WebP или GIF.'
  } else if (!IMAGE_EXTENSIONS.includes(extension)) {
    return 'Поддерживаются PNG, JPEG, WebP или GIF.'
  }

  if (file.size > AVATAR_MAX_BYTES) return 'Файл больше 1 МБ.'

  return null
}

export function formatFileSize(bytes) {
  const value = Number(bytes) || 0
  if (value < 1024) return `${value} Б`
  if (value < 1024 * 1024) return `${Math.round(value / 1024)} КБ`
  return `${(value / (1024 * 1024)).toFixed(1)} МБ`
}
