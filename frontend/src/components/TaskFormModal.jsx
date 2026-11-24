import { useEffect, useMemo, useState } from 'react'
import Modal from './Modal'
import { AlertIcon, CheckIcon, DomainIcon, PlusIcon, TagIcon } from './icons'
import {
  DIFFICULTY_META,
  DIFFICULTY_ORDER,
  TAG_COLOR_LABELS,
  TAG_COLOR_ORDER,
  attributeMeta,
  tagColorHex,
} from '../lib/meta'
import { fromLocalInput, toLocalInputValue } from '../lib/format'
import { getErrorMessage } from '../api/client'

const EMPTY_FORM = {
  name: '',
  description: '',
  difficulty: 'MEDIUM',
  attributeId: '',
  scheduledAt: '',
  deadline: '',
  tagIds: [],
}

function toFormState(task, fallbackAttributeId) {
  if (!task) {
    return { ...EMPTY_FORM, attributeId: fallbackAttributeId || '' }
  }

  return {
    name: task.name ?? '',
    description: task.description ?? '',
    difficulty: task.difficulty && DIFFICULTY_META[task.difficulty] ? task.difficulty : 'MEDIUM',
    attributeId: task.attributeId != null ? String(task.attributeId) : fallbackAttributeId || '',
    scheduledAt: toLocalInputValue(task.scheduledAt),
    deadline: toLocalInputValue(task.deadline),
    tagIds: Array.isArray(task.tagsId) ? task.tagsId.map(Number) : [],
  }
}

