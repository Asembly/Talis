/**
 * Theme registry — the single source of truth for every visual parameter.
 *
 * A theme is a set of token GROUPS, each one a flat `{ '--token': 'value' }`
 * map. `applyTheme` writes all groups to <html> as CSS custom properties, so
 * switching a theme only overwrites values and never needs a rebuild.
 *
 * Groups
 *  - colors     — palette (--c-*): surfaces, ink, accents, statuses.
 *  - typography — type scale, tracking, leading and weights (--text-*, ...).
 *                 Text-size tokens encode pixels ×10 (`--text-105` = 10.5px)
 *                 so the scale stays exact and greppable from a component.
 *  - design     — shape and identity: radii, shadow, spacing unit, border
 *                 width and the two font stacks.
 *  - layout     — shell geometry: sidebar, topbar, content padding/gap, rail.
 *  - controls   — heights and paddings of interactive elements.
 *  - motion     — transition durations and easing.
 *  - effects    — focus ring, decorative glow, divider opacity.
 *
 * Adding a token: put it into the right group of EVERY theme (the app assumes
 * all themes define the same keys) and consume it via `var(--token, fallback)`.
 */

/** Groups that are written to the document root, in this order. */
export const TOKEN_GROUPS = ['colors', 'typography', 'design', 'layout', 'controls', 'motion', 'effects']

/** Type scale shared by all themes unless a theme overrides a step. */
const typeScale = {
    '--text-70': '7px',
    '--text-85': '8.5px',
    '--text-90': '9px',
    '--text-95': '9.5px',
    '--text-100': '10px',
    '--text-105': '10.5px',
    '--text-110': '11px',
    '--text-115': '11.5px',
    '--text-120': '12px',
    '--text-125': '12.5px',
    '--text-130': '13px',
    '--text-135': '13.5px',
    '--text-140': '14px',
    '--text-150': '15px',
    '--text-160': '16px',
    '--text-200': '20px',
    '--text-220': '22px',
    '--text-240': '24px',
    '--text-260': '26px',
    '--text-280': '28px',
    '--text-300': '30px',
    '--text-320': '32px',
    '--text-340': '34px',
    '--text-420': '42px',
}

const tracking = {
    '--tracking-tight': '-0.02em',
    '--tracking-normal': '0em',
    '--tracking-wide': '0.08em',
    '--tracking-wider': '0.12em',
    '--tracking-widest': '0.18em',
}

const leading = {
    '--leading-none': '1',
    '--leading-tight': '1.15',
    '--leading-snug': '1.3',
    '--leading-normal': '1.5',
}

const weights = {
    '--weight-body': '400',
    '--weight-medium': '500',
    '--weight-strong': '600',
    '--weight-bold': '700',
    '--weight-black': '800',
}

