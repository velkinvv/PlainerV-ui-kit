import { useMemo } from 'react';
import {
  Button,
  ButtonVariant,
  Icon,
  IconSize,
  Popover,
  SegmentedControl,
  Select,
  Size,
  ThemeColorScheme,
  ThemeVariant,
  themeVariantLabels,
  useTheme,
} from '@velkinvv/plainerv';
import {
  RADIUS_PRESET_OPTIONS,
  type RadiusPreset,
} from '../lib/themeRadius';

type ThemeSettingsPopoverProps = {
  radius: RadiusPreset;
  onRadiusChange: (radius: RadiusPreset) => void;
};

const COLOR_SCHEME_OPTIONS = [
  { value: ThemeColorScheme.LIGHT, label: 'Светлая' },
  { value: ThemeColorScheme.DARK, label: 'Тёмная' },
];

export const ThemeSettingsPopover = ({ radius, onRadiusChange }: ThemeSettingsPopoverProps) => {
  const { colorScheme, setColorScheme, themeVariant, themeVariants, setThemeVariant } = useTheme();
  const isDark = colorScheme === ThemeColorScheme.DARK;

  const variantOptions = useMemo(
    () =>
      themeVariants.map((variant) => ({
        value: variant,
        label: themeVariantLabels[variant] ?? variant,
      })),
    [themeVariants],
  );

  const trigger = (
    <Button
      variant={ButtonVariant.SECONDARY}
      size={Size.SM}
      aria-label="Настройки темы"
      iconStart={
        <Icon name={isDark ? 'IconPlainerMoon' : 'IconPlainerSun'} size={IconSize.SM} />
      }
    >
      Тема
    </Button>
  );

  return (
    <Popover
      trigger={trigger}
      size={Size.MD}
      preferredPlacement="below"
      offset={8}
      contentWidth={300}
      contentAriaLabel="Настройки темы"
    >
      <div className="docs-theme-settings">
        <div className="docs-theme-settings-row">
          <span className="docs-theme-settings-title">Цветовая схема</span>
          <SegmentedControl
            size={Size.SM}
            fullWidth
            ariaLabel="Цветовая схема"
            value={colorScheme}
            options={COLOR_SCHEME_OPTIONS}
            onChange={(nextValue) => setColorScheme(nextValue as ThemeColorScheme)}
          />
        </div>

        <Select
          size={Size.SM}
          fullWidth
          dropdownInline
          label="Оформление"
          options={variantOptions}
          value={themeVariant ?? ThemeVariant.standard}
          onValueChange={(nextValue) => {
            setThemeVariant(nextValue as ThemeVariant);
          }}
        />

        <Select
          size={Size.SM}
          fullWidth
          dropdownInline
          label="Скругления"
          options={RADIUS_PRESET_OPTIONS}
          value={radius}
          onValueChange={(nextValue) => {
            onRadiusChange(nextValue as RadiusPreset);
          }}
        />
      </div>
    </Popover>
  );
};
