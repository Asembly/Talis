import { useEffect, useRef, useState } from 'react'
import Modal from './Modal'
import Avatar from './Avatar'
import { AlertIcon, FlameIcon, PencilIcon } from './icons'
import { userApi } from '../api/endpoints'
import { getErrorMessage } from '../api/client'
import { useAuthStore } from '../stores/authStore'
import { useProfileStore } from '../stores/profileStore'
import { notify } from '../stores/toastStore'
import { formatFileSize, validateAvatarFile } from '../lib/avatar'
import { formatXp, plural } from '../lib/format'
import { streakInfo } from '../lib/streak'

export default function ProfileModal({ open, onClose }) {
  const profile = useProfileStore((state) => state.profile)
  const setAvatar = useProfileStore((state) => state.setAvatar)
  const fallbackNickname = useAuthStore((state) => state.user?.nickname ?? null)

  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)
  const [removing, setRemoving] = useState(false)
  const [removeConfirm, setRemoveConfirm] = useState(false)

  const inputRef = useRef(null)
  const previewRef = useRef(null)

  const nickname = profile?.nickname || fallbackNickname || 'Профиль'
  const level = Number(profile?.level) || 1
  const currentXp = Number(profile?.currentXp) || 0
  const nextLevelUp = Number(profile?.nextLevelUp) || 0
  const avatarSrc = preview || profile?.avatarUrl || null
  const canRemove = Boolean(profile?.avatarUrl) && !preview
  const locked = busy || removing
  const streak = streakInfo(profile)

  useEffect(() => {
    setFile(null)
    setError(null)
    setBusy(false)
    setRemoving(false)
    setRemoveConfirm(false)
    clearPreview()
  }, [open])

  useEffect(
    () => () => {
      if (previewRef.current) URL.revokeObjectURL(previewRef.current)
    },
    [],
  )

  function clearPreview() {
    if (previewRef.current) {
      URL.revokeObjectURL(previewRef.current)
      previewRef.current = null
    }
    setPreview(null)
  }

  function handlePick() {
    if (locked) return
    inputRef.current?.click()
  }

  function handleFile(event) {
    const next = event.target.files?.[0] ?? null
    event.target.value = ''

    if (!next) return

    const problem = validateAvatarFile(next)
    if (problem) {
      clearPreview()
      setFile(null)
      setError(problem)
      return
    }

    clearPreview()
    const objectUrl = URL.createObjectURL(next)
    previewRef.current = objectUrl

    setError(null)
    setRemoveConfirm(false)
    setFile(next)
    setPreview(objectUrl)
  }

  async function handleUpload() {
    if (!file || locked) return

    setBusy(true)
    setError(null)

    try {
      const { data } = await userApi.uploadAvatar(file)

      setAvatar(data?.avatarUrl ?? null)
      notify('Аватар обновлён', 'success')

      clearPreview()
      setFile(null)
      onClose?.()
    } catch (uploadError) {
      setError(getErrorMessage(uploadError))
    } finally {
      setBusy(false)
    }
  }

  async function handleRemove() {
    if (removing) return

    setRemoving(true)
    setError(null)

    try {
      const { data } = await userApi.removeAvatar()

      setAvatar(data?.avatarUrl ?? null)
      setFile(null)
      clearPreview()
      setRemoveConfirm(false)
      notify('Аватар удалён', 'default')
    } catch (removeError) {
      setError(getErrorMessage(removeError))
    } finally {
      setRemoving(false)
    }
  }

  return (
    <Modal
      open={open}
      onClose={locked ? () => {} : onClose}
      title="Профиль"
      subtitle="Аватар и основная информация"
      size="sm"
      footer={
        <>
          <button type="button" className="btn btn-ghost" onClick={onClose} disabled={locked}>
            Закрыть
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleUpload}
            disabled={!file || locked}
          >
            {busy ? 'Загружаем…' : 'Сохранить аватар'}
          </button>
        </>
      }
    >
      <div className="flex flex-col items-center text-center">
        <button
          type="button"
          onClick={handlePick}
          className="group relative cursor-pointer overflow-hidden"
          style={{
            borderRadius: 'calc(var(--radius-sm, 12px) * 1.4)',
            cursor: locked ? 'wait' : 'pointer',
          }}
          aria-label={profile?.avatarUrl ? 'Сменить аватар' : 'Добавить аватар'}
          title={profile?.avatarUrl ? 'Сменить аватар' : 'Добавить аватар'}
        >
          <Avatar src={avatarSrc} name={nickname} size="lg" />

          <span
            className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100"
            style={{
              borderRadius: 'calc(var(--radius-sm, 12px) * 1.4)',
              backgroundColor: 'color-mix(in srgb, var(--c-canvas) 62%, transparent)',
              color: 'var(--c-ink)',
            }}
            aria-hidden="true"
          >
            <PencilIcon size={20} />
          </span>
        </button>

        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="hidden"
          onChange={handleFile}
        />

        <p className="mt-3 text-140 font-semibold text-ink">{nickname}</p>
        <p className="mt-0.5 text-105 text-muted">
          {level} {plural(level, 'уровень', 'уровня', 'уровней')} · {formatXp(currentXp)} /{' '}
          {formatXp(nextLevelUp) || '—'} XP
        </p>

        <p
          className="mt-1 flex max-w-full flex-wrap items-center justify-center gap-1.5 text-105 font-semibold"
          style={{ color: streak.effective > 0 ? 'var(--c-streak)' : 'var(--c-muted)' }}
        >
          <FlameIcon size={12} />
          {streak.effective > 0
            ? `${streak.effective} ${plural(streak.effective, 'день', 'дня', 'дней')} подряд · рекорд ${streak.longest}`
            : 'Серия начнётся с первой сессии'}
        </p>

        <button
          type="button"
          className="btn btn-secondary btn-sm mt-4"
          onClick={handlePick}
          disabled={locked}
        >
          <PencilIcon size={12} />
          {profile?.avatarUrl ? 'Сменить фото' : 'Добавить фото'}
        </button>

        <p className="mt-2 text-100 text-muted">PNG, JPEG, WebP или GIF · до 1 МБ</p>

        {file ? (
          <p className="mt-2 max-w-full truncate text-105" style={{ color: 'var(--c-muted)' }}>
            {file.name} · {formatFileSize(file.size)}
          </p>
        ) : null}

        {canRemove ? (
          removeConfirm ? (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              <span className="text-105 text-muted">Удалить фото?</span>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={handleRemove}
                disabled={removing}
              >
                {removing ? 'Удаляем…' : 'Удалить'}
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setRemoveConfirm(false)}
                disabled={removing}
              >
                Отмена
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn btn-ghost btn-sm mt-2"
              onClick={() => setRemoveConfirm(true)}
              disabled={locked}
            >
              Удалить фото
            </button>
          )
        ) : null}

        {error ? (
          <p
            className="mt-3 flex w-full items-start gap-2 px-3 py-2 text-left text-110 leading-snug"
            style={{
              borderRadius: 'var(--radius-sm, 12px)',
              backgroundColor: 'color-mix(in srgb, var(--c-negative) 12%, transparent)',
              color: 'var(--c-negative)',
            }}
            role="alert"
          >
            <AlertIcon size={14} className="mt-0.5 shrink-0" />
            {error}
          </p>
        ) : null}
      </div>
    </Modal>
  )
}