export const themes = {
    pickme: {
        id: 'pickme',
        label: 'Pick Me',
        hint: 'Розовый, милый и мягкий',
        scheme: 'light',
        colors: {
            // --- Фоны: все в розовых оттенках ---
            '--c-canvas': '#FFF0F5',        // Лавандово-розовый (очень светлый)
            '--c-sidebar': '#FFE4EC',       // Розовый сайдбар (чуть темнее фона)
            '--c-surface': '#FFFFFF',       // Белые карточки (чтобы текст читался)
            '--c-raised': '#FFD1DC',        // Пудрово-розовый для инпутов
            '--c-sunken': '#FFB6C1',        // Светло-розовый для вложенных элементов
            '--c-line': '#FFC0CB',          // Розовые границы (Pink)

            // --- Текст ---
            '--c-ink': '#5D2A42',           // Тёмно-бордовый (контрастный, но мягкий)
            '--c-muted': '#9B6A7C',         // Приглушенный розово-серый

            // --- Акценты (Розовый на розовом) ---
            '--c-accent': '#FF69B4',        // Яркий хот-пинк (Hot Pink) для акцентов
            '--c-accent-strong': '#FF1493', // Насыщенный (Deep Pink)
            '--c-accent-soft': 'rgba(255, 105, 180, 0.15)',
            '--c-accent-ink': '#FFFFFF',    // Белый текст на ярком розовом

            // --- CTA (Кнопки) ---
            '--c-cta': '#FF85A2',           // Нежный розовый для кнопок
            '--c-cta-ink': '#5D2A42',       // Тёмный текст на кнопке

            // --- Hero (Баннер) ---
            '--c-hero': '#FFB6C1',          // Светло-розовый (Light Pink)
            '--c-hero-ink': '#FFFFFF',      // Тёмный текст

            // --- Статусы ---
            '--c-positive': '#FFB7C5',      // Розово-зеленый (условно)
            '--c-negative': '#E63946',      // Красный (чтобы ошибки было видно)
            '--c-warning': '#FFDAB9',       // Персиковый
            '--c-streak': '#E85D2A',        // Огонь серии (читается на белом)

            // --- Тени ---
            '--c-glow': 'rgba(255, 105, 180, 0.2)',
            '--c-glow-2': 'rgba(255, 182, 193, 0.3)',
            '--c-shadow': 'rgba(93, 42, 66, 0.08)',
            '--c-shadow-lg': 'rgba(93, 42, 66, 0.12)',
        },
        typography: {
            ...typeScale,
            ...tracking,
            ...leading,
            ...weights,
        },
        design: {
            '--radius': '20px',            // Очень круглые, милые углы
            '--radius-sm': '12px',
            '--radius-lg': '28px',
            '--shadow': '0 4px 16px rgba(93, 42, 66, 0.08)', // Мягкая тень
            '--spacing': '0.9rem',
            '--border-width': '1px',
            '--font-family': "'Comfortaa', 'Nunito', system-ui, sans-serif", // Округлый шрифт
            '--font-display': "'Comfortaa', 'Nunito', system-ui, sans-serif",
            '--font-mono': "'Cascadia Mono', 'Consolas', ui-monospace, monospace",
        },
        layout: {
            '--sidebar-w': '16rem',
            '--sidebar-px': '0.75rem',
            '--sidebar-py': '1.25rem',
            '--topbar-h': '4rem',
            '--topbar-px': '2rem',
            '--content-px': '2rem',
            '--content-py': '2rem',
            '--content-gap': '1.5rem',
            '--rail-w': '20rem',
            '--toast-w': '20rem',
            '--shell-max-w': '1400px',
        },
        controls: {
            '--control-h': '2.35rem',
            '--control-h-sm': '2rem',
            '--control-h-xs': '2.1rem',
            '--control-px': '0.95rem',
            '--icon-btn': '2.25rem',
            '--nav-h': '2.85rem',
            '--input-h': '2.5rem',
            '--badge-h': '1.4rem',
            '--chip-py': '0.22rem',
            '--chip-px': '0.6rem',
        },
        motion: {
            '--dur-fast': '140ms',
            '--dur-base': '160ms',
            '--dur-slow': '220ms',
            '--ease-standard': 'cubic-bezier(0.22, 1, 0.36, 1)',
        },
        effects: {
            '--focus-ring': '2px',
            '--orb-blur': '70px',
            '--orb-opacity': '0.55',
            '--divider-opacity': '0.8',
            '--dot-size': '0.4rem',
            '--edge': 'transparent',
            '--btn-shadow': 'none',
        },
    },
    ember: {
        id: 'ember',
        label: 'Ember',
        hint: 'Графит, лиловый свет, острые акценты',
        scheme: 'dark',
        colors: {
            '--c-canvas': '#18181B',
            '--c-sidebar': '#27272A',
            '--c-surface': '#27272A',
            '--c-raised': '#3F3F46',
            '--c-sunken': '#1F2937',
            '--c-line': '#3F3F46',
            '--c-ink': '#FFF7ED',
            '--c-muted': '#9CA3AF',
            '--c-accent': '#A78BFA',
            '--c-accent-strong': '#C4B5FD',
            '--c-accent-soft': 'rgba(167, 139, 250, 0.16)',
            '--c-accent-ink': '#18181B',
            '--c-positive': '#D9F99D',
            '--c-negative': '#F87171',
            '--c-warning': '#FDBA74',
            '--c-streak': '#FB923C',
            '--c-cta': '#D9F99D',
            '--c-cta-ink': '#18181B',
            '--c-hero': '#FDBA74',
            '--c-hero-ink': '#18181B',
            '--c-glow': 'rgba(167, 139, 250, 0.12)',
            '--c-glow-2': 'rgba(253, 186, 116, 0.08)',
            '--c-shadow': 'rgba(0, 0, 0, 0.35)',
            '--c-shadow-lg': 'rgba(0, 0, 0, 0.55)',
        },
        typography: {
            ...typeScale,
            ...tracking,
            ...leading,
            ...weights,
        },
        design: {
            '--radius': '16px',
            '--radius-sm': '12px',
            '--radius-lg': '24px',
            '--shadow': 'none',
            '--spacing': '0.85rem',
            '--border-width': '1px',
            '--font-family': "'Onest', 'Segoe UI', system-ui, sans-serif",
            '--font-display': "'Unbounded', 'Onest', system-ui, sans-serif",
            '--font-mono': "'Cascadia Mono', 'Consolas', ui-monospace, monospace",
        },
        layout: {
            '--sidebar-w': '16rem',
            '--sidebar-px': '0.75rem',
            '--sidebar-py': '1.25rem',
            '--topbar-h': '4rem',
            '--topbar-px': '2rem',
            '--content-px': '2rem',
            '--content-py': '2rem',
            '--content-gap': '1.5rem',
            '--rail-w': '20rem',
            '--toast-w': '20rem',
            '--shell-max-w': '1400px',
        },
        controls: {
            '--control-h': '2.25rem',
            '--control-h-sm': '1.9rem',
            '--control-h-xs': '2rem',
            '--control-px': '0.9rem',
            '--icon-btn': '2.15rem',
            '--nav-h': '2.75rem',
            '--input-h': '2.4rem',
            '--badge-h': '1.35rem',
            '--chip-py': '0.2rem',
            '--chip-px': '0.55rem',
        },
        motion: {
            '--dur-fast': '140ms',
            '--dur-base': '160ms',
            '--dur-slow': '220ms',
            '--ease-standard': 'cubic-bezier(0.22, 1, 0.36, 1)',
        },
        effects: {
            '--focus-ring': '2px',
            '--orb-blur': '70px',
            '--orb-opacity': '0.55',
            '--divider-opacity': '0.8',
            '--dot-size': '0.4rem',
            '--edge': 'transparent',
            '--btn-shadow': 'none',
        },
    },
    toon: {
        id: 'toon',
        label: 'Toon',
        hint: 'Мультяшный: контур, толстые тени, солнце',
        scheme: 'light',
        colors: {
            // --- Тёплый фон, белые карточки с контуром ---
            '--c-canvas': '#FFF4E0',        // Сливочный
            '--c-sidebar': '#FFE3B8',       // Персиковый сайдбар
            '--c-surface': '#FFFFFF',       // Белые карточки
            '--c-raised': '#FFEFC9',        // Сливочное масло (чипы, secondary)
            '--c-sunken': '#FFE9C4',        // Утопленные поля
            '--c-line': '#F0C68B',          // Тёплая линия-разделитель

            // --- Текст / контур ---
            '--c-ink': '#22314A',           // Тёмно-синий, он же цвет обводки
            '--c-muted': '#7A6549',         // Коричнево-серый

            // --- Акценты ---
            '--c-accent': '#F55A28',        // Апельсиновый
            '--c-accent-strong': '#FF7A4D',
            '--c-accent-soft': 'rgba(245, 90, 40, 0.16)',
            '--c-accent-ink': '#22314A',

            // --- CTA ---
            '--c-cta': '#FFD23F',           // Солнечно-жёлтый
            '--c-cta-ink': '#22314A',

            // --- Hero ---
            '--c-hero': '#A0E7E5',          // Мятно-бирюзовый
            '--c-hero-ink': '#22314A',

            // --- Статусы ---
            '--c-positive': '#178049',      // Травяной зелёный
            '--c-negative': '#C9361F',      // Помидорный
            '--c-warning': '#A86400',       // Янтарный
            '--c-streak': '#D9481C',        // Огонь серии

            // --- Тени ---
            '--c-glow': 'rgba(255, 210, 63, 0.35)',
            '--c-glow-2': 'rgba(160, 231, 229, 0.35)',
            '--c-shadow': 'rgba(34, 49, 74, 0.28)',
            '--c-shadow-lg': 'rgba(34, 49, 74, 0.4)',
        },
        typography: {
            ...typeScale,
            // Метки крупнее и шире — как в комиксе.
            '--text-70': '8px',
            '--text-85': '9px',
            '--text-90': '10px',
            '--text-95': '10.5px',
            ...tracking,
            '--tracking-wide': '0.1em',
            '--tracking-wider': '0.14em',
            '--tracking-widest': '0.2em',
            ...leading,
            '--leading-tight': '1.2',
            ...weights,
            '--weight-body': '500',
            '--weight-medium': '600',
            '--weight-strong': '700',
            '--weight-bold': '800',
            '--weight-black': '900',
        },
        design: {
            '--radius': '22px',             // Крупные, «надутые» углы
            '--radius-sm': '14px',
            '--radius-lg': '30px',
            '--shadow': '4px 4px 0 #22314A', // Жёсткая смещённая тень
            '--spacing': '0.95rem',
            '--border-width': '2px',        // Толстый контур
            '--font-family': "'Nunito', system-ui, sans-serif",
            '--font-display': "'Baloo 2', 'Nunito', system-ui, sans-serif",
            '--font-mono': "'Cascadia Mono', 'Consolas', ui-monospace, monospace",
        },
        layout: {
            '--sidebar-w': '16.5rem',
            '--sidebar-px': '0.8rem',
            '--sidebar-py': '1.3rem',
            '--topbar-h': '4.25rem',
            '--topbar-px': '2rem',
            '--content-px': '2rem',
            '--content-py': '2rem',
            '--content-gap': '1.6rem',
            '--rail-w': '20rem',
            '--toast-w': '20rem',
            '--shell-max-w': '1400px',
        },
        controls: {
            '--control-h': '2.55rem',
            '--control-h-sm': '2.15rem',
            '--control-h-xs': '2.25rem',
            '--control-px': '1.05rem',
            '--icon-btn': '2.4rem',
            '--nav-h': '3rem',
            '--input-h': '2.7rem',
            '--badge-h': '1.5rem',
            '--chip-py': '0.28rem',
            '--chip-px': '0.7rem',
        },
        motion: {
            '--dur-fast': '150ms',
            '--dur-base': '200ms',
            '--dur-slow': '280ms',
            '--ease-standard': 'cubic-bezier(0.34, 1.56, 0.64, 1)', // Пружинистый
        },
        effects: {
            '--focus-ring': '3px',
            '--orb-blur': '60px',
            '--orb-opacity': '0.5',
            '--divider-opacity': '1',
            '--dot-size': '0.45rem',
            '--edge': '#22314A',            // Контур карточек/кнопок/чипов
            '--btn-shadow': '3px 3px 0 #22314A',
        },
    },
}

export const DEFAULT_THEME_ID = 'ember'

export const themeList = Object.values(themes)

export function isThemeId(id) {
    return Object.prototype.hasOwnProperty.call(themes, id)
}

export function getTheme(themeId) {
    return isThemeId(themeId) ? themes[themeId] : themes[DEFAULT_THEME_ID]
}

function writeTokens(target, tokens) {
    for (const [name, value] of Object.entries(tokens || {})) {
        target.style.setProperty(name, value)
    }
}

/**
 * Writes every token group to the document root. Returns the resolved theme
 * so callers can inspect what was applied.
 */
export function applyTheme(themeId, root) {
    const theme = getTheme(themeId)
    const target = root || (typeof document !== 'undefined' ? document.documentElement : null)

    if (!target) return theme

    for (const group of TOKEN_GROUPS) writeTokens(target, theme[group])

    target.style.colorScheme = theme.scheme || 'dark'
    if (target.dataset) target.dataset.theme = theme.id

    return theme
}

/** Flat list of every token name a theme is expected to define (for audit). */
export function themeTokenNames(themeId = DEFAULT_THEME_ID) {
    const theme = getTheme(themeId)
    return TOKEN_GROUPS.flatMap((group) => Object.keys(theme[group] || {}))
}

export default themes
