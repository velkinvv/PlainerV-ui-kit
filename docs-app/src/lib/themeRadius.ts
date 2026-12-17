import { Size, type ThemeType } from '@velkinvv/plainerv';

/** Пресеты скругления в настройках темы документации. */
export type RadiusPreset = 'sm' | 'md' | 'lg';

export const DEFAULT_RADIUS_PRESET: RadiusPreset = 'md';

export const RADIUS_PRESET_OPTIONS: Array<{ value: RadiusPreset; label: string }> = [
  { value: 'sm', label: 'Малые' },
  { value: 'md', label: 'Средние' },
  { value: 'lg', label: 'Крупные' },
];

const RADIUS_SCALES: Record<RadiusPreset, number> = {
  sm: 0.75,
  md: 1,
  lg: 1.5,
};

const RADIUS_SIZES: Record<RadiusPreset, Size> = {
  sm: Size.SM,
  md: Size.MD,
  lg: Size.XL,
};

const scaleRadiusCssValue = (value: string, scale: number): string => {
  if (scale === 1 || !value.includes('px')) {
    return value;
  }

  return value.replace(/(-?\d*\.?\d+)px/g, (match, raw: string) => {
    const px = Number.parseFloat(raw);

    if (!Number.isFinite(px) || px <= 0 || px >= 999) {
      return match;
    }

    return `${Math.max(1, Math.round(px * scale))}px`;
  });
};

const isPlainObject = (value: unknown): value is Record<string, unknown> => {
  if (value === null || typeof value !== 'object') {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
};

const scaleRadiusTokens = (value: unknown, scale: number): unknown => {
  if (Array.isArray(value)) {
    return value.map((item) => scaleRadiusTokens(item, scale));
  }

  if (!isPlainObject(value)) {
    return value;
  }

  const result: Record<string, unknown> = {};

  for (const [key, entry] of Object.entries(value)) {
    result[key] =
      key === 'borderRadius' && typeof entry === 'string'
        ? scaleRadiusCssValue(entry, scale)
        : scaleRadiusTokens(entry, scale);
  }

  return result;
};

/**
 * Применяет пресет скругления к теме: меняет глобальный `borderRadius`
 * и масштабирует px-токены `borderRadius` у компонентов.
 *
 * @param theme — активная тема styled-components
 * @param preset — выбранный пресет скругления
 */
export function applyRadiusPreset(theme: ThemeType, preset: RadiusPreset): ThemeType {
  const scale = RADIUS_SCALES[preset];
  const scaledTheme =
    scale === 1 ? theme : (scaleRadiusTokens(theme, scale) as ThemeType);

  return {
    ...scaledTheme,
    borderRadius: RADIUS_SIZES[preset],
  };
}
