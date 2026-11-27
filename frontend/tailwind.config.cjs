/** @type {import('tailwindcss').Config} */

// Type scale keys mirror the token suffix: `text-105` → var(--text-105) → 10.5px.
const typeScale = {
  70: 'var(--text-70, 7px)',
  85: 'var(--text-85, 8.5px)',
  90: 'var(--text-90, 9px)',
  95: 'var(--text-95, 9.5px)',
  100: 'var(--text-100, 10px)',
  105: 'var(--text-105, 10.5px)',
  110: 'var(--text-110, 11px)',
  115: 'var(--text-115, 11.5px)',
  120: 'var(--text-120, 12px)',
  125: 'var(--text-125, 12.5px)',
  130: 'var(--text-130, 13px)',
  135: 'var(--text-135, 13.5px)',
  140: 'var(--text-140, 14px)',
  150: 'var(--text-150, 15px)',
  160: 'var(--text-160, 16px)',
  200: 'var(--text-200, 20px)',
  220: 'var(--text-220, 22px)',
  240: 'var(--text-240, 24px)',
  260: 'var(--text-260, 26px)',
  280: 'var(--text-280, 28px)',
  300: 'var(--text-300, 30px)',
  320: 'var(--text-320, 32px)',
  340: 'var(--text-340, 34px)',
  420: 'var(--text-420, 42px)',
}

module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--c-canvas)',
        sidebar: 'var(--c-sidebar)',
        surface: 'var(--c-surface)',
        raised: 'var(--c-raised)',
        sunken: 'var(--c-sunken)',
        line: 'var(--c-line)',
        ink: 'var(--c-ink)',
        muted: 'var(--c-muted)',
        accent: {
          DEFAULT: 'var(--c-accent)',
          strong: 'var(--c-accent-strong)',
          soft: 'var(--c-accent-soft)',
          ink: 'var(--c-accent-ink)',
        },
        positive: 'var(--c-positive)',
        negative: 'var(--c-negative)',
        warning: 'var(--c-warning)',
        cta: 'var(--c-cta)',
        hero: 'var(--c-hero)',
      },
      fontFamily: {
        sans: ['var(--font-family, Onest, system-ui, sans-serif)'],
        display: ['var(--font-display, Unbounded, system-ui, sans-serif)'],
        mono: ['var(--font-mono, Cascadia Mono, ui-monospace, monospace)'],
      },
      fontSize: typeScale,
      fontWeight: {
        body: 'var(--weight-body, 400)',
        medium: 'var(--weight-medium, 500)',
        strong: 'var(--weight-strong, 600)',
        bold: 'var(--weight-bold, 700)',
        black: 'var(--weight-black, 800)',
      },
      letterSpacing: {
        tight: 'var(--tracking-tight, -0.02em)',
        normal: 'var(--tracking-normal, 0em)',
        wide: 'var(--tracking-wide, 0.08em)',
        wider: 'var(--tracking-wider, 0.12em)',
        widest: 'var(--tracking-widest, 0.18em)',
      },
      lineHeight: {
        none: 'var(--leading-none, 1)',
        tight: 'var(--leading-tight, 1.15)',
        snug: 'var(--leading-snug, 1.3)',
        normal: 'var(--leading-normal, 1.5)',
      },
      borderRadius: {
        xl: 'var(--radius-sm, 12px)',
        '2xl': 'var(--radius, 16px)',
        '3xl': 'var(--radius-lg, 24px)',
        '4xl': 'calc(var(--radius-lg, 24px) + 8px)',
      },
      boxShadow: {
        panel: 'var(--shadow, none)',
        pop: 'var(--shadow, none)',
        soft: 'var(--shadow, none)',
      },
      width: {
        sidebar: 'var(--sidebar-w, 16rem)',
        rail: 'var(--rail-w, 20rem)',
        iconBtn: 'var(--icon-btn, 2.15rem)',
      },
      height: {
        topbar: 'var(--topbar-h, 4rem)',
        nav: 'var(--nav-h, 2.75rem)',
        control: 'var(--control-h, 2.25rem)',
        controlSm: 'var(--control-h-sm, 1.9rem)',
        controlXs: 'var(--control-h-xs, 2rem)',
        input: 'var(--input-h, 2.4rem)',
        badge: 'var(--badge-h, 1.35rem)',
      },
      minHeight: {
        control: 'var(--control-h, 2.25rem)',
        controlSm: 'var(--control-h-sm, 1.9rem)',
        input: 'var(--input-h, 2.4rem)',
      },
      transitionDuration: {
        fast: 'var(--dur-fast, 140ms)',
        base: 'var(--dur-base, 160ms)',
        slow: 'var(--dur-slow, 220ms)',
      },
      transitionTimingFunction: {
        standard: 'var(--ease-standard, ease)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'toast-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up var(--dur-slow, 220ms) cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in var(--dur-base, 160ms) ease-out both',
        'toast-in': 'toast-in var(--dur-slow, 220ms) cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
}
