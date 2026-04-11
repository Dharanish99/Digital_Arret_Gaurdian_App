// constants.js — Guardian Design System Tokens

export const COLORS = {
  // Backgrounds
  bgDeep:       '#070B14',
  bgDark:       '#0D1117',
  bgCard:       '#161B27',
  bgInput:      '#0A0F1E',
  bgCritical:   '#0F0000',

  // Brand
  emerald:      '#10B981',
  emeraldDim:   '#064E3B',
  sapphire:     '#1D4ED8',
  sapphireDark: '#1E3A8A',

  // Alert palette
  amber:        '#F59E0B',
  amberDim:     '#451A03',
  crimson:      '#DC2626',
  crimsonDeep:  '#450A0A',
  crimsonGlow:  '#7F1D1D',
  alertRed:     '#EF4444',

  // Typography
  textPrimary:  '#F1F5F9',
  textSecondary:'#94A3B8',
  textMuted:    '#475569',
  textInverse:  '#FFFFFF',
  textDanger:   '#FCA5A5',
  textWarning:  '#FDE68A',

  // Borders
  border:       '#1E293B',
  borderLight:  '#334155',
  borderEmerald:'#065F46',
  borderCrimson:'#991B1B',
};

export const TYPE = {
  hero:     { fontSize: 32, fontWeight: '800', letterSpacing: -0.5 },
  title:    { fontSize: 22, fontWeight: '700', letterSpacing: -0.3 },
  heading:  { fontSize: 18, fontWeight: '600', letterSpacing: -0.2 },
  body:     { fontSize: 15, fontWeight: '400', lineHeight: 22 },
  label:    { fontSize: 13, fontWeight: '500', letterSpacing: 0.2 },
  caption:  { fontSize: 11, fontWeight: '400', letterSpacing: 0.3 },
  mono:     { fontSize: 13, fontWeight: '600', fontFamily: 'monospace' },
  alarm:    { fontSize: 28, fontWeight: '900', letterSpacing: 1.5, textTransform: 'uppercase' },
  alarmSub: { fontSize: 15, fontWeight: '600', letterSpacing: 0.5 },
};

export const S = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 };

export const R = { sm: 6, md: 12, lg: 16, xl: 24, pill: 999 };

export const BUTTON_HEIGHT = 56;
export const INPUT_HEIGHT  = 52;
export const CARD_PADDING  = 20;
export const SCREEN_PADDING_H = 24;
