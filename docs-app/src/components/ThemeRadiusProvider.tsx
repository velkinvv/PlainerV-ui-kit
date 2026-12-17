import { useMemo, type ReactNode } from 'react';
import { ThemeProvider as StyledThemeProvider, useTheme } from 'styled-components';
import type { ThemeType } from '@velkinvv/plainerv';
import { applyRadiusPreset, type RadiusPreset } from '../lib/themeRadius';

/**
 * Провайдер темы с применённым пресетом скругления.
 * Вложен в ThemeProvider кита и переопределяет только радиусы.
 */
export const ThemeRadiusProvider = ({
  radius,
  children,
}: {
  radius: RadiusPreset;
  children: ReactNode;
}) => {
  const baseTheme = useTheme() as unknown as ThemeType;
  const theme = useMemo(() => applyRadiusPreset(baseTheme, radius), [baseTheme, radius]);

  return <StyledThemeProvider theme={theme}>{children}</StyledThemeProvider>;
};
