import { plural } from './format'

/**
 * Streak rules for the UI.
 *
 * The backend stores `currentStreak`, `longestStreak` and `lastActivityDay`
 * (a calendar date, no time). It only bumps the counter when an activity
 * happens, so a broken streak still sits in the response as an old number.
 * The client therefore derives the *displayable* streak: it is alive only when
 * the last activity was today or yesterday, otherwise it is already zero.
 *
 * Leaderboard rows go through the same function, so the dashboard and the
 * rating never disagree.
 */

const DAY_MS = 24 * 60 * 60 * 1000
const WEEK_SHORT = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

/** `"2026-11-27"` → local midnight. Never `new Date(string)`: that is UTC. */
export function parseCalendarDay(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value ?? ''))
  if (!match) return null

  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const date = new Date(year, month - 1, day)

  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
    ? date
    : null
}

export function calendarDayKey(value) {
  const date = value instanceof Date ? value : parseCalendarDay(value)
  if (!date) return null

  const pad = (number) => String(number).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function shiftCalendarDay(date, delta) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + delta)
}

/** Whole calendar days between two dates, ignoring time and DST. */
export function calendarDayDistance(later, earlier) {
  const a = Date.UTC(later.getFullYear(), later.getMonth(), later.getDate())
  const b = Date.UTC(earlier.getFullYear(), earlier.getMonth(), earlier.getDate())
  return Math.round((a - b) / DAY_MS)
}

export function streakLabel(days) {
  const value = Math.max(0, Math.trunc(Number(days) || 0))
  return `${value} ${plural(value, 'день', 'дня', 'дней')} подряд`
}

/**
 * @returns {{
 *   current: number,
 *   longest: number,
 *   effective: number,
 *   status: 'active' | 'grace' | 'broken' | 'new',
 *   lastDay: Date | null,
 *   days: Array<{ key: string, short: string, state: 'done' | 'pending' | 'missed' | 'future', isToday: boolean }>,
 * }}
 */
export function streakInfo(profile, now = new Date()) {
  const current = Math.max(0, Math.trunc(Number(profile?.currentStreak) || 0))
  const longest = Math.max(0, Math.trunc(Number(profile?.longestStreak) || 0))
  const lastDay = parseCalendarDay(profile?.lastActivityDay)

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const todayKey = calendarDayKey(today)

  let status = 'new'
  let effective = 0

  if (lastDay) {
    const distance = calendarDayDistance(today, lastDay)

    if (distance <= 0) {
      // Today is done (or the stored date is slightly ahead after a timezone
      // change) — the streak is active.
      status = 'active'
      effective = current
    } else if (distance === 1) {
      // Yesterday was active: today is not required yet, the streak is alive.
      status = 'grace'
      effective = current
    } else {
      status = 'broken'
    }
  }

  if (effective === 0 && status === 'active') status = 'new'

  const activeDays = new Set()
  if (lastDay && effective > 0) {
    for (let index = 0; index < effective; index += 1) {
      const key = calendarDayKey(shiftCalendarDay(lastDay, -index))
      // A date ahead of the browser clock (timezone shift) must not paint a
      // future day as already done.
      if (key <= todayKey) activeDays.add(key)
    }
  }

  // Monday-first week, like Duolingo: future days are visible but muted.
  const monday = shiftCalendarDay(today, -((today.getDay() + 6) % 7))
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = shiftCalendarDay(monday, index)
    const key = calendarDayKey(date)
    const isToday = key === todayKey
    const isFuture = key > todayKey
    const done = activeDays.has(key)

    return {
      key,
      short: WEEK_SHORT[index],
      isToday,
      state: done ? 'done' : isToday ? 'pending' : isFuture ? 'future' : 'missed',
    }
  })

  return {
    current,
    longest: Math.max(longest, effective),
    effective,
    status,
    lastDay,
    days,
  }
}
