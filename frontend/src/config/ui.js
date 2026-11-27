/**
 * Component metrics that JavaScript needs as numbers.
 *
 * Colours, radii, spacing and type live in `themes.js` as CSS custom
 * properties. But SVG rings and inline-styled elements receive plain numbers,
 * so their geometry is configured here — one place to resize an element that
 * cannot read `var(--token)`.
 */

/** Square avatar sizes, in px. Keys are used as `<Avatar size="sm" />`. */
export const AVATAR_SIZES = {
    xs: 28,
    sm: 36,
    md: 40,
    lg: 112,
}

/** Level ring geometry: `default` for cards, `hero` for the dashboard banner. */
export const LEVEL_RING = {
    default: { size: 136, stroke: 9 },
    hero: { size: 148, stroke: 10 },
}

export default { AVATAR_SIZES, LEVEL_RING }
