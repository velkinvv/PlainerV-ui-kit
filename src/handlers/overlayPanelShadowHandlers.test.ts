import { ThemeColorScheme } from '../types/theme';
import { glassDarkTheme, glassLightTheme, lightTheme } from '../themes/themes';
import { mixColorWithTransparent } from './glassColorHandlers';
import {
  getOverlayPanelGlassBackground,
  isOverlayPanelGlassTheme,
  resolveOverlayPanelBackground,
} from './overlayPanelGlassHandlers';
import {
  overlayPanelBackgroundFromTheme,
  overlayPanelBackdropFilterFromTheme,
} from './overlayPanelShadowHandlers';

describe('overlayPanelGlassHandlers', () => {
  it('isOverlayPanelGlassTheme определяет glass по surfaceMaterial', () => {
    expect(isOverlayPanelGlassTheme(glassLightTheme)).toBe(true);
    expect(isOverlayPanelGlassTheme(lightTheme)).toBe(false);
  });

  it('getOverlayPanelGlassBackground возвращает лёгкую прозрачность', () => {
    expect(getOverlayPanelGlassBackground(ThemeColorScheme.LIGHT, '#ffffff')).toBe(
      mixColorWithTransparent('#ffffff', 26),
    );
    expect(getOverlayPanelGlassBackground(ThemeColorScheme.DARK, '#ffffff')).toBe(
      mixColorWithTransparent('#ffffff', 6),
    );
  });

  it('resolveOverlayPanelBackground использует fallback в обычной теме', () => {
    expect(resolveOverlayPanelBackground(lightTheme, '#ffffff')).toBe('#ffffff');
  });

  it('resolveOverlayPanelBackground в glass берёт плотную поверхность панели из темы', () => {
    expect(resolveOverlayPanelBackground(glassLightTheme)).toBe(
      glassLightTheme.dropdowns.variants.default.background,
    );
    expect(resolveOverlayPanelBackground(glassLightTheme, '#ffffff')).toBe('#ffffff');
  });
});

describe('overlayPanelShadowHandlers', () => {
  it('для обычной темы использует fallback или backgroundSecondary', () => {
    expect(overlayPanelBackgroundFromTheme(lightTheme)).toBe(lightTheme.colors.backgroundSecondary);
    expect(overlayPanelBackgroundFromTheme(lightTheme, '#ffffff')).toBe('#ffffff');
  });

  it('для glass-тем использует плотную поверхность панели и vibrancy', () => {
    expect(overlayPanelBackgroundFromTheme(glassDarkTheme)).toBe(
      glassDarkTheme.dropdowns.variants.default.background,
    );
    expect(overlayPanelBackgroundFromTheme(glassLightTheme)).toBe(
      glassLightTheme.dropdowns.variants.default.background,
    );
    expect(overlayPanelBackdropFilterFromTheme(glassDarkTheme)).toContain('blur(8px)');
    expect(overlayPanelBackdropFilterFromTheme(glassLightTheme)).toContain('blur(8px)');
  });
});
