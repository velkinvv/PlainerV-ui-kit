import styled from 'styled-components';
import { createStyledShouldForwardProp } from '../../../handlers/styledComponentHandlers';
import { motion } from 'framer-motion';
import { Overlay } from '../Modal/Modal.style';
import type { DrawerPlacement } from '../../../types/ui';
import { ThemeColorScheme } from '../../../types/theme';
import { BorderRadiusHandler } from '../../../handlers/uiHandlers';
import {
  getModalContainerBackground,
  getModalThemeContext,
} from '../../../handlers/modalGlassHandlers';
import { glassSurfaceMaterialCss } from '../../../handlers/glassSurfaceHandlers';

/**
 * Оверлей drawer: наследует тему модалки, выравнивает панель по стороне.
 * @property $drawerPlacement - Сторона выезда панели
 */
export const DrawerOverlay = styled(Overlay).withConfig({
  shouldForwardProp: createStyledShouldForwardProp(),
})<{ $drawerPlacement: DrawerPlacement }>`
  padding: 0 !important;
  justify-content: ${({ $drawerPlacement }) =>
    $drawerPlacement === 'right'
      ? 'flex-end'
      : $drawerPlacement === 'left'
        ? 'flex-start'
        : 'center'};
  align-items: ${({ $drawerPlacement }) =>
    $drawerPlacement === 'bottom'
      ? 'flex-end'
      : $drawerPlacement === 'top'
        ? 'flex-start'
        : 'stretch'};
  flex-direction: ${({ $drawerPlacement }) =>
    $drawerPlacement === 'top' || $drawerPlacement === 'bottom' ? 'column' : 'row'};
`;

/**
 * Панель drawer.
 * @property $widthCss - CSS ширина (для left/right)
 * @property $heightCss - CSS высота (для top/bottom)
 * @property $placement - Сторона (влияет на скругления углов)
 */
export const DrawerPanel = styled(motion.aside).withConfig({
  shouldForwardProp: createStyledShouldForwardProp(),
})<{
  $widthCss: string;
  $heightCss: string;
  $placement: DrawerPlacement;
}>`
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => getModalContainerBackground(getModalThemeContext(theme))};
  color: ${({ theme }) => theme.colors?.text ?? '#111'};
  box-shadow: ${({ theme }) =>
    theme.mode === ThemeColorScheme.DARK
      ? '0 16px 48px rgba(0, 0, 0, 0.5)'
      : theme.surfaceMaterial
        ? theme.boxShadow.modal
        : '0 16px 48px rgba(0, 0, 0, 0.12)'};
  overflow: hidden;
  max-width: 100vw;
  max-height: 100dvh;
  ${({ theme }) => glassSurfaceMaterialCss(theme)}

  ${({ $placement, $widthCss, $heightCss }) =>
    $placement === 'left' || $placement === 'right'
      ? `
    width: ${$widthCss};
    height: 100%;
    min-height: 0;
  `
      : `
    width: 100%;
    height: ${$heightCss};
    min-width: 0;
  `}

  ${({ $placement, theme }) => {
    const br = BorderRadiusHandler(theme.borderRadius);
    if ($placement === 'left') {
      return `border-radius: 0 ${br} ${br} 0;`;
    }
    if ($placement === 'right') {
      return `border-radius: ${br} 0 0 ${br};`;
    }
    if ($placement === 'top') {
      return `border-radius: 0 0 ${br} ${br};`;
    }
    return `border-radius: ${br} ${br} 0 0;`;
  }}
`;

export const DrawerHeader = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
  padding: 16px 16px 0 16px;
`;

/** Растягивает заголовок, чтобы кнопка закрытия осталась справа. */
export const DrawerHeaderSpacer = styled.span`
  flex: 1;
  min-width: 0;
`;

export const DrawerTitle = styled.h2`
  margin: 0;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  font-family: ${({ theme }) => theme.typography?.h2?.fontFamily ?? 'inherit'};
  font-size: ${({ theme }) => theme.typography?.h2?.fontSize ?? '18px'};
  font-weight: ${({ theme }) => theme.typography?.h2?.fontWeight ?? 600};
  line-height: ${({ theme }) => theme.typography?.h2?.lineHeight ?? 1.3};
  color: ${({ theme }) => theme.colors?.text ?? '#111'};
`;

export const DrawerBody = styled.div`
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 16px;
`;