export default function TaskFormModal({
  open,
  onClose,
  onSubmit,
  attributes = [],
  tags = [],
  onCreateTag,
}) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState(null)
  const [busy, setBusy] = useState(false)

  const [tagName, setTagName] = useState('')
  const [tagColor, setTagColor] = useState(TAG_COLOR_ORDER[0])
  const [tagBusy, setTagBusy] = useState(false)
  const [tagError, setTagError] = useState(null)

  const firstAttributeId = attributes[0]
    ? String(attributes[0].attributeId ?? attributes[0].id ?? '')
    : ''

  useEffect(() => {
    if (!open) return
    setForm(toFormState(null, firstAttributeId))
    setErrors({})
    setSubmitError(null)
    setBusy(false)
    setTagName('')
    setTagError(null)
    setTagBusy(false)
  }, [open, firstAttributeId])

  const update = (field) => (event) => {
    const value = event.target.value
    setForm((previous) => ({ ...previous, [field]: value }))
    setErrors((previous) => (previous[field] ? { ...previous, [field]: null } : previous))
    if (submitError) setSubmitError(null)
  }

  const selectAttribute = (attributeId) => {
    setForm((previous) => ({ ...previous, attributeId: String(attributeId) }))
    setErrors((previous) => (previous.attributeId ? { ...previous, attributeId: null } : previous))
    if (submitError) setSubmitError(null)
  }

  const toggleTag = (tagId) => {
    const id = Number(tagId)
    setForm((previous) => ({
      ...previous,
      tagIds: previous.tagIds.includes(id)
        ? previous.tagIds.filter((value) => value !== id)
        : [...previous.tagIds, id],
    }))
  }

  async function handleAddTag() {
    if (tagBusy || !onCreateTag) return

    const name = tagName.trim()
    if (!name) {
      setTagError('Введите название тега.')
      return
    }
    if (tags.some((tag) => String(tag.name).toLowerCase() === name.toLowerCase())) {
      setTagError('Такой тег уже есть.')
      return
    }

    setTagBusy(true)
    setTagError(null)

    try {
      const created = await onCreateTag({ name, color: tagColor })
      const createdId = created?.id ?? created?.data?.id
      if (createdId != null) {
        setForm((previous) => ({
          ...previous,
          tagIds: Array.from(new Set([...previous.tagIds, Number(createdId)])),
        }))
      }
      setTagName('')
    } catch (error) {
      setTagError(getErrorMessage(error))
    } finally {
      setTagBusy(false)
    }
  }

  const deadlineHint = useMemo(() => {
    if (!form.deadline || !form.scheduledAt) return null
    return new Date(form.deadline).getTime() < new Date(form.scheduledAt).getTime()
      ? 'Дедлайн не может быть раньше начала.'
      : null
  }, [form.deadline, form.scheduledAt])

  async function handleSubmit(event) {
    event.preventDefault()
    if (busy) return

    const nextErrors = {}
    const name = form.name.trim()
    if (!name) nextErrors.name = 'Введите название задачи.'
    if (!form.attributeId) nextErrors.attributeId = 'Выберите грань, которая будет расти.'
    if (deadlineHint) nextErrors.deadline = deadlineHint
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setBusy(true)
    setSubmitError(null)

    try {
      await onSubmit({
        name,
        description: form.description.trim() || null,
        difficulty: form.difficulty,
        attributeId: Number(form.attributeId),
        scheduledAt: fromLocalInput(form.scheduledAt),
        deadline: fromLocalInput(form.deadline),
        tagsId: form.tagIds,
      })
      onClose?.()
    } catch (error) {
      setSubmitError(getErrorMessage(error))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Новая задача"
      subtitle="Опишите задачу и выберите грань, которая получит опыт."
      size="md"
      footer={
        <>
          <button type="button" className="btn btn-ghost" onClick={onClose} disabled={busy}>
            Отмена
          </button>
          <button type="submit" form="task-form" className="btn btn-primary" disabled={busy}>
            {busy ? 'Создаём…' : 'Создать задачу'}
          </button>
        </>
      }
    >
      <form id="task-form" onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label" htmlFor="task-name">
            Название
          </label>
          <input
            id="task-name"
            className="input mt-1.5 w-full"
            value={form.name}
            onChange={update('name')}
            placeholder="Например, разобрать бэклог"
            autoComplete="off"
            autoFocus
          />
          {errors.name ? (
            <p className="mt-1.5 text-[11px]" style={{ color: 'var(--c-negative)' }}>
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label className="label" htmlFor="task-description">
            Описание
          </label>
          <textarea
            id="task-description"
            className="input mt-1.5 min-h-[76px] w-full resize-none py-2.5 leading-relaxed"
            value={form.description}
            onChange={update('description')}
            placeholder="Детали, критерии готовности"
          />
        </div>

        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="label !mb-0">Грань</span>
            <span className="text-[9.5px]" style={{ color: 'var(--c-muted)' }}>
              опыт пойдёт сюда
            </span>
          </div>

          {attributes.length === 0 ? (
            <p
              className="mt-1.5 px-3 py-2.5 text-[11px]"
              style={{
                borderRadius: 'var(--radius-sm, 12px)',
                backgroundColor: 'var(--c-sunken)',
                color: 'var(--c-muted)',
              }}
            >
              Грани ещё не загружены. Обновите профиль и попробуйте снова.
            </p>
          ) : (
            <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {attributes.map((attribute, index) => {
                const id = attribute.attributeId ?? attribute.id
                const meta = attributeMeta(attribute.name, index)
                const active = String(form.attributeId) === String(id)

                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => selectAttribute(id)}
                    aria-pressed={active}
                    className="flex items-start gap-2.5 p-2.5 text-left transition"
                    style={{
                      border: '1px solid',
                      borderColor: active
                        ? `color-mix(in srgb, ${meta.color} 60%, transparent)`
                        : 'var(--c-line)',
                      borderRadius: 'var(--radius-sm, 12px)',
                      backgroundColor: active
                        ? `color-mix(in srgb, ${meta.color} 14%, transparent)`
                        : 'transparent',
                    }}
                  >
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center"
                      style={{
                        borderRadius: 'calc(var(--radius-sm, 12px) * 0.7)',
                        backgroundColor: `color-mix(in srgb, ${meta.color} 18%, transparent)`,
                        color: meta.color,
                      }}
                      aria-hidden="true"
                    >
                      <DomainIcon name={attribute.name} size={15} />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-[12px] font-semibold text-ink">{meta.label}</span>
                      <span className="mt-0.5 block text-[9.5px] leading-snug" style={{ color: 'var(--c-muted)' }}>
                        {meta.hint}
                      </span>
                      <span className="mt-0.5 block text-[9px] font-semibold" style={{ color: meta.color }}>
                        ур. {Number(attribute.level) || 1}
                      </span>
                    </span>

                    {active ? (
                      <CheckIcon size={13} className="mt-0.5 shrink-0" style={{ color: meta.color }} />
                    ) : null}
                  </button>
                )
              })}
            </div>
          )}

          {errors.attributeId ? (
            <p className="mt-1.5 text-[11px]" style={{ color: 'var(--c-negative)' }}>
              {errors.attributeId}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="task-difficulty">
              Сложность
            </label>
            <select
              id="task-difficulty"
              className="input mt-1.5 w-full"
              value={form.difficulty}
              onChange={update('difficulty')}
            >
              {DIFFICULTY_ORDER.map((key) => (
                <option key={key} value={key}>
                  {DIFFICULTY_META[key].label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label" htmlFor="task-scheduled">
              Начало
            </label>
            <input
              id="task-scheduled"
              type="datetime-local"
              className="input mt-1.5 w-full"
              value={form.scheduledAt}
              onChange={update('scheduledAt')}
            />
          </div>
        </div>

        <div>
          <label className="label" htmlFor="task-deadline">
            Дедлайн
          </label>
          <input
            id="task-deadline"
            type="datetime-local"
            className="input mt-1.5 w-full"
            value={form.deadline}
            onChange={update('deadline')}
          />
        </div>

        <div>
          <label className="label">Теги</label>

          {tags.length > 0 ? (
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {tags.map((tag) => {
                const selected = form.tagIds.includes(Number(tag.id))
                const hex = tagColorHex(tag.color)

                return (
                  <button
                    key={tag.id}
                    type="button"
                    onClick={() => toggleTag(tag.id)}
                    aria-pressed={selected}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10.5px] font-medium transition"
                    style={{
                      border: '1px solid',
                      borderColor: selected ? hex : 'var(--c-line)',
                      borderRadius: 'calc(var(--radius-sm, 12px) * 0.7)',
                      backgroundColor: selected
                        ? `color-mix(in srgb, ${hex} 22%, transparent)`
                        : 'transparent',
                      color: selected ? 'var(--c-ink)' : 'var(--c-muted)',
                    }}
                  >
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: hex }} />
                    {tag.name}
                  </button>
                )
              })}
            </div>
          ) : (
            <p className="mt-1.5 text-[11px] text-muted">Тегов пока нет — создайте первый ниже.</p>
          )}

          {onCreateTag ? (
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              <div className="relative min-w-0 flex-1">
                <TagIcon
                  size={12}
                  className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--c-muted)' }}
                />
                <input
                  className="input h-[32px] w-full pl-7 text-[11.5px]"
                  value={tagName}
                  onChange={(event) => {
                    setTagName(event.target.value)
                    setTagError(null)
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      event.preventDefault()
                      handleAddTag()
                    }
                  }}
                  placeholder="Новый тег"
                  aria-label="Название нового тега"
                  maxLength={40}
                />
              </div>

              <div className="flex items-center gap-1">
                {TAG_COLOR_ORDER.map((color) => {
                  const selected = color === tagColor

                  return (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setTagColor(color)}
                      aria-label={TAG_COLOR_LABELS[color] || color}
                      title={TAG_COLOR_LABELS[color] || color}
                      className="h-[18px] w-[18px] transition"
                      style={{
                        border: selected ? '2px solid var(--c-ink)' : '1px solid var(--c-line)',
                        borderRadius: 'calc(var(--radius-sm, 12px) * 0.45)',
                        backgroundColor: tagColorHex(color),
                        transform: selected ? 'scale(1.12)' : 'none',
                      }}
                    />
                  )
                })}
              </div>

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleAddTag}
                disabled={tagBusy}
              >
                <PlusIcon size={12} />
                {tagBusy ? 'Добавляем…' : 'Добавить'}
              </button>
            </div>
          ) : null}

          {tagError ? (
            <p className="mt-1.5 text-[11px]" style={{ color: 'var(--c-negative)' }}>
              {tagError}
            </p>
          ) : null}
        </div>

        {errors.deadline ? (
          <p className="text-[11px]" style={{ color: 'var(--c-negative)' }}>
            {errors.deadline}
          </p>
        ) : null}

        {submitError ? (
          <p
            className="flex items-start gap-2 px-3 py-2 text-[11px] leading-snug"
            style={{
              borderRadius: 'var(--radius-sm, 12px)',
              backgroundColor: 'color-mix(in srgb, var(--c-negative) 12%, transparent)',
              color: 'var(--c-negative)',
            }}
          >
            <AlertIcon size={14} className="mt-0.5 shrink-0" />
            {submitError}
          </p>
        ) : null}
      </form>
    </Modal>
  )
}
