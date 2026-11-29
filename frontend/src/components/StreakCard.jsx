import { Link } from 'react-router-dom'
import { ArrowRightIcon, FlameIcon } from './icons'
import { streakInfo, streakLabel } from '../lib/streak'

/**
 * Duolingo-style streak card: the current run, the personal record and the
 * current week. The day strip is derived from `lastActivityDay` +
 * `currentStreak`, so it needs no extra API call and stays correct even for
 * leaderboard rows that only carry the profile payload.
 */

const STATUS_TEXT = {
  active: 'Сегодня уже отмечено — так держать.',
  grace: 'Серия жива до конца дня. Продли её сегодня.',
  broken: 'Серия прервалась. Новая начнётся с первой сессии.',
  new: 'Первая сессия запустит серию.',
}

const DAY_LABEL = {
  done: 'засчитано',
  pending: 'сегодня ещё не отмечено',
  missed: 'пропуск',
  future: 'ещё впереди',
}

export default function StreakCard({ profile, className = '' }) {
  const streak = streakInfo(profile)
  const days = streak.effective
  const alive = days > 0
  const needsAction = streak.status !== 'active'

  return (
    <section
      className={['card card-lg p-5', className].filter(Boolean).join(' ')}
      aria-label="Серия занятий"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className="section-title">Серия</h2>
          <p className="mt-1 text-105" style={{ color: 'var(--c-muted)' }}>
            Дни подряд без пропусков
          </p>
        </div>
        {streak.longest > 0 ? (
          <span
            className="chip h-5 shrink-0 px-2 text-90 font-semibold"
            title="Лучшая серия за всё время"
          >
            Рекорд {streak.longest}
          </span>
        ) : null}
      </div>

      <div className="mt-4 flex items-center gap-3.5">
        <span
          className="flex h-14 w-14 shrink-0 items-center justify-center"
          style={{
            borderRadius: 'calc(var(--radius-sm, 12px) * 1.3)',
            backgroundColor: alive
              ? 'color-mix(in srgb, var(--c-streak) 16%, transparent)'
              : 'var(--c-sunken)',
            color: alive ? 'var(--c-streak)' : 'var(--c-muted)',
          }}
        >
          <FlameIcon size={28} />
        </span>

        <div className="min-w-0">
          <p
            className="display text-340 font-bold leading-none"
            style={{ color: alive ? 'var(--c-streak)' : 'var(--c-ink)' }}
          >
            {days}
          </p>
          <p className="mt-1 truncate text-105" style={{ color: 'var(--c-muted)' }}>
            {alive ? streakLabel(days) : 'Пока нет серии'}
          </p>
        </div>
      </div>

      <p
        className="mt-4 text-90 font-bold uppercase tracking-[0.14em]"
        style={{ color: 'var(--c-muted)' }}
      >
        Эта неделя
      </p>

      <ul className="mt-2 flex items-start justify-between gap-1" aria-label="Дни текущей недели">
        {streak.days.map((day) => {
          const done = day.state === 'done'
          const pending = day.state === 'pending'

          return (
            <li
              key={day.key}
              className="flex min-w-0 flex-1 flex-col items-center gap-1.5"
              aria-label={`${day.short}: ${DAY_LABEL[day.state]}`}
            >
              <span
                className="flex h-7 w-7 items-center justify-center"
                style={{
                  borderRadius: 999,
                  backgroundColor: done
                    ? 'color-mix(in srgb, var(--c-streak) 16%, transparent)'
                    : 'var(--c-sunken)',
                  color: done ? 'var(--c-streak)' : 'var(--c-muted)',
                  border: pending
                    ? '1.5px dashed color-mix(in srgb, var(--c-streak) 65%, transparent)'
                    : '1.5px solid transparent',
                }}
              >
                {done ? (
                  <FlameIcon size={13} />
                ) : (
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      backgroundColor: pending ? 'var(--c-streak)' : 'currentColor',
                      opacity: pending ? 1 : 0.45,
                    }}
                  />
                )}
              </span>
              <span
                className="text-85 font-semibold"
                style={{
                  color: day.isToday
                    ? done
                      ? 'var(--c-streak)'
                      : 'var(--c-ink)'
                    : 'var(--c-muted)',
                }}
              >
                {day.short}
              </span>
            </li>
          )
        })}
      </ul>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p
          className="min-w-0 text-100 leading-snug"
          style={{
            color: streak.status === 'active' ? 'var(--c-streak)' : 'var(--c-muted)',
          }}
        >
          {STATUS_TEXT[streak.status]}
        </p>

        {needsAction ? (
          <Link to="/tasks" className="btn btn-secondary btn-sm shrink-0">
            К задачам
            <ArrowRightIcon size={12} />
          </Link>
        ) : null}
      </div>
    </section>
  )
}
