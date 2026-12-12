export type LightingModeId = 'cyber-purple' | 'emerald-420' | 'crimson-pulse' | 'uv-aurora';

export interface LightingTheme {
  id: LightingModeId;
  label: string;
  shortLabel: string;
  primary: string;
  secondary: string;
  glow: string;
  badgeText: string;
}

export const LIGHTING_THEMES: Record<LightingModeId, LightingTheme> = {
  'cyber-purple': {
    id: 'cyber-purple',
    label: '紫羅蘭迷霧',
    shortLabel: 'PURPLE HAZE',
    primary: '#FF1E8A',
    secondary: '#9D4EDD',
    glow: 'rgba(255, 30, 138, 0.35)',
    badgeText: 'PURPLE HAZE 420',
  },
  'emerald-420': {
    id: 'emerald-420',
    label: '420 翠綠幻境',
    shortLabel: 'KUSH NEON',
    primary: '#22FF88',
    secondary: '#9D4EDD',
    glow: 'rgba(34, 255, 136, 0.34)',
    badgeText: '420 KUSH NEON',
  },
  'crimson-pulse': {
    id: 'crimson-pulse',
    label: '激情血紅脈衝',
    shortLabel: 'CRIMSON',
    primary: '#FF2A4B',
    secondary: '#FF6B35',
    glow: 'rgba(255, 42, 75, 0.38)',
    badgeText: 'RED DISTRICT',
  },
  'uv-aurora': {
    id: 'uv-aurora',
    label: '高空 UV 極光',
    shortLabel: 'UV AURORA',
    primary: '#00F5D4',
    secondary: '#7B2CBF',
    glow: 'rgba(0, 245, 212, 0.32)',
    badgeText: 'ZERO-G UV',
  },
};

export const SITE_CONFIG = {
  brandName: '我在上面飛妳在下面吹',
  brandEn: 'FLY ABOVE // BLOW BELOW 420',
  brandCode: 'MOTEL-420X',
  tagline: '420 迷霧光影・零重力懸吊・賽博感官精品摩鐵',
  /**
   * 請將下方的 Telegram 帳號改為你的真實 @username（不含 @ 符號）
   * 範例：若帳號為 @fly_motel_tw，請填 'fly_motel_tw'
   */
  telegramUsername: 'your_motel_tg',
  locationHint: '420 迷幻主題車道直達｜全館 24H 無接觸 Check-in',
  addressDisplay: '台北市神秘霓虹區高空巷 420 號（預約成功後 Telegram 發送精準入口座標）',
  serviceHours: '24 小時全天候開放｜休息 3H / 過夜 12H',
};
