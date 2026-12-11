// Web Wise Choice Home design tokens. Values live in app/globals.css (:root); these reference them.
export const YELLOW = 'var(--wh-yellow)';
export const YELLOW_HOVER = 'var(--wh-yellow-hover)';
export const AMBER = 'var(--wh-amber)';
export const BUTTER = 'var(--wh-butter)';
export const INK = 'var(--wh-ink)';
export const RED = 'var(--wh-red)';
export const MUTED = 'var(--wh-muted)';
export const BORDER = 'var(--wh-border)';
export const PAPER = 'var(--wh-paper)';
export const WHITE = 'var(--wh-white)';

export const inputStyle = {
  background: WHITE,
  border: `1px solid ${BORDER}`,
  color: INK,
  width: '100%',
  borderRadius: '12px',
  padding: '12px 16px',
  fontSize: '14px',
} as const;

export const labelStyle = {
  color: MUTED,
  fontSize: '11px',
  fontWeight: 700,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.08em',
};
