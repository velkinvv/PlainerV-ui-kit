import type { Colors } from './theme';
import type React from 'react';
import type { Size, IconSize, ModalSize } from './sizes';
import type { Target, Transition } from 'framer-motion';
import type { IconName, icons } from '../icons';
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode, Ref } from 'react';
import type { NullableRefObject } from './reactRefs';

/**
 * Базовые типы для UI компонентов
 */

/**
 * Типы выравнивания текста
 */
export type TextAlign = 'left' | 'center' | 'right';

/**
 * Позиции для Hint компонента
 */
export enum HintPosition {
  TOP = 'top',
  BOTTOM = 'bottom',
  LEFT = 'left',
  RIGHT = 'right',
  TOP_LEFT = 'top-left',
  TOP_RIGHT = 'top-right',
  BOTTOM_LEFT = 'bottom-left',
  BOTTOM_RIGHT = 'bottom-right',
}

/**
 * Варианты для Hint компонента
 */
export enum HintVariant {
  DEFAULT = 'default',
  INFO = 'info',
  SUCCESS = 'success',
  WARNING = 'warning',
  ERROR = 'error',
}

/**
 * Триггеры видимости для Hint компонента
 */
export enum HintVisibilityTrigger {
  HOVER = 'hover',
  CLICK = 'click',
}

/**
 * Режимы позиционирования для Hint компонента
 */
export type HintPositioningMode = 'default' | 'autoFlip' | 'autoFit';

/**
 * Пресеты анимаций для Hint компонента
 */
export enum HintAnimationPreset {
  FADE = 'fade',
  SLIDE = 'slide',
  SCALE = 'scale',
  NONE = 'none',
}

/**
 * Пропсы для Hint компонента
 */
export interface HintProps extends BaseComponentProps {
  /** Содержимое подсказки */
  content: ReactNode;
  /** Позиция подсказки */
  placement?: HintPosition;
  /** Размер подсказки */
  size?: Size;
  /** Максимальная ширина подсказки */
  maxWidth?: number;
  /** Задержка перед показом подсказки (в мс) */
  delay?: number;
  /** Вариант подсказки */
  variant?: HintVariant;
  /** Триггер видимости подсказки */
  visibilityTrigger?: HintVisibilityTrigger;
  /** Колбек на изменение видимости хинта */
  onVisibilityChange?: (visible: boolean) => void;
  /** Колбек на клик по hint */
  onHintClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
  /** ClassName для внешнего контейнера (AnchorWrapper) */
  anchorClassName?: string;
  /** Id для внешнего контейнера (AnchorWrapper) */
  anchorId?: string;
  /** Позволяет добавлять миксин созданный с помощью styled css для внешнего контейнера (AnchorWrapper) */
  anchorCssMixin?: HintCssMixin;
  /** Режим позиционирования подсказки */
  positioningMode?: HintPositioningMode;
  /** Контролируемая видимость подсказки (контролируемый режим) */
  isOpen?: boolean;
  /** Начальное состояние видимости подсказки (неконтролируемый режим) */
  defaultOpen?: boolean;
  /** Колбек изменения состояния видимости подсказки */
  onOpenChange?: (open: boolean) => void;
  /** Показывать ли стрелку, указывающую на элемент */
  showArrow?: boolean;
  /** Закрывать ли hint при прокрутке страницы */
  closeOnScroll?: boolean;
  /** Функция для рендеринга динамического контента */
  renderContent?: () => ReactNode;
  /** CSS класс для контента hint */
  contentClassName?: string;
  /** Разрешить рендеринг HTML контента (с предупреждением о безопасности) */
  allowHTML?: boolean;
  /** Иконка в hint */
  icon?: ReactNode;
  /** Кнопки действий внутри hint */
  actions?: HintAction[];
  /** Кастомный футер hint */
  footer?: ReactNode;
  /** Пресет анимации появления/исчезновения */
  animationPreset?: HintAnimationPreset;
  /** Длительность анимации в миллисекундах */
  animationDuration?: number;
  /** Управление z-index для правильного наложения hint */
  zIndex?: number;
  /** Группировка hint для управления (при открытии hint из группы, закрываются другие hint из той же группы) */
  hintGroup?: string;
  /** Состояние загрузки контента */
  loading?: boolean;
  /** Кастомный индикатор загрузки */
  renderLoading?: () => ReactNode;
  /** Номер шага в туре (для onboarding) */
  tourStep?: number;
  /** Общее количество шагов в туре */
  tourTotalSteps?: number;
  /** Колбек для перехода к следующему шагу тура */
  onTourNext?: () => void;
  /** Колбек для перехода к предыдущему шагу тура */
  onTourPrev?: () => void;
  /** Показывать ли кнопки навигации тура */
  showTourControls?: boolean;
  /** Ограничивающий контейнер для позиционирования (селектор или элемент) */
  boundaryElement?: HTMLElement | string;
  /** Отступ от границ boundary элемента */
  boundaryOffset?: number;
  /** Включить виртуализацию для большого контента */
  virtualize?: boolean;
  /** Режим для мобильных устройств */
  mobile?: boolean;
}

/**
 * Базовые пропсы для всех компонентов
 * @property className - CSS класс для стилизации
 * @property children - Дочерние элементы компонента
 */
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

/**
 * Базовые пропсы для кнопок
 * Расширяет стандартные HTML атрибуты кнопки
 * @property loading - Показывает состояние загрузки (спиннер)
 * @property disabled - Отключает кнопку
 * @property fullWidth - Растягивает кнопку на всю ширину контейнера
 * @property rounded - Делает кнопку с закругленными углами
 */
export interface BaseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  rounded?: boolean;
}

/**
 * Базовые пропсы для полей ввода
 * Расширяет стандартные HTML атрибуты input
 * @property error - Сообщение об ошибке
 * @property success - Показывает успешное состояние
 * @property helperText - Вспомогательный текст
 * @property required - Обязательное поле
 * @property fullWidth - Растягивает поле на всю ширину
 * @property autoWidth - Ширина по содержимому (`auto`), без фиксированных 335px; при одновременном `fullWidth` побеждает `fullWidth`
 * @property displayClearIcon - Показывать кнопку с крестиком очистки значения
 * @property onClearIconClick - Колбэк по клику на очистку (после сброса значения в компоненте)
 * @property clearIconProps - Частичные пропсы `Icon` для кнопки очистки (`displayClearIcon`); мерж поверх имени, `size` и при необходимости `color` по умолчанию в компоненте
 * @property textAlign - Выравнивание текста в поле
 * @property readOnly - Поле только для чтения (текст остается обычным цветом, но фон становится серым)
 * @property label - Метка поля (`ReactNode`)
 */
export interface BaseInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'size' | 'prefix' | 'suffix'
> {
  label?: ReactNode;
  error?: string;
  success?: boolean;
  helperText?: string;
  required?: boolean;
  fullWidth?: boolean;
  /** Ширина по содержимому; игнорируется, если задан `fullWidth` */
  autoWidth?: boolean;
  displayClearIcon?: boolean;
  onClearIconClick?: () => void;
  /**
   * Частичные пропсы `Icon` для иконки очистки при `displayClearIcon`.
   * Мерж поверх значений по умолчанию в конкретном поле (имя иконки, `size`, опционально `color`).
   */
  clearIconProps?: ClearIconProps;
  textAlign?: TextAlign;
  readOnly?: boolean; // Поле только для чтения (текст остается обычным цветом, но фон становится серым)
  isLoading?: boolean; // Статус загрузки данных
  skeleton?: boolean; // Состояние skeleton
  handleInput?: (
    value: string,
    cursorPosition: number,
  ) => { value: string; cursorPosition: number }; // Функция для обработки ввода и позиции курсора
  disableCopying?: boolean; // Отключает возможность выделения и копирования значения поля
  extraText?: string; // Дополнительный текст, отображаемый ниже компонента
  tooltip?: React.ReactNode; // Подсказка, отображаемая при наведении на инпут
  tooltipType?: 'tooltip' | 'hint'; // Тип подсказки: tooltip или hint (по умолчанию tooltip)
  tooltipPosition?: 'top' | 'bottom' | 'left' | 'right'; // Позиция подсказки (по умолчанию top)
  displayCharacterCounter?: boolean; // Позволяет отключать появление счетчика символов при задании maxLength
  ignoreMaskCharacters?: boolean; // Исключает символы маски из подсчета символов для maxLength
  characterCounterVisibilityThreshold?: number; // Коэффициент влияющий на появление счетчика (0-1): 0 - всегда видим, 1 - всегда невидим, 0.8 - видим при >80% заполнения
  additionalLabel?: string; // Дополнительное имя поля формы
}

/**
 * Варианты кнопок
 * Определяет визуальный стиль и поведение кнопки
 */
export enum ButtonVariant {
  PRIMARY = 'primary', // Основная кнопка (акцентный цвет)
  SECONDARY = 'secondary', // Вторичная кнопка
  OUTLINE = 'outline', // Кнопка с обводкой
  GHOST = 'ghost', // Прозрачная кнопка
  DANGER = 'danger', // Кнопка для опасных действий
  SUCCESS = 'success', // Кнопка для успешных действий
  WARNING = 'warning', // Кнопка для предупреждений
  LINE = 'line', // Кнопка в виде ссылки
  SKELETON = 'skeleton', // Скелетон кнопка для загрузки
}

/**
 * Кнопка-действие внутри содержимого Hint
 * @property label — подпись кнопки (`ReactNode`)
 * @property onClick — обработчик клика
 * @property variant — визуальный вариант кнопки
 */
export interface HintAction {
  label: ReactNode;
  onClick?: () => void;
  variant?: ButtonVariant;
}

/**
 * Варианты иконочных кнопок
 * Специальные стили для кнопок с иконками
 */
export enum IconButtonVariant {
  SEND = 'send', // Кнопка отправки
  ARROW = 'arrow', // Кнопка со стрелкой
  ARROW_LINER = 'arrow-liner', // Кнопка с линейной стрелкой
}

/**
 * Варианты бейджей
 * Определяет цветовую схему бейджа согласно дизайн-системе
 */
export enum BadgeVariant {
  DEFAULT = 'default', // Красный бейдж (Danger/500)
  DEFAULT_MAIN = 'default_main', // Синий бейдж (Primary/500 main)
  DEFAULT_MAIN_INVERSION = 'default_main_inversion', // Белый фон с синим текстом
  DEFAULT_SUCCESS = 'default_success', // Зеленый бейдж (Success/500)
  DISABLE = 'disable', // Серый бейдж (Gray/200)
  OUTLINE = 'outline', // Прозрачный с обводкой
  OUTLINE_INVERSION = 'outline_inversion', // Прозрачный с темной обводкой
  // Обратная совместимость
  PRIMARY = 'primary', // Основной бейдж (аналог DEFAULT_MAIN)
  SECONDARY = 'secondary', // Вторичный бейдж (аналог DEFAULT)
  SUCCESS = 'success', // Бейдж успеха (аналог DEFAULT_SUCCESS)
  DANGER = 'danger', // Бейдж ошибки (аналог DEFAULT)
  WARNING = 'warning', // Бейдж предупреждения
  INFO = 'info', // Информационный бейдж
}

/**
 * Размер поля ввода
 */
export type InputSize = Size;

/**
 * Варианты полей ввода
 * Определяет тип и поведение поля
 */
export enum InputVariant {
  DEFAULT = 'default', // Стандартное поле
  SELECTOR = 'selector', // Поле-селектор (обёртка `InputWrapper` для Select / FileInput)
  DATE = 'date', // Поле для даты (обёртка для DateInput)
  CLEAR = 'clear', // Поле с кнопкой очистки
}

/**
 * Допустимые варианты для компонента `Input` (текстовое поле).
 * Стили селектора и даты задаются в `Select` и `DateInput`, не через `Input`.
 */
export type TextInputVariant = InputVariant.DEFAULT | InputVariant.CLEAR;

/**
 * Позиции элементов
 */

/**
 * Позиция иконки относительно текста
 */
export type IconPosition = 'left' | 'right';

/**
 * Позиция всплывающей подсказки
 */
export enum TooltipPosition {
  TOP = 'top', // Сверху
  BOTTOM = 'bottom', // Снизу
  LEFT = 'left', // Слева
  RIGHT = 'right', // Справа
}

/**
 * Ориентация разделителя
 */
export enum DividerOrientation {
  HORIZONTAL = 'horizontal', // Горизонтальный
  VERTICAL = 'vertical', // Вертикальный
}

/**
 * Специфичные типы компонентов
 */

/**
 * Пропсы кнопки
 * @property variant - Визуальный стиль кнопки
 * @property size - Размер кнопки
 * @property iconStart - Иконка в начале кнопки
 * @property iconEnd - Иконка в конце кнопки
 * @property showTooltip - Показывать ли тултип
 * @property tooltipText - Текст тултипа
 * @property href - Если задан, компонент рендерится как ссылка `<a>` с теми же стилями (ссылка-кнопка)
 * @property target - Цель навигации (только при `href`)
 * @property rel - Отношение к целевому документу (только при `href`; при `target="_blank"` рекомендуется `noopener noreferrer`)
 * @property download - Подсказка браузеру для скачивания (только при `href`)
 */
export interface ButtonProps extends BaseButtonProps {
  variant?: ButtonVariant;
  size?: Size;
  iconStart?: React.ReactNode;
  iconEnd?: React.ReactNode;
  showTooltip?: boolean;
  tooltipText?: string;
  href?: string;
  target?: React.HTMLAttributeAnchorTarget;
  rel?: string;
  download?: string | boolean;
}

/**
 * Режим компонента `Link`: обычный текст или оформление как кнопка.
 */
export enum LinkMode {
  TEXT = 'text',
  BUTTON = 'button',
}

/**
 * Общие атрибуты навигации для `Link`.
 * @property href - URL назначения
 * @property children - Содержимое ссылки
 * @property className - Дополнительный CSS-класс
 * @property target - Цель (`_blank` и т.д.)
 * @property rel - Явный `rel` (для `_blank` при необходимости дополняется в компоненте)
 * @property download - Атрибут `download` у `<a>`
 */
export interface LinkAnchorCommon {
  href: string;
  children?: ReactNode;
  className?: string;
  target?: React.HTMLAttributeAnchorTarget;
  rel?: string;
  download?: string | boolean;
}

/**
 * Текстовая ссылка (`<a>`).
 * @property mode - `text` или не указывать (по умолчанию текстовая ссылка)
 * @property textVariant - `default` — акцентный цвет; `line` — с подчёркиванием; `muted` — вторичный цвет
 */
export interface LinkTextProps
  extends
    LinkAnchorCommon,
    Omit<
      React.AnchorHTMLAttributes<HTMLAnchorElement>,
      'href' | 'children' | 'className' | 'target' | 'rel' | 'download'
    > {
  mode?: LinkMode.TEXT | 'text';
  textVariant?: 'default' | 'line' | 'muted';
}

/**
 * Ссылка с видом кнопки: те же пропсы, что у `Button`, плюс обязательный `href`.
 * @property mode - Должен быть `button`
 */
export type LinkButtonProps = LinkAnchorCommon & {
  mode: LinkMode.BUTTON | 'button';
} & Omit<ButtonProps, 'href' | 'type' | 'children' | 'className' | 'target' | 'rel' | 'download'>;

/**
 * Унион пропсов `Link` по полю `mode`.
 */
export type LinkProps = LinkTextProps | LinkButtonProps;

/**
 * Ориентация группы кнопок
 */
export type ButtonGroupOrientation = 'horizontal' | 'vertical';

/**
 * Скругление внешних углов склеенной группы (макет Figma: сегмент / капсула).
 */
export type ButtonGroupAttachedShape = 'segment' | 'pill';

/**
 * Пропсы группы кнопок (`Button` / `IconButton`)
 * @property children - Дочерние кнопки (рекомендуется одинаковые `variant` и `size` внутри группы)
 * @property orientation - Ряд или колонка (по умолчанию `horizontal`)
 * @property attached - Склеить соседние границы; скругления только у краёв группы; `gap: 0`, общий контур
 * @property size - Размер для расчёта внешнего радиуса в `attached` (совпадайте с `size` у дочерних `Button`)
 * @property attachedShape - `segment` — радиус от `size`; `pill` — внешние углы как у капсулы
 * @property fullWidth - Растянуть группу на ширину родителя (`display: flex`, `width: 100%`)
 * @property selectable - Включает режим переключения активной кнопки по индексу
 * @property activeIndex - Индекс активной кнопки (контролируемый режим)
 * @property defaultActiveIndex - Стартовый индекс активной кнопки (неконтролируемый режим)
 * @property onActiveIndexChange - Колбэк смены активного индекса
 * @property activeButtonVariant - Вариант активной кнопки в режиме `selectable`
 * @property inactiveButtonVariant - Вариант неактивных кнопок в режиме `selectable`
 * @property role - Роль контейнера (по умолчанию `group`)
 * @property ariaLabel - Подпись для `aria-label` (желательно для доступности)
 * @property className - CSS-класс на контейнере
 */
export interface ButtonGroupProps extends Omit<BaseComponentProps, 'children'> {
  children: ReactNode;
  orientation?: ButtonGroupOrientation;
  attached?: boolean;
  /** Размер дочерних кнопок (если у кнопки не задан свой `size`) */
  size?: Size;
  attachedShape?: ButtonGroupAttachedShape;
  fullWidth?: boolean;
  selectable?: boolean;
  activeIndex?: number;
  defaultActiveIndex?: number;
  onActiveIndexChange?: (activeButtonIndex: number) => void;
  activeButtonVariant?: ButtonVariant;
  inactiveButtonVariant?: ButtonVariant;
  role?: string;
  ariaLabel?: string;
}

/** Внешний вид split-кнопки `MultiButton` */
export type MultiButtonAppearance = 'primary' | 'secondary' | 'outline';

/**
 * Split-кнопка: основное действие + меню дополнительных действий (шеврон).
 * @property children - Подпись основной кнопки
 * @property items - Пункты выпадающего меню
 * @property onMainButtonClick - Клик по основной кнопке (не открывает меню)
 * @property onSelectItem - Выбор пункта меню
 * @property selected / value - Выбранный пункт меню
 * @property appearance - Визуальный стиль пары кнопок
 * @property size - Размер
 * @property disabled - Блокировка всего компонента
 * @property disabledMainButton - Блокировка только основной кнопки (меню доступно)
 * @property skeleton - Режим скелетона
 * @property isVisible / onVisibilityChange - Controlled видимость меню
 */
export interface MultiButtonProps
  extends
    BaseComponentProps,
    Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'children' | 'color'> {
  children?: React.ReactNode;
  items?: DropdownProps['items'];
  /**
   * Клик по основной кнопке.
   * @param event - Событие мыши
   */
  onMainButtonClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /**
   * Выбор пункта меню.
   * @param value - Значение пункта
   * @param event - Событие клика
   */
  onSelectItem?: (value?: DropdownMenuItemValue, event?: React.MouseEvent<HTMLElement>) => void;
  selected?: DropdownMenuItemValue | DropdownMenuItemValue[];
  value?: DropdownMenuItemValue | DropdownMenuItemValue[];
  appearance?: MultiButtonAppearance;
  size?: Size;
  disabled?: boolean;
  disabledMainButton?: boolean;
  skeleton?: boolean;
  isVisible?: boolean;
  /**
   * Смена видимости меню.
   * @param isVisible - Новое состояние
   */
  onVisibilityChange?: (isVisible: boolean) => void;
  menuWidth?: DropdownProps['menuWidth'];
  menuMaxHeight?: DropdownProps['menuMaxHeight'];
}

/** Внешний вид сегментированного контрола */
export type SegmentedControlAppearance = 'outline' | 'filled';

/** Режим выбора сегментов */
export type SegmentedControlSelectionMode = 'single' | 'multiple';

/**
 * Опция для data-driven режима `SegmentedControl`.
 * @property value - Значение сегмента
 * @property label - Подпись
 * @property disabled - Блокировка сегмента
 * @property loading - Состояние загрузки
 * @property leftIcon / rightIcon - Иконки
 * @property displayAsSquare - Квадратный сегмент (только иконка)
 */
export type SegmentedControlOption = {
  value: string;
  label?: React.ReactNode;
  disabled?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  displayAsSquare?: boolean;
};

/**
 * Сегментированный контрол (группа radio/checkbox-сегментов).
 * @property appearance - `outline` | `filled`
 * @property size - Размер сегментов
 * @property selectionMode - `single` (radio) | `multiple` (checkbox)
 * @property value / defaultValue - Controlled / uncontrolled значение
 * @property onChange - Смена значения
 * @property name - Имя группы для native input
 * @property options - Data-driven список (приоритет над children, если непустой)
 * @property children - Составной API через `SegmentedControl.Item`
 * @property ariaLabel - Подпись группы
 * @property fullWidth - Растянуть на ширину родителя
 */
export interface SegmentedControlProps
  extends
    BaseComponentProps,
    Omit<React.HTMLAttributes<HTMLFieldSetElement>, 'onChange' | 'defaultValue' | 'children'> {
  appearance?: SegmentedControlAppearance;
  size?: Size;
  selectionMode?: SegmentedControlSelectionMode;
  value?: string | string[];
  defaultValue?: string | string[];
  /**
   * Смена выбранного значения.
   * @param nextValue - Для single — строка; для multiple — массив
   * @param event - Событие изменения input
   */
  onChange?: (nextValue: string | string[], event: React.ChangeEvent<HTMLInputElement>) => void;
  name?: string;
  options?: SegmentedControlOption[];
  children?: React.ReactNode;
  ariaLabel?: string;
  fullWidth?: boolean;
  /**
   * Акцент выбранного сегмента (outline) и focus-ring: пресет или CSS-цвет.
   * Default: `primary`.
   */
  color?: ControlColor | string;
}

/**
 * Сегмент контрола.
 * @property value - Значение сегмента
 * @property checked - Controlled выбранность (если группа не управляет value)
 * @property defaultChecked - Uncontrolled начальная выбранность
 * @property disabled - Блокировка
 * @property loading - Спиннер вместо контента
 * @property leftIcon / rightIcon - Иконки
 * @property displayAsSquare - Квадратный сегмент
 * @property children - Подпись
 */
export interface SegmentedControlItemProps
  extends
    BaseComponentProps,
    Omit<React.LabelHTMLAttributes<HTMLLabelElement>, 'onChange' | 'children'> {
  value: string;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  displayAsSquare?: boolean;
  children?: React.ReactNode;
  /**
   * Нативное изменение input (дополнительно к групповому onChange).
   * @param event - Событие change
   */
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

/**
 * Пропсы иконочной кнопки
 * @property variant - Визуальный стиль кнопки (дублирует ButtonVariant)
 * @property size - Размер кнопки
 * @property icon - Иконка кнопки (обязательная)
 * @property disabled - Отключить кнопку
 * @property loading - Показать состояние загрузки
 * @property fullWidth - Растянуть на всю ширину
 * @property rounded - Скругленные углы
 * @property showTooltip - Показывать ли тултип
 * @property tooltipText - Текст тултипа
 */
export interface IconButtonProps extends BaseButtonProps {
  variant?: ButtonVariant; // Используем те же варианты, что и у Button
  size?: Size;
  icon: React.ReactNode; // Обязательная иконка
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  rounded?: boolean;
  showTooltip?: boolean;
  tooltipText?: string;
}

/**
 * Пропсы поля ввода
 * @property variant - Вариант оформления: `default` или `clear` (селектор и дата — только в `Select` / `DateInput`)
 * @property size - Размер поля (в компоненте по умолчанию `Size.SM`, см. также `theme.defaultInputSize`)
 * @property leftIcon - Иконка слева
 * @property rightIcon - Иконка справа
 * @property prefix - Addon слева от поля ввода в одной оболочке (InputEx, как у Admiral): текст, `Select` и др.
 * @property suffix - Addon справа от поля ввода в той же оболочке; для `Select` автоматически включается `embeddedInCompositeField`.
 * Кнопка очистки: `displayClearIcon` + `onClearIconClick` из `BaseInputProps`.
 */
export interface InputProps extends BaseInputProps {
  variant?: TextInputVariant;
  size?: Size;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  /** Слот слева от `<input>` внутри общей рамки (составное поле). */
  prefix?: React.ReactNode;
  /** Слот справа от `<input>` внутри общей рамки (составное поле). */
  suffix?: React.ReactNode;
  status?: 'error' | 'success' | 'warning'; // Статус компонента для изменения цвета бордера
}

/**
 * Числовое поле: те же пропсы и внешний вид, что у `Input`, но ввод ограничен цифрами.
 * Атрибуты `type` и `inputMode` задаёт реализация компонента.
 * @property allowDecimal - Разрешить одну десятичную точку (по умолчанию `true`); `,` нормализуется в `.`.
 * @property allowNegative - Разрешить ведущий минус (по умолчанию `false`).
 * @property clampOnBlur - При потере фокуса ограничить значение по `min`/`max`, если заданы (по умолчанию `true`).
 */
export type NumberInputProps = Omit<InputProps, 'type' | 'inputMode'> & {
  allowDecimal?: boolean;
  allowNegative?: boolean;
  clampOnBlur?: boolean;
};

/**
 * Событие смены токенов в `MultiInput` (удобно для форм и состояний).
 * @property target.values - Актуальный массив строк-токенов.
 * @property target.name - Атрибут `name` поля (если передан в пропсах).
 */
export interface MultiInputChangeEvent {
  target: {
    values: string[];
    name?: string;
  };
}

/** Политика повторяющихся токенов в `MultiInput`. */
export type MultiInputDuplicatePolicy = 'allow' | 'reject';

/**
 * Мультиввод: внешний вид и базовые пропсы как у `Input`, значение — массив строк (теги в поле).
 * По образцу полей ввода с несколькими значениями (см. Admiral MultiInputField).
 * @property value - Контролируемый массив токенов.
 * @property defaultValue - Начальный массив в неконтролируемом режиме.
 * @property onValuesChange - Колбэк при любом изменении списка токенов.
 * @property onChange - Событие с `target.values` и `target.name`.
 * @property commitWithComma - По клавише `,` фиксировать текущий черновик как токен (по умолчанию `true`).
 * @property commitOnBlur - При потере фокуса добавить непустой черновик (по умолчанию `true`).
 * @property maxItems - Ограничение числа токенов.
 * @property duplicates - `reject` — не добавлять дубликаты (по умолчанию `reject`).
 * @property validateToken - Вернуть `false`, чтобы отклонить токен.
 * @property displayTokenRemove - Показывать крестик снятия на каждом токене (по умолчанию `true`, если поле не `readOnly` и не `disabled`).
 * @property maxTokenLength - Ограничение длины одного токена (`maxLength` у внутреннего поля).
 */
export type MultiInputProps = Omit<
  InputProps,
  'value' | 'defaultValue' | 'onChange' | 'handleInput' | 'type' | 'inputMode'
> & {
  value?: string[];
  defaultValue?: string[];
  onValuesChange?: (values: string[]) => void;
  onChange?: (event: MultiInputChangeEvent) => void;
  commitWithComma?: boolean;
  commitOnBlur?: boolean;
  maxItems?: number;
  duplicates?: MultiInputDuplicatePolicy;
  validateToken?: (token: string) => boolean;
  displayTokenRemove?: boolean;
  maxTokenLength?: number;
};

/**
 * Общие пропсы `SliderInput` (одиночное значение и диапазон).
 * Наследует оболочку **Input** (лейблы, ошибки, иконки, `variant`, `skeleton`, …); значение задаётся в `SliderInputSingleProps` или `SliderInputRangeProps`.
 *
 * @property range - `false` (по умолчанию) — одно значение; `true` — пара «от / до» (как у `DateInput` с `range`). Переключает union-тип `value` / `onChange`.
 * @property min - Нижняя граница шкалы (по умолчанию `0`).
 * @property max - Верхняя граница шкалы (по умолчанию `100`).
 * @property step - Шаг изменения (по умолчанию `1`); влияет на слайдер и нормализацию ввода в поле числа.
 * @property showValueLabel - Подпись под бегунком, если `showNumberField={false}` (в range — под каждым бегунком).
 * @property showScaleLabels - Подписи `min` и `max` под нижней границей рамки поля.
 * @property showNumberField - Показывать поле(я) числа (по умолчанию `true`; в range — два поля в сетке «от / — / до»).
 * @property numberFieldWidth - Ширина колонки числа (одиночный) или минимальная ширина каждого поля в range.
 * @property numberPlaceholder - Плейсхолдер одиночного числового поля.
 * @property numberFromPlaceholder - Плейсхолдер поля «от» в range.
 * @property numberToPlaceholder - Плейсхолдер поля «до» в range.
 * @property rangeFromLabel - Подпись перед полем «от» (по умолчанию «От:»).
 * @property rangeToLabel - Подпись перед полем «до» (по умолчанию «До:»).
 * @property formatValue - Формат числа в полях и подписях бегунков.
 * @property formatMinLabel - Формат подписи минимума шкалы.
 * @property formatMaxLabel - Формат подписи максимума шкалы.
 * @property trackRailHeightPx - Толщина серой линии трека (px); иначе из `sliderSize` / `size`.
 * @property trackActiveHeightPx - Толщина активного сегмента (px).
 * @property sliderSize - Размер встроенного трека и бегунка; по умолчанию совпадает с `size` поля.
 * @property maxLength - Ограничение длины строки в поле числа и счётчик (как у `Input`).
 * @property displayClearIcon - Очистка: одиночный → `min`, range → `[min, min]`.
 */

/** Поведение боковых иконок слайдера при `disabled`. */
export type SliderSideIconsWhenDisabled = 'disable' | 'hide';

type SliderInputSharedProps = Omit<
  InputProps,
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'handleInput'
  | 'type'
  | 'inputMode'
  | 'maxLength'
  | 'placeholder'
> & {
  range?: boolean;
  min?: number;
  max?: number;
  step?: number;
  showValueLabel?: boolean;
  showScaleLabels?: boolean;
  showNumberField?: boolean;
  numberFieldWidth?: string;
  numberPlaceholder?: string;
  numberFromPlaceholder?: string;
  numberToPlaceholder?: string;
  rangeFromLabel?: React.ReactNode;
  rangeToLabel?: React.ReactNode;
  formatValue?: (value: number) => string;
  formatMinLabel?: (min: number) => string;
  formatMaxLabel?: (max: number) => string;
  trackRailHeightPx?: number;
  trackActiveHeightPx?: number;
  sliderSize?: Size;
  /** Ограничение длины строки в поле числа и счётчик (как у `Input`). */
  maxLength?: number;
  /** Иконка слева от трека (не путать с полевым `leftIcon`) */
  trackLeftIcon?: React.ReactNode;
  /** Иконка справа от трека (не путать с полевым `rightIcon`) */
  trackRightIcon?: React.ReactNode;
  /**
   * Клик по левой track-иконке.
   * @param event - Событие клика
   */
  onTrackLeftIconClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /**
   * Клик по правой track-иконке.
   * @param event - Событие клика
   */
  onTrackRightIconClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Поведение track-иконок при `disabled` слайдера */
  sideIconsWhenDisabled?: SliderSideIconsWhenDisabled;
  /** `aria-label` левой track-кнопки */
  trackLeftIconAriaLabel?: string;
  /** `aria-label` правой track-кнопки */
  trackRightIconAriaLabel?: string;
  /**
   * Цвет активной полосы и бегунка (если нет error/success/status):
   * пресет или CSS-цвет. Default: `info`.
   */
  color?: ControlColor | string;
};

/**
 * Одиночное значение (`range` не задан или `false`).
 * @property value - Контролируемое число на шкале `min`…`max`.
 * @property defaultValue - Начальное число в неконтролируемом режиме.
 * @property onChange - `(value: number) => void` после слайдера или коммита поля числа.
 * @property name - Имя скрытого input для нативной отправки формы.
 */
export type SliderInputSingleProps = SliderInputSharedProps & {
  range?: false;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  name?: string;
};

/**
 * Диапазон «от / до» (`range={true}`).
 * @property value - Контролируемая упорядоченная пара `[от, до]` (от ≤ до после нормализации).
 * @property defaultValue - Начальная пара в неконтролируемом режиме.
 * @property onChange - `(value: readonly [number, number]) => void` при изменении любой границы.
 * @property nameFrom - Имя скрытого поля для значения «от».
 * @property nameTo - Имя скрытого поля для значения «до».
 */
export type SliderInputRangeProps = SliderInputSharedProps & {
  range: true;
  value?: readonly [number, number];
  defaultValue?: readonly [number, number];
  onChange?: (value: readonly [number, number]) => void;
  nameFrom?: string;
  nameTo?: string;
};

/**
 * Поле «слайдер + ввод числа»: оболочка как у `Input`, встроенный **Slider** или **RangeSlider** у нижней кромки.
 * Режим задаётся `range` (дискриминированный union). Документация: `documentation/.../components-slider-input.mdx`, Storybook **SliderInput**.
 * @see SliderInputSingleProps
 * @see SliderInputRangeProps
 */
export type SliderInputProps = SliderInputSingleProps | SliderInputRangeProps;

/**
 * Пропсы текстовой области
 * @property label - Метка поля (`ReactNode`)
 * @property error - Сообщение об ошибке
 * @property success - Показывает успешное состояние
 * @property helperText - Вспомогательный текст
 * @property required - Обязательное поле
 * @property fullWidth - Растягивает поле на всю ширину
 * @property autoWidth - Ширина по содержимому (`auto`); при `fullWidth` игнорируется
 * @property textAlign - Выравнивание текста
 * @property readOnly - Поле только для чтения
 * @property skeleton - Состояние skeleton
 * @property isLoading - Показать индикатор загрузки в правой части поля
 * @property disableCopying - Отключает возможность вставки/копирования
 * @property displayClearIcon - Показывать кнопку очистки значения
 * @property onClearIconClick - Колбэк очистки значения
 * @property clearIconProps - Частичные пропсы иконки очистки
 * @property extraText - Дополнительный текст под полем
 * @property tooltip - Текст/контент подсказки
 * @property tooltipType - Тип подсказки (`tooltip` или `hint`)
 * @property tooltipPosition - Позиция подсказки
 * @property displayCharacterCounter - Показывать ли счетчик символов
 * @property characterCounterVisibilityThreshold - Порог в символах: счётчик виден при длине текста ≥ порога (при `maxLength` > 0)
 * @property additionalLabel - Дополнительный лейбл
 * @property status - Статус компонента для изменения цвета бордера
 * @property resize - Режим изменения размеров textarea (CSS `resize`)
 * @property rows - Высота в строках (`HTMLTextAreaElement.rows`, по умолчанию в компоненте 4)
 * @property leftIcon - Иконка слева внутри рамки (как у `Input`)
 * @property rightIcon - Иконка справа внутри рамки (как у `Input`)
 * @property prefix - Составное поле: addon слева от области ввода в одной рамке (`InputFieldShell` / InputEx)
 * @property suffix - Составное поле: addon справа от области ввода в той же рамке
 */
export interface TextAreaProps extends Omit<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  'size' | 'prefix' | 'suffix'
> {
  label?: ReactNode;
  error?: string;
  success?: boolean;
  helperText?: string;
  required?: boolean;
  fullWidth?: boolean;
  autoWidth?: boolean;
  textAlign?: TextAlign;
  readOnly?: boolean;
  skeleton?: boolean;
  isLoading?: boolean;
  disableCopying?: boolean;
  displayClearIcon?: boolean;
  onClearIconClick?: () => void;
  clearIconProps?: ClearIconProps;
  extraText?: string;
  tooltip?: React.ReactNode;
  tooltipType?: 'tooltip' | 'hint';
  tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';
  displayCharacterCounter?: boolean;
  characterCounterVisibilityThreshold?: number;
  additionalLabel?: string;
  status?: 'error' | 'success' | 'warning';
  resize?: 'none' | 'both' | 'horizontal' | 'vertical';
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}

/**
 * Пропсы поля выбора файла (скрытый `input type="file"` + триггер и подпись выбранных файлов).
 * @property label - Подпись над полем (`ReactNode`); участвует в `aria-labelledby` у скрытого `input`
 * @property error - Текст ошибки; влияет на статус обводки
 * @property success - Успешное состояние (булево); показывает текст «Успешно» под полем
 * @property helperText - Вспомогательный текст (скрывается при `error` / `success`)
 * @property required - Обязательное поле (звёздочка у `label`)
 * @property fullWidth - Растянуть блок на ширину контейнера
 * @property skeleton - Скелетон вместо поля
 * @property disabled - Отключение поля и триггера
 * @property variant - Вариант обводки (`InputVariant`, по умолчанию `default`)
 * @property size - Размер отступов/высоты как у `Input` (в компоненте по умолчанию `Size.SM`)
 * @property status - Явный статус обводки (`error` | `success` | `warning`)
 * @property buttonLabel - Текст на `<label htmlFor>` триггера открытия диалога (по умолчанию «Выбрать файл»)
 * @property placeholder - Текст в области имени файла, пока ничего не выбрано
 * @property fileName - Контролируемая подпись выбранных файлов (приоритет над авто-текстом из `input.files`)
 * @property displayClearIcon - Показывать кнопку сброса выбора (крестик; очищает значение у `input`)
 * @property onClearIconClick - Колбэк после сброса выбора (вместе с очисткой `input`)
 * @property onChange - Событие `change` у нативного `input[type=file]`
 * @property multiple - Множественный выбор файлов
 * @property accept - HTML-атрибут `accept`
 * @property name - Имя поля при отправке формы
 * @property id - Явный `id` скрытого `input` (иначе генерируется через `useId`)
 * @property tooltip - Подсказка (`tooltip` оборачивает поле, `hint` — отдельный блок)
 * @property tooltipType - Тип подсказки: `tooltip` или `hint`
 * @property tooltipPosition - Позиция подсказки
 * @property additionalLabel - Дополнительная подпись под основным `label`
 * @property extraText - Дополнительный текст под полем
 * @property isLoading - Показ спиннера справа в строке выбора
 * @property fileLayout - Макет Figma: `field` — слева плейсхолдер по умолчанию `input_file`, справа иконка загрузки; `dropzone` — пунктир и центр; `file` — карточка файла; `trigger` — прежний вид с отдельной кнопкой «Выбрать файл»
 * @property dropzoneText - Текст в режиме `dropzone` (по умолчанию «Перенесите для загрузки»)
 * @property fileCardLabel - Подпись над именем в карточке (`file`), напр. «Название файла»
 * @property fileCardBadge - Короткая метка под иконкой (например расширение `doc`)
 * @property uploadProgress - Прогресс 0–100: кольцевой индикатор справа в карточке
 * @property fileSizeLabel - Подпись размера справа (например «1 МБ») после загрузки
 */
export type FileInputLayout = 'field' | 'dropzone' | 'file' | 'trigger';

export interface FileInputProps extends Omit<
  BaseInputProps,
  | 'type'
  | 'handleInput'
  | 'displayCharacterCounter'
  | 'ignoreMaskCharacters'
  | 'characterCounterVisibilityThreshold'
  | 'disableCopying'
  | 'textAlign'
  | 'readOnly'
  | 'value'
  | 'defaultValue'
> {
  variant?: InputVariant;
  size?: Size;
  status?: 'error' | 'success' | 'warning';
  buttonLabel?: string;
  fileName?: string;
  fileLayout?: FileInputLayout;
  /** Текст по центру зоны `dropzone` */
  dropzoneText?: string;
  /** Подпись над именем файла в режиме `file` */
  fileCardLabel?: string;
  /** Метка под иконкой документа в режиме `file` */
  fileCardBadge?: string;
  /** Прогресс загрузки 0–100 для кольцевого индикатора */
  uploadProgress?: number;
  /** Размер файла для отображения справа (режим `file`) */
  fileSizeLabel?: string;
  /** Drag-and-drop (режим `dropzone`) */
  onDragEnter?: React.DragEventHandler<HTMLDivElement>;
  onDragLeave?: React.DragEventHandler<HTMLDivElement>;
  onDragOver?: React.DragEventHandler<HTMLDivElement>;
  onDrop?: React.DragEventHandler<HTMLDivElement>;
}

/**
 * Пропсы бейджа
 * @property variant - Цветовая схема бейджа
 * @property size - Размер бейджа
 * @property isDot - Специальный dot размер (8x8px без текста)
 * @property rounded - Закругленные углы (по умолчанию true для Badge)
 * @property onClick - Обработчик клика
 * @property motionEnabled - Lifecycle-анимации (появление, пульс значения, layout размера)
 */
export interface BadgeProps extends BaseComponentProps {
  variant?: BadgeVariant;
  size?: Size;
  isDot?: boolean; // Специальный dot размер
  rounded?: boolean;
  onClick?: () => void;
  /** Включить анимации появления, пульса и смены размера (по умолчанию true) */
  motionEnabled?: boolean;
}

/**
 * Цветовая схема тега (семантика из темы + расширенные акценты).
 * `custom` — только вместе с {@link TagCustomColors} (поверхность и/или маркер).
 */
export type TagColorVariant =
  | 'neutral'
  | 'secondary'
  | 'primary'
  | 'danger'
  | 'info'
  | 'success'
  | 'warning'
  | 'purple'
  | 'teal'
  | 'cyan'
  | 'pink'
  | 'custom';

/**
 * Кастомные цвета тега: полная поверхность (`background`) и/или только маркер (`marker`).
 * Значения — любые допустимые в CSS цвета (в т.ч. из своей темы приложения).
 */
export type TagCustomColors = {
  /** Заливка пилюли (если задано — включается режим полностью кастомной поверхности) */
  background?: string;
  border?: string;
  backgroundHover?: string;
  /** Цвет текста */
  color?: string;
  /** Цвет кружка в режиме `statusDisplay="marker"` (перекрывает цвет из `colorVariant`) */
  marker?: string;
};

/** Вид заливки: мягкий фон или контрастная обводка */
export type TagAppearance = 'filled' | 'outline';

/**
 * Как показать семантику цвета — заливка всей «пилюли» или цветная метка слева:
 * - **surface** — вся «пилюля» окрашена (`filled` / `outline`)
 * - **marker** — нейтральный фон тега и цветной кружок-статус слева от текста
 */
export type TagStatusDisplay = 'surface' | 'marker';

/**
 * Тег (pill с текстом/иконками): нейтральный, ошибка, инфо, успех, предупреждение × filled / outline.
 * @property children - Текст (например «Tag»)
 * @property colorVariant - Палитра (`neutral` по умолчанию)
 * @property appearance - `filled` или `outline`
 * @property size - Высота и отступы (по умолчанию SM)
 * @property leftIcon - Иконка слева от текста
 * @property rightIcon - Иконка справа от текста
 * @property onClick - Кликабельный тег (`role="button"`, клавиатура)
 * @property disabled - Неактивное состояние
 * @property skeleton - Плейсхолдер загрузки (шиммер, `aria-busy`; текст и иконки не рендерятся)
 * @property skeletonWidth - Ширина скелетона в px (если не задана — по размеру `size`)
 * @property statusDisplay - Семантика через заливку всего тега или через цветную метку-кружок (`marker`)
 * @property width / maxWidth - Явная ширина / ограничение (для обрезки текста с тултипом)
 * @property as - Корневой элемент: `span` | `button` | `div` (для клика удобнее `button`)
 * @property customColors — полная кастомизация поверхности и/или маркера (см. {@link TagCustomColors}); при `colorVariant="custom"` ожидается хотя бы `background` или только `marker` для точечной метки
 * @property hideBorder - Скрыть видимую обводку (surface)
 * @property tooltipWhenTruncated - Показывать `Tooltip`, если текст не помещается (нужен `maxWidth` или `width`)
 * @property tooltipContent - Текст тултипа при обрезании (иначе — строковые `children`)
 */
export interface TagProps
  extends BaseComponentProps, Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Текст или разметка внутри тега (при `skeleton` не рендерится) */
  children?: React.ReactNode;
  /** Палитра темы: `neutral`, `primary`, `danger`, `info`, `success`, `warning`, расширенные акценты и `custom` для своих цветов */
  colorVariant?: TagColorVariant;
  /** `filled` — мягкая заливка, `outline` — только обводка на фоне поверхности */
  appearance?: TagAppearance;
  /** Статус через заливку всего тега или через цветной маркер слева */
  statusDisplay?: TagStatusDisplay;
  /** Высота, отступы и типографика: `XS`–`XL` (по умолчанию `SM`) */
  size?: Size;
  /** Иконка перед текстом (слот помечен `aria-hidden`) */
  leftIcon?: React.ReactNode;
  /** Иконка после текста (слот помечен `aria-hidden`) */
  rightIcon?: React.ReactNode;
  /** Делает тег кликабельным: `role="button"`, `tabIndex=0` и активация по Enter/Space */
  onClick?: React.MouseEventHandler<HTMLElement>;
  /** Неактивное состояние: приглушённая заливка, курсор `not-allowed`, выход из tab-порядка */
  disabled?: boolean;
  /** Плейсхолдер загрузки: шиммер вместо содержимого и `aria-busy="true"` */
  skeleton?: boolean;
  /** Ширина полоски скелетона в пикселях */
  skeletonWidth?: number;
  /** Фиксированная ширина тега */
  width?: number | string;
  /** Максимальная ширина (часто вместе с `tooltipWhenTruncated`) */
  maxWidth?: number | string;
  /** Корневой тег для доступности (`button` + `type="button"` при клике) */
  as?: 'span' | 'button' | 'div';
  /** Кастомные цвета поверхности и/или маркера */
  customColors?: TagCustomColors;
  /** Убрать видимую рамку (surface) */
  hideBorder?: boolean;
  /** Тултип при переполнении текста */
  tooltipWhenTruncated?: boolean;
  /** Содержимое тултипа при обрезке (если не строковые children) */
  tooltipContent?: React.ReactNode;
}

/**
 * Встроенный триггер `Dropdown` без кастомного `trigger`: стандартная кнопка или тег-пилюля (`Tag`).
 */
export type DropdownDefaultTriggerKind = 'button' | 'tag';

/**
 * Пропсы тега при `defaultTriggerKind="tag"` (подпись триггера — `buttonProps.children`).
 */
export type DropdownTagTriggerProps = Omit<
  TagProps,
  'children' | 'onClick' | 'as' | 'disabled' | 'skeleton'
>;

/**
 * Семантический акцент Pill: граница, текст и индикатор в выбранном состоянии (вместо `primary`).
 */
export type PillStatus = 'default' | 'success' | 'warning' | 'danger' | 'info';

/** Семантический статус точки `Pulse` */
export type PulseStatus = 'info' | 'danger' | 'success' | 'warning';

/**
 * Кастомный цвет точки Pulse.
 * @property background - Цвет заливки точки и волны
 */
export type PulseCustomColors = {
  background?: string;
};

/**
 * Статусная точка с расходящейся волной (индикатор активности / статуса).
 * @property size - SM / MD / LG (диаметр точки)
 * @property status - Семантический цвет
 * @property customColors - Перекрывает цвет `status`, если задан `background`
 */
export interface PulseProps
  extends BaseComponentProps, Omit<React.HTMLAttributes<HTMLSpanElement>, 'children' | 'color'> {
  size?: Size;
  status?: PulseStatus;
  customColors?: PulseCustomColors;
}

/**
 * Чип «Pill» с круглым индикатором слева (макет Figma: default / hover / active / selected / disabled).
 * @property children - Подпись (например «Pill»)
 * @property selected - Выбранное состояние (акцент темы / статуса, заполненный индикатор)
 * @property size - Размер: SM / MD / LG
 * @property disabled - Неактивное состояние
 * @property status - Семантический статус (цвет выбранного состояния и шеврона загрузки)
 * @property loading - Загрузка: блокировка клика, `aria-busy`, индикатор-спиннер вместо точки
 * @property skeleton - Плейсхолдер загрузки вместо кнопки (`span`, не интерактивен)
 * @property skeletonWidth - Ширина полоски скелетона в px (иначе по размеру)
 * @property className - Дополнительный CSS-класс
 * Остальные пропсы передаются на нативную кнопку (`type="button"` по умолчанию) или на корень скелетона.
 */
export interface PillProps
  extends
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'size' | 'onChange'>,
    BaseComponentProps {
  children: React.ReactNode;
  selected?: boolean;
  size?: Size;
  /**
   * Смена выбранного состояния по клику: передаётся **новое** значение `selected` для подъёма в родитель.
   * Без `role="radio"`: `nextSelected = !selected` (переключатель). С `role="radio"`: всегда `true` (выбран этот пункт группы).
   * Вызывается перед `onClick`. Не вызывается при `disabled`, `loading`, `skeleton`.
   */
  onChange?: (nextSelected: boolean, event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Семантический акцент для выбранного состояния и спиннера при `loading` */
  status?: PillStatus;
  /** Неактивен для указателя, `aria-busy`, спиннер в индикаторе */
  loading?: boolean;
  /** Режим скелетона: полоска-шиммер вместо кнопки */
  skeleton?: boolean;
  /** Ширина скелетона в px (по умолчанию от `size`) */
  skeletonWidth?: number;
}

/** Вид заливки чипа: мягкий фон или обводка */
export type ChipAppearance = 'filled' | 'outline';

/** Режим выбора в группе `Chips` */
export type ChipsSelectionMode = 'none' | 'single' | 'multiple';

/**
 * Один чип: текст, иконки, badge, удаление, выбранное состояние.
 * @property children - Текст / контент чипа
 * @property size - Высота и отступы (`SM` по умолчанию; поддерживаются `SM` и `MD`)
 * @property appearance - `filled` или `outline`
 * @property selected - Визуально выбранное состояние
 * @property disabled - Блокировка клика и удаления
 * @property leftIcon - Иконка слева от текста
 * @property rightIcon - Иконка справа; скрывается, если передан `onClose`
 * @property badge - Число справа от текста (через `Badge`); `0` / `undefined` — не показывать
 * @property onClose - Колбэк удаления; показывает кнопку-крестик
 * @property onClick - Клик по чипу (выбор / действие)
 * @property value - Идентификатор в группе `Chips`
 * @property tooltipWhenTruncated - Показывать `Tooltip`, если текст обрезан
 * @property tooltipContent - Контент тултипа при обрезке (иначе строковые `children`)
 * @property maxWidth - Ограничение ширины (для ellipsis)
 * @property as - Корневой элемент: `span` | `button`
 */
export interface ChipProps
  extends BaseComponentProps, Omit<React.HTMLAttributes<HTMLElement>, 'children' | 'onClick'> {
  /** Текст или контент чипа */
  children?: React.ReactNode;
  /** Размер: влияет на высоту, отступы и шрифт (`SM` по умолчанию) */
  size?: Size;
  /** Вид заливки: `filled` (мягкий фон) или `outline` (обводка) */
  appearance?: ChipAppearance;
  /** Визуально выбранное состояние (вне группы или переопределение группового) */
  selected?: boolean;
  /** Блокирует клик, выбор и удаление */
  disabled?: boolean;
  /** Иконка перед текстом */
  leftIcon?: React.ReactNode;
  /** Иконка после текста; скрывается при `onClose` */
  rightIcon?: React.ReactNode;
  /** Число справа от текста; `0` и `undefined` не показываются */
  badge?: number;
  /**
   * Удаление чипа. Клик по крестику не всплывает как выбор.
   * @param event - Событие клика по кнопке удаления
   */
  onClose?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  onClick?: React.MouseEventHandler<HTMLElement>;
  /** Идентификатор значения в группе `Chips` (без него чип не участвует в выборе) */
  value?: string;
  /** Показывать `Tooltip` с полным текстом, когда подпись обрезана */
  tooltipWhenTruncated?: boolean;
  /** Контент тултипа при обрезке; по умолчанию берётся строковый `children` */
  tooltipContent?: React.ReactNode;
  /** Максимальная ширина чипа (число — px); текст обрезается через ellipsis */
  maxWidth?: number | string;
  /** Корневой элемент: `span` или `button` */
  as?: 'span' | 'button';
  /**
   * Акцент выбранного чипа: пресет темы или CSS-цвет. Default: `primary`.
   * В группе перекрывает дефолт `Chips.color`.
   */
  color?: ControlColor | string;
}

/**
 * Группа чипов с опциональным выбором и клавиатурной навигацией.
 * @property selectionMode - `none` | `single` | `multiple`
 * @property value - Controlled значение (`string` для single, `string[]` для multiple)
 * @property defaultValue - Uncontrolled начальное значение
 * @property onChange - Колбэк нового значения
 * @property disabled - Блокировка всей группы
 * @property size - Дефолтный размер для дочерних `Chip`
 * @property appearance - Дефолтный вид для дочерних `Chip`
 * @property color - Дефолтный акцент выбранных чипов (пресет или CSS)
 * @property children - Элементы `Chip` (при выборе у каждого нужен `value`)
 */
export interface ChipsProps
  extends
    BaseComponentProps,
    Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  selectionMode?: ChipsSelectionMode;
  /** Controlled значение: строка для `single`, массив строк для `multiple` */
  value?: string | string[];
  /** Uncontrolled начальное значение группы */
  defaultValue?: string | string[];
  /**
   * Смена выбранного значения группы.
   * @param nextValue - Для `single` — строка; для `multiple` — массив строк
   */
  onChange?: (nextValue: string | string[]) => void;
  /** Блокирует выбор во всей группе */
  disabled?: boolean;
  /** Размер дочерних чипов по умолчанию */
  size?: Size;
  /** Вид заливки дочерних чипов по умолчанию */
  appearance?: ChipAppearance;
  /**
   * Дефолтный акцент выбранных чипов: пресет или CSS-цвет. Default: `primary`.
   */
  color?: ControlColor | string;
  /** Элементы `Chip`; при выборе у каждого нужен `value` */
  children?: React.ReactNode;
}

/** Семантика списка: нумерованный (`ol`) или маркированный (`ul`) */
export type ListVariant = 'ordered' | 'unordered';

/** Стиль маркера нумерованного списка */
export type ListOrderedMarkerStyle = 'numbers' | 'lower-letters' | 'upper-letters';

/** Стиль маркера маркированного списка */
export type ListUnorderedMarkerStyle = 'bullet' | 'virgule' | 'icon';

/** Объединённый тип стиля маркера */
export type ListMarkerStyle = ListOrderedMarkerStyle | ListUnorderedMarkerStyle;

/**
 * Типографический список (ordered / unordered).
 * @property variant - `ordered` (`ol`) или `unordered` (`ul`)
 * @property markerStyle - Стиль маркеров (зависит от `variant`)
 * @property size - `SM` | `MD` (типографика и высота маркера)
 * @property gap - Расстояние между пунктами (px или CSS-строка; по умолчанию 8)
 * @property children - Пункты `List.Item` (и вложенные `List`)
 */
export interface ListProps
  extends BaseComponentProps, Omit<React.HTMLAttributes<HTMLElement>, 'children'> {
  variant?: ListVariant;
  markerStyle?: ListMarkerStyle;
  size?: Size;
  gap?: number | string;
  children?: React.ReactNode;
}

/**
 * Пункт списка.
 * @property children - Текст и/или вложенный `List`, опционально `List.Icon`
 */
export interface ListItemProps
  extends BaseComponentProps, Omit<React.LiHTMLAttributes<HTMLLIElement>, 'children'> {
  children?: React.ReactNode;
}

/**
 * Иконка-маркер пункта при `markerStyle="icon"`.
 * @property name - Имя иконки из набора `Icon`
 * @property color - Цвет иконки (по умолчанию secondary)
 * @property children - Альтернатива `name`: произвольный ReactNode
 */
export interface ListIconProps extends BaseComponentProps {
  name?: IconName;
  color?: string;
  children?: React.ReactNode;
}

/** Вариант TransferList: basic (кнопки move-all) или enhanced (select-all + счётчик) */
export type TransferListVariant = 'basic' | 'enhanced';

/** Сторона панели TransferList */
export type TransferListSide = 'left' | 'right';

/** Причина изменения панелей TransferList */
export type TransferListChangeReason = 'move' | 'move-all' | 'dnd' | 'reorder';

/**
 * Пункт каталога TransferList.
 * @property value - Уникальный идентификатор
 * @property label - Подпись
 * @property disabled - Нельзя выбрать / перетащить
 * @property description - Доп. текст под подписью
 */
export type TransferListItem = {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
  description?: React.ReactNode;
};

/**
 * Payload `onChange` у TransferList.
 * @property leftValue - Значения левой панели (порядок)
 * @property rightValue - Значения правой панели (порядок)
 * @property reason - Как изменилось состояние
 */
export type TransferListChangePayload = {
  leftValue: string[];
  rightValue: string[];
  reason: TransferListChangeReason;
};

/**
 * Пропсы TransferList — две панели с переносом пунктов.
 * @property items - Каталог пунктов
 * @property value / defaultValue - Правая панель в простом режиме
 * @property leftValue / rightValue - Явный контроль панелей
 * @property onChange - Смена состава панелей
 * @property variant - `basic` | `enhanced`
 * @property showMoveAll - Кнопки «перенести всё» (только basic)
 * @property searchable - Поиск в шапках панелей
 * @property draggable - HTML5 DnD между панелями и reorder
 * @property color - Акцент checkbox (ControlColor | CSS)
 */
export interface TransferListProps extends BaseComponentProps {
  items: TransferListItem[];
  value?: string[];
  defaultValue?: string[];
  leftValue?: string[];
  defaultLeftValue?: string[];
  rightValue?: string[];
  defaultRightValue?: string[];
  onChange?: (payload: TransferListChangePayload) => void;
  variant?: TransferListVariant;
  showMoveAll?: boolean;
  searchable?: boolean;
  draggable?: boolean;
  leftTitle?: React.ReactNode;
  rightTitle?: React.ReactNode;
  leftSearchPlaceholder?: string;
  rightSearchPlaceholder?: string;
  leftSearch?: string;
  rightSearch?: string;
  onLeftSearchChange?: (query: string) => void;
  onRightSearchChange?: (query: string) => void;
  disabled?: boolean;
  size?: Size;
  color?: ControlColor | string;
  fullWidth?: boolean;
  height?: number | string;
  /**
   * Кастомная отрисовка строки.
   * @param item - Пункт
   * @param context - checked и сторона панели
   */
  renderItem?: (
    item: TransferListItem,
    context: { checked: boolean; side: TransferListSide },
  ) => React.ReactNode;
  emptyLeftText?: React.ReactNode;
  emptyRightText?: React.ReactNode;
  ariaLabel?: string;
  moveSelectedRightAriaLabel?: string;
  moveSelectedLeftAriaLabel?: string;
  moveAllRightAriaLabel?: string;
  moveAllLeftAriaLabel?: string;
}

/** Семантика Alert (смысл + дефолтная иконка) */
export type AlertSeverity = 'success' | 'info' | 'warning' | 'error';

/** Визуальный вариант Alert */
export type AlertVariant = 'standard' | 'filled' | 'outlined';

/** ARIA-роль корневого Alert */
export type AlertRole = 'alert' | 'status';

/**
 * Карта иконок по severity (частичный override).
 */
export type AlertIconMapping = Partial<Record<AlertSeverity, React.ReactNode>>;

/** Расположение слота `action` у Alert. */
export type AlertActionPlacement = 'end' | 'bottom';

/**
 * Пропсы Alert — inline-уведомление в потоке layout.
 * @property severity - Смысл и дефолтная иконка (default `success`)
 * @property variant - standard | filled | outlined
 * @property color - Override палитры (пресет или CSS); иначе = severity
 * @property title - Заголовок (альтернатива `Alert.Title` в children)
 * @property children - Текст / контент
 * @property icon - Кастомная иконка; `false` — скрыть
 * @property iconMapping - Override иконок по severity
 * @property action - Слот действия (кнопки и т.п.)
 * @property actionPlacement - `end` (справа, default) | `bottom` (под текстом, вправо)
 * @property onClose - Крестик справа; можно вместе с `action`
 * @property closeAriaLabel - Подпись кнопки закрытия
 * @property role - `alert` (default) | `status`
 * @property size - Размер типографики / иконок
 * @property fullWidth - На всю ширину родителя
 */
export interface AlertProps extends BaseComponentProps {
  severity?: AlertSeverity;
  variant?: AlertVariant;
  color?: ControlColor | string;
  title?: React.ReactNode;
  children?: React.ReactNode;
  icon?: React.ReactNode | false;
  iconMapping?: AlertIconMapping;
  action?: React.ReactNode;
  actionPlacement?: AlertActionPlacement;
  onClose?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  closeAriaLabel?: string;
  role?: AlertRole;
  size?: Size;
  fullWidth?: boolean;
}

/**
 * Пропсы заголовка Alert.
 * @property children - Текст заголовка
 */
export interface AlertTitleProps extends BaseComponentProps {
  children?: React.ReactNode;
}

/** Форма плавающей кнопки. */
export type FloatButtonShape = 'circle' | 'square';

/** Угол якоря FloatButton (логические стороны, RTL-корректно). */
export type FloatButtonPlacement = 'bottom-end' | 'bottom-start' | 'top-end' | 'top-start';

/** Направление веера группы. */
export type FloatButtonExpandPlacement = 'top' | 'bottom' | 'start' | 'end';

/** Как открывается веер группы. */
export type FloatButtonGroupTrigger = 'click' | 'hover';

/**
 * Пункт веера / описание кнопки в `items`.
 * @property id - Стабильный ключ
 * @property icon - Иконка
 * @property label - Подпись на кнопке
 * @property ariaLabel - Accessible name, если нет label
 * @property tooltip - Подсказка
 * @property badge - Badge: узел, число или `true` (точка)
 * @property href - Рендер ссылкой
 * @property disabled - Отключить
 * @property onClick - Клик
 */
export type FloatButtonItem = {
  id: string;
  icon: React.ReactNode;
  label?: React.ReactNode;
  ariaLabel?: string;
  tooltip?: React.ReactNode;
  badge?: React.ReactNode | number | true;
  href?: string;
  disabled?: boolean;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
};

/** Триггер группы: те же поля, что у пункта, `id` необязателен. */
export type FloatButtonTriggerItem = Omit<FloatButtonItem, 'id'> & { id?: string };

/**
 * Пропсы плавающей кнопки.
 * @property icon - Иконка
 * @property label - Подпись рядом с иконкой
 * @property shape - circle (default) | square
 * @property variant - Вариант кнопки из темы
 * @property color - Override палитры
 * @property size - Размер
 * @property tooltip - Подсказка
 * @property badge - Badge: узел, число или `true` (точка)
 * @property href - Рендер ссылкой
 * @property target - target ссылки
 * @property backTop - Режим прокрутки наверх
 * @property placement - Угол viewport/контейнера
 * @property getContainer - Якорь контейнера
 * @property insetPx - Отступ от края
 * @property zIndex - Слой
 * @property inGroup - Служебный: пункт внутри Group (не позиционировать fixed)
 * @property showProgress - Кольцо прогресса (вместе с backTop)
 * @property visibilityHeight - Порог показа BackTop
 * @property duration - Длительность скролла наверх
 * @property getScrollContainer - Узел/окно прокрутки
 */
export interface FloatButtonProps extends BaseComponentProps {
  icon?: React.ReactNode;
  label?: React.ReactNode;
  shape?: FloatButtonShape;
  variant?: ButtonVariant;
  color?: ControlColor | string;
  size?: Size;
  tooltip?: React.ReactNode;
  badge?: React.ReactNode | number | true;
  href?: string;
  target?: string;
  disabled?: boolean;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
  backTop?: boolean;
  placement?: FloatButtonPlacement;
  getContainer?: () => HTMLElement | null;
  insetPx?: number;
  zIndex?: number;
  inGroup?: boolean;
  showProgress?: boolean;
  visibilityHeight?: number;
  duration?: number;
  getScrollContainer?: () => HTMLElement | Window;
  'aria-label'?: string;
}

/**
 * Пропсы группы плавающих кнопок.
 * @property children - Пункты: последний — триггер
 * @property items - Действия веера (если нет children)
 * @property triggerItem - Главная кнопка при `items`
 * @property trigger - click | hover
 * @property expandPlacement - Направление веера
 */
export interface FloatButtonGroupProps extends BaseComponentProps {
  children?: React.ReactNode;
  items?: FloatButtonItem[];
  triggerItem?: FloatButtonTriggerItem;
  trigger?: FloatButtonGroupTrigger;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  expandPlacement?: FloatButtonExpandPlacement;
  shape?: FloatButtonShape;
  variant?: ButtonVariant;
  color?: ControlColor | string;
  size?: Size;
  placement?: FloatButtonPlacement;
  getContainer?: () => HTMLElement | null;
  insetPx?: number;
  zIndex?: number;
  'aria-label'?: string;
}

/**
 * Пропсы кнопки «наверх».
 */
export interface FloatButtonBackTopProps extends Omit<FloatButtonProps, 'backTop'> {
  visibilityHeight?: number;
  duration?: number;
  showProgress?: boolean;
  getScrollContainer?: () => HTMLElement | Window;
}

/** Режим скролла каркаса: страница или область Content. */
export type LayoutScrollMode = 'page' | 'content';

/** Логическая сторона боковой колонки. */
export type LayoutSidebarPlacement = 'start' | 'end';

/** Ключ брейкпоинта сайдбара (как у Grid). */
export type LayoutSidebarBreakpoint = 'sm' | 'md' | 'lg' | 'xl';

/** Кто инициировал свертывание сайдбара. */
export type LayoutSidebarCollapseReason = 'trigger' | 'breakpoint';

/**
 * Пропсы корня каркаса страницы.
 */
export interface LayoutProps extends BaseComponentProps {
  /** Принудительно раскладывает корень в строку, если `Sidebar` не прямой child */
  hasSidebar?: boolean;
  /** Что прокручивается: окно (`page`) или область `Content` (`content`) */
  scrollMode?: LayoutScrollMode;
  /** CSS `min-height` корня; число трактуется как px */
  minHeight?: string | number;
}

/**
 * Пропсы шапки каркаса.
 */
export interface LayoutHeaderProps extends BaseComponentProps {
  /** Прижимает шапку к верхнему краю прокручиваемой области (`position: sticky`) */
  sticky?: boolean;
}

/**
 * Пропсы подвала каркаса.
 */
export type LayoutFooterProps = BaseComponentProps;

/**
 * Пропсы основной области каркаса.
 */
export type LayoutContentProps = BaseComponentProps;

/**
 * Пропсы боковой колонки каркаса.
 */
export interface LayoutSidebarProps extends BaseComponentProps {
  /** Ширина в развёрнутом состоянии: число в px или CSS-значение */
  width?: number | string;
  /** Ширина в свёрнутом состоянии; `0` — панель исчезает, триггер встаёт у края */
  collapsedWidth?: number | string;
  /** Контролируемое состояние сворачивания */
  collapsed?: boolean;
  /** Начальное состояние при неконтролируемом режиме */
  defaultCollapsed?: boolean;
  /** Колбэк смены состояния и причиной: триггер или брейкпоинт */
  onCollapsedChange?: (collapsed: boolean, reason: LayoutSidebarCollapseReason) => void;
  /** Показывает встроенный триггер сворачивания */
  collapsible?: boolean;
  /** Кастомный триггер; `null` скрывает его */
  trigger?: React.ReactNode | null;
  /** Логическая сторона колонки: `start` или `end` */
  placement?: LayoutSidebarPlacement;
  /** Выводит развёрнутую панель из потока поверх контента */
  overlay?: boolean;
  /** Прижимает панель к верхнему краю прокручиваемой области */
  sticky?: boolean;
  /** Сворачивает панель, когда окно уже указанной точки останова */
  breakpoint?: LayoutSidebarBreakpoint;
  /** Колбэк при пересечении порога брейкпоинта */
  onBreakpointChange?: (isBelow: boolean) => void;
}

/** Режим выбора строк дерева */
export type TreeSelectionMode = 'single' | 'multiple';

/**
 * Тип контрола у узлов дерева.
 * - `none` — без checkbox/radio
 * - `checkbox` — множественная отметка с cascade
 * - `radio` — эксклюзивный выбор одного узла (значение в selectedIds)
 */
export type TreeSelectionControl = 'none' | 'checkbox' | 'radio';

/** Позиция drop относительно целевого узла */
export type TreeDropPosition = 'before' | 'after' | 'into';

/**
 * Аргументы проверки возможности drop.
 * @property dragIds - Перетаскиваемые узлы
 * @property targetId - Цель
 * @property position - before | after | into
 */
export interface TreeCanDropArgs {
  dragIds: string[];
  targetId: string;
  position: TreeDropPosition;
}

/**
 * Аргументы события внутреннего drop.
 * @property dragIds - Перетаскиваемые узлы
 * @property targetId - Цель
 * @property position - before | after | into
 */
export interface TreeDropArgs {
  dragIds: string[];
  targetId: string;
  position: TreeDropPosition;
}

/**
 * Узел дерева в data-driven модели.
 * @property id - Уникальный ключ
 * @property label - Подпись
 * @property icon - Опциональная иконка
 * @property disabled - Блок взаимодействия
 * @property draggable - Можно ли тащить узел
 * @property droppable - Можно ли бросать на узел
 * @property children - Дочерние узлы
 * @property data - Произвольные метаданные
 * @property tooltip - Конфиг Tooltip без children (как у NavigationMenu.Item)
 * @property hint - Конфиг Hint без children; при одновременной передаче с tooltip имеет приоритет
 * @property onClick - Клик по строке узла
 */
export interface TreeItemData {
  id: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
  draggable?: boolean;
  droppable?: boolean;
  children?: TreeItemData[];
  data?: unknown;
  tooltip?: Omit<TooltipProps, 'children'>;
  hint?: Omit<HintProps, 'children'>;
  onClick?: (args: TreeItemEventArgs) => void;
}

/**
 * Аргументы клика / активации узла Tree.
 * @property itemId - Id узла
 * @property item - Данные узла
 * @property event - DOM-событие
 */
export interface TreeItemEventArgs {
  itemId: string;
  item: TreeItemData;
  event: React.MouseEvent<HTMLElement> | React.KeyboardEvent<HTMLElement>;
}

/**
 * Аргументы выбора узла Tree (смена selectedIds).
 * @property itemId - Id узла, по которому сработал выбор
 * @property item - Данные узла
 * @property selectedIds - Актуальный набор выбранных id
 */
export interface TreeItemSelectEventArgs {
  itemId: string;
  item: TreeItemData;
  selectedIds: string[];
}

/**
 * Пропсы корня Tree.
 * @property size - SM | MD
 * @property selectionControl - none | checkbox | radio (приоритетнее checkable)
 * @property checkable - Алиас selectionControl="checkbox" (если selectionControl не задан)
 * @property checkStrictly - Без связи parent↔children при check (только checkbox)
 * @property checkOnRowClick - Клик по строке также переключает check (checkbox) или выбирает radio
 * @property selectionMode - single | multiple (в radio всегда single)
 * @property expandedIds / defaultExpandedIds / onExpandedChange - Раскрытие
 * @property selectedIds / defaultSelectedIds / onSelectedChange - Выбор строк (и значение radio)
 * @property checkedIds / defaultCheckedIds / onCheckedChange - Чекбоксы
 * @property onItemClick - Клик по любому узлу
 * @property onItemSelect - Выбор узла (после обновления selectedIds)
 * @property items - Data-driven модель; непустой массив приоритетнее children
 * @property draggable - Включить DnD
 * @property canDrop - Правило разрешения drop
 * @property onDrop - Внутренний перенос
 * @property onExternalDragOver / onExternalDrop - Внешний drag в дерево
 * @property onDragStart - Исходящий drag
 * @property children - Compound: Tree.Item
 */
export interface TreeProps extends BaseComponentProps {
  size?: Size;
  selectionControl?: TreeSelectionControl;
  checkable?: boolean;
  checkStrictly?: boolean;
  checkOnRowClick?: boolean;
  selectionMode?: TreeSelectionMode;
  expandedIds?: string[];
  defaultExpandedIds?: string[];
  onExpandedChange?: (expandedIds: string[]) => void;
  selectedIds?: string[];
  defaultSelectedIds?: string[];
  onSelectedChange?: (selectedIds: string[]) => void;
  checkedIds?: string[];
  defaultCheckedIds?: string[];
  onCheckedChange?: (checkedIds: string[]) => void;
  onItemClick?: (args: TreeItemEventArgs) => void;
  onItemSelect?: (args: TreeItemSelectEventArgs) => void;
  items?: TreeItemData[];
  draggable?: boolean;
  canDrop?: (args: TreeCanDropArgs) => boolean;
  onDrop?: (args: TreeDropArgs) => void;
  onExternalDragOver?: (event: React.DragEvent<HTMLElement>) => void;
  onExternalDrop?: (event: React.DragEvent<HTMLElement>, targetId: string | null) => void;
  onDragStart?: (event: React.DragEvent<HTMLElement>, itemId: string) => void;
  children?: React.ReactNode;
  'aria-label'?: string;
}

/**
 * Пропсы узла Tree.Item.
 * @property id - Уникальный ключ
 * @property label - Подпись
 * @property icon - Опциональная иконка
 * @property disabled - Блок взаимодействия
 * @property draggable - Можно ли тащить узел
 * @property droppable - Можно ли бросать на узел
 * @property data - Произвольные метаданные
 * @property tooltip - Конфиг Tooltip без children
 * @property hint - Конфиг Hint без children (приоритетнее tooltip)
 * @property onClick - Клик по строке узла
 * @property children - Вложенные Tree.Item
 */
export interface TreeItemProps extends BaseComponentProps {
  id: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
  draggable?: boolean;
  droppable?: boolean;
  data?: unknown;
  tooltip?: Omit<TooltipProps, 'children'>;
  hint?: Omit<HintProps, 'children'>;
  onClick?: (args: TreeItemEventArgs) => void;
  children?: React.ReactNode;
}

/** Значение диапазона для `RangeSlider`: [нижняя граница, верхняя граница] */
export type SliderRangeValue = readonly [number, number];

/**
 * Общие пропсы шкалы для `Slider` и `RangeSlider`.
 * @property min - Минимум шкалы
 * @property max - Максимум шкалы
 * @property step - Шаг изменения
 * @property disabled - Отключение взаимодействия
 * @property fullWidth - Растянуть на ширину контейнера
 * @property formatValue - Подпись под бегунком (и под каждым в range)
 * @property formatMinLabel - Текст над левым концом трека
 * @property formatMaxLabel - Текст над правым концом трека
 * @property showValueLabel - Показывать число под бегунком(ами)
 * @property size - Масштаб слайдера: бегунок (12–28 px) и толщина трека (`getSliderTrackMetrics` / `resolveSliderTrackMetrics`)
 * @property trackRailHeightPx - Толщина серой линии трека (px); при отсутствии — из `size`
 * @property trackActiveHeightPx - Толщина синего сегмента (px); при отсутствии — из `size`
 * @property label - Основной лейбл над треком (как у `Input`)
 * @property additionalLabel - Дополнительная подпись под `label`
 * @property error - Сообщение об ошибке под слайдером
 * @property success - Успешное состояние (текст «Успешно»)
 * @property helperText - Подсказка (скрывается при `error` / `success`)
 * @property extraText - Дополнительный текст внизу (как `extraText` у инпута)
 * @property required - Обязательное поле (звёздочка у `label`)
 * @property skeleton - Плейсхолдер загрузки вместо трека (`aria-busy` на контейнере с лейблом)
 * @property status - Акцент трека/бегунка и тонкая обводка: `error` | `success` | `warning` (с `error` / `success` как у `Input`)
 * @property leftIcon / rightIcon - Иконки слева/справа от трека
 * @property onLeftIconClick / onRightIconClick - Клики по боковым слотам (обёртка-кнопка)
 * @property sideIconsWhenDisabled - При `disabled`: `'disable'` или `'hide'` (default `'disable'`)
 * @property leftIconAriaLabel / rightIconAriaLabel - aria-label кнопок слотов
 * Цвет по умолчанию: `theme.colors.info` / `infoHover` (яркий синий UI, как тултип и пагинация).
 */
export interface SliderBaseProps extends BaseComponentProps {
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  fullWidth?: boolean;
  formatValue?: (value: number) => string;
  formatMinLabel?: (min: number) => string;
  formatMaxLabel?: (max: number) => string;
  showValueLabel?: boolean;
  size?: Size;
  /** Толщина серой «рельсы» (px); иначе по `size` */
  trackRailHeightPx?: number;
  /** Толщина синей активной полоски (px); иначе по `size` */
  trackActiveHeightPx?: number;
  /** Основной лейбл над треком */
  label?: ReactNode;
  /** Дополнительная подпись под основным лейблом */
  additionalLabel?: string;
  /** Текст ошибки под слайдером */
  error?: string;
  /** Успешное состояние */
  success?: boolean;
  /** Вспомогательный текст */
  helperText?: string;
  /** Дополнительный текст под блоком */
  extraText?: string;
  /** Обязательное поле */
  required?: boolean;
  /** Скелетон вместо бегунков и интерактива */
  skeleton?: boolean;
  /** Акцент рамки и заливки трека / бегунков */
  status?: 'error' | 'success' | 'warning';
  /**
   * Цвет активной полосы и бегунка (если нет `error` / `success` / `status`):
   * пресет темы или CSS-цвет. Default: `info`.
   */
  color?: ControlColor | string;
  /**
   * Вложение в `SliderInput`: трек у нижней кромки поля, без оболочки `SliderFieldShell`.
   * Геометрия бегунков как у `Slider` / `RangeSlider` (`sliderThumbLeftCalcCss`).
   */
  embeddedInInput?: boolean;
  /** Подписи min/max над треком; в `SliderInput` — снаружи рамки (`false`). */
  showScaleRow?: boolean;
  /** Фокус на бегунке (для рамки `SliderInput`). */
  onSliderFocus?: () => void;
  /** Потеря фокуса бегунка. */
  onSliderBlur?: () => void;
  /** Иконка / контент слева от трека */
  leftIcon?: ReactNode;
  /** Иконка / контент справа от трека */
  rightIcon?: ReactNode;
  /**
   * Клик по левому слоту. При наличии слот рендерится как `button`.
   * @param event - Событие клика по кнопке слота
   */
  onLeftIconClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /**
   * Клик по правому слоту. При наличии слот рендерится как `button`.
   * @param event - Событие клика по кнопке слота
   */
  onRightIconClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /**
   * Поведение боковых иконок при `disabled`.
   * `'disable'` — кнопки с `on*Click` неактивны; `'hide'` — слоты не рендерятся.
   */
  sideIconsWhenDisabled?: SliderSideIconsWhenDisabled;
  /** `aria-label` левой кнопки (если задан `onLeftIconClick`) */
  leftIconAriaLabel?: string;
  /** `aria-label` правой кнопки (если задан `onRightIconClick`) */
  rightIconAriaLabel?: string;
}

/**
 * Одиночный слайдер (один бегунок, активный трек слева до значения).
 * @property value - Контролируемое значение
 * @property defaultValue - Начальное значение в неконтролируемом режиме
 * @property onChange - Сообщает новое число после перетаскивания / клика по треку / клавиатуры
 * @property name - Имя для скрытого `input` (опционально, для форм)
 */
export interface SliderProps extends SliderBaseProps {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  name?: string;
}

/**
 * Слайдер диапазона (два бегунка, активный трек между ними).
 * @property value - Контролируемая пара `[от, до]`
 * @property defaultValue - Начальная пара в неконтролируемом режиме
 * @property onChange - Новая пара после изменения
 * @property showManualInputs - Поля ввода «От» / «До» под шкалой (как в макете)
 * @property fromInputPlaceholder / toInputPlaceholder - Плейсхолдеры полей
 * @property currencySuffix - Символ справа в полях (например «₽»)
 * @property nameFrom / nameTo - Атрибуты `name` у полей ввода
 */
export interface RangeSliderProps extends SliderBaseProps {
  value?: SliderRangeValue;
  defaultValue?: SliderRangeValue;
  onChange?: (value: SliderRangeValue) => void;
  showManualInputs?: boolean;
  fromInputPlaceholder?: string;
  toInputPlaceholder?: string;
  currencySuffix?: string;
  nameFrom?: string;
  nameTo?: string;
}

/**
 * Состояния аватара
 * Определяет визуальное состояние и функциональность аватара
 */
export enum AvatarState {
  OFFLINE = 'offline', // Офлайн состояние (обычный аватар)
  AVATAR = 'avatar', // Состояние с текстом (например, +4)
  CLOSE = 'close', // Состояние с кнопкой закрытия
  PIN = 'pin', // Состояние с иконкой закрепления
  SUB = 'sub', // Состояние с иконкой подписки
  CONTACT = 'contact', // Состояние с иконкой контакта
  LIKE = 'like', // Состояние с иконкой лайка
  UNPIN = 'unpin', // Состояние с иконкой открепления
}

/**
 * Статусы аватара
 * Определяет индикатор статуса пользователя
 */
export enum AvatarStatus {
  ONLINE = 'online', // Онлайн статус (зеленая точка)
  OFFLINE = 'offline', // Офлайн статус (серая точка)
  DANGER = 'danger', // Опасный статус (красная точка)
  WARNING = 'warning', // Предупреждающий статус (желтая точка)
}

/**
 * Пропсы аватара
 * @property src - URL изображения
 * @property alt - Альтернативный текст
 * @property size - Размер аватара
 * @property fallback - Запасной контент (инициалы или иконка)
 * @property onClick - Обработчик клика
 * @property state - Состояние аватара (offline, avatar, close, pin, sub, contact, like, unpin)
 * @property text - Текст для отображения в состоянии avatar (например, "+4")
 * @property icon - Иконка для отображения в состояниях с иконками
 * @property status - Статус пользователя для определения цвета Badge
 * @property messageCount - Количество сообщений для отображения в Badge
 * @property onIconClick - Обработчик клика по иконке
 */
export interface AvatarProps extends BaseComponentProps {
  /** Уникальный идентификатор аватара, передаётся первым аргументом в `onClick` */
  id?: string;
  /** URL изображения; при ошибке загрузки аватар переключается на инициалы */
  src?: string;
  /** Альтернативный текст изображения; при отсутствии берётся `userName`, затем «Пользователь» */
  alt?: string;
  /** Размер аватара: диаметр, кегль инициалов и размер бейджа */
  size?: Size;
  /** Произвольный запасной контент вместо инициалов: иконка, эмодзи, текст */
  fallback?: React.ReactNode;
  /** Обработчик клика; получает `id` аватара. Сам по себе не делает аватар доступным с клавиатуры */
  onClick?: (id?: string) => void;
  /** Состояние с иконкой в углу: `offline`, `avatar`, `close`, `pin`, `sub`, `contact`, `like`, `unpin` */
  state?: AvatarState;
  /** Текст для состояния `avatar`, например «+4» в переполненной группе */
  text?: string;
  /** Кастомная иконка в углу; показывается дополнительно к иконке состояния */
  icon?: React.ReactNode;
  /** Статус пользователя: задаёт цвет бейджа с количеством сообщений */
  status?: AvatarStatus;
  /** Количество сообщений в бейдже: 0–9 показываются как есть, числа больше 9 — как «9+» */
  messageCount?: number;
  /** Обработчик клика по иконке состояния или кнопке закрытия */
  onIconClick?: () => void;
  /** Имя пользователя: источник инициалов, цвета фона, `alt` и текста подсказки */
  userName?: string;
  /** Оборачивать аватар в `Tooltip` с подсказкой */
  showTooltip?: boolean;
  /** Текст подсказки; имеет приоритет над `userName` и `alt` */
  tooltipText?: string;
  /** Курсор при наведении; при `onClick` компонент сам включает анимацию нажатия */
  cursor?: 'default' | 'pointer';
}

/**
 * Варианты отображения группы аватаров
 * Определяет способ группировки аватаров
 */
export enum AvatarGroupVariant {
  STACK = 'stack', // Аватары накладываются друг на друга с отрицательным отступом
  ROW = 'row', // Аватары выстраиваются в ряд
  GRID = 'grid', // Аватары располагаются в сетке 3x2
}

/**
 * Пропсы группы аватаров
 * @property avatars - Массив пропсов для аватаров
 * @property variant - Вариант отображения (stack или row)
 * @property maxVisible - Максимальное количество видимых аватаров
 * @property size - Размер аватаров
 * @property spacing - Отступ между аватарами (для row варианта)
 * @property showTooltip - Показывать ли тултипы для аватаров
 * @property onCounterClick - Обработчик клика по счетчику дополнительных аватаров
 * @property onAvatarSelect - Колбек на выбор аватара (по клику или нажатию клавиши)
 * @property className - Дополнительные CSS классы
 */
export interface AvatarGroupProps extends BaseComponentProps {
  /** Список аватаров: пропсы `Avatar` без обёртки; `id` нужен для `onAvatarSelect` */
  avatars: AvatarProps[];
  /** Способ раскладки: `stack` (наложение, по умолчанию), `row` (в ряд) или `grid` (сетка 3×2) */
  variant?: AvatarGroupVariant;
  /** Сколько аватаров показать до счётчика «+N»; для `grid` игнорируется — там всегда 6 */
  maxVisible?: number;
  /** Общий размер аватаров; каждый аватар может переопределить его своим `size` */
  size?: Size;
  /** Отступ между аватарами в пикселях; действует только для варианта `row` */
  spacing?: number;
  /** Оборачивать аватары в `Tooltip`; аватар с собственным `showTooltip` это значение переопределяет */
  showTooltip?: boolean;
  /** Обработчик клика по счётчику «+N»: получает аватары, которые не поместились */
  onCounterClick?: (remainingAvatars: AvatarProps[]) => void;
  /** Колбек выбора аватара: получает `id` аватара, если он задан в `avatars` */
  onAvatarSelect?: (id: string) => void;
}

/**
 * Варианты карточек
 * Определяет визуальный стиль карточки
 */
export enum CardVariant {
  ELEVATED = 'elevated', // Карточка с тенью
  OUTLINED = 'outlined', // Карточка с обводкой
  FILLED = 'filled', // Карточка с заливкой
}

/**
 * Пропсы карточки
 * @property variant - Визуальный стиль карточки
 * @property size - Размер карточки
 * @property padding - Внутренние отступы
 * @property hoverable - Эффект при наведении
 * @property clickable - Интерактивная карточка
 * @property fullWidth - Растягивает на всю ширину
 * @property onClick - Обработчик клика
 */
export interface CardProps extends BaseComponentProps {
  /** Визуальный стиль поверхности: `elevated` (тень), `outlined` (обводка) или `filled` (заливка) */
  variant?: CardVariant;
  /** Размер карточки: влияет на скругления и масштаб типографики */
  size?: Size;
  /** Внутренние отступы, независимы от `size` */
  padding?: Size;
  /** Эффект при наведении курсора (только визуальный, не делает карточку интерактивной) */
  hoverable?: boolean;
  /** Интерактивная карточка: курсор-указатель; вместе с `onClick` добавляет `role="button"` и обработку Enter/Space */
  clickable?: boolean;
  /** Растягивает карточку на всю ширину контейнера */
  fullWidth?: boolean;
  /** Инлайн-стили корневого элемента */
  style?: React.CSSProperties;
  /** Обработчик клика по карточке */
  onClick?: () => void;
  /** Дополнительная обработка клавиш; вызывается перед встроенной активацией по Enter/Space */
  onKeyDown?: React.KeyboardEventHandler<HTMLDivElement>;
}

/**
 * Пропсы модального окна
 * @property isOpen - Открыто ли модальное окно
 * @property onClose - Обработчик закрытия
 * @property title - Заголовок модального окна
 * @property size - Размер модального окна
 * @property closeOnOverlayClick - Закрывать при клике на фон
 * @property closeOnEscape - Закрывать по Escape
 * @property showCloseButton - Показывать кнопку закрытия
 */
/**
 * Пропсы кнопки для модального окна
 * Расширяет ButtonProps с обязательным onClick
 */
export interface ModalButtonProps extends Omit<ButtonProps, 'onClick'> {
  label: ReactNode;
  onClick: () => void;
  placement?: 'primary' | 'secondary';
  asyncOnClick?: () => Promise<void>;
  loadingLabel?: ReactNode;
}

/**
 * Пропсы модального окна
 * @property isOpen - Открыто ли модальное окно
 * @property onClose - Функция закрытия модального окна
 * @property title - Заголовок модального окна
 * @property description - Описание/текст модального окна
 * @property content - Кастомный контент (ReactNode)
 * @property buttons - Массив кнопок для модального окна
 * @property size - Размер модального окна
 * @property closeOnOverlayClick - Закрывать при клике на фон
 * @property closeOnEscape - Закрывать по Escape
 * @property showCloseButton - Показывать кнопку закрытия
 */
export interface ModalProps extends BaseComponentProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  content?: React.ReactNode;
  buttons?: ModalButtonProps[];
  /**
   * Контейнер, в котором происходит размещение модального окна (по умолчанию document.body)
   */
  container?: Element | null;
  /**
   * Переключение мобильной версии модального окна
   */
  mobile?: boolean;
  /**
   * Класс для подложки модального окна
   */
  overlayClassName?: string;
  /**
   * Вариант подложки модального окна
   */
  overlayVariant?: 'default' | 'blur' | 'dark' | 'frosted';
  /**
   * Inline-стили для подложки
   */
  overlayStyle?: React.CSSProperties;
  /**
   * Элемент, который должен получить фокус при открытии модального окна
   */
  initialFocusRef?: NullableRefObject;
  /**
   * Предустановленный пресет анимации
   */
  animationPreset?: 'default' | 'fade' | 'slideUp';
  animationConfig?: {
    overlay?: {
      initial?: Target;
      animate?: Target;
      exit?: Target;
    };
    modal?: {
      initial?: Target;
      animate?: Target;
      exit?: Target;
      transition?: Transition;
    };
  };
  /**
   * Иконка слева от заголовка
   */
  headerIcon?: React.ReactNode;
  /**
   * Иконка в области контента
   */
  contentIcon?: React.ReactNode;
  /**
   * Иконка в контейнере кнопок
   */
  buttonsIcon?: React.ReactNode;
  headerSlot?: React.ReactNode;
  footerSlot?: React.ReactNode;
  buttonsSlot?: React.ReactNode;
  portalTargetId?: string;
  portalZIndex?: number;
  /**
   * Статус модалки: при `danger` / `success` / `info` слева в шапке — цветная иконка с размытой подсветкой.
   * Заголовок и фон шапки остаются нейтральными. Своя иконка — `headerIcon` (приоритет над встроенной).
   */
  modalVariant?: 'default' | 'danger' | 'success' | 'info';
  initialFocusSelector?: string;
  size?: ModalSize;
  closeOnOverlayClick?: boolean; // Управляет логикой: пытаться ли закрывать при клике по оверлею
  closeOnEscape?: boolean;
  closeOnEscapeKeyDown?: boolean;
  closeOnOutsideClick?: boolean; // Глобальный флаг: разрешено ли закрывать модалку на клик вне контента
  overlayStyledCss?: string;
  showCloseButton?: boolean;
  /**
   * Размонтировать модальное окно после закрытия
   * @default true
   */
  unmountOnClose?: boolean;
  /**
   * Лениво монтировать модальное окно только после первого открытия
   * @default true
   */
  lazy?: boolean;
  children?: React.ReactNode;
}

/**
 * Сторона экрана, с которой выезжает панель `Drawer`.
 */
export type DrawerPlacement = 'left' | 'right' | 'top' | 'bottom';

/**
 * Пропсы выдвижной панели (`Drawer`).
 * @property isOpen - Открыт ли drawer
 * @property onClose - Закрытие (оверлей, Escape, кнопка)
 * @property placement - Сторона появления панели (по умолчанию `right`)
 * @property title - Заголовок в шапке
 * @property children - Контент панели
 * @property showCloseButton - Показывать кнопку закрытия (по умолчанию `true`)
 * @property width - Ширина панели при `left` / `right` (число — px, строка — CSS)
 * @property height - Высота панели при `top` / `bottom`
 * @property container - Корень портала (по умолчанию `document.body`)
 * @property portalTargetId - id элемента для портала
 * @property portalZIndex - z-index оверлея (поверх `overlayStyle`)
 * @property overlayClassName - Класс оверлея
 * @property overlayVariant - Визуал подложки как у `Modal`
 * @property overlayStyle - Inline-стили оверлея
 * @property closeOnOverlayClick - Закрытие по клику на подложку
 * @property closeOnEscape - Блок обработки Escape (см. `useModalEscape`)
 * @property closeOnEscapeKeyDown - Закрытие по Escape
 * @property closeOnOutsideClick - Учитывается вместе с `closeOnOverlayClick` при клике по оверлею
 * @property initialFocusRef - Куда ставить фокус при открытии
 * @property initialFocusSelector - Селектор элемента для начального фокуса
 * @property headerSlot - Кастомная шапка вместо `title` + крестик
 * @property unmountOnClose - Размонтировать панель после закрытия (по умолчанию `true`)
 * @property lazy - Лениво монтировать панель только после первого открытия (по умолчанию `true`)
 * @property className - Класс на панели (`aside`)
 */
export interface DrawerProps extends BaseComponentProps {
  isOpen: boolean;
  onClose: () => void;
  placement?: DrawerPlacement;
  title?: string;
  showCloseButton?: boolean;
  width?: string | number;
  height?: string | number;
  container?: Element | null;
  portalTargetId?: string;
  portalZIndex?: number;
  overlayClassName?: string;
  overlayVariant?: 'default' | 'blur' | 'dark' | 'frosted';
  overlayStyle?: React.CSSProperties;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  closeOnEscapeKeyDown?: boolean;
  closeOnOutsideClick?: boolean;
  initialFocusRef?: NullableRefObject;
  initialFocusSelector?: string;
  headerSlot?: React.ReactNode;
  /**
   * Размонтировать панель после закрытия
   * @default true
   */
  unmountOnClose?: boolean;
  /**
   * Лениво монтировать панель только после первого открытия
   * @default true
   */
  lazy?: boolean;
}

/**
 * Сторона появления панели `Sheet` (совпадает с `DrawerPlacement`).
 */
export type SheetPlacement = DrawerPlacement;

/**
 * Пропсы панели `Sheet` (лист с края экрана, чаще снизу): те же поля, что у `Drawer` (`isOpen`, `onClose`, `placement`, `width`, `height`, оверлей, фокус, `unmountOnClose`, `lazy`).
 * В компоненте по умолчанию `placement="bottom"` и иная дефолтная высота для вертикальных сторон.
 */
export type SheetProps = DrawerProps;

/**
 * Пропсы всплывающей подсказки
 * @property content - Содержимое подсказки
 * @property position - Позиция подсказки
 * @property size - Размер подсказки
 * @property delay - Задержка перед показом
 * @property disabled - Отключить подсказку
 */
export interface TooltipProps extends BaseComponentProps {
  /** Содержимое подсказки: текст или произвольный `ReactNode` */
  content: React.ReactNode;
  /** Предпочтительное направление; у границы вьюпорта меняется на противоположное */
  position?: TooltipPosition;
  /** Размер подсказки из общей шкалы `Size` */
  size?: Size;
  /** Задержка показа от наведения или фокуса, мс */
  delay?: number;
  /** Отключить подсказку и снять триггер с табуляции */
  disabled?: boolean;
}

/**
 * Значение элемента меню dropdown
 * Используется для передачи полезных данных в onSelect
 */
export type DropdownMenuItemValue = string | number | undefined;

/**
 * Пропсы по умолчанию для кнопки-триггера
 * Позволяют переиспользовать дизайн системную кнопку
 */
export type DropdownButtonProps = Partial<ButtonProps>;

export type DropdownAlignSelf =
  | 'auto'
  | 'center'
  | 'stretch'
  | 'flex-end'
  | 'flex-start'
  | 'baseline';

export type DropdownPositioningMode = 'default' | 'autoFlip' | 'autoFit';

/** Вариант панели `Popover` (те же токены фона и обводки, что у `Dropdown`) */
export type PopoverVariant = 'default' | 'elevated' | 'outlined';

/**
 * Плавающая панель произвольного содержимого у триггера.
 * Радиусы, отступы, тень, типографика и z-index берутся из `theme.dropdowns` (как у выпадающего меню).
 */
export interface PopoverProps extends BaseComponentProps {
  /** Область открытия: клик по обёртке переключает панель (дочерние элементы получают событие как обычно) */
  trigger: ReactNode;
  /** Содержимое панели (рендер в портале при открытии) */
  children: ReactNode;
  /** Контролируемое открытие */
  open?: boolean;
  /** Начальное состояние в неконтролируемом режиме */
  defaultOpen?: boolean;
  /** Изменение открытия */
  onOpenChange?: (open: boolean) => void;
  /** Размер: `theme.dropdowns.sizes[size]` — padding, `borderRadius`, шрифт, min/max ширина */
  size?: Size;
  /** Вариант: `theme.dropdowns.variants` */
  variant?: PopoverVariant;
  /** Подгонка к краям вьюпорта и вертикальный flip (как у `Dropdown`) */
  positioningMode?: DropdownPositioningMode;
  /** Корень `createPortal` (по умолчанию `document.body`) */
  portalContainer?: HTMLElement | null;
  /** Отступ панели от триггера, px */
  offset?: number;
  /** Закрытие по клавише Escape (по умолчанию `true`) */
  closeOnEscape?: boolean;
  /** Не открывать панель */
  disabled?: boolean;
  /** `className` корневой обёртки (триггер) */
  className?: string;
  /** `className` плавающей панели */
  contentClassName?: string;
  /** Клик вне триггера и панели (вызывается при закрытии снаружи) */
  onClickOutside?: (event: Event) => void;
  /** Для `inline`: позиционирование относительно этого элемента */
  boundaryElement?: HTMLElement | null;
  /** `position: absolute` внутри `boundaryElement` вместо `fixed` в портале */
  inline?: boolean;
  /** Ширина панели (перекрывает min/max из темы) */
  contentWidth?: string | number;
  /** Максимальная высота содержимого с вертикальным скроллом */
  contentMaxHeight?: string | number;
  /** Подпись панели для доступности (`aria-label` у контейнера панели) */
  contentAriaLabel?: string;
  /** Идентификатор корневой обёртки (триггер) */
  id?: string;
  /** Атрибут `data-testid` корневой обёртки */
  dataTestId?: string;
  /**
   * Якорь панели: **below** — под триггером (по умолчанию); **rightStart** — справа, выравнивание по верху (подменю у компактного **NavigationMenu**).
   */
  preferredPlacement?: 'below' | 'rightStart';
  /**
   * Если **false**, клик по обёртке триггера не переключает панель (открытие только через **open** / hover с `triggerWrapperProps`).
   */
  triggerWrapClickToggle?: boolean;
  /** Атрибуты корневого `div` вокруг **trigger** (например `onMouseEnter` / `onMouseLeave` для flyout) */
  triggerWrapperProps?: React.HTMLAttributes<HTMLDivElement>;
}

export type DropdownCssMixin = string | number | false | DropdownCssMixin[] | undefined;

export type HintCssMixin = string | number | false | HintCssMixin[] | undefined;
/**
 * Пропсы выпадающего меню
 * @property trigger - Кастомный элемент-триггер. Если не задан, используется внутренняя кнопка
 * @property buttonProps - Пропсы, которые будут переданы кнопке по умолчанию
 * @property items - Массив пунктов меню (`DropdownMenuItemProps`) и/или групп (`DropdownMenuGroup`), который автоматически мапится в `DropdownMenu`
 * @property loading - Состояние загрузки. Показывает спиннер вместо содержимого
 * @property skeleton - Состояние скелетона. Применяется только к кнопке-триггеру, не влияет на меню
 * @property defaultOpen - Открывать меню по умолчанию при монтировании компонента
 * @property value - Значение выбранного элемента. В режиме single selection - одно значение, в режиме multiSelection - массив значений. Сравнивается с `value` каждого элемента меню для определения выбранного состояния
 * @property isMenuOpen - Управляет открытием меню извне (контролируемый компонент). Если задан, имеет приоритет над внутренним состоянием
 * @property onMenuOpenChange - Колбэк, вызываемый при изменении состояния открытия/закрытия меню. Получает boolean значение (true - открыто, false - закрыто)
 * @property disabled - Отключение компонента. Блокирует открытие меню и взаимодействие с компонентом
 * @property targetElement - Элемент, относительно которого позиционируется выпадающее меню. Если не задан, используется trigger элемент
 * @property size - Размер dropdown (`Size.SM` | `Size.MD` | `Size.LG`)
 * @property variant - Вариант dropdown (`default` | `elevated` | `outlined`)
 * @property multiSelection - Режим множественного выбора: несколько значений, меню не закрывается при выборе; чекбоксы у пунктов по умолчанию (`showCheckbox` не `false`)
 * @property showCheckbox - При `multiSelection`: показывать чекбокс в пункте (по умолчанию `true`; `false` — без чекбоксов)
 * @property disableSelectedOptionHighlight - Отключает подсветку выбранной опции. Полезно для режима множественного выбора, когда у каждой опции есть чекбокс
 * @property virtualScroll - Включение виртуального скролла для меню. Максимальная высота меню рассчитывается исходя из высоты 1 пункта. Если `itemHeight` = "auto", то в расчет идет высота согласно dimension из темы
 * @property disableAutoFocus - Отключает автоматическую установку фокуса на стандартный триггер при монтировании компонента
 * @property onSelect - Колбэк, вызываемый при выборе пункта меню
 * @property onActivateItem - Обработчик активации (hover) элемента меню. Получает значение элемента (`value`)
 * @property renderTopPanel - Функция для рендеринга панели сверху над выпадающим списком. Получает пропсы dropdown
 * @property renderBottomPanel - Функция для рендеринга панели снизу под выпадающим списком. Получает пропсы dropdown
 * @property onClickOutside - Обработчик клика вне компонента и его детей. Вызывается при клике вне триггера и меню
 * @property alignSelf - Управляет выравниванием контейнера dropdown в пределах flex-родителя (CSS `align-self`)
 * @property menuWidth - Ширина меню. Может быть строкой (например, "200px", "50%") или числом (в пикселях)
 * @property menuMaxHeight - Максимальная высота меню. Может быть строкой (например, "320px") или числом (в пикселях). При превышении включается вертикальный скролл
 * @property dropContainerStyle - Дополнительные стили для контейнера выпадающего меню (`DropdownContent`). Полезно для точечной кастомизации размеров, теней, отступов и т.д.
 * @property dropContainerCssMixin - Позволяет добавить mixin, созданный через `styled-components/css`, для глубокой кастомизации контейнера меню
 * @property searchable - Включает встроенный поиск по пунктам меню (работает только для `items`)
 * @property searchPlaceholder - Placeholder для поля поиска
 * @property searchValue - Контролируемое значение поля поиска
 * @property defaultSearchValue - Неконтролируемое значение поиска по умолчанию
 * @property onSearch - `(query, searchFormat?) => void` — изменение строки поиска; второй аргумент — текущий `searchFormat` из пропсов (если задан)
 * @property searchFilter - Кастомная функция фильтрации элементов меню
 * @property searchFormat - Встроенный поиск без `searchFilter`: `wholly` — вся строка; `word` — по словам запроса
 * @property enableKeyboardNavigation - Включает стрелочную навигацию, Home/End и focus trap внутри меню
 * @property loadItems - Функция ленивой загрузки пунктов меню (если `items` не переданы)
 * @property onMenuOpened - Доп. колбэк при открытии (до `onMenuOpenChange(true)`)
 * @property onMenuClosed - Доп. колбэк при закрытии
 * @property onMenuScroll - Скролл списка (метрики элемента-источника события)
 * @property onMenuLoadMore - Догрузка при приближении к низу; скролл компенсируется по дельте высоты
 * @property menuLoadMoreThresholdPx - Порог в px до низа для `onMenuLoadMore`
 * @property menuHasMore - Нет данных — не вызывать догрузку
 * @property menuIsLoadingMore - Внешний флаг загрузки порции
 * @property onLoadItemsError - Колбэк, вызываемый при ошибке загрузки пунктов меню
 * @property renderEmptyState - Кастомный рендер пустого состояния
 * @property emptyMessage - Сообщение по умолчанию для пустого состояния
 * @property renderErrorState - Кастомный рендер ошибки (получает ошибку и функцию повтора)
 * @property inline - Режим без портала: меню рендерится внутри контейнера и позиционируется через `position: absolute`
 * @property menuDensity - `compact`: уменьшенные отступы у списка и пунктов (календарь и др. плотные макеты)
 * @property children - Содержимое dropdown (обычно `DropdownMenu`)
 */
export interface DropdownVirtualScrollConfig {
  itemHeight: number | 'auto';
}

/** Метрики прокрутки контейнера меню (элемент, на котором сработал `scroll`) */
export interface DropdownMenuScrollInfo {
  scrollTop: number;
  scrollHeight: number;
  clientHeight: number;
}

/**
 * Контекст догрузки пунктов при приближении к низу списка (бесконечный скролл).
 * @property direction - Сейчас только догрузка «в конец» списка
 * @property anchorFlatIndex - Индекс якорной строки в плоском списке (обычно последняя загруженная)
 * @property anchorValue - `value` якорной опции (курсор для следующей порции на бэкенде)
 * @property anchorId - Необязательный `id` строки (`DropdownMenuItemProps.id`)
 */
export interface DropdownMenuLoadMoreContext {
  direction: 'end';
  anchorFlatIndex: number;
  anchorValue: string;
  anchorId?: string;
  scrollTop: number;
  scrollHeight: number;
  clientHeight: number;
}

/**
 * Режим встроенной фильтрации по строке поиска (если не задан кастомный `searchFilter`):
 * `wholly` — вся строка запроса как одна подстрока в `label` / `description`;
 * `word` — каждое слово запроса (разделение по пробелам) должно встречаться в объединённом тексте пункта.
 */
export type SearchFormat = 'word' | 'wholly';

/**
 * Частичные пропсы индикатора открытия меню (`Icon` в `Select` / дефолтный триггер `Dropdown` без `trigger`).
 * Без `name` подставляется `IconPlainerChevronDown`; остальное мержится поверх размера от `size` и цвета по умолчанию.
 */
export type OpenMenuIconProps = Partial<{
  name: IconName;
  size: IconSize;
  color: string;
  className: string;
}>;

/**
 * Частичные пропсы иконок сброса (`IconExClose` по умолчанию): кнопка очистки поля, «очистить всё» у мультиселекта, крест в чипе.
 * Та же форма, что у `OpenMenuIconProps` — мерж поверх вычисленного `size` и `color`.
 */
export type ClearIconProps = OpenMenuIconProps;

export interface DropdownProps extends BaseComponentProps {
  trigger?: React.ReactNode;
  buttonProps?: DropdownButtonProps;
  items?: (DropdownMenuItemProps | DropdownMenuGroup)[];
  loading?: boolean;
  skeleton?: boolean;
  defaultOpen?: boolean;
  value?: DropdownMenuItemValue | DropdownMenuItemValue[];
  isMenuOpen?: boolean;
  onMenuOpenChange?: (isOpen: boolean) => void;
  /** Вызывается сразу после открытия меню (вместе с `onMenuOpenChange(true)`) */
  onMenuOpened?: () => void;
  /** Вызывается сразу после закрытия меню */
  onMenuClosed?: () => void;
  /** Прокрутка любого вложенного прокручиваемого блока меню (capture на контейнере панели) */
  onMenuScroll?: (info: DropdownMenuScrollInfo) => void;
  /**
   * Догрузка при приближении к низу списка; родитель дописывает `items`, скролл стабилизируется по дельте высоты.
   * Задайте `menuHasMore={false}`, когда данных больше нет.
   */
  onMenuLoadMore?: (context: DropdownMenuLoadMoreContext) => void | Promise<void>;
  /** Порог в px от низа прокрутки для вызова `onMenuLoadMore` (по умолчанию 80) */
  menuLoadMoreThresholdPx?: number;
  /** Есть ли ещё порции данных (пока `false`, порог не вызывает догрузку) */
  menuHasMore?: boolean;
  /** Внешний флаг загрузки: пока `true`, повторные вызовы `onMenuLoadMore` не выполняются */
  menuIsLoadingMore?: boolean;
  disabled?: boolean;
  targetElement?: HTMLElement | null;
  size?: Size;
  variant?: 'default' | 'elevated' | 'outlined';
  multiSelection?: boolean;
  /**
   * При `multiSelection`: показывать чекбокс в пункте (по умолчанию `true`).
   * `false` — мультивыбор по клику на строку без чекбоксов.
   */
  showCheckbox?: boolean;
  disableSelectedOptionHighlight?: boolean;
  virtualScroll?: DropdownVirtualScrollConfig;
  disableAutoFocus?: boolean;
  onSelect?: (value?: DropdownMenuItemValue, event?: React.MouseEvent<HTMLElement>) => void;
  onActivateItem?: (value?: DropdownMenuItemValue) => void;
  renderTopPanel?: (props: DropdownTopPanelProps) => React.ReactNode;
  renderBottomPanel?: (props: DropdownTopPanelProps) => React.ReactNode;
  onClickOutside?: (event: Event) => void;
  /** Фокус внутри корня выпадашки (триггер или портал с меню; `currentTarget` — элемент с обработчиком) */
  onFocus?: React.FocusEventHandler<HTMLDivElement>;
  /** Потеря фокуса внутри корня / панели меню */
  onBlur?: React.FocusEventHandler<HTMLDivElement>;
  menuWidth?: string | number;
  menuMaxHeight?: string | number;
  alignSelf?: DropdownAlignSelf;
  dropContainerStyle?: React.CSSProperties;
  dropContainerCssMixin?: DropdownCssMixin;
  positioningMode?: DropdownPositioningMode;
  portalContainer?: HTMLElement | null;
  /**
   * Если `false`, клик по обёртке триггера не открывает/закрывает меню (только снаружи через `isMenuOpen` / свой UI).
   * Для комбобокса с полем ввода в триггере (`Select` `searchSelect`), чтобы не конфликтовать с кликом по `input`.
   */
  triggerWrapClickToggle?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  searchValue?: string;
  defaultSearchValue?: string;
  /** Строка поиска и активный `searchFormat` (второй аргумент, если задан проп `searchFormat`) */
  onSearch?: (query: string, searchFormat?: SearchFormat) => void;
  /** Нативное событие `change` у поля поиска в шапке панели (после обновления строки поиска внутри `Dropdown`) */
  onSearchInputChange?: React.ChangeEventHandler<HTMLInputElement>;
  searchFilter?: (query: string, item: DropdownMenuItemProps) => boolean;
  /** Встроенный поиск: `wholly` — подстрока целиком; `word` — по отдельным словам запроса */
  searchFormat?: SearchFormat;
  enableKeyboardNavigation?: boolean;
  loadItems?: () => Promise<DropdownMenuItemProps[]>;
  onLoadItemsError?: (error: unknown) => void;
  renderEmptyState?: () => React.ReactNode;
  emptyMessage?: string;
  renderErrorState?: (error?: unknown, retry?: () => void) => React.ReactNode;
  inline?: boolean;
  /** Плотность меню: `compact` — меньше padding у контейнера и строк (например, месяц/год в календаре) */
  menuDensity?: 'default' | 'compact';
  /**
   * Растянуть корень (`DropdownContainer`) и обёртку триггера на ширину родителя.
   * Нужно для полей вроде `Select` с `fullWidth`: иначе `inline-block` даёт ширину по контенту.
   */
  fullWidth?: boolean;
  /**
   * Пропсы иконки раскрытия меню у дефолтной кнопки (`trigger` не задан): мерж с `IconPlainerChevronDown` и `getChevronIconSizeForField(size)`.
   * При кастомном `trigger` не применяется.
   */
  openMenuIconProps?: OpenMenuIconProps;
  /**
   * Встроенный триггер без кастомного `trigger`: кнопка (`button`) или тег (`tag`).
   * Текст — `buttonProps.children`; при `tag` оформление — поле {@link tagTriggerProps}.
   */
  defaultTriggerKind?: DropdownDefaultTriggerKind;
  /** Пропсы тега при `defaultTriggerKind="tag"` */
  tagTriggerProps?: DropdownTagTriggerProps;
  /**
   * При `defaultTriggerKind="tag"`: подставить на триггер `label` выбранного пункта из `items` (одиночный выбор).
   */
  labelFromSelection?: boolean;
  /**
   * При `defaultTriggerKind="tag"`: показывать шеврон из {@link openMenuIconProps}, если в {@link tagTriggerProps} не задан `rightIcon`.
   */
  tagTriggerShowChevron?: boolean;
  children?: React.ReactElement<DropdownMenuProps> | React.ReactNode;
  /**
   * Дерево пунктов (`nestedItems`): каскадный мультивыбор и раскрытие веток (как у групп-чекбоксов в меню).
   * Если не задано, поведение как раньше; при наличии `nestedItems` в `items` достаточно передать `treeDefaultExpanded` / `treeExpandedKeys`.
   */
  treeExpandable?: boolean;
  /** Начальное раскрытие веток с дочерними элементами: все развёрнуты (по умолчанию), все свёрнуты или явный список ключей веток */
  treeDefaultExpanded?: 'expanded' | 'collapsed' | string[];
  /** Контролируемый набор ключей раскрытых веток */
  treeExpandedKeys?: string[];
  /** Смена набора раскрытых веток (контролируемый режим) */
  onTreeExpandedKeysChange?: (keys: string[]) => void;
  /**
   * Полный узел дерева по `value` (например, селект: полные `nestedItems` при отфильтрованном меню).
   * Нужен для чекбокса родителя и каскада; без него используются только `nestedItems` из пропсов пункта.
   */
  lookupTreeMenuItemByValue?: (itemValue: string) => DropdownMenuItemProps | null;
}

/**
 * Опции для кастомного триггера `DropMenu` (`renderContentProp`).
 * @property buttonRef - Ref на элемент триггера (для позиционирования и фокуса)
 * @property menuState - Открыто ли меню
 * @property handleKeyDown - Обработчик клавиш триггера (Enter/Space/ArrowDown)
 * @property handleClick - Переключение видимости меню
 * @property statusIcon - Иконка шеврона (состояние меню)
 * @property disabled - Доступность триггера
 */
export interface DropMenuRenderContentProps {
  buttonRef: React.Ref<HTMLElement>;
  menuState: boolean;
  handleKeyDown?: (event: React.KeyboardEvent) => void;
  handleClick?: (event: React.MouseEvent) => void;
  statusIcon?: React.ReactNode;
  disabled?: boolean;
}

/**
 * Выпадающее меню с кастомным или стандартным триггером (фасад над `Dropdown`).
 * @property renderContentProp - Рендер кастомного триггера; приоритетнее `trigger`
 * @property trigger - Кастомный триггер (как у `Dropdown`), если нет `renderContentProp`
 * @property buttonProps - Пропсы дефолтной кнопки, если нет `renderContentProp` и `trigger`
 * @property items - Пункты меню
 * @property selected - Алиас выбранного значения (если нет `value`)
 * @property value - Выбранное значение / массив
 * @property onSelectItem - Выбор пункта (канонический колбэк)
 * @property onSelect - Алиас `onSelectItem` (как у `Dropdown`)
 * @property isVisible - Controlled видимость меню
 * @property onVisibilityChange - Смена видимости
 * @property defaultOpen - Начальная открытость в uncontrolled-режиме
 */
export interface DropMenuProps extends Omit<
  DropdownProps,
  'isMenuOpen' | 'onMenuOpenChange' | 'trigger' | 'children'
> {
  /**
   * Кастомный триггер. Получает ref, состояние меню и обработчики.
   * @param options - См. {@link DropMenuRenderContentProps}
   */
  renderContentProp?: (options: DropMenuRenderContentProps) => React.ReactNode;
  /** Кастомный триггер без render-prop (как у `Dropdown`) */
  trigger?: React.ReactNode;
  /** Алиас выбранного значения; при наличии `value` игнорируется */
  selected?: DropdownMenuItemValue | DropdownMenuItemValue[];
  /**
   * Выбор пункта меню.
   * @param value - Значение пункта
   * @param event - Событие клика
   */
  onSelectItem?: (value?: DropdownMenuItemValue, event?: React.MouseEvent<HTMLElement>) => void;
  /** Controlled видимость выпадающего меню */
  isVisible?: boolean;
  /**
   * Смена видимости меню.
   * @param isVisible - Новое состояние
   */
  onVisibilityChange?: (isVisible: boolean) => void;
}

/** Пропсы верхней/нижней панели выпадающего меню (`renderTopPanel` / `renderBottomPanel`) */
export interface DropdownTopPanelProps {
  size?: Size;
  variant?: 'default' | 'elevated' | 'outlined';
  disabled?: boolean;
}

/**
 * Пропсы контейнера меню
 * @property children - Набор элементов меню (обычно `DropdownMenuItem`)
 * @property onItemSelect - Внутренний колбэк, который прокидывает `Dropdown` для закрытия меню
 * @property value - Значение выбранного элемента для сравнения с `value` элементов меню. В режиме multiSelection - массив значений
 * @property onActivateItem - Обработчик активации (hover) элемента меню. Получает значение элемента (`value`)
 * @property multiSelection - Режим множественного выбора
 * @property showCheckbox - При `multiSelection`: показывать чекбокс (по умолчанию `true`; `false` — скрыть)
 * @property disableSelectedOptionHighlight - Отключает подсветку выбранной опции
 * @property virtualScroll - Конфигурация виртуального скролла
 * @property size - Размер dropdown для вычисления высоты элемента при itemHeight="auto"
 * @property menuDensity - `compact` — плотные пункты списка (согласовано с `Dropdown.menuDensity`)
 * @property treeExpandable - Показывать шеврон и разрешать сворачивать ветки с `nestedItems` (по умолчанию `true`, если в данных есть дерево)
 * @property defaultExpandedTreeKeys - Ключи развёрнутых веток при первом показе (неконтролируемый режим; считает родитель)
 * @property treeExpandedKeys - Контролируемые ключи раскрытых веток
 * @property onTreeExpandedKeysChange - Колбэк при смене раскрытия (контролируемый режим)
 * @property lookupTreeMenuItemByValue - Поиск полного узла по `value` для каскада чекбокса при урезанном дереве в панели
 */
export interface DropdownMenuProps extends BaseComponentProps {
  children: React.ReactNode;
  onItemSelect?: (value?: DropdownMenuItemValue, event?: React.MouseEvent<HTMLElement>) => void;
  value?: DropdownMenuItemValue | DropdownMenuItemValue[];
  onActivateItem?: (value?: DropdownMenuItemValue) => void;
  multiSelection?: boolean;
  /** При `multiSelection`: показывать чекбокс в пункте (по умолчанию `true`) */
  showCheckbox?: boolean;
  disableSelectedOptionHighlight?: boolean;
  virtualScroll?: DropdownVirtualScrollConfig;
  size?: Size;
  menuDensity?: 'default' | 'compact';
  /** Разрешить сворачивание веток с `nestedItems` */
  treeExpandable?: boolean;
  /** Ключи веток, развёрнутые по умолчанию (неконтролируемое дерево) */
  defaultExpandedTreeKeys?: string[];
  treeExpandedKeys?: string[];
  onTreeExpandedKeysChange?: (keys: string[]) => void;
  /** Полный узел по `value` (см. `DropdownProps.lookupTreeMenuItemByValue`) */
  lookupTreeMenuItemByValue?: (itemValue: string) => DropdownMenuItemProps | null;
}

/**
 * Пропсы элемента меню
 * @property label - Основное содержимое пункта меню (`ReactNode`)
 * @property description - Дополнительное описание в две строки
 * @property value - Значение, которое вернётся в `onSelect`
 * @property icon - Левый слот с иконкой/аватаром
 * @property rightSlot - Правый слот (шорткат, тэг, иконка)
 * @property shortcut - Быстрый способ задать текст для правого слота
 * @property disabled - Отключает пункт меню. В режиме multiSelection также отключает чекбокс
 * @property loading - Состояние загрузки для отдельного пункта (показывает спиннер)
 * @property skeleton - Состояние скелетона для отдельного пункта (показывает скелетон-плейсхолдер)
 * @property tone - Тон оформления (`default` | `danger`)
 * @property state - Принудительное состояние (`selected`)
 * @property selected - Выбранное состояние элемента (используется в режиме multiSelection)
 * @property tooltip - Контент тултипа для конкретного пункта меню (если задан, включается автоматически)
 * @property tooltipType - Тип подсказки у пункта: `tooltip` (по умолчанию) или `hint`
 * @property tooltipPosition - Позиция тултипа пункта (`top` | `bottom` | `left` | `right`)
 * @property onSelect - Индивидуальный обработчик выбора
 * @property children - Кастомное содержимое, если нужно полностью переопределить верстку
 * @property nestedItems - Дочерние пункты дерева (мультивыбор: каскад у родителя, частичный выбор, `indeterminate` у чекбокса)
 * @property treeAncestorKey - Префикс ключа ветки для дочерних узлов (задаёт рендерер дерева)
 */
export interface DropdownMenuItemProps extends BaseComponentProps {
  label?: ReactNode;
  description?: string;
  /** Необязательный стабильный id строки (курсор API, отличный от `value`) */
  id?: string;
  value?: DropdownMenuItemValue;
  icon?: React.ReactNode;
  rightSlot?: React.ReactNode;
  shortcut?: string;
  disabled?: boolean;
  loading?: boolean;
  skeleton?: boolean;
  tone?: 'default' | 'danger';
  state?: 'selected';
  selected?: boolean;
  tooltip?: React.ReactNode;
  /** `tooltip` — компактный тултип; `hint` — карточка подсказки (`Hint`) */
  tooltipType?: 'tooltip' | 'hint';
  tooltipPosition?: TooltipPosition;
  onSelect?: (value?: DropdownMenuItemValue, event?: React.MouseEvent<HTMLDivElement>) => void;
  children?: React.ReactNode;
  showTooltip?: boolean;
  tooltipText?: string;
  /** Дочерние пункты того же формата (рекурсивное дерево для мультивыбора и раскрытия) */
  nestedItems?: DropdownMenuItemProps[];
  /** Префикс пути для построения ключа ветки (`''` или `g0` для группы) */
  treeAncestorKey?: string;
  /** Индекс среди соседей (для стабильного ключа ветки) */
  treeIndex?: number;
  /** Дополнительный клик по строке (после встроенной логики выбора); не должен подменять основной обработчик строки. */
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

export interface DropdownMenuGroup {
  title?: string;
  description?: string;
  items: DropdownMenuItemProps[];
  pinned?: 'top' | 'bottom';
}

/**
 * Пропсы вкладок
 * @property defaultActiveTab - Активная вкладка по умолчанию
 * @property onChange - Обработчик смены вкладки
 */
/**
 * Направление отображения табов
 */
export enum TabsDirection {
  HORIZONTAL = 'horizontal',
  VERTICAL = 'vertical',
}

/**
 * Позиция табов в вертикальном режиме
 */
export enum TabsVerticalPosition {
  START = 'start', // Табы слева от контента (по умолчанию)
  END = 'end', // Табы справа от контента
}

/**
 * Внешний вид табов: pill-трек или текстовые сегменты (**minimal** / **line** / **underline**) со скользящей полоской **primary**.
 */
export enum TabsVariant {
  /** Сегментированный контрол в скруглённом треке */
  PILL = 'pill',
  /**
   * Только подписи и полоска **primary** у активного пункта; без серой базовой линии и без заливки сегментов
   * (если не включён **filledSegmentTriggers**).
   */
  MINIMAL = 'minimal',
  /**
   * Как **minimal**, плюс серая базовая линия **borderSecondary** на всю ширину / высоту трека.
   */
  LINE = 'line',
  /**
   * Как **minimal**, плюс серая базовая линия только под фактическим рядом триггеров (**fit-content**).
   */
  UNDERLINE = 'underline',
}

/**
 * Ориентация текста в TabItem
 */
export enum TabItemTextOrientation {
  HORIZONTAL = 'horizontal',
  VERTICAL = 'vertical',
}

/**
 * Позиция текста в вертикальном режиме текста
 */
export enum TabItemTextPosition {
  LEFT = 'left',
  RIGHT = 'right',
}

/**
 * Описание одной вкладки для пропа **items** у **Tabs** / **TabItem.Group**: те же поля, что у **TabItem** внутри группы.
 * Поля **direction**, **variant**, **defaultActive**, **active**, **onChange** задаются на корне группы, не в элементе.
 *
 * @property value — Уникальный идентификатор вкладки
 * @property label — Подпись триггера (**ReactNode**)
 * @property children — Панель контента под вкладкой (опционально; для чистых сегментов можно не передавать)
 * @property iconStart — Иконка в начале триггера
 * @property iconEnd — Иконка в конце триггера
 * @property badge — Содержимое счётчика; рендер через **Badge** (**BadgeVariant.DEFAULT**, **Size.SM**)
 * @property textOrientation — Ориентация текста на триггере
 * @property textPosition — Позиция текста при вертикальной ориентации
 * @property disabled — Отключить переключение
 * @property loading — Индикатор загрузки на триггере
 * @property skeleton — Плейсхолдер без интерактива
 * @property triggerClassName — Класс кнопки-триггера
 * @property contentClassName — Класс панели контента
 * @property triggerProps — Доп. атрибуты кнопки-триггера
 * @property contentProps — Доп. атрибуты панели контента
 */
/** Доп. пропсы кнопки триггера вкладки (в React 19 **ref** не входит в **ButtonHTMLAttributes**) */
export type TabItemTriggerHtmlProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'value' | 'children'
> & {
  ref?: Ref<HTMLButtonElement>;
};

export interface TabsItemDefinition {
  value: string;
  label?: React.ReactNode;
  children?: React.ReactNode;
  iconStart?: React.ReactNode;
  iconEnd?: React.ReactNode;
  badge?: React.ReactNode;
  textOrientation?: TabItemTextOrientation;
  textPosition?: TabItemTextPosition;
  disabled?: boolean;
  loading?: boolean;
  skeleton?: boolean;
  triggerClassName?: string;
  contentClassName?: string;
  triggerProps?: TabItemTriggerHtmlProps;
  contentProps?: Omit<HTMLAttributes<HTMLDivElement>, 'value' | 'children'>;
}

export interface TabsProps extends BaseComponentProps {
  /** Неконтролируемый начальный id активной вкладки */
  defaultActiveTab?: string;
  /** Алиас для **defaultActiveTab** */
  defaultValue?: string;
  /** Контролируемый id активной вкладки */
  value?: string;
  onChange?: (activeTab: string) => void;
  /** Направление отображения табов */
  direction?: TabsDirection;
  /** Позиция табов в вертикальном режиме (слева или справа от контента) */
  tabsPosition?: TabsVerticalPosition;
  /**
   * Вариант оформления. Если не задан: горизонтально — **pill**, вертикально — **minimal**.
   */
  variant?: TabsVariant;
  /** Доступное имя группы (**role="group"**); для сегментов без панелей рекомендуется задать явно */
  ariaLabel?: string;
  /**
   * Атрибуты трека сегментов (внутренний **TabItemGroupList**): **className**, **style**, **data-*** и т.д.
   * К **className** добавляется **ui-tabs-list**.
   */
  segmentTrackProps?: Omit<React.HTMLAttributes<HTMLDivElement>, 'children'>;
  /**
   * Для **minimal**, **line**, **underline**: вид «классических» сегментов — заливка **primary** активного пункта,
   * фон трека **backgroundSecondary**, полоска-индикатор толще (**2px** вместо **1px**).
   */
  filledSegmentTriggers?: boolean;
  /**
   * Вкладки из данных: при непустом массиве рендерятся как **Tabs.Item** с теми же полями; **children** у корня для списка вкладок не используется.
   */
  items?: TabsItemDefinition[];
  /**
   * Прокрутка трека, если сегменты не помещаются: горизонтально — **overflow-x**, вертикально — **overflow-y**
   * (для вертикали задайте **max-height** через **segmentTrackProps.style** или ограничьте высоту родителя).
   */
  scrollable?: boolean;
  /**
   * Акцент активной вкладки / индикатора / focus-ring: пресет темы или CSS-цвет.
   * Default: `primary`.
   */
  color?: ControlColor | string;
}

/**
 * Укороченная строка для сегментов без панели (подмножество **TabsItemDefinition**).
 */
export type TabsSegmentOption = Pick<
  TabsItemDefinition,
  'value' | 'label' | 'disabled' | 'loading' | 'skeleton' | 'iconStart' | 'iconEnd' | 'badge'
>;

/**
 * Способ раскрытия компактного меню навигации до полного (подписи + ширина)
 */
export enum NavigationMenuExpandInteraction {
  /** Только проп `collapsed` / ширина снаружи, без авто-раскрытия */
  NONE = 'none',
  /** Переключение по клику по области меню (не по кнопкам/ссылкам пунктов) */
  CLICK = 'click',
  /** Раскрытие при наведении на меню, сворачивание при уходе курсора */
  HOVER = 'hover',
  /** Только кнопка в шапке (`Sidemenu`: встроенная или {@link SidemenuProps.expandToggleRender}); клик по оболочке не переключает */
  TOGGLE_BUTTON = 'toggleButton',
}

/**
 * Подсветка активного пункта бокового меню навигации (макет Figma; компонент `NavigationMenu`)
 */
export enum NavigationMenuActiveAppearance {
  /** Синяя полоса слева + акцентный цвет подписи и иконок */
  BAR = 'bar',
  /** Полоса + мягкий голубой фон */
  HIGHLIGHTED = 'highlighted',
  /** Сплошная заливка primary, белый текст */
  SOLID = 'solid',
}

/**
 * Визуальный статус пункта навигации (оттенок строки, без смены логики active)
 */
export enum NavigationMenuItemStatus {
  SUCCESS = 'success',
  WARNING = 'warning',
  DANGER = 'danger',
  INFO = 'info',
}

/**
 * Пропсы контейнера вертикального меню навигации (`NavigationMenu`)
 * @property collapsed — компактный режим: только иконки, бейдж на иконке (игнорируется при expandInteraction ≠ none — см. ниже)
 * @property activeId — id выбранного пункта (контролируемый режим)
 * @property defaultActiveId — начальный выбранный пункт
 * @property onActiveChange — смена выбранного id
 * @property activeAppearance — стиль подсветки активного пункта
 * @property aria-label — доступное имя для элемента навигации
 * @property expandInteraction — none | click | hover: раскрытие компактного меню (подписи + ширина)
 * @property expanded — контролируемое «раскрыто до полного» (при expandInteraction ≠ none)
 * @property defaultExpanded — начальное раскрытие в неконтролируемом режиме
 * @property onExpand — после перехода в развёрнутое состояние
 * @property onCollapse — после перехода обратно в компактное
 * @property onExpandedChange — для контролируемого режима: запрос смены expanded
 * @property expandCompactWidth — ширина в компактном виде (число px или css, по умолчанию 72)
 * @property expandFullWidth — ширина в развёрнутом виде (по умолчанию 100%)
 */
export interface NavigationMenuProps extends BaseComponentProps {
  collapsed?: boolean;
  activeId?: string | null;
  defaultActiveId?: string | null;
  onActiveChange?: (id: string) => void;
  activeAppearance?: NavigationMenuActiveAppearance;
  'aria-label'?: string;
  expandInteraction?: NavigationMenuExpandInteraction;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpand?: () => void;
  onCollapse?: () => void;
  onExpandedChange?: (expanded: boolean) => void;
  expandCompactWidth?: number | string;
  expandFullWidth?: number | string;
  /**
   * При **collapsed** вложенные пункты (**items**) показать во всплывающей панели при наведении на ветку (справа от колонки).
   * Если **false** — вложенность в узкой колонке не отображается (прежнее поведение).
   * @default true
   */
  collapsedNestedFlyout?: boolean;
  /**
   * Авто-раскрытие **аккордеона** ветки в колонке, если **activeId** — потомок этой ветки.
   * На flyout в compact (**collapsed** + **collapsedNestedFlyout**) не влияет: панель открывается только hover/кликом / **defaultNestedExpanded**.
   * @default при `undefined` — `true` только когда меню не collapsed
   */
  autoExpandNestedOnActive?: boolean;
}

/**
 * Пропсы пункта меню навигации (`NavigationMenuItem`)
 * @property id — уникальный ключ внутри навигации (связь с activeId)
 * @property label — основной текст (в collapsed скрывается визуально)
 * @property icon — префикс-иконка слева
 * @property badge — содержимое счётчика; рендерится через компонент **Badge** (в expanded — справа, в collapsed — у иконки)
 * @property suffix — суффикс (например шеврон подменю)
 * @property disabled — отключённое состояние
 * @property href — если задан, рендерится ссылка вместо кнопки
 * @property title — подсказка; в collapsed по умолчанию не задаётся из label (передайте строку)
 * @property onClick — дополнительный обработчик клика
 * @property status — цветовой акцент строки (успех / предупреждение / ошибка / информация)
 * @property loading — индикатор загрузки; клик не меняет active
 * @property skeleton — плейсхолдер-скелетон вместо содержимого; строка не интерактивна
 * @property isVisible — показ строки с анимацией; при false строка сворачивается и скрывается
 * @property items — вложенные пункты (рекурсивно); при наличии строка становится веткой (раскрытие по клику)
 * @property defaultNestedExpanded — см. поле в интерфейсе (ветка в колонке или flyout в compact)
 * @property hint — всплывающий {@link Hint} вокруг кнопки/ссылки; если переданы и hint и tooltip, используется hint
 * @property tooltip — {@link Tooltip} вокруг кнопки/ссылки; игнорируется при наличии hint
 * @property popover — {@link Popover} снаружи: `children` — панель, `trigger` задаётся кнопкой/ссылкой; на **листе** по умолчанию клик не меняет **activeId** (см. **popoverActivateNavigation**)
 * @property popoverActivateNavigation — если **true**, при наличии **popover** клик по листу также выбирает пункт (**activeId**); по умолчанию при заданном **popover** — только открытие панели
 */
export interface NavigationMenuItemProps {
  id: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  suffix?: React.ReactNode;
  disabled?: boolean;
  href?: string;
  className?: string;
  title?: string;
  children?: React.ReactNode;
  onClick?: (event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  status?: NavigationMenuItemStatus;
  loading?: boolean;
  skeleton?: boolean;
  isVisible?: boolean;
  /** Вложенные уровни; id по всему дереву должны быть уникальны */
  items?: NavigationMenuItemProps[];
  /**
   * Начально раскрыта ли ветка явно.
   * В колонке — подсписок открыт; в compact + **collapsedNestedFlyout** — flyout открыт при монтировании.
   * Без этого флага flyout **не** открывается из‑за **activeId** (только hover/клик).
   */
  defaultNestedExpanded?: boolean;
  /** Конфиг Hint без children — триггер задаётся строкой пункта */
  hint?: Omit<HintProps, 'children'>;
  /** Конфиг Tooltip без children */
  tooltip?: Omit<TooltipProps, 'children'>;
  /** Конфиг Popover без trigger: `children` — содержимое панели */
  popover?: Omit<PopoverProps, 'trigger'>;
  /**
   * Только для **листа** с **popover**: при `true` клик по строке ещё и выставляет **activeId**; при `false` или без явного значения при наличии **popover** выбор пункта не выполняется (удобно, когда панель заменяет переход).
   */
  popoverActivateNavigation?: boolean;
  /**
   * Mount/unmount анимация строки (AnimatePresence в {@link Sidemenu} при **dynamicHeight**).
   * Для вложенных веток не применяется.
   */
  presenceMotion?: boolean;
  /** Последний пункт списка — без нижнего gap при presenceMotion */
  presenceMotionIsLastItem?: boolean;
  /** Кратковременная подсветка-пульс (например, только что добавленный пункт) */
  highlightPulse?: boolean;
}

/**
 * Поверхность списка действий: содержимое выпадающей панели по паттерну WAI-ARIA Menu.
 * Позиционирование относительно якоря (портал, Popper) задаётся снаружи; компонент отвечает за список и клавиатурную навигацию по пунктам.
 * @property aria-label — подпись для `role="menu"`
 * @property id — id корневого списка
 * @property maxHeight — ограничение высоты с прокруткой
 * @property dense — уменьшенные вертикальные отступы у пунктов
 * @property autoFocusFirstItem — при монтировании перевести фокус на первый доступный пункт (удобно после открытия панели)
 */
export interface MenuProps extends BaseComponentProps {
  'aria-label'?: string;
  id?: string;
  maxHeight?: string | number;
  dense?: boolean;
  autoFocusFirstItem?: boolean;
}

/**
 * Пункт выпадающего меню (`MenuItem`): интерактивная строка с `role="menuitem"`.
 * @property children — содержимое строки (текст, иконка и т.д.)
 * @property disabled — отключённое состояние и исключение из стрелок на клавиатуре
 * @property selected — визуальное выделение текущего выбора
 * @property destructive — стиль для опасного действия
 * @property onClick — клик по пункту
 * @property className — класс на кнопке
 */
export interface MenuItemProps {
  children: React.ReactNode;
  disabled?: boolean;
  selected?: boolean;
  destructive?: boolean;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
}

/**
 * Ориентация плавающей панели: горизонтальная (ряд) или вертикальная (колонка).
 */
export enum FloatingMenuOrientation {
  HORIZONTAL = 'horizontal',
  VERTICAL = 'vertical',
}

/**
 * Закрепление плавающей панели у края экрана (ось-выравнивание).
 */
export enum FloatingMenuPlacement {
  LEFT_TOP = 'left-top',
  LEFT_CENTER = 'left-center',
  LEFT_BOTTOM = 'left-bottom',
  RIGHT_TOP = 'right-top',
  RIGHT_CENTER = 'right-center',
  RIGHT_BOTTOM = 'right-bottom',
  TOP_LEFT = 'top-left',
  TOP_CENTER = 'top-center',
  TOP_RIGHT = 'top-right',
  BOTTOM_LEFT = 'bottom-left',
  BOTTOM_CENTER = 'bottom-center',
  BOTTOM_RIGHT = 'bottom-right',
}

/**
 * Внешний вид группы кнопок внутри панели (макет Figma: вторая группа — светлый «инсет»).
 */
export enum FloatingMenuGroupVariant {
  /** Обычные кнопки на белом фоне панели */
  DEFAULT = 'default',
  /** Вложенный серый блок со скруглением */
  INSET = 'inset',
}

/**
 * Как открывается всплывающее меню у пункта.
 */
export enum FloatingMenuDropdownTrigger {
  CLICK = 'click',
  HOVER = 'hover',
}

/**
 * С чего начинается перетаскивание панели.
 */
export enum FloatingMenuDragSource {
  /** За всю панель (кроме интерактивных дочерних кнопок) */
  BAR = 'bar',
  /** Только за область `FloatingMenu.DragHandle` */
  HANDLE = 'handle',
}

/**
 * Пропсы корневой плавающей панели (toolbar).
 * @property placement — фиксация у края экрана; не используется при `draggable=true` (позиция задаётся смещением)
 * @property draggable — свободное перемещение по экрану
 * @property dragSource — перетаскивание за всю панель или только за `DragHandle`
 * @property defaultOffset — начальные координаты `left/top` в px при `draggable` (если не заданы — центр по нижнему краю)
 * @property zIndex — слой отображения
 * @property dynamicSize — динамический размер панели и sync-анимация появления/удаления пунктов в группах
 * @property dynamicSizeInsetPx — отступ для max-width / max-height при dynamicSize (px)
 * @property orientation — горизонтальная или вертикальная раскладка
 * @property aria-label — подпись для `role="toolbar"`
 */
export interface FloatingMenuProps extends BaseComponentProps {
  placement?: FloatingMenuPlacement;
  draggable?: boolean;
  dragSource?: FloatingMenuDragSource;
  defaultOffset?: { x: number; y: number };
  zIndex?: number;
  orientation?: FloatingMenuOrientation;
  dynamicSize?: boolean;
  dynamicSizeInsetPx?: number;
  'aria-label': string;
}

/**
 * Пропсы группы действий (между группами — `FloatingMenu.Divider`).
 * @property variant — default или inset (серый фон)
 */
export interface FloatingMenuGroupProps extends BaseComponentProps {
  variant?: FloatingMenuGroupVariant;
}

/**
 * Пропсы кнопки пункта панели.
 * @property icon — содержимое кнопки (иконка)
 * @property active — выбранный инструмент (яркая подложка `theme.colors.info` в default-группе; в inset — цвет иконки info)
 * @property disabled — отключить взаимодействие
 * @property hasDropdown — показать шеврон (рядом с иконкой)
 * @property dropdownTrigger — открытие меню по клику или по наведению
 * @property dropdownContent — вложенное меню (обычно `<Menu>…</Menu>`)
 * @property tooltip — текст или узел для `Tooltip`
 * @property tooltipPosition — положение подсказки
 * @property highlightPulse — кратковременная подсветка-пульс (например, после добавления)
 * @property onClick — клик по кнопке
 */
export interface FloatingMenuGroupItemProps extends BaseComponentProps {
  icon: React.ReactNode;
  active?: boolean;
  disabled?: boolean;
  hasDropdown?: boolean;
  dropdownTrigger?: FloatingMenuDropdownTrigger;
  dropdownContent?: React.ReactNode;
  tooltip?: React.ReactNode;
  tooltipPosition?: TooltipPosition;
  highlightPulse?: boolean;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  'aria-label': string;
}

/**
 * Пропсы маркера зоны перетаскивания (при `dragSource={HANDLE}`).
 */
export interface FloatingMenuDragHandleProps extends BaseComponentProps {
  children?: React.ReactNode;
}

/**
 * Пропсы вертикального разделителя между группами.
 */
/** Разделитель групп: только базовые пропсы (`className`, `style` и т.д.) */
export type FloatingMenuDividerProps = BaseComponentProps;

/**
 * Размер панели действий: высота кнопок и overflow-меню (XL — 56px, L — 48px, M — 40px, S — 32px).
 */
export enum ActionBarSize {
  XL = 'XL',
  LG = 'LG',
  MD = 'MD',
  SM = 'SM',
}

/**
 * Элемент конфигурации ActionBar.
 * @property itemId — уникальный идентификатор действия
 * @property withDivider — разделитель после кнопки (логическая группа)
 * @property highlightPulse — кратковременная подсветка-пульс (например, после добавления)
 */
export interface ActionBarItemDefinition {
  itemId: string;
  withDivider?: boolean;
  highlightPulse?: boolean;
}

/**
 * Опции рендера пункта overflow-меню ActionBar.
 * @property closeMenu — закрыть выпадающее меню (после выбора действия)
 */
export interface ActionBarDropMenuRenderOptions {
  closeMenu?: () => void;
}

/**
 * Ориентация панели ActionBar.
 */
export enum ActionBarOrientation {
  HORIZONTAL = 'horizontal',
  VERTICAL = 'vertical',
}

/**
 * Панель действий: горизонтальный или вертикальный ряд иконок с группировкой и overflow-меню.
 * @property size — размер кнопок (по умолчанию XL)
 * @property orientation — горизонтальная или вертикальная раскладка (по умолчанию horizontal)
 * @property dynamicSize — динамический размер панели с layout-анимацией и AnimatePresence пунктов
 * @property dynamicSizeInsetPx — отступ для max-width / max-height (px)
 * @property items — порядок действий и разделителей
 * @property renderActionBarItem — рендер видимой кнопки по `itemId`
 * @property renderDropMenuItem — рендер строки overflow-меню по `itemId`
 * @property itemIsDisabled — проверка disabled для overflow-пунктов
 * @property overflowMenuAriaLabel — подпись кнопки «ещё» и меню (по умолчанию «Дополнительные действия»)
 * @property aria-label — подпись для `role="toolbar"`
 * @property dynamicHeight — legacy: `orientation=vertical` + `dynamicSize=true`
 * @property dynamicHeightInsetPx — legacy: алиас для `dynamicSizeInsetPx`
 */
export interface ActionBarProps
  extends
    Omit<BaseComponentProps, 'children'>,
    Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  size?: ActionBarSize;
  orientation?: ActionBarOrientation;
  dynamicSize?: boolean;
  dynamicSizeInsetPx?: number;
  items: ActionBarItemDefinition[];
  renderActionBarItem: (itemId: string) => React.ReactNode;
  renderDropMenuItem: (itemId: string, options?: ActionBarDropMenuRenderOptions) => React.ReactNode;
  itemIsDisabled?: (itemId: string) => boolean;
  overflowMenuAriaLabel?: string;
  'aria-label': string;
  /** @deprecated Используйте `orientation={ActionBarOrientation.VERTICAL}` и `dynamicSize` */
  dynamicHeight?: boolean;
  /** @deprecated Используйте `dynamicSizeInsetPx` */
  dynamicHeightInsetPx?: number;
}

/**
 * Кнопка действия на панели (обёртка над IconButton с размером из ActionBar).
 * @property barSize — размер панели (влияет на габариты кнопки)
 * @property highlightPulse — кратковременная подсветка-пульс слота
 */
export interface ActionBarItemProps extends IconButtonProps {
  barSize?: ActionBarSize;
  highlightPulse?: boolean;
}

/**
 * Вертикальный разделитель между группами действий.
 * @property barSize — высота линии разделителя
 */
export interface ActionBarDividerProps extends BaseComponentProps {
  barSize?: ActionBarSize;
}

/**
 * Содержимое строки overflow-меню (иконка + подпись).
 * @property barSize — размер иконки в пункте меню
 */
export interface ActionBarDropMenuItemProps extends BaseComponentProps {
  barSize?: ActionBarSize;
  children?: React.ReactNode;
}

/** Анимация смены слайдов карусели */
export enum CarouselAnimation {
  /** Горизонтальный сдвиг ленты */
  SLIDE = 'slide',
  /** Плавное затухание */
  FADE = 'fade',
  /** Масштаб с затуханием */
  SCALE = 'scale',
  /** 3D coverflow — перспектива и поворот боковых слайдов */
  COVERFLOW = 'coverflow',
  /** 3D flip — переворот карточек при смене слайда */
  FLIP = 'flip',
  /** Stack — активный слайд уезжает в сторону и уходит под следующий */
  STACK = 'stack',
  /** Горизонтальный slide с parallax-слоями (эквивалент slide + parallax) */
  PARALLAX = 'parallax',
}

/** Способ навигации по слайдам */
export enum CarouselNavigation {
  /** Только стрелки «назад / вперёд» */
  ARROWS = 'arrows',
  /** Только точки-индикаторы */
  DOTS = 'dots',
  /** Стрелки и точки */
  BOTH = 'both',
  /** Без видимых контролов (свайп / автопрокрутка / программно) */
  NONE = 'none',
  /** Только полоса миниатюр под основной областью */
  THUMBNAILS = 'thumbnails',
}

/** Расположение точек-индикаторов относительно области слайдов */
export enum CarouselDotsPosition {
  /** Поверх нижней части слайдов */
  INNER = 'inner',
  /** Под областью слайдов */
  OUTER = 'outer',
}

/** Ориентация карусели */
export enum CarouselOrientation {
  /** Горизонтальная прокрутка (по умолчанию) */
  HORIZONTAL = 'horizontal',
  /** Вертикальная прокрутка */
  VERTICAL = 'vertical',
}

/** Расположение полоски прогресса слайдов */
export enum CarouselProgressBarPosition {
  /** Поверх верхней части области слайдов */
  INNER = 'inner',
  /** Под основной областью слайдов */
  OUTER = 'outer',
}

/** Метаданные одного слайда карусели */
export type CarouselSlideInfo = {
  /** Индекс слайда с 0 */
  slideIndex: number;
  /** Пользовательский идентификатор слайда (`Carousel.Slide slideId`) */
  slideId?: string;
  /** Пользовательская подпись слайда */
  slideLabel?: string;
  /** URL основного изображения */
  imageSrc?: string;
  /** alt изображения */
  imageAlt?: string;
  /** Текст подписи из Carousel.Caption */
  caption?: string;
  /** URL миниатюры для полосы навигации */
  thumbnailSrc?: string;
};

/** Событие смены активного слайда */
export type CarouselSlideChangeEvent = {
  /** Индекс активного слайда (с 0) */
  activeIndex: number;
  /** Данные активного слайда */
  current: CarouselSlideInfo;
  /** Слайд перед текущим в порядке карусели; null на первом слайде без loop */
  previous: CarouselSlideInfo | null;
  /** Слайд после текущего; null на последнем слайде без loop */
  next: CarouselSlideInfo | null;
};

/** Событие клика по слайду */
export type CarouselSlideClickEvent = {
  /** Данные слайда, по которому кликнули */
  slide: CarouselSlideInfo;
  /** Нативное событие мыши */
  nativeEvent: React.MouseEvent<HTMLElement>;
};

/**
 * Карусель изображений и произвольного контента в слайдах.
 * @property activeIndex — активный слайд (контролируемый режим, с 0)
 * @property defaultActiveIndex — начальный слайд (неконтролируемый режим)
 * @property onActiveIndexChange — колбэк смены слайда (только индекс)
 * @property onSlideChange — колбэк смены слайда с данными current / previous / next
 * @property onSlideClick — колбэк клика по слайду
 * @property onThumbnailClick — колбэк клика по миниатюре (превью) слайда
 * @property onTitleClick — колбэк клика по заголовку (`Carousel.Caption`) слайда
 * @property random — случайный порядок отображения слайдов при монтировании
 * @property loop — зацикливание (после последнего — первый)
 * @property animation — тип анимации смены слайдов
 * @property animationDuration — длительность анимации в мс
 * @property navigation — набор контролов навигации
 * @property dotsPosition — inner / outer для точек
 * @property thumbnails — полоса миниатюр под основной областью (можно вместе со стрелками / точками)
 * @property thumbnailHeight — высота миниатюры в px (по умолчанию 72)
 * @property showCaption — показывать подписи `Carousel.Caption` (по умолчанию true)
 * @property fullscreen — включить полноэкранный просмотр слайда
 * @property fullscreenOpenAriaLabel — подпись кнопки открытия полноэкранного режима
 * @property fullscreenCloseAriaLabel — подпись кнопки закрытия полноэкранного режима
 * @property onFullscreenChange — колбэк смены состояния полноэкранного режима
 * @property autoplay — автоматическая смена слайдов
 * @property autoplayInterval — интервал автопрокрутки в мс
 * @property pauseOnHover — пауза автопрокрутки при наведении
 * @property pauseOnFocus — пауза при фокусе внутри карусели
 * @property swipeEnabled — свайп на touch / pointer
 * @property aspectRatio — соотношение сторон области слайдов (например `16 / 9`)
 * @property height — фиксированная высота области (альтернатива aspectRatio)
 * @property size — размер контролов и скругления
 * @property aria-label — обязательная подпись region
 */
export interface CarouselProps extends BaseComponentProps {
  activeIndex?: number;
  defaultActiveIndex?: number;
  onActiveIndexChange?: (activeIndex: number) => void;
  /** Колбэк смены активного слайда с id, индексом и соседними слайдами */
  onSlideChange?: (event: CarouselSlideChangeEvent) => void;
  /** Колбэк клика по области слайда */
  onSlideClick?: (event: CarouselSlideClickEvent) => void;
  /** Колбэк клика по миниатюре (превью) слайда */
  onThumbnailClick?: (event: CarouselSlideClickEvent) => void;
  /** Колбэк клика по заголовку слайда (`Carousel.Caption`) */
  onTitleClick?: (event: CarouselSlideClickEvent) => void;
  /** Случайный порядок отображения слайдов (перемешивание при монтировании и смене набора) */
  random?: boolean;
  loop?: boolean;
  animation?: CarouselAnimation;
  animationDuration?: number;
  navigation?: CarouselNavigation;
  dotsPosition?: CarouselDotsPosition;
  /** Полоса миниатюр под основной областью */
  thumbnails?: boolean;
  /** Высота миниатюры в px */
  thumbnailHeight?: number;
  /** Показывать подписи слайдов (`Carousel.Caption`) */
  showCaption?: boolean;
  /** Включить полноэкранный просмотр активного слайда */
  fullscreen?: boolean;
  /** Подпись кнопки открытия полноэкранного режима */
  fullscreenOpenAriaLabel?: string;
  /** Подпись кнопки закрытия полноэкранного режима */
  fullscreenCloseAriaLabel?: string;
  /** Колбэк смены состояния полноэкранного режима */
  onFullscreenChange?: (isFullscreenOpen: boolean) => void;
  /** Управляемый slideId активного слайда */
  activeSlideId?: string;
  /** slideId активного слайда по умолчанию (uncontrolled) */
  defaultSlideId?: string;
  /** Колбэк смены activeSlideId */
  onActiveSlideIdChange?: (activeSlideId: string | undefined) => void;
  /** Радиус видимых слайдов вокруг активного (lazy render); undefined — все слайды */
  visibleSlidesRange?: number;
  /** Предзагружать изображения соседних слайдов */
  preloadAdjacentSlides?: boolean;
  /** Seed для детерминированного shuffle при random=true */
  randomSeed?: number;
  /** Включить навигацию с клавиатуры на основной карусели */
  keyboardEnabled?: boolean;
  /** aria-label кнопки «предыдущий слайд» */
  previousSlideAriaLabel?: string;
  /** aria-label кнопки «следующий слайд» */
  nextSlideAriaLabel?: string;
  /** aria-label списка точек */
  dotsListAriaLabel?: string;
  /** aria-label кнопки точки */
  slideDotAriaLabel?: (slideIndex: number, slideCount: number) => string;
  /** aria-label кнопки паузы автопрокрутки */
  autoplayPauseAriaLabel?: string;
  /** aria-label кнопки запуска автопрокрутки */
  autoplayPlayAriaLabel?: string;
  /** aria-label полноэкранного оверлея */
  fullscreenOverlayAriaLabel?: string;
  /** Текст счётчика слайдов в fullscreen */
  fullscreenCounterAriaLabel?: (activeIndex: number, slideCount: number) => string;
  /** Ориентация карусели: горизонтальная или вертикальная */
  orientation?: CarouselOrientation;
  /** Показывать сегментированную полоску прогресса слайдов */
  showProgressBar?: boolean;
  /** Расположение полоски прогресса */
  progressBarPosition?: CarouselProgressBarPosition;
  /** aria-label полоски прогресса для screen readers */
  progressBarAriaLabel?: string;
  /** Линейный прогресс до следующего слайда при autoplay */
  showAutoplayProgress?: boolean;
  /** Показывать обратный отсчёт в секундах рядом с прогрессом autoplay */
  showAutoplayCountdown?: boolean;
  /** aria-label линейного прогресса autoplay */
  autoplayProgressAriaLabel?: string;
  /** Включить parallax-эффект слоёв слайда (фон медленнее, оверлеи быстрее) */
  parallax?: boolean;
  /** Коэффициент parallax фона по умолчанию (0…1, медленнее слайда) */
  parallaxBackgroundRatio?: number;
  /** Кoэффициент parallax переднего плана по умолчанию (>1, быстрее слайда) */
  parallaxForegroundRatio?: number;
  autoplay?: boolean;
  autoplayInterval?: number;
  pauseOnHover?: boolean;
  pauseOnFocus?: boolean;
  swipeEnabled?: boolean;
  aspectRatio?: string;
  height?: string | number;
  size?: Size;
  'aria-label': string;
  /**
   * Слайды из данных: при непустом массиве рендерятся как **Carousel.Slide** с теми же полями;
   * **children** для списка слайдов не используется.
   */
  items?: CarouselItemDefinition[];
}

/**
 * Описание слайда для пропа **items** у **Carousel**.
 * @property slideId — идентификатор для колбэков и controlled `activeSlideId`
 * @property slideLabel — подпись для aria-label слайда
 * @property thumbnailSrc — URL миниатюры для полосы навигации
 * @property imageSrc — URL изображения (рендерит **Carousel.Image**, если нет **children**)
 * @property imageAlt — alt изображения (рекомендуется при **imageSrc**)
 * @property objectFit — object-fit для автоматического **Carousel.Image**
 * @property loading — lazy / eager для **Carousel.Image**
 * @property imageThumbnailSrc — thumbnailSrc у **Carousel.Image**
 * @property parallax — parallax для автоматического **Carousel.Image**
 * @property caption — подпись под изображением (**Carousel.Caption**)
 * @property children — произвольное содержимое слайда (приоритет над **imageSrc** / **caption**)
 * @property className — CSS-класс оболочки **Carousel.Slide**
 */
export interface CarouselItemDefinition {
  slideId?: string;
  slideLabel?: string;
  thumbnailSrc?: string;
  imageSrc?: string;
  imageAlt?: string;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none';
  loading?: 'lazy' | 'eager';
  imageThumbnailSrc?: string;
  parallax?: boolean | number;
  caption?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

/**
 * Слайд карусели.
 * @property slideId — пользовательский идентификатор слайда (для колбэков onSlideChange / onSlideClick)
 * @property slideLabel — подпись для `aria-label` («Слайд N из M» генерируется автоматически, если не задано)
 * @property thumbnailSrc — URL миниатюры (перекрывает src из Carousel.Image)
 */
export interface CarouselSlideProps extends BaseComponentProps {
  slideId?: string;
  slideLabel?: string;
  thumbnailSrc?: string;
}

/**
 * Изображение внутри слайда карусели.
 * @property src — URL изображения
 * @property alt — текстовая альтернатива (обязательна для a11y)
 * @property objectFit — CSS object-fit
 * @property loading — lazy / eager
 * @property thumbnailSrc — отдельный URL для полосы миниатюр (если отличается от src)
 */
export interface CarouselImageProps extends BaseComponentProps {
  src: string;
  alt: string;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none';
  loading?: 'lazy' | 'eager';
  thumbnailSrc?: string;
  /** Parallax: true — дефолт фона, false — отключить, число — коэффициент 0…2 */
  parallax?: boolean | number;
}

/** Подпись под изображением в слайде */
export interface CarouselCaptionProps extends BaseComponentProps {
  children?: React.ReactNode;
}

/** Расположение оверлея поверх слайда */
export enum CarouselSlideOverlayPlacement {
  /** Горизонтальная полоса сверху */
  TOP = 'top',
  /** Горизонтальная полоса снизу */
  BOTTOM = 'bottom',
  /** Вертикальная полоса слева */
  LEFT = 'left',
  /** Вертикальная полоса справа */
  RIGHT = 'right',
}

/** Выравнивание содержимого внутри зоны оверлея */
export enum CarouselSlideOverlayAlign {
  /** Начало оси: слева для top/bottom, сверху для left/right */
  START = 'start',
  /** По центру */
  CENTER = 'center',
  /** Конец оси: справа для top/bottom, снизу для left/right */
  END = 'end',
}

/**
 * Оверлей поверх слайда (кнопки, бейджи и т.д.).
 * @property placement — зона: top, bottom, left, right
 * @property align — выравнивание внутри зоны: start, center, end
 * @property children — содержимое или render prop `(slide: CarouselSlideInfo) => ReactNode`
 */
export interface CarouselSlideOverlayProps extends Omit<BaseComponentProps, 'children'> {
  placement: CarouselSlideOverlayPlacement;
  align?: CarouselSlideOverlayAlign;
  /** Parallax: true — дефолт переднего плана, false — отключить, число — коэффициент 0…2 */
  parallax?: boolean | number;
  children?: React.ReactNode | ((slide: CarouselSlideInfo) => React.ReactNode);
}

/** Расположение контентной панели поверх слайда */
export enum CarouselSlideOverlayPanelPlacement {
  /** Полоса контента сверху слайда */
  TOP = 'top',
  /** Блок по центру слайда */
  CENTER = 'center',
  /** Полоса контента снизу слайда */
  BOTTOM = 'bottom',
  /** На весь слайд — контент выравнивается через `align` */
  STRETCH = 'stretch',
}

/** Градиентная подложка под текст для читаемости на изображении */
export enum CarouselSlideOverlayPanelGradient {
  /** Без подложки */
  NONE = 'none',
  /** Затемнение сверху */
  TOP = 'top',
  /** Затемнение снизу */
  BOTTOM = 'bottom',
  /** Равномерное затемнение на весь слайд */
  FULL = 'full',
}

/**
 * Контентная панель поверх слайда (заголовок, текст, кнопки и др.).
 * @property placement — зона панели: top, center, bottom, stretch
 * @property align — выравнивание содержимого: start, center, end
 * @property gradient — градиентная подложка для читаемости текста
 * @property children — содержимое или render prop `(slide: CarouselSlideInfo) => ReactNode`
 */
export interface CarouselSlideOverlayPanelProps extends Omit<BaseComponentProps, 'children'> {
  placement?: CarouselSlideOverlayPanelPlacement;
  align?: CarouselSlideOverlayAlign;
  gradient?: CarouselSlideOverlayPanelGradient;
  /** Parallax: true — дефолт панели, false — отключить, число — коэффициент 0…2 */
  parallax?: boolean | number;
  children?: React.ReactNode | ((slide: CarouselSlideInfo) => React.ReactNode);
}

/** Пропсы заголовка внутри `Carousel.OverlayPanel` */
export interface CarouselSlideOverlayPanelTitleProps extends BaseComponentProps {
  children?: React.ReactNode;
}

/** Пропсы текста внутри `Carousel.OverlayPanel` */
export interface CarouselSlideOverlayPanelTextProps extends BaseComponentProps {
  children?: React.ReactNode;
}

/** Пресет parallax-слоя внутри слайда */
export type CarouselParallaxLayerPresetName = 'background' | 'content' | 'overlayPanel' | 'overlay';

/**
 * Parallax-обёртка для произвольного содержимого слайда.
 * @property parallax — true / false / коэффициент 0…2
 * @property layer — пресет коэффициента: background, content, overlayPanel, overlay
 * @property children — содержимое слоя
 */
export interface CarouselParallaxLayerProps extends BaseComponentProps {
  parallax?: boolean | number;
  layer?: CarouselParallaxLayerPresetName;
  children?: React.ReactNode;
}

/**
 * Пропсы аккордеона
 * @property defaultOpen - Открыт ли по умолчанию
 * @property allowMultiple - Позволяет открывать несколько элементов одновременно
 * @property autoClose - Автоматически закрывать другие элементы при открытии нового
 * @property onChange - Обработчик изменения состояния
 * @property firstItemBorderRadius - Скругление верхних углов у первого элемента (по умолчанию `true`)
 * @property lastItemBorderRadius - Скругление нижних углов у последнего элемента (по умолчанию `true`)
 */
export interface AccordionProps extends BaseComponentProps {
  /** Раскрыть при монтировании секцию с `value="default"` */
  defaultOpen?: boolean;
  /** Позволяет открывать несколько элементов одновременно */
  allowMultiple?: boolean;
  /** Закрывать ранее открытую секцию при открытии новой; приоритетнее `allowMultiple` */
  autoClose?: boolean;
  /** Вызывается при изменении состояния любой секции */
  onChange?: (isOpen: boolean) => void;
  /** Если `false`, у первого элемента аккордеона убираются верхние скругления */
  firstItemBorderRadius?: boolean;
  /** Если `false`, у последнего элемента аккордеона убираются нижние скругления */
  lastItemBorderRadius?: boolean;
}

/**
 * Пропсы прогресс-бара
 * @property value - Текущее значение (0-100)
 * @property max - Максимальное значение
 * @property size - Размер прогресс-бара
 */
export type ProgressVariant =
  | 'linear'
  | 'circle'
  | 'circle-info'
  | 'stepper'
  | 'stepper-circle'
  | 'buffer'
  | 'segmented';

export interface ProgressInfoBlock {
  title?: React.ReactNode;
  description?: React.ReactNode;
  value?: React.ReactNode;
}

/**
 * Шаг для степпера
 */
export interface ProgressStep {
  /**
   * Уникальный идентификатор шага
   */
  id: string | number;
  /**
   * Заголовок шага (`ReactNode`)
   */
  label: ReactNode;
  /**
   * Описание шага (опционально)
   */
  description?: string;
  /**
   * Кастомная иконка для шага
   */
  icon?: React.ReactNode;
}

/**
 * Визуальный режим степпера навигации (светлая / тёмная панель; скругление из `theme.borderRadius`).
 */
export type StepperAppearance = 'light' | 'dark';

/**
 * Вариант степпера: компактное кольцо с «N/M» и подписями или горизонтальная цепочка шагов с линиями.
 */
export type StepperVariant = 'compact' | 'linear';

/**
 * Режим подписей шагов в .
 * -  — одна строка (desktop).
 * -  — перенос, до 2 строк.
 * -  — только кружок + stepLabel; полный title в a11y / title-атрибуте.
 * -  — при ширине контейнера &lt; 520px как , иначе .
 */
export type StepperTitleLayout = 'nowrap' | 'wrap' | 'hidden' | 'auto';

/**
 * Шаг для варианта `Stepper` с `variant="linear"`.
 * @property stepLabel - Подпись над заголовком (по умолчанию «Шаг N»).
 * @property title - Основной текст пункта.
 */
export interface StepperLinearStep {
  stepLabel?: ReactNode;
  title: ReactNode;
}

/**
 * Общие пропсы степпера навигации (макеты Figma: узлы 4806-10699, 4809-2458).
 * @property appearance - Принудительно светлый/тёмный вид панели; без значения берётся из `ThemeProvider.mode`.
 * @property fullWidth - Растянуть корневой `nav` на ширину контейнера.
 * @property backButtonLabel - `aria-label` кнопки «назад».
 * @property onBack - Обработчик клика по стрелке назад (кнопка скрыта, если не передан).
 */
export interface StepperBaseProps extends BaseComponentProps {
  appearance?: StepperAppearance;
  fullWidth?: boolean;
  backButtonLabel?: string;
  onBack?: () => void;
}

/**
 * Компактный степпер: назад, кольцо прогресса с «current/total», заголовок и подзаголовок.
 * @property variant - Обязательно `compact`.
 * @property currentStep - Текущий шаг, счёт с 1 (внутри кольца «1/3»).
 * @property totalSteps - Всего шагов.
 * @property title - Основная строка справа.
 * @property subtitle - Вторая строка (например «Следующий шаг»).
 */
export interface StepperCompactProps extends StepperBaseProps {
  variant: 'compact';
  currentStep: number;
  totalSteps: number;
  title: ReactNode;
  subtitle?: ReactNode;
}

/**
 * Линейный степпер: назад, шаги с кружками и соединителями.
 * @property variant - Обязательно `linear`.
 * @property steps - Список шагов.
 * @property activeStepIndex - Индекс активного шага, с 0.
 * @property titleLayout - Раскладка заголовков; по умолчанию `auto` (узкий контейнер < 520px → hidden).
 */
export interface StepperLinearProps extends StepperBaseProps {
  variant: 'linear';
  steps: StepperLinearStep[];
  activeStepIndex: number;
  titleLayout?: StepperTitleLayout;
}

/**
 * Пропсы компонента `Stepper` (объединение вариантов `compact` и `linear`).
 */
export type StepperProps = StepperCompactProps | StepperLinearProps;

/**
 * Формат подписи в шапке календаря (рядом со стрелками).
 * - `monthYear` — только месяц и год видимого месяца
 * - `full` — день, месяц, год выбранной даты (или видимого месяца, если даты нет)
 * - `dayMonth` — день и месяц выбранной даты
 */
export type CalendarHeaderMode = 'monthYear' | 'full' | 'dayMonth';

/**
 * Разметка выбора месяца и года в шапке календаря.
 * - `combined` — один триггер и выпадающий список месяц+год.
 * - `split` — два отдельных триггера (макет Figma «триггеры»).
 */
export type CalendarMonthYearLayout = 'combined' | 'split';

/**
 * Пропсы календаря (сетка месяца по макету Figma).
 * @property value - Контролируемая выбранная дата (`undefined` — неконтролируемый режим).
 * @property defaultValue - Начальное значение в неконтролируемом режиме.
 * @property visibleMonth - Контролируемый отображаемый месяц (первое число месяца логически).
 * @property defaultVisibleMonth - Стартовый месяц сетки без `visibleMonth`.
 * @property onChange - Выбор дня.
 * @property onVisibleMonthChange - Смена месяца (стрелки или выпадающий список).
 * @property locale - Локаль для `Intl` и подписей дней недели.
 * @property minDate / maxDate - Границы выбора и навигации.
 * @property isDateDisabled - Дополнительное отключение дат.
 * @property showTitle — заголовок «Календарь» над панелью.
 * @property weekStartsOn — 0: с воскресенья, 1: с понедельника (по умолчанию 1).
 * @property headerMode — формат строки месяца/даты в триггере.
 * @property showMonthPicker — выпадающий выбор месяца/года (`Dropdown`).
 * @property monthPickerRange — сколько месяцев назад и вперёд включить в список (симметрично).
 * @property size — размер ячеек и отступов.
 * @property disabled — блокировка взаимодействия.
 * @property selectionMode — `single` (по умолчанию) или `range` (подсветка диапазона).
 * @property rangeStart / rangeEnd / rangeHoverDate — состояние диапазона; конец предпросмотра при наведении.
 * @property onSelectDate — клик по дню: если задан, вызывается вместо встроенной логики `onChange` (удобно для `DateInput`).
 * @property weekdays — ровно 7 подписей столбцов (иначе из `Intl` по `locale` и `weekStartsOn`).
 * @property footer — блок под сеткой (кнопки «Очистить» / «Применить» и т.п.).
 * @property embedded — компактный вид без лишней тени (внутри попапа `DateInput`).
 * @property fullWidth — растянуть календарь на всю ширину контейнера.
 * @property onDayMouseEnter / onDayMouseLeave — наведение на день (предпросмотр конца диапазона в `DateInput`).
 * @property showDateRollers — три колонки «день — месяц — год» над сеткой (макет Figma «роллеры»).
 * @property monthYearLayout — один выпадающий список или два триггера месяц / год.
 * @property onRollersDateChange — если задан, роллеры вызывают его вместо `onSelectDate`/`onChange` (например, без закрытия попапа в `DateInput`).
 */
export type CalendarSelectionMode = 'single' | 'range';

export interface CalendarProps
  extends
    BaseComponentProps,
    Omit<React.HTMLAttributes<HTMLDivElement>, 'children' | 'onChange' | 'defaultValue' | 'value'> {
  value?: Date | null;
  defaultValue?: Date | null;
  visibleMonth?: Date;
  defaultVisibleMonth?: Date;
  onChange?: (date: Date) => void;
  onVisibleMonthChange?: (monthStart: Date) => void;
  locale?: string;
  minDate?: Date;
  maxDate?: Date;
  isDateDisabled?: (date: Date) => boolean;
  showTitle?: boolean;
  weekStartsOn?: 0 | 1;
  headerMode?: CalendarHeaderMode;
  showMonthPicker?: boolean;
  monthPickerRange?: number;
  size?: Size;
  disabled?: boolean;
  selectionMode?: CalendarSelectionMode;
  rangeStart?: Date | null;
  rangeEnd?: Date | null;
  rangeHoverDate?: Date | null;
  onSelectDate?: (date: Date) => void;
  weekdays?: string[];
  footer?: React.ReactNode;
  embedded?: boolean;
  fullWidth?: boolean;
  onDayMouseEnter?: (date: Date) => void;
  onDayMouseLeave?: () => void;
  showDateRollers?: boolean;
  monthYearLayout?: CalendarMonthYearLayout;
  onRollersDateChange?: (date: Date) => void;
  /**
   * Изменения выбора до `onChange` / `onRangeChange`.
   * Не используется, если задан `onSelectDate` (режим встраивания в DateInput / DateTimeInput).
   */
  onPickerChange?: (draft: string | DateTimeRange, context: DatePickerDraftContext) => void;
  /**
   * Модификатор черновика перед `onPickerChange`.
   * Верните новое значение или `undefined`, чтобы оставить черновик без изменений.
   */
  modifyPickerValue?: (
    draft: string | DateTimeRange,
    context: DatePickerDraftContext,
  ) => string | DateTimeRange | undefined;
  /**
   * Не вызывать `onChange` / `onRangeChange` до кнопки «OK» в футере.
   * По умолчанию `true`, если задан `onPickerChange` или `modifyPickerValue` (и нет `onSelectDate`).
   */
  deferPickerCommit?: boolean;
  /**
   * Коммит диапазона в standalone-режиме (`selectionMode="range"`, без `onSelectDate`).
   * @param start — начало диапазона
   * @param end — конец диапазона
   */
  onRangeChange?: (start: Date, end: Date) => void;
}

/**
 * Пропсы роллеров даты (день / месяц / год).
 * @property value — текущая дата (время игнорируется).
 * @property onChange — выбор новой даты после прокрутки или клика.
 * @property locale — подписи месяцев через `Intl`.
 * @property minDate / maxDate — границы календарного дня.
 * @property isDateDisabled — дополнительная блокировка конкретных дат.
 * @property size — размер отступов между колонками.
 * @property disabled — отключить взаимодействие.
 */
export interface DateRollerPickerProps extends BaseComponentProps {
  value: Date;
  onChange: (date: Date) => void;
  locale?: string;
  minDate?: Date;
  maxDate?: Date;
  isDateDisabled?: (date: Date) => boolean;
  size?: Size;
  disabled?: boolean;
}

/**
 * Пропсы прогресс-бара
 *
 * @note Для варианта 'stepper' или 'stepper-circle' поля `steps` и `activeStep` обязательны
 * @note Для варианта 'buffer' поле `bufferValue` обязательно
 * @note Для варианта 'segmented' поле `segments` обязательно
 */
export interface ProgressProps extends BaseComponentProps {
  /**
   * Текущее значение прогресса (0-100). Для варианта stepper рассчитывается автоматически на основе activeStep
   */
  value?: number;
  /**
   * Максимальное значение прогресса (по умолчанию 100)
   */
  max?: number;
  /**
   * Размер компонента (XS, SM, MD, LG, XL). Влияет на высоту линейного варианта и диаметр кругового
   */
  size?: Size;
  /**
   * Вариант отображения: linear - линейный, circle - круговой, circle-info - круговой с информацией, stepper - степпер линейный, stepper-circle - степпер круговой
   */
  variant?: ProgressVariant;
  /**
   * Толщина заливки/штриха (для кругового варианта)
   */
  thickness?: number;
  /**
   * Диаметр кругового прогресса
   */
  circleSize?: number;
  /**
   * Пользовательский цвет фона трека
   */
  trackColor?: string;
  /**
   * Пользовательский цвет прогресса
   */
  progressColor?: string;
  /**
   * Показать подпись со значением процента
   */
  showValueLabel?: boolean;
  /**
   * Кастомная подпись/лейбл
   */
  label?: React.ReactNode;
  /**
   * Блок дополнительной информации (используется в circle-info)
   */
  info?: ProgressInfoBlock;
  /**
   * Кастомное форматирование отображаемого значения
   */
  formatValue?: (value: number, max: number) => React.ReactNode;
  /**
   * Показывать галочку при завершении загрузки (100%) в круговом варианте
   */
  showCheckmarkOnComplete?: boolean;
  /**
   * Состояние прогресса: await - ожидание, loading - загрузка, success - успешно завершено, error - ошибка
   */
  status?: 'await' | 'loading' | 'success' | 'error';
  /**
   * Применять цвета статуса к тексту (тайтл и проценты). Если false, текст использует стандартные цвета из темы
   */
  applyStatusColorsToText?: boolean;
  /**
   * Колбек, вызываемый при изменении статуса
   * @param status - новый статус
   */
  onStatusChange?: (status: 'await' | 'loading' | 'success' | 'error') => void;
  /**
   * Массив шагов для варианта stepper
   * @required Для вариантов 'stepper' и 'stepper-circle' это поле обязательно
   */
  steps?: ProgressStep[];
  /**
   * Индекс активного шага (начинается с 0)
   * @required Для вариантов 'stepper' и 'stepper-circle' это поле обязательно
   */
  activeStep?: number;
  /**
   * Показывать информацию о следующем шаге
   */
  showNextStepInfo?: boolean;
  /**
   * Колбек, вызываемый при достижении 100% прогресса
   */
  onComplete?: () => void;
  /**
   * Включить неопределенный режим прогресса (бесконечная анимация без конкретного значения)
   */
  indeterminate?: boolean;
  /**
   * Включить анимации для изменения значения и цвета
   */
  animated?: boolean;
  /**
   * Длительность анимации в миллисекундах
   */
  animationDuration?: number;
  /**
   * Кастомная иконка для статуса (вместо стандартной галочки при завершении)
   */
  customStatusIcon?: React.ReactNode;
  /**
   * Показывать иконку статуса
   */
  showStatusIcon?: boolean;
  /**
   * Кастомные тексты статусов
   */
  statusLabels?: {
    await?: string;
    loading?: string;
    success?: string;
    error?: string;
  };
  /**
   * Оставшееся время до завершения (в секундах)
   */
  estimatedTime?: number;
  /**
   * Скорость прогресса (например, "2.5 MB/s")
   */
  speed?: string;
  /**
   * Класс для стилизации трека
   */
  trackClassName?: string;
  /**
   * Класс для стилизации заливки
   */
  fillClassName?: string;
  /**
   * Inline стили для корневого элемента
   */
  style?: React.CSSProperties;
  /**
   * Колбек, вызываемый при клике на шаг в степпере
   * @param stepIndex - индекс шага
   * @param step - объект шага
   */
  onStepClick?: (stepIndex: number, step: ProgressStep) => void;
  /**
   * Показывать градиент для прогресс-бара
   */
  showGradient?: boolean;
  /**
   * Показывать процент отдельно от значения (для более гибкого управления)
   */
  showPercentage?: boolean;
  /**
   * Значение буфера для варианта buffer (0-100)
   * @required Для варианта 'buffer' это поле обязательно
   */
  bufferValue?: number;
  /**
   * Колбек для повтора при ошибке
   */
  onRetry?: () => void;
  /**
   * Колбек для паузы/возобновления
   */
  onPause?: () => void;
  /**
   * Состояние паузы
   */
  paused?: boolean;
  /**
   * Сегменты для варианта segmented. Массив объектов с value (0-100) и color
   * @required Для варианта 'segmented' это поле обязательно
   */
  segments?: Array<{ value: number; color: string; label?: ReactNode }>;
  /**
   * Показывать все шаги одновременно в степпере (не только текущий и следующий)
   */
  showAllSteps?: boolean;
  /**
   * Ориентация степпера: 'horizontal' (по умолчанию) или 'vertical'
   */
  stepperOrientation?: 'horizontal' | 'vertical';
}

/** Визуальный вариант Rating */
export enum RatingVariant {
  ICONS = 'icons',
  BAR = 'bar',
  FACES = 'faces',
  DOTS = 'dots',
}

/** Именованная цветовая шкала Rating */
export enum RatingColorScale {
  DEFAULT = 'default',
  TRAFFIC = 'traffic',
}

/**
 * Пропсы компонента Rating.
 * @property variant — icons | bar | faces | dots
 * @property value — controlled значение (null = пусто)
 * @property defaultValue — uncontrolled старт
 * @property onChange — смена значения
 * @property onHoverChange — preview при наведении
 * @property max — верх шкалы (по умолчанию 5)
 * @property precision — шаг (по умолчанию 1)
 * @property size — Size
 * @property readOnly — только отображение
 * @property disabled — блок взаимодействия
 * @property name — имя radio-группы
 * @property getLabelText — aria/radio подпись шага
 * @property showValueLabel — показать число рядом
 * @property clearable — повторный клик сбрасывает в null
 * @property icon / emptyIcon — кастом для icons
 * @property highlightSelectedOnly — faces: только выбранное лицо
 * @property colorScale — default | traffic | string[] цветов
 */
export interface RatingProps extends BaseComponentProps {
  /** Визуальный вариант: `icons` (по умолчанию), `bar`, `faces` или `dots` */
  variant?: RatingVariant | `${RatingVariant}`;
  /** Контролируемое значение; `null` — оценка не выставлена */
  value?: number | null;
  /** Стартовое значение в неконтролируемом режиме (по умолчанию `null`) */
  defaultValue?: number | null;
  /** Смена значения; при сбросе повторным кликом приходит `null` */
  onChange?: (value: number | null) => void;
  /** Предварительное значение при наведении (визуальный отклик, не меняет оценку) */
  onHoverChange?: (value: number | null) => void;
  /** Верхняя граница шкалы (по умолчанию 5) */
  max?: number;
  /** Шаг оценки: `1` — целые, `0.5` — половины (по умолчанию 1) */
  precision?: number;
  /** Размер шкалы (XS, SM, MD, LG, XL) */
  size?: Size;
  /** Только отображение: взаимодействие отключено, значение объявляется скринридером */
  readOnly?: boolean;
  /** Блокировка взаимодействия и приглушённые цвета; семантика значения не объявляется */
  disabled?: boolean;
  /** Имя группы радиокнопок; по умолчанию генерируется автоматически */
  name?: string;
  /** Подпись шага для скринридера (по умолчанию «3 балла») */
  getLabelText?: (value: number) => string;
  /** Показывать числовое значение рядом со шкалой */
  showValueLabel?: boolean;
  /** Повторный клик по текущей оценке сбрасывает значение в `null` */
  clearable?: boolean;
  /** Своя иконка заполненного слота (только вариант `icons`) */
  icon?: React.ReactNode;
  /** Своя иконка пустого слота (только вариант `icons`) */
  emptyIcon?: React.ReactNode;
  /** Подсвечивать только выбранное лицо вместо диапазона; по умолчанию включено для `faces` */
  highlightSelectedOnly?: boolean;
  /** Цветовая шкала: `default`, `traffic` (по умолчанию для `bar`) или массив цветов */
  colorScale?: RatingColorScale | `${RatingColorScale}` | string[];
  /** Подпись для скринридера в режиме `readOnly`; по умолчанию «Оценка N из M» */
  'aria-label'?: string;
}

/**
 * Варианты визуального стиля спиннера
 */
export enum SpinnerVariant {
  CIRCLE = 'circle', // Классический круглый спиннер (по умолчанию)
  DOTS = 'dots', // Точки
  BARS = 'bars', // Полосы
  PULSE = 'pulse', // Пульсирующий круг
}

/**
 * Пропсы спиннера (индикатора загрузки)
 * @property size - Размер спиннера (XS, SM, MD, LG, XL)
 * @property color - Цвет спиннера (CSS-цвет или цвет из темы)
 * @property variant - Визуальный вариант спиннера (`circle` | `dots` | `bars` | `pulse`)
 * @property speed - Скорость анимации в секундах (по умолчанию 1)
 * @property thickness - Толщина границы для circle варианта (в пикселях, по умолчанию 2)
 * @property label - Подпись рядом со спиннером (`ReactNode`)
 * @property labelPosition - Позиция текста относительно спиннера (`top` | `bottom` | `left` | `right`, по умолчанию `bottom`)
 * @property centered - Центрировать спиннер в контейнере (по умолчанию false)
 * @property ariaLabel - Текст для screen readers (по умолчанию "Загрузка")
 */
export interface SpinnerProps extends BaseComponentProps {
  /** Размер спиннера (`Size.XS`–`Size.XL`) */
  size?: Size;
  /** Цвет анимации: любой CSS-цвет, по умолчанию `#68d5f8` */
  color?: string;
  /** Визуальный вариант: `circle`, `dots`, `bars` или `pulse` */
  variant?: SpinnerVariant | 'circle' | 'dots' | 'bars' | 'pulse';
  /** Длительность одного цикла в секундах, ограничена диапазоном 0.1–5 */
  speed?: number;
  /** Толщина линии в пикселях для `circle` и `pulse`, ограничена диапазоном 1–10 */
  thickness?: number;
  /** Подпись рядом со спиннером; строка или число попадают в `aria-label` */
  label?: ReactNode;
  /** Позиция подписи относительно спиннера, по умолчанию `bottom` */
  labelPosition?: 'top' | 'bottom' | 'left' | 'right';
  /** Растянуть обёртку на контейнер и центрировать спиннер */
  centered?: boolean;
  /** Явный текст для screen readers; приоритетнее `label` */
  ariaLabel?: string;
  /** Инлайн-стили корневого элемента спиннера */
  style?: React.CSSProperties;
}

/**
 * Варианты скелетона для предустановленных стилей
 */
export enum SkeletonVariant {
  TEXT = 'text',
  AVATAR = 'avatar',
  BUTTON = 'button',
  CUSTOM = 'custom',
}

/**
 * Направление группы скелетонов
 */
export enum SkeletonGroupDirection {
  ROW = 'row',
  COLUMN = 'column',
}

/**
 * Пропсы скелетона (индикатора загрузки контента)
 * @property width - Ширина скелетона (число в пикселях или CSS-значение)
 * @property height - Высота скелетона (число в пикселях или CSS-значение)
 * @property shape - Форма скелетона (`rect` | `circle`)
 * @property animated - Включить анимацию shimmer
 * @property animationSpeed - Скорость анимации в секундах (по умолчанию 1.5)
 * @property count - Количество повторений скелетона (минимум 1)
 * @property inline - Отображать как inline-block
 * @property gap - Отступ между элементами при count > 1 (в пикселях)
 * @property direction - Направление группы элементов (`row` | `column`, по умолчанию `column`)
 * @property variant - Предустановленный вариант скелетона (`text` | `avatar` | `button` | `custom`)
 * @property borderRadius - Кастомное значение border-radius (переопределяет значение из shape)
 * @property ariaLabel - Текст для screen readers (по умолчанию "Загрузка контента")
 */
export interface SkeletonProps extends BaseComponentProps {
  /** Ширина: число в пикселях или CSS-значение (по умолчанию `100%`) */
  width?: number | string;
  /** Высота: число в пикселях или CSS-значение (по умолчанию `16px`) */
  height?: number | string;
  /** Форма плейсхолдера: `rect` (по умолчанию) или `circle` */
  shape?: 'rect' | 'circle';
  /** Включить анимацию shimmer; значение попадает в `aria-busy` */
  animated?: boolean;
  /** Длительность цикла анимации в секундах, ограничена диапазоном 0.1–5 */
  animationSpeed?: number;
  /** Количество повторений, минимум 1; при значении больше 1 рендерится группа */
  count?: number;
  /** Отображать как `inline-block`, чтобы плейсхолдер стоял в строке с текстом */
  inline?: boolean;
  /** Отступ между копиями при `count > 1`, в пикселях */
  gap?: number;
  /** Направление группы копий: `column` (по умолчанию) или `row` */
  direction?: SkeletonGroupDirection | 'row' | 'column';
  /** Предустановка размеров: `text`, `avatar`, `button` или `custom` */
  variant?: SkeletonVariant | 'text' | 'avatar' | 'button' | 'custom';
  /** Кастомное скругление, переопределяет значение из `shape` */
  borderRadius?: number | string;
  /** Текст для скринридера, по умолчанию «Загрузка контента» */
  ariaLabel?: string;
  /** Инлайн-стили корневого элемента */
  style?: React.CSSProperties;
}

/**
 * Пропсы разделителя
 * @property orientation - Ориентация разделителя
 * @property size - Размер разделителя
 */
export interface DividerProps extends BaseComponentProps {
  /** Ориентация линии: `horizontal` (по умолчанию) или `vertical` */
  orientation?: DividerOrientation;
  /** Толщина линии из общей шкалы `Size` */
  size?: Size;
}

/**
 * Элемент списка нативного `Select`
 * @property value - Значение `value` у тега `option`
 * @property label - Отображаемая подпись
 * @property disabled - Отключённая опция
 * @property tooltip - Контент тултипа пункта в панельных режимах (`select` / `searchSelect`)
 * @property tooltipType - Тип подсказки у пункта в списке: `tooltip` (по умолчанию) или `hint`
 * @property tooltipPosition - Позиция тултипа пункта (`top` | `bottom` | `left` | `right`)
 */
export interface SelectOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
  tooltip?: React.ReactNode;
  tooltipType?: 'tooltip' | 'hint';
  tooltipPosition?: TooltipPosition;
  /** Необязательный id для догрузки / API (передаётся в `onMenuLoadMore` как `anchorId`) */
  id?: string;
  /** Вложенные опции (дерево: каскадный мультивыбор и раскрытие в панели) */
  options?: SelectOption[];
}

/**
 * Пропсы селекта (нативный `select` в оболочке как у `Input`)
 * @property options - Список опций
 * @property label - Подпись поля
 * @property placeholder - Пустое состояние в триггере и первая опция (`value=""`) в native single; при `multiple` в панели (`select` / `searchSelect` в закрытом меню) — плейсхолдер при пустом выборе, при выборе — чипы с подписями в триггере
 * @property value - Контролируемое значение
 * @property defaultValue - Начальное значение в неконтролируемом режиме
 * @property onChange - Событие изменения (`ChangeEvent<HTMLSelectElement>`)
 * @property error - Текст ошибки и статус обводки
 * @property success - Успешное состояние
 * @property status - Явный статус обводки
 * @property helperText - Подсказка под полем
 * @property required - Обязательное поле
 * @property fullWidth - На всю ширину контейнера
 * @property autoWidth - Ширина по содержимому (`auto`), без фиксированных 335px; при `fullWidth` игнорируется
 * @property readOnly - Блокировка выбора (через `disabled` у `select`, визуально как read-only)
 * @property disabled - Отключено
 * @property skeleton - Скелетон
 * @property size - Размер из `Size` (в компоненте по умолчанию `Size.SM`; конфликт с HTML `size` у `select` снят через `Omit`)
 * @property textAlign - Выравнивание текста
 * @property isLoading - Спиннер справа
 * @property tooltip - Подсказка
 * @property tooltipType - `tooltip` или `hint`
 * @property tooltipPosition - Позиция подсказки
 * @property additionalLabel - Доп. подпись
 * @property extraText - Текст под полем
 * @property onFocus - Фокус внутри оболочки `Dropdown` (триггер / портал меню), `FocusEvent` с `currentTarget` как у `HTMLDivElement`
 * @property onBlur - Потеря фокуса внутри оболочки / панели меню
 * @property mode - `native` — нативный `select`; `select` — панель как у `Dropdown` (поиск в шапке панели по умолчанию); `searchSelect` — фильтр в поле-триггере, без поиска в панели; при `multiple` в закрытом состоянии — чипы в триггере, при открытом — поле фильтра и чекбоксы в списке
 * @property multiple - Множественный выбор (нативно и в панельных режимах)
 * @property showCheckbox - При `multiple` в панели: чекбоксы в списке (по умолчанию `true`; `false` — скрыть)
 * @property moveSelectedOnTop - Поднимать выбранные опции в начало списка в панели. По умолчанию при `multiple` — включено (как раньше); при single по умолчанию выключено, передайте `true`, чтобы включить
 * @property displayClearIcon - Показывать кнопку очистки значения (иконка справа в триггере, до шеврона); при `multiple` с чипами не дублирует кнопку «очистить всё» у чипов
 * @property onClearIconClick - Колбэк по клику на крестик очистки (после сброса значения)
 * @property searchable - В `mode="select"`: поле поиска в панели (по умолчанию `true`, передайте `false` чтобы отключить). В `mode="searchSelect"` игнорируется (поиск только в триггере); строка запроса — `searchValue` / `onSearch` при контроле
 * @property searchPlaceholder - Плейсхолдер поиска в панели (`select`) или у поля в триггере (`searchSelect`)
 * @property searchValue - Контролируемая строка поиска (панель или триггер в зависимости от `mode`)
 * @property defaultSearchValue - Неконтролируемое значение поиска по умолчанию (панель)
 * @property onSearch - `(query, searchFormat?) => void` — изменение строки поиска (панель или триггер); второй аргумент — текущий `searchFormat`
 * @property onInputChange - Нативный `change` у внутреннего поля ввода поиска: в `searchSelect` — `input` в триггере; в `select` при `searchable` — поле в шапке панели (вызывается после внутреннего обновления строки вместе с `onSearch`, если задан)
 * @property searchFormat - Встроенная фильтрация без `searchFilter`: `wholly` — вся строка; `word` — по словам запроса (пробелы)
 * @property clearInputValueAfterSelect - Только `mode="searchSelect"`: после выбора пункта очищать строку в поле фильтра (`searchValue` / `onSearch` при контроле). По умолчанию `false`
 * @property searchFilter - Кастомная фильтрация пунктов (как у `Dropdown`)
 * @property dropdownVariant - Вариант оформления панели (`Dropdown`)
 * @property menuMaxHeight - Макс. высота панели
 * @property virtualScroll - Виртуальный скролл списка опций в панели (как у `Dropdown`): `{ itemHeight: number | 'auto' }`; при `'auto'` высота строки берётся из темы (`size` селекта); макс. высота области списка завязана на высоту одного пункта (см. `DropdownMenu`)
 * @property dropdownInline - `inline` у `Dropdown` (по умолчанию `false`: портал в body, меню под полем; `true` — меню внутри контейнера)
 * @property renderTopPanel - Кастомный блок над списком опций в панели (перед полем поиска в `select`, если `searchable`; см. `DropdownTopPanelProps`)
 * @property renderBottomPanel - Кастомный блок под списком опций; при `multiple` и `showMultiSelectAll` кнопка «Выбрать все» рендерится ниже этой панели
 * @property showMultiSelectionCountBadge - В панельных режимах при `multiple`: бейдж с числом выбранных слева от шеврона (по умолчанию включён)
 * @property showMultiSelectAll - При `multiple` в панели: кнопка «Выбрать все» в подвале (только неотключённые опции; по умолчанию `true`)
 * @property isMenuOpen - Контролируемое открытие панели: если задано (`true` / `false`), видимость меню берётся только из этого пропа (нужен `onMenuOpenChange`)
 * @property onMenuOpenChange - Запрос на открытие/закрытие панели (`true` — открыть); в контролируемом режиме обновите `isMenuOpen` снаружи
 * @property onOpenMenu - Панель открыта (`mode="select"` | `searchSelect`), вызывается при фактическом переходе в открытое состояние
 * @property onCloseMenu - Панель закрыта, вызывается при переходе в закрытое
 * @property onScrollMenu - Прокрутка контейнера выпадающего списка (метрики элемента, на котором скролл)
 * @property onMenuLoadMore - Догрузка при приближении к низу списка; в колбэке — индекс и `value`/`id` якорной строки
 * @property menuLoadMoreThresholdPx - Порог в px до низа для `onMenuLoadMore`
 * @property menuHasMore - Есть ли ещё данные для догрузки
 * @property menuIsLoadingMore - Блокировка повторного вызова догрузки снаружи
 * @property openMenuIconProps - Пропсы иконки шеврона: панельные режимы — в `Dropdown`; `native` — мерж к `Icon` у поля
 * @property clearIconProps - Как у `BaseInputProps`: крест в чипе, «очистить всё», кнопка сброса в триггере (`select` / `searchSelect`)
 * @property onValueChange - Удобный колбэк при смене значения в `mode="select"` (строка или массив строк)
 * @property onSelectedChange - Событие при изменении выбранной опции или набора опций (`select` / `searchSelect` / `native`): актуальное `value` — строка или массив строк
 * @property value - Для `multiple` — массив строк; иначе строка
 * @property defaultValue - Аналогично `value` для неконтролируемого режима
 */
export interface SelectProps
  extends
    Omit<
      React.SelectHTMLAttributes<HTMLSelectElement>,
      'size' | 'children' | 'value' | 'defaultValue' | 'onFocus' | 'onBlur'
    >,
    Pick<BaseInputProps, 'clearIconProps'> {
  options: SelectOption[];
  label?: ReactNode;
  placeholder?: string;
  value?: string | string[];
  defaultValue?: string | string[];
  error?: string;
  success?: boolean;
  status?: 'error' | 'success' | 'warning';
  helperText?: string;
  required?: boolean;
  fullWidth?: boolean;
  /**
   * Ширина по содержимому (`auto`), без фиксированных 335px.
   * При одновременном `fullWidth` побеждает `fullWidth`.
   */
  autoWidth?: boolean;
  /**
   * Встроенный слот в составном `Input` (`prefix` / `suffix`): без label, helper и собственной рамки;
   * рамка и статусы задаёт родительский Input.
   */
  embeddedInCompositeField?: boolean;
  readOnly?: boolean;
  skeleton?: boolean;
  size?: Size;
  textAlign?: 'left' | 'center' | 'right';
  isLoading?: boolean;
  tooltip?: React.ReactNode;
  tooltipType?: 'tooltip' | 'hint';
  tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';
  additionalLabel?: string;
  extraText?: string;
  /**
   * Фокус на оболочке комбобокса (`Dropdown`) или нативного поля (`InputWrapper` вокруг `select`): событие с `currentTarget` как у `HTMLDivElement`.
   */
  onFocus?: React.FocusEventHandler<HTMLDivElement>;
  /** Потеря фокуса на оболочке (аналогично `onFocus`) */
  onBlur?: React.FocusEventHandler<HTMLDivElement>;
  /** `select` — панель `Dropdown`; `searchSelect` — поиск в триггере (single или `multiple`); `native` — системный `select` */
  mode?: 'native' | 'select' | 'searchSelect';
  /** В `mode="select"`: поле поиска в панели (по умолчанию `true`). В `searchSelect` не используется */
  searchable?: boolean;
  /** В `mode="select"`: плейсхолдер поиска в панели. В `searchSelect`: плейсхолдер у поля ввода в триггере */
  searchPlaceholder?: string;
  /** Контролируемая строка поиска: в `searchSelect` — текст в поле при открытом меню; в `select` — строка в панели `Dropdown` */
  searchValue?: string;
  defaultSearchValue?: string;
  /** Ввод в строку поиска (`searchSelect` — в триггере; `select` — в панели при `searchable`); второй аргумент — текущий `searchFormat` */
  onSearch?: (query: string, searchFormat?: SearchFormat) => void;
  /** Событие `change` внутреннего `HTMLInputElement` поиска (триггер `searchSelect` или поле в панели `select`) */
  onInputChange?: React.ChangeEventHandler<HTMLInputElement>;
  searchFilter?: (query: string, item: DropdownMenuItemProps) => boolean;
  /** Встроенный поиск в панели и в `searchSelect`: `wholly` — подстрока целиком; `word` — по отдельным словам */
  searchFormat?: SearchFormat;
  /**
   * Только `mode="searchSelect"`: после выбора опции из списка сбрасывать текст в поле-триггере (через `setEffectiveSearchQuery('')` / `onSearch('', …)`).
   * При контролируемом `searchValue` родитель должен обновить строку до `''`.
   */
  clearInputValueAfterSelect?: boolean;
  dropdownVariant?: 'default' | 'elevated' | 'outlined';
  menuMaxHeight?: string | number;
  /**
   * Виртуальный скролл списка в панели (`Dropdown`): фиксированная высота строки или `'auto'` по размерам пункта из темы для текущего `size`.
   */
  virtualScroll?: DropdownVirtualScrollConfig;
  /** Прокидывается в `Dropdown.inline` */
  dropdownInline?: boolean;
  /** Панель над списком опций в выпадающем меню (как у `Dropdown.renderTopPanel`) */
  renderTopPanel?: (props: DropdownTopPanelProps) => React.ReactNode;
  /** Панель под списком опций в выпадающем меню (как у `Dropdown.renderBottomPanel`; подвал «Выбрать все» при `multiple` добавляется ниже) */
  renderBottomPanel?: (props: DropdownTopPanelProps) => React.ReactNode;
  /**
   * При `multiple` в панельных режимах (`select`, `searchSelect`): бейдж с числом выбранных слева от шеврона.
   * По умолчанию `true`; передайте `false`, чтобы скрыть.
   */
  showMultiSelectionCountBadge?: boolean;
  /**
   * При `multiple` в панели: кнопка «Выбрать все» внизу (только опции без `disabled`).
   * По умолчанию включена; передайте `false`, чтобы скрыть.
   */
  showMultiSelectAll?: boolean;
  /**
   * При `multiple` в панели: чекбоксы у пунктов выпадающего списка (как у `Dropdown.showCheckbox`).
   * По умолчанию `true`; передайте `false`, чтобы оставить мультивыбор по клику без чекбоксов.
   */
  showCheckbox?: boolean;
  /**
   * Вложенные `options` у опций: дерево в панели, каскадный мультивыбор и раскрытие веток (пропсы как у `Dropdown`).
   */
  treeExpandable?: boolean;
  treeDefaultExpanded?: 'expanded' | 'collapsed' | string[];
  treeExpandedKeys?: string[];
  onTreeExpandedKeysChange?: (keys: string[]) => void;
  /**
   * Панельные режимы: выбранные опции показывать вверху списка (`reorder` по `value`).
   * По умолчанию при `multiple` — `true` (прежнее поведение); при одиночном выборе по умолчанию порядок как в `options`, пока явно не передать `true`.
   */
  moveSelectedOnTop?: boolean;
  /**
   * Показывать кнопку сброса значения (крестик в триггере, как `displayClearIcon` у полей из `BaseInputProps`).
   * Не показывается при `multiple`, если уже видна кнопка очистки всех чипов.
   */
  displayClearIcon?: boolean;
  /** Колбэк по клику на крестик очистки (после сброса `value` и строки поиска в `searchSelect`) */
  onClearIconClick?: () => void;
  /**
   * Контролируемое состояние открытия выпадающей панели (как `Dropdown.isMenuOpen`).
   * Если не передано — используется внутреннее состояние.
   */
  isMenuOpen?: boolean;
  /**
   * Колбэк смены открытости панели (как `Dropdown.onMenuOpenChange`).
   * При контролируемом режиме (`isMenuOpen` задан) обязателен для реакции на клики и закрытие снаружи.
   */
  onMenuOpenChange?: (isOpen: boolean) => void;
  /** Панель выбора открыта (`mode="select"` | `searchSelect`) */
  onOpenMenu?: () => void;
  /** Панель выбора закрыта */
  onCloseMenu?: () => void;
  /** Прокрутка списка опций в панели */
  onScrollMenu?: (info: DropdownMenuScrollInfo) => void;
  /**
   * Ленивая догрузка опций при приближении к низу списка: якорь — последняя строка текущего плоского списка
   * (`anchorFlatIndex`, `anchorValue`, опционально `anchorId` из `SelectOption.id`).
   * После обновления `options` скролл компенсируется по дельте высоты (меню не закрывается).
   */
  onMenuLoadMore?: (context: DropdownMenuLoadMoreContext) => void | Promise<void>;
  /** Порог в px до нижней границы прокрутки для вызова `onMenuLoadMore` (по умолчанию 80) */
  menuLoadMoreThresholdPx?: number;
  /** Передайте `false`, когда догружать больше нечего */
  menuHasMore?: boolean;
  /** Пока `true`, внутренний порог не вызывает повторный `onMenuLoadMore` */
  menuIsLoadingMore?: boolean;
  /** Пропсы иконки открытия меню: `select` / `searchSelect` — в `Dropdown.openMenuIconProps`; `native` — мерж к `Icon` у поля */
  openMenuIconProps?: OpenMenuIconProps;
  /** Колбэк при изменении выбранного значения (удобен в `mode="select"`) */
  onValueChange?: (value: string | string[]) => void;
  /**
   * Вызывается при смене выбора: одиночное значение или массив при `multiple`.
   * Срабатывает во всех режимах (`select`, `searchSelect`, `native`) после фиксации нового значения.
   */
  onSelectedChange?: (value: string | string[]) => void;
}

/**
 * Визуальный тип toast-уведомления
 * `neutral` — нейтральная серая палитра (в основном для внешнего вида «пилюля» по макету Figma)
 */
export type ToastType = 'success' | 'error' | 'warning' | 'info' | 'neutral';

/**
 * Внешний вид toast: по умолчанию «пилюля» (макет Figma); опционально классика с полосой слева.
 */
export enum ToastAppearance {
  /** Полоса слева, фон по типу уведомления */
  CARD = 'card',
  /** Пастельный фон, цветная обводка, иконка с glow, крестик в строке справа */
  PILL = 'pill',
}

/**
 * Дополнительные параметры вызова `showToast` (пятый аргумент)
 * @property appearance - Переопределить внешний вид для этой записи
 * @property actionLabel - Текст кнопки действия (для `pill` — справа от сообщения)
 * @property onAction - Обработчик действия; после вызова toast закрывается
 */
export interface ShowToastOptions {
  appearance?: ToastAppearance;
  actionLabel?: string;
  onAction?: () => void;
  /** Явный id тоста (для предотвращения дублей и последующего update) */
  toastId?: string;
  /** Не создавать дубликат, если toast с тем же `toastId` уже активен */
  preventDuplicate?: boolean;
  /** Стратегия дедупликации: по id, по содержимому или оба варианта */
  dedupeStrategy?: 'id' | 'content' | 'both';
  /** Останавливать автозакрытие при наведении курсора */
  pauseOnHover?: boolean;
  /** Останавливать автозакрытие, пока вкладка не в фокусе */
  pauseOnFocusLoss?: boolean;
  /** Закрывать toast по клику на карточку */
  closeOnClick?: boolean;
  /** Показывать нижнюю полоску времени до автозакрытия */
  showProgressBar?: boolean;
}

/**
 * Одна запись в стеке уведомлений (данные для компонента `Toast`)
 * @property id - Уникальный идентификатор
 * @property type - Визуальный тип (акцентная полоса и палитра)
 * @property message - Основной текст
 * @property title - Заголовок (опционально)
 * @property duration - Автоскрытие в мс (`0` — не скрывать по таймеру)
 * @property appearance - Внешний вид; если не задан — берётся `defaultAppearance` у `ToastProvider`
 * @property actionLabel - Подпись кнопки действия (внешний вид `pill`)
 * @property onAction - Колбэк кнопки действия
 */
export interface ToastItem {
  id: string;
  type: ToastType;
  message: string;
  title?: string;
  duration?: number;
  appearance?: ToastAppearance;
  actionLabel?: string;
  onAction?: () => void;
  pauseOnHover?: boolean;
  pauseOnFocusLoss?: boolean;
  closeOnClick?: boolean;
  showProgressBar?: boolean;
}

/**
 * Значение контекста провайдера toast — то же, что возвращает хук `useToast`
 */
export interface ToastContextValue {
  toasts: ToastItem[];
  showToast: (
    message: string,
    type?: ToastType,
    title?: string,
    duration?: number,
    options?: ShowToastOptions,
  ) => void;
  updateToast: (id: string, patch: Partial<Omit<ToastItem, 'id'>>) => void;
  isActiveToast: (id: string) => boolean;
  hideToast: (id: string) => void;
  clearToasts: () => void;
  pauseToasts: (id?: string) => void;
  playToasts: (id?: string) => void;
}

/**
 * Возвращаемый тип хука `useToast` (алиас к {@link ToastContextValue})
 */
export type UseToastReturn = ToastContextValue;

/**
 * Позиция стека toast на экране
 */
export type ToastPlacement = 'top-right' | 'top-center' | 'bottom-right';

/**
 * Пропсы провайдера toast
 * @property children - Дерево приложения
 * @property placement - Расположение колонки уведомлений
 */
export interface ToastProviderProps {
  children?: ReactNode;
  placement?: ToastPlacement;
  /** Внешний вид новых toast, если в записи не указан `appearance` */
  defaultAppearance?: ToastAppearance;
  /** Ограничение количества видимых тостов (`0` — без лимита) */
  limit?: number;
  /** Добавлять новые тосты в начало списка */
  newestOnTop?: boolean;
  /** Включить плотное наложение стека */
  stacked?: boolean;
  /** Значение по умолчанию для паузы автозакрытия по hover */
  pauseOnHover?: boolean;
  /** Значение по умолчанию для паузы автозакрытия при потере фокуса вкладки */
  pauseOnFocusLoss?: boolean;
  /** Значение по умолчанию для закрытия toast по клику на карточку */
  closeOnClick?: boolean;
  /** Значение по умолчанию для показа прогресс-бара времени */
  showProgressBar?: boolean;
}

/**
 * Опции вызова `showSnackbar`
 * @property duration - Автоскрытие в мс (по умолчанию 4000; `0` — не закрывать по таймеру)
 * @property actionLabel - Текст кнопки действия справа от сообщения
 * @property onAction - Обработчик клика по действию (после вызова snackbar закрывается)
 */
export interface ShowSnackbarOptions {
  duration?: number;
  actionLabel?: string;
  onAction?: () => void;
}

/**
 * Одна запись компактной полосы snackbar (данные для компонента `Snackbar`)
 * @property id - Уникальный идентификатор
 * @property message - Текст уведомления
 * @property duration - Длительность показа в мс (копия из опций при создании)
 * @property actionLabel - Подпись действия (опционально)
 * @property onAction - Колбэк действия (опционально)
 */
export interface SnackbarItem {
  id: string;
  message: string;
  duration: number;
  actionLabel?: string;
  onAction?: () => void;
}

/**
 * Значение контекста `SnackbarProvider` — возвращает хук `useSnackbar`
 */
export interface SnackbarContextValue {
  snackbars: SnackbarItem[];
  showSnackbar: (message: string, options?: ShowSnackbarOptions) => void;
  hideSnackbar: (id: string) => void;
  clearSnackbars: () => void;
}

/**
 * Возвращаемый тип хука `useSnackbar`
 */
export type UseSnackbarReturn = SnackbarContextValue;

/**
 * Позиция стека snackbar у нижнего края экрана
 */
export type SnackbarPlacement = 'bottom-center' | 'bottom-left' | 'bottom-right';

/**
 * Пропсы провайдера snackbar
 * @property children - Дерево приложения
 * @property placement - Выравнивание полосы (`bottom-center` по умолчанию)
 */
export interface SnackbarProviderProps {
  children?: ReactNode;
  placement?: SnackbarPlacement;
}

/**
 * Один пункт цепочки «хлебных крошек».
 * @property id - Стабильный ключ для списка (иначе используется индекс)
 * @property label - Текст или разметка пункта
 * @property href - URL ссылки (если задан — рендерится `<a>`)
 * @property target - Цель ссылки (`_blank` и т.д.)
 * @property rel - Явный `rel` (для `_blank` можно дополнить через логику компонента)
 * @property onClick - Клик по пункту (рендер `<button type="button">` со стилем ссылки, если нет `href`)
 * @property current - Явно текущая страница (`aria-current="page"`); иначе: последний пункт без `href` и без `onClick`
 * @property className - CSS-класс на элементе `li` пункта
 * @property disabled - Отключить ссылку/кнопку
 * @property icon - Иконка слева от подписи (макет Figma: «дом + Главная»)
 * @property crumbStyle - `plain` — только текст/иконка; `pill` — капсула с фоном; если не задано — у текущей страницы автоматически `pill`
 * @property ellipsis - Свернутый сегмент «…» в капсуле; обычно с `onClick`
 * @property ellipsisAriaLabel - Подпись для `aria-label` у сегмента `ellipsis` (доступность)
 */
export interface BreadcrumbItem {
  /** Уникальный идентификатор пункта */
  id?: string | number;
  /** Текст пункта */
  label: ReactNode;
  /** Адрес ссылки; вместе с `onClick` пункт рендерится ссылкой */
  href?: string;
  /** Значение `target` для ссылки */
  target?: React.HTMLAttributeAnchorTarget;
  /** Значение `rel` для ссылки */
  rel?: string;
  /** Обработчик клика; без `href` пункт рендерится кнопкой */
  onClick?: (event: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  /**
   * Признак текущей страницы. Если не задан, текущим считается последний пункт
   * без `href` и `onClick`
   */
  current?: boolean;
  /** CSS-класс пункта */
  className?: string;
  /** Отключить пункт: рендерится текстом с `aria-disabled` */
  disabled?: boolean;
  /** Иконка перед текстом пункта */
  icon?: ReactNode;
  /** Оформление текущего пункта: `pill` — капсула, `plain` — обычный текст */
  crumbStyle?: 'plain' | 'pill';
  /** Сегмент «…» для скрытых уровней; обычно используется с `onClick` */
  ellipsis?: boolean;
  /** Подпись кнопки «…» для скринридеров */
  ellipsisAriaLabel?: string;
}

/**
 * Пропсы компонента «хлебные крошки»: навигационная цепочка на `nav` / `ol`.
 */
export interface BreadcrumbProps extends BaseComponentProps {
  /** Цепочка пунктов (минимум один) */
  items: BreadcrumbItem[];
  /** Разделитель между пунктами (по умолчанию стрелка из иконки) */
  separator?: ReactNode;
  /** Подпись для `nav` (`aria-label`, по умолчанию «Навигационная цепочка») */
  ariaLabel?: string;
  /** Размер текста (`Size.SM` | `Size.MD` и т.д.) */
  size?: Size;
}

/**
 * Пропсы пагинации по страницам
 * @property totalPages - Всего страниц (если меньше 2, компонент не рендерится)
 * @property page - Текущая страница (1..totalPages), контролируемый режим
 * @property defaultPage - Начальная страница в неконтролируемом режиме (по умолчанию 1)
 * @property onPageChange - Вызывается при выборе страницы или «назад»/«вперёд»
 * @property siblingCount - Сколько номеров слева и справа от текущей (без учёта 1 и последней)
 * @property showPrevNext - Показывать кнопки предыдущая / следующая страница
 * @property variant - `default` — номера и «…»; `compact` — только стрелки и текущая страница между ними
 * @property size - Размер кнопок номеров
 * @property disabled - Отключить всю навигацию
 * @property ariaLabel - Подпись для `nav` (доступность)
 * @property className - CSS-класс на корневом `nav`
 */
export interface PaginationProps extends BaseComponentProps {
  totalPages: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  siblingCount?: number;
  showPrevNext?: boolean;
  /** Режим отображения списка страниц */
  variant?: 'default' | 'compact';
  size?: Size;
  disabled?: boolean;
  ariaLabel?: string;
  /**
   * Акцент активной страницы и focus-ring: пресет темы или CSS-цвет.
   * Default: `info`.
   */
  color?: ControlColor | string;
}

/**
 * Пропсы чекбокса
 * @property checked - Отмечен ли чекбокс
 * @property onChange - Обработчик изменения
 * @property label - Подпись рядом с квадратом чекбокса
 * @property fieldLabel - Подпись над чекбоксом — те же стили и семантика, что `label` у Input/TextArea
 * @property additionalLabel - Строка под `fieldLabel`, как `additionalLabel` у Input
 * @property formRequired - Индикатор * у `fieldLabel` и атрибут `required` у `input`
 * @property fullWidth - Растянуть контейнер поля на всю доступную ширину
 * @property disabled - Отключить чекбокс
 * @property size - Размер чекбокса
 * @property error - Сообщение об ошибке
 * @property indeterminate - Промежуточное состояние (частичный выбор); для DOM `input.indeterminate`
 * @property color - Акцент checked/indeterminate: пресет (`ControlColor`) или CSS-цвет; default `success`
 */
export interface CheckboxProps extends BaseComponentProps {
  /** Идентификатор DOM для `input` (иначе задаётся автоматически) */
  id?: string;
  checked?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  label?: ReactNode;
  /** Подпись над элементом управления — аналог `label` из Input/TextArea */
  fieldLabel?: ReactNode;
  /** Строка под `fieldLabel` — как `additionalLabel` у Input */
  additionalLabel?: ReactNode;
  /** Звезда обязательности у `fieldLabel` и атрибут `required` на `input` */
  formRequired?: boolean;
  fullWidth?: boolean;
  disabled?: boolean;
  size?: Size;
  error?: string;
  /** Успешное состояние — строка «Успешно» под полем, как у Input */
  success?: boolean;
  /** Подсказка под элементом управления — как `helperText` у Input */
  helperText?: string;
  /** Дополнительный текст ниже блока ошибок/подсказок — как `extraText` у Input */
  extraText?: string;
  indeterminate?: boolean;
  /**
   * Цвет квадрата во «вкл» / indeterminate: пресет темы или CSS-цвет.
   * Default: `success`.
   */
  color?: ControlColor | string;
}

/**
 * Группа чекбоксов с общей подписью (как `label`/`additionalLabel` у полей ввода).
 * @property label - заголовок группы над списком
 * @property additionalLabel — вторая строка под заголовком
 * @property required — индикатор * у заголовка
 * @property fullWidth — растянуть на ширину контейнера
 * @property helperText — текст под группой
 * @property error — ошибка группы
 * @property children — элементы управления (`Checkbox`)
 */
export interface CheckboxGroupProps extends BaseComponentProps {
  label?: ReactNode;
  additionalLabel?: ReactNode;
  required?: boolean;
  fullWidth?: boolean;
  helperText?: string;
  error?: string;
  success?: boolean;
  extraText?: string;
  children: ReactNode;
}

/**
 * Пропсы радиокнопки
 * @property checked - Выбрана ли радиокнопка
 * @property onChange - Обработчик изменения
 * @property label - Метка (`ReactNode`)
 * @property disabled - Отключить радиокнопку
 * @property error - Сообщение об ошибке
 * @property name - Имя группы радиокнопок
 * @property value - Значение радиокнопки
 */
export interface RadioProps extends BaseComponentProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: ReactNode;
  disabled?: boolean;
  error?: string;
  name: string;
  value: string;
}

/**
 * Пропсы радио кнопки (новый компонент)
 * @property checked - Выбрана ли радио кнопка
 * @property onChange - Обработчик изменения
 * @property label - Метка (`ReactNode`)
 * @property disabled - Отключить радио кнопку
 * @property size - Размер радио кнопки
 * @property name - Имя группы радио кнопок
 * @property value - Значение радио кнопки
 * @property error - Сообщение об ошибке
 */
/**
 * Варианты радиокнопки
 * Определяет визуальный стиль радиокнопки
 */
export enum RadioButtonVariant {
  FILLED = 'filled', // Полностью залитая кнопка (по умолчанию)
  OUTLINE = 'outline', // Кнопка с обводкой, без заливки
}

/**
 * Позиции лейбла для радиокнопки
 * Определяет расположение лейбла относительно кнопки
 */
export enum RadioButtonLabelPosition {
  RIGHT = 'right', // Справа от кнопки (по умолчанию)
  LEFT = 'left', // Слева от кнопки
  TOP = 'top', // Сверху от кнопки
  BOTTOM = 'bottom', // Снизу от кнопки
  NONE = 'none', // Без лейбла
}

export interface RadioButtonProps extends BaseComponentProps {
  /** Идентификатор DOM для `input` (иначе задаётся автоматически) */
  id?: string;
  checked?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onClick?: (event: React.MouseEvent<HTMLLabelElement>) => void; // Обработчик клика по кнопке или лейблу
  /** Подпись рядом с кружком опции */
  label?: ReactNode;
  /** Подпись над радиокнопкой — аналог верхнего `label` у Input/TextArea */
  fieldLabel?: ReactNode;
  /** Строка под `fieldLabel`, как `additionalLabel` у Input */
  additionalLabel?: ReactNode;
  /** Звезда у `fieldLabel` и усиление доступности через `required` на `input` */
  formRequired?: boolean;
  disabled?: boolean;
  size?: Size;
  name?: string;
  value?: string;
  error?: string; // Сообщение об ошибке
  helperText?: string; // Вспомогательный текст под радиокнопкой — как helperText у Input
  /** Успешное состояние поля («Успешно» под контролом), порядок как у Input */
  success?: boolean;
  /**
   * Текст под полем целиком — аналог `extraText` у Input (ниже ошибки/хелпа).
   * Не путать с `extraText` у строки опции рядом с лейблом.
   */
  extraFooterText?: string;
  tooltip?: React.ReactNode; // Подсказка, отображаемая при наведении
  tooltipPosition?: TooltipPosition; // Позиция подсказки
  required?: boolean; // Показывает индикатор обязательности поля
  variant?: RadioButtonVariant; // Вариант отображения: filled (залитая) или outline (с обводкой)
  extraText?: string; // Дополнительный текст (подсказка), который выводится нижней строкой
  readOnly?: boolean; // Только для чтения, в этом варианте кнопка будет неактивна, но лейбл будет оставаться без изменений
  labelPosition?: RadioButtonLabelPosition; // Позиция лейбла относительно кнопки: right (по умолчанию), left, top, bottom, none
  leftIcon?: React.ReactNode; // Иконка слева от радиокнопки
  rightIcon?: React.ReactNode; // Иконка справа от радиокнопки
  fullWidth?: boolean; // Растягивает радиокнопку на всю доступную ширину
  status?: 'success' | 'error' | 'warning'; // Визуальный статус радиокнопки
  /**
   * Цвет круга во «вкл» (если нет `error` / `status`): пресет темы или CSS-цвет.
   * Default: `success`.
   */
  color?: ControlColor | string;
}

/**
 * Ориентация группы радиокнопок
 */
export enum RadioButtonGroupOrientation {
  HORIZONTAL = 'horizontal', // Горизонтальное расположение (по умолчанию)
  VERTICAL = 'vertical', // Вертикальное расположение
}

/**
 * Опция для RadioButtonGroup
 * Содержит все пропсы для отдельной радиокнопки
 */
export interface RadioButtonGroupOption extends Omit<
  RadioButtonProps,
  'checked' | 'onChange' | 'name' | 'disabled' | 'readOnly'
> {
  value: string; // Значение опции (обязательно)
  label: ReactNode; // Лейбл опции (обязательно)
  disabled?: boolean; // Отключить конкретную опцию (переопределяет disabled группы)
  readOnly?: boolean; // Только для чтения конкретной опции (переопределяет readOnly группы)
}

/**
 * Пропсы для группы радиокнопок
 * @property options - Массив опций для радиокнопок
 * @property value - Активное значение (value выбранной опции)
 * @property onChange - Обработчик изменения значения
 * @property onClick - Обработчик клика по опции
 * @property label - Лейбл для всей группы (как `label` у Input)
 * @property additionalLabel - Строка под заголовком группы
 * @property disabled - Отключить всю группу
 * @property readOnly - Только для чтения (вся группа)
 * @property orientation - Ориентация группы: horizontal или vertical
 * @property name - Имя группы (автоматически генерируется, если не указано)
 * @property error - Сообщение об ошибке для группы или отдельных опций
 * @property helperText - Вспомогательный текст для группы
 * @property required - Показывает, что группа обязательна для заполнения
 * @property tooltip - Подсказка для группы радиокнопок
 * @property fullWidth - Растягивает группу на всю доступную ширину
 */
export interface RadioButtonGroupProps extends BaseComponentProps {
  options: RadioButtonGroupOption[]; // Массив опций для радиокнопок
  value?: string; // Активное значение
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void; // Обработчик изменения
  onClick?: (value: string, option: RadioButtonGroupOption) => void; // Обработчик клика
  label?: ReactNode; // Лейбл для всей группы
  /** Строка под заголовком группы (`additionalLabel` как у Input) */
  additionalLabel?: ReactNode;
  disabled?: boolean; // Отключить всю группу
  readOnly?: boolean; // Только для чтения (вся группа)
  orientation?: RadioButtonGroupOrientation; // Ориентация группы
  name?: string; // Имя группы (автоматически генерируется, если не указано)
  size?: Size; // Размер радиокнопок в группе
  variant?: RadioButtonVariant; // Вариант радиокнопок в группе
  labelPosition?: RadioButtonLabelPosition; // Позиция лейбла для радиокнопок в группе
  error?: string | string[]; // Сообщение об ошибке для группы (строка) или отдельных опций (массив)
  helperText?: string; // Вспомогательный текст для группы
  success?: boolean; // Успешное состояние группы («Успешно»), как у Input
  /** Текст под всем блоком сообщений группы — как `extraText` у Input */
  extraText?: string;
  required?: boolean; // Показывает, что группа обязательна для заполнения
  tooltip?: React.ReactNode; // Подсказка для группы радиокнопок
  tooltipPosition?: TooltipPosition; // Позиция подсказки
  fullWidth?: boolean; // Растягивает группу на всю доступную ширину
}

/**
 * Пропсы для диапазона дат/времени
 */
export interface DateTimeRange {
  start: string;
  end: string;
}

/**
 * Пропсы поля даты и времени (`DateTimeInput`).
 * Объединяет календарь из **DateInput** и выбор времени из **TimeInput** в одном попапе.
 * Крестик очистки: `displayClearIcon`, `onClearIconClick`, `clearIconProps` из `BaseInputProps`.
 *
 * ### Черновик пикера
 * - `onPickerChange` — колбэк изменений в попапе до `onChange` (см. `DateTimePickerDraftContext`).
 * - `modifyPickerValue` — модификатор черновика перед `onPickerChange`.
 * - `deferPickerCommit` — отложить запись в поле до «Применить» / «OK`.
 */
export interface DateTimeInputProps extends Omit<BaseInputProps, 'value' | 'onChange' | 'size'> {
  value?: string | DateTimeRange;
  onChange?: (value: string | DateTimeRange) => void;
  /** Размер поля (в `DateTimeInput` по умолчанию `Size.SM`) */
  size?: Size;
  /** Режим: `false` — одно значение, `true` — диапазон `{ start, end }` */
  range?: boolean;
  minDate?: Date;
  maxDate?: Date;
  showIcon?: boolean;
  icon?: React.ReactNode;
  renderTopPanel?: () => React.ReactNode;
  renderBottomPanel?: () => React.ReactNode;
  status?: 'error' | 'success' | 'warning';
  disabledDates?: Date[];
  disabledDays?: number[];
  disabledMonths?: number[];
  disabledYears?: number[];
  showSeconds?: boolean;
  minuteStep?: number;
  secondStep?: number;
  disabledTimes?: string[];
  disabledHours?: number[];
  disabledMinutes?: number[];
  disabledSeconds?: number[];
  /** Формат отображения (по умолчанию `DD.MM.YYYY HH:mm`) */
  format?: string;
  showDateRollers?: boolean;
  calendarMonthYearLayout?: 'combined' | 'split';
  calendarFullWidth?: boolean;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  /**
   * Изменения в попапе до записи в `onChange` поля.
   * При каждом выборе даты или времени; с `deferPickerCommit` поле обновляется только по «Применить» / «OK».
   */
  onPickerChange?: (draft: string | DateTimeRange, context: DateTimePickerDraftContext) => void;
  /**
   * Модификатор черновика пикера (например, сдвинуть конец диапазона от начала).
   * Верните новое значение или `undefined`, чтобы оставить черновик без изменений.
   */
  modifyPickerValue?: (
    draft: string | DateTimeRange,
    context: DateTimePickerDraftContext,
  ) => string | DateTimeRange | undefined;
  /**
   * Не применять выбор пикера к полю до «Применить» / «OK».
   * По умолчанию `true`, если задан `onPickerChange` или `modifyPickerValue`.
   */
  deferPickerCommit?: boolean;
  /**
   * Режим `label`. По умолчанию `field` — как у `Input` / `Select` (без `padding-top: 10px` на корне).
   * `floating` — прежний absolute-лейбл; `padding-top: 10px` только при `label` / `additionalLabel`.
   */
  labelVariant?: InputLabelVariant;
}

/**
 * Пропсы `DateTimeInputRange` — алиас для `DateTimeInput` с `range: true`.
 */
export interface DateTimeInputRangeProps extends Omit<
  DateTimeInputProps,
  'range' | 'value' | 'onChange'
> {
  value?: DateTimeRange;
  onChange?: (range: DateTimeRange) => void;
}

/**
 * Фаза изменения черновика в календаре `DateInput`.
 */
export type DatePickerDraftPhase = 'pick' | 'apply' | 'clear';

/**
 * Фаза изменения черновика в пикере `TimeInput`.
 */
export type TimePickerDraftPhase = 'pick' | 'apply' | 'clear';

/**
 * Фаза изменения черновика в пикере `DateTimeInput`.
 */
export type DateTimePickerDraftPhase = 'pick' | 'apply' | 'clear';

/**
 * Контекст колбэков `onPickerChange` / `modifyPickerValue` у `DateInput`.
 * @property phase — этап: выбор, применение или очистка
 * @property range — режим диапазона
 * @property format — формат отображения поля
 */
export interface DatePickerDraftContext {
  phase: DatePickerDraftPhase;
  range: boolean;
  format: string;
}

/**
 * Контекст колбэков `onPickerChange` / `modifyPickerValue` у `TimeInput`.
 * @property phase — этап: выбор, применение или очистка
 * @property range — режим диапазона
 * @property format — формат отображения поля
 */
export interface TimePickerDraftContext {
  phase: TimePickerDraftPhase;
  range: boolean;
  format: string;
}

/**
 * Контекст колбэков `onPickerChange` / `modifyPickerValue` у `DateTimeInput`.
 * @property phase — этап: выбор, применение или очистка
 * @property range — режим диапазона
 * @property format — формат отображения поля
 */
export interface DateTimePickerDraftContext {
  phase: DateTimePickerDraftPhase;
  range: boolean;
  format: string;
}

/**
 * Режим подписи поля ввода.
 * `field` — обычный лейбл в потоке документа, как у `Input` / `Select`, без `padding-top: 10px` на корне.
 * `floating` — абсолютный лейбл в ряду фиксированной высоты; `padding-top: 10px` только если
 * передан `label` или `additionalLabel`.
 */
export type InputLabelVariant = 'field' | 'floating';

/**
 * Точность значения и пикера `DateInput`.
 * - `day` — календарь с днями, `onChange` отдаёт `YYYY-MM-DD`
 * - `month` — список месяцев, `onChange` отдаёт `YYYY-MM`
 * - `year` — список годов, `onChange` отдаёт `YYYY`
 * - `monthYear` — списки месяца и года, `onChange` отдаёт `YYYY-MM`
 * - `week` — недели выбранного месяца, `onChange` отдаёт `YYYY-MM-W2`
 */
export type DateInputPrecision = 'day' | 'month' | 'year' | 'monthYear' | 'week';

/**
 * Как нумеровать недели внутри месяца (`precision="week"`).
 * - `calendar` — календарные недели с понедельника (по умолчанию)
 * - `chunks` — фиксированные семёрки от 1-го числа (1–7, 8–14, …)
 */
export type WeekOfMonthMode = 'calendar' | 'chunks';

/**
 * Пропсы поля даты (`DateInput`).
 * Крестик очистки: `displayClearIcon`, `onClearIconClick`, `clearIconProps` из `BaseInputProps`.
 * Составное поле (InputEx): `prefix`, `suffix` — те же слоты, что у `Input` (см. `InputFieldShell`).
 *
 * ### Черновик пикера
 * - `onPickerChange` — колбэк изменений в календаре до `onChange` (см. `DatePickerDraftContext`).
 * - `modifyPickerValue` — модификатор черновика перед `onPickerChange`.
 * - `deferPickerCommit` — отложить запись в поле до «Применить» / «OK`.
 */
export interface DatePickerProps extends Omit<BaseInputProps, 'value' | 'onChange' | 'size'> {
  value?: string | DateTimeRange;
  onChange?: (value: string | DateTimeRange) => void;
  /** Размер поля (в `DateInput` по умолчанию `Size.SM`) */
  size?: Size;
  /**
   * Точность выбора. По умолчанию `day` — полный календарь.
   * `month` / `year` / `monthYear` / `week` убирают сетку дней и меняют строку `onChange`.
   */
  precision?: DateInputPrecision;
  /**
   * Нумерация недель при `precision="week"`.
   * По умолчанию `calendar` — недели с понедельника; `chunks` — 1–7, 8–14, …
   */
  weekOfMonthMode?: WeekOfMonthMode;
  range?: boolean; // Определяет режим работы: false = single, true = range
  minDate?: Date;
  maxDate?: Date;
  showIcon?: boolean;
  icon?: React.ReactNode; // Кастомная иконка для отображения вместо стандартной
  renderTopPanel?: () => React.ReactNode; // Кастомная панель вверху над календарем
  renderBottomPanel?: () => React.ReactNode; // Кастомная панель внизу под календарем
  status?: 'error' | 'success' | 'warning'; // Статус компонента для изменения цвета бордера
  disabledDates?: Date[]; // Массив дизейбленных дат
  disabledDays?: number[]; // Массив дизейбленных дней недели (0 = воскресенье, 1 = понедельник, ..., 6 = суббота)
  disabledMonths?: number[]; // Массив дизейбленных месяцев (0 = январь, 1 = февраль, ..., 11 = декабрь)
  disabledYears?: number[]; // Массив дизейбленных годов
  segmented?: boolean; // Определяет режим ввода: false = обычный input, true = сегментированный ввод
  format?: string; // Формат отображения даты (например, 'DD.MM.YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD')
  /** Роллеры день/месяц/год над сеткой в попапе (макет Figma) */
  showDateRollers?: boolean;
  /** Два триггера «месяц» и «год» в шапке календаря вместо одного списка */
  calendarMonthYearLayout?: CalendarMonthYearLayout;
  /** Растянуть выпадающий календарь на ширину поля ввода */
  calendarFullWidth?: boolean;
  /** Слот слева от поля даты в одной рамке (как `Input.prefix`). */
  prefix?: React.ReactNode;
  /** Слот справа от поля даты в одной рамке (как `Input.suffix`). */
  suffix?: React.ReactNode;
  /**
   * Изменения в календаре до записи в `onChange` поля.
   * Для диапазона — при каждом выборе дня; для одиночной даты — если включён отложенный коммит.
   */
  onPickerChange?: (draft: string | DateTimeRange, context: DatePickerDraftContext) => void;
  /**
   * Модификатор черновика пикера (например, сдвинуть конец диапазона от начала).
   * Верните новое значение или `undefined`, чтобы оставить черновик без изменений.
   */
  modifyPickerValue?: (
    draft: string | DateTimeRange,
    context: DatePickerDraftContext,
  ) => string | DateTimeRange | undefined;
  /**
   * Не применять выбор календаря к полю до «Применить» / «OK».
   * По умолчанию `true`, если задан `onPickerChange` или `modifyPickerValue`.
   */
  deferPickerCommit?: boolean;
  /**
   * Режим `label`. По умолчанию `field` — те же токены и геометрия, что у `Input` / `Select`
   * (без `padding-top: 10px` на корне).
   * `floating` сохраняет прежний absolute-лейбл; резерв `padding-top: 10px` только при
   * переданном `label` / `additionalLabel`.
   */
  labelVariant?: InputLabelVariant;
}

/**
 * Диапазон времени
 */
export interface TimeRange {
  start: string; // HH:mm:ss
  end: string; // HH:mm:ss
}

/**
 * Пропсы компонента выбора времени
 * @property value - Значение времени (строка в формате HH:mm:ss или объект TimeRange для диапазона)
 * @property onChange - Обработчик изменения значения
 * @property label - Метка поля (`ReactNode`, наследуется из `BaseInputProps`)
 * @property placeholder - Плейсхолдер
 * @property disabled - Отключить поле
 * @property size - Размер поля (в компоненте по умолчанию `Size.SM`)
 * @property error - Сообщение об ошибке
 * @property range - Режим работы: false = одиночное время, true = диапазон времени
 * @property minTime - Минимальное время
 * @property maxTime - Максимальное время
 * @property showIcon - Показывать ли иконку
 * @property showSeconds - Показывать ли секунды
 * @property minuteStep - Шаг для минут (по умолчанию 1)
 * @property secondStep - Шаг для секунд (по умолчанию 1)
 * @property disabledTimes - Массив дизейбленных времен (строки в формате HH:mm или HH:mm:ss)
 * @property disabledHours - Массив дизейбленных часов (числа от 0 до 23)
 * @property disabledMinutes - Массив дизейбленных минут (числа от 0 до 59)
 * @property disabledSeconds - Массив дизейбленных секунд (числа от 0 до 59)
 * @remarks Крестик очистки: `displayClearIcon`, `onClearIconClick` и `clearIconProps` из `BaseInputProps`.
 * Составное поле: `prefix`, `suffix` — как у `Input` (`InputFieldShell`).
 *
 * ### Черновик пикера
 * - `onPickerChange` — колбэк изменений в пикере до `onChange` (см. `TimePickerDraftContext`).
 * - `modifyPickerValue` — модификатор черновика перед `onPickerChange`.
 * - `deferPickerCommit` — отложить запись в поле до «Применить» / «OK`.
 */
export interface TimeInputProps extends Omit<BaseInputProps, 'value' | 'onChange' | 'size'> {
  value?: string | TimeRange;
  onChange?: (value: string | TimeRange) => void;
  size?: Size;
  range?: boolean; // Определяет режим работы: false = single, true = range
  minTime?: Date;
  maxTime?: Date;
  showIcon?: boolean;
  icon?: React.ReactNode; // Кастомная иконка для отображения вместо стандартной
  renderTopPanel?: () => React.ReactNode; // Кастомная панель вверху над пикером времени
  renderBottomPanel?: () => React.ReactNode; // Кастомная панель внизу под пикером времени
  status?: 'error' | 'success' | 'warning'; // Статус компонента для изменения цвета бордера
  showSeconds?: boolean;
  minuteStep?: number;
  secondStep?: number;
  disabledTimes?: string[]; // Массив дизейбленных времен (например, ['15:30', '16:45'])
  disabledHours?: number[]; // Массив дизейбленных часов (например, [0, 1, 2])
  disabledMinutes?: number[]; // Массив дизейбленных минут (например, [0, 15, 30, 45])
  disabledSeconds?: number[]; // Массив дизейбленных секунд (например, [0, 30])
  segmented?: boolean; // Определяет режим ввода: false = обычный input, true = сегментированный ввод
  format?: string; // Формат отображения времени (например, 'HH:mm', 'HH:mm:ss', 'h:mm A')
  /** Слот слева от поля времени в одной рамке (как `Input.prefix`). */
  prefix?: React.ReactNode;
  /** Слот справа от поля времени в одной рамке (как `Input.suffix`). */
  suffix?: React.ReactNode;
  /**
   * Изменения в пикере до записи в `onChange` поля.
   * Для диапазона — при каждом выборе часа/минуты/секунды; для одиночного времени — если включён отложенный коммит.
   */
  onPickerChange?: (draft: string | TimeRange, context: TimePickerDraftContext) => void;
  /**
   * Модификатор черновика пикера (например, сдвинуть конец диапазона от начала).
   * Верните новое значение или `undefined`, чтобы оставить черновик без изменений.
   */
  modifyPickerValue?: (
    draft: string | TimeRange,
    context: TimePickerDraftContext,
  ) => string | TimeRange | undefined;
  /**
   * Не применять выбор пикера к полю до «Применить» / «OK».
   * По умолчанию `true`, если задан `onPickerChange` или `modifyPickerValue`.
   */
  deferPickerCommit?: boolean;
  /**
   * Режим `label`. По умолчанию `field` — как у `Input` / `Select` (без `padding-top: 10px` на корне).
   * `floating` — прежний absolute-лейбл; `padding-top: 10px` только при `label` / `additionalLabel`.
   */
  labelVariant?: InputLabelVariant;
}

/**
 * Пропсы переключателя (Switch)
 * @property checked - Контролируемое состояние «вкл»
 * @property defaultChecked - Начальное состояние в неконтролируемом режиме
 * @property onChange - Событие от нативного `input` (`ChangeEvent`, `target.checked`)
 * @property label - Подпись рядом с треком
 * @property labelPosition - Сторона подписи относительно трека
 * @property disabled - Отключение
 * @property size - Размер трека и бегунка (`Size`)
 * @property error - Текст ошибки под компонентом
 * @property fullWidth - Растянуть строку на ширину контейнера (подпись + трек)
 * @property name - Имя поля для форм
 * @property id - Явный id (иначе генерируется внутри компонента)
 * @property color - Цвет включённого трека: пресет (`primary` | `success` | `error` | `warning` | `info`) или произвольный CSS-цвет; по умолчанию `success`
 */
/**
 * Пресеты акцентного цвета контролов выбора (Switch, Checkbox, RadioButton).
 * Мапятся на токены темы; `error` → `theme.colors.danger`.
 */
export type ControlColor = 'primary' | 'success' | 'error' | 'warning' | 'info';

/** @deprecated Алиас `ControlColor` для обратной совместимости */
export type SwitchColor = ControlColor;

export interface SwitchProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size' | 'role' | 'color'
> {
  checked?: boolean;
  defaultChecked?: boolean;
  label?: ReactNode;
  labelPosition?: 'left' | 'right';
  disabled?: boolean;
  size?: Size;
  error?: string;
  fullWidth?: boolean;
  /**
   * Цвет трека во «вкл»: пресет темы или CSS-цвет (`#hex`, `rgb()`, …).
   * Default: `success` (зелёный, как раньше).
   */
  color?: ControlColor | string;
}

/**
 * Пропсы текстовой области
 * @property value - Значение текстовой области
 * @property onChange - Обработчик изменения
 * @property placeholder - Плейсхолдер
 * @property label - Метка (`ReactNode`)
 * @property error - Сообщение об ошибке
 * @property disabled - Отключить текстовую область
 * @property rows - Количество строк
 * @property size - Размер текстовой области
 * @property fullWidth - Растягивает на всю ширину
 */
export interface TextareaProps extends BaseComponentProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: ReactNode;
  error?: string;
  disabled?: boolean;
  rows?: number;
  size?: Size;
  fullWidth?: boolean;
}

/**
 * Варианты бокового меню (раскладка)
 */
export enum SidemenuVariant {
  EXPANDED = 'expanded', // Развёрнутая панель
  COLLAPSED = 'collapsed', // Свернутая панель
}

/** Горизонтальное положение боковой панели относительно экрана */
export enum SidemenuHorizontalPlacement {
  /** У левого края вьюпорта */
  LEFT = 'left',
  /** У правого края вьюпорта */
  RIGHT = 'right',
}

/**
 * Вертикальное выравнивание.
 * Плавающая панель (**edgeAttached** = false): двигается вся колонна.
 * У края (**edgeAttached** = true): колонна на всю высоту, выравнивается блок пунктов меню внутри.
 */
export enum SidemenuVerticalAlignment {
  TOP = 'top',
  CENTER = 'center',
  BOTTOM = 'bottom',
}

/**
 * Элемент бокового меню
 * @property id - Уникальный идентификатор
 * @property label - Подпись элемента (`ReactNode`)
 * @property icon - Иконка элемента
 * @property active - Активен ли элемент
 * @property notificationCount - Количество уведомлений
 * @property onClick - Обработчик клика
 * @property status — статус пункта (см. {@link NavigationMenuItemStatus})
 * @property loading — загрузка пункта
 * @property skeleton — скелетон вместо содержимого
 * @property isVisible — видимость строки с анимацией
 * @property items — вложенные пункты меню (несколько уровней); id уникальны во всём дереве
 * @property hint — см. {@link NavigationMenuItemProps.hint}
 * @property tooltip — см. {@link NavigationMenuItemProps.tooltip}
 * @property popover — см. {@link NavigationMenuItemProps.popover}
 * @property popoverActivateNavigation — см. {@link NavigationMenuItemProps.popoverActivateNavigation}
 */
export interface SidemenuItem {
  id: string;
  label: ReactNode;
  icon?: React.ReactNode;
  active?: boolean;
  notificationCount?: number;
  onClick?: () => void;
  status?: NavigationMenuItemStatus;
  loading?: boolean;
  skeleton?: boolean;
  isVisible?: boolean;
  items?: SidemenuItem[];
  hint?: Omit<HintProps, 'children'>;
  tooltip?: Omit<TooltipProps, 'children'>;
  popover?: Omit<PopoverProps, 'trigger'>;
  popoverActivateNavigation?: boolean;
  /** Кратковременная подсветка-пульс строки (например, после добавления в dynamicHeight) */
  highlightPulse?: boolean;
}

/**
 * Пропсы бокового меню
 * @property items - Список пунктов меню
 * @property logo - Блок логотипа в шапке (иконка и заголовок), если не задан **logoSlot**
 * @property logoSlot — произвольный контент вместо разметки из **logo** (имеет приоритет над **logo.icon** / **logo.title**)
 * @property variant - Состояние (развёрнуто/свернуто); при expandInteraction ≠ none задаёт только начальный вид и работает в паре с раскрытием
 * @property onItemClick - Обработчик клика по пункту
 * @property expandInteraction — см. {@link NavigationMenuProps.expandInteraction}
 * @property expanded — контролируемое раскрытие панели (ширина + подписи)
 * @property defaultExpanded — начальное раскрытие при интерактивном режиме
 * @property onExpand — после разворота панели
 * @property onCollapse — после сворачивания панели
 * @property onExpandedChange — контролируемый режим: запрос смены expanded
 * @property expandCompactWidth — ширина компактной панели (px), по умолчанию 100
 * @property expandExpandedWidth — ширина развёрнутой панели (px), по умолчанию 310
 * @property offScreenHoverReveal — панель скрыта за левым краём; узкая зона у края экрана по hover показывает меню (анимация)
 * @property offScreenEdgeWidth — ширина hover-зоны у левого края (px)
 * @property offScreenRevealed — контролируемая видимость панели с экрана
 * @property defaultOffScreenRevealed — начальное состояние видимости
 * @property onOffScreenRevealedChange — смена видимости (контролируемый режим)
 * @property onOffScreenShow — после появления панели
 * @property onOffScreenHide — после скрытия панели
 * @property offScreenZIndex — слой над контентом (по умолчанию 1030)
 * @property offScreenHideDelayMs — задержка перед скрытием после ухода курсора (мс, по умолчанию 1500)
 * @property expandToggleRender — кнопка в шапке: **isExpanded**, **toggleExpanded**
 * @property onExpandToggleClick — до смены состояния; у встроенной кнопки можно отменить через **preventDefault**
 * @property dynamicHeight — динамическая высота по содержимому с анимацией пунктов
 * @property dynamicHeightInsetPx — отступ для max-height (px)
 * @property footer — нижний слот панели: произвольный контент (второе меню, действия и т.д.)
 * @property slotStyles — **header** / **body** / **footer**: высота, flex, overflow (см. {@link SidemenuSlotStyles})
 */
/** Стили зон {@link Sidemenu}: шапка (лого + разделитель), средний блок навигации, нижний слот */
export type SidemenuSlotStyles = {
  /** Зона шапки: строка логотипа и разделитель под ней */
  header?: React.CSSProperties;
  /** Средняя колонка с основным {@link NavigationMenu} */
  body?: React.CSSProperties;
  /** Обёртка содержимого **footer** (под разделителем перед футером) */
  footer?: React.CSSProperties;
};

export interface SidemenuProps extends BaseComponentProps {
  items: SidemenuItem[];
  logo?: {
    icon?: React.ReactNode;
    title?: string;
  };
  /**
   * Левая часть шапки вместо связки **logo.icon** + **logo.title**: любой ReactNode (свой логотип, доп. контролы).
   * Если задан, **logo.icon** и **logo.title** в шапке не выводятся.
   */
  logoSlot?: React.ReactNode;
  /**
   * Нижняя область боковой панели под основным списком: можно передать другое меню, кнопки и т.п.
   * Обёртка задаёт отступы и **не** участвует в переключении раскрытия по клику по оболочке (`data-prevent-navigation-expand-toggle`).
   */
  footer?: React.ReactNode;
  /**
   * Подстройка вёрстки зон панели: **height**, **minHeight**, **maxHeight**, **overflow**, **flex** и т.д.
   * Мержится поверх встроенных стилей (у среднего блока по умолчанию **flex: 1** и **minHeight: 0**).
   */
  slotStyles?: SidemenuSlotStyles;
  /**
   * Панель как колонка у левого края экрана: без скруглений и тени «карточки», только вертикальная линия справа;
   * высота на весь вьюпорт (**min-height: 100vh**), без отступа от кромки. Для корневого лейаута: обёртка `display: flex; min-height: 100vh`.
   * Полностью совместима с **expandInteraction**, **offScreenHoverReveal** и связанными колбэками показа/скрытия.
   */
  edgeAttached?: boolean;
  /**
   * Горизонталь: левый или правый край экрана (плавающая панель, **offScreenHoverReveal**, **edgeAttached** — граница с нужной стороны).
   * @default SidemenuHorizontalPlacement.LEFT
   */
  horizontalPlacement?: SidemenuHorizontalPlacement;
  /**
   * Вертикаль: верх / центр / низ.
   * Без **edgeAttached** — позиция всей панели; с **edgeAttached** — выравнивание блока пунктов меню внутри колонны (**header** / **footer** остаются у краёв панели).
   * @default SidemenuVerticalAlignment.TOP
   */
  verticalAlignment?: SidemenuVerticalAlignment;
  variant?: SidemenuVariant;
  /** Контролируемый выбранный пункт (id); если не задан — из флага `active` в `items` */
  activeItemId?: string;
  onItemClick?: (item: SidemenuItem) => void;
  /**
   * Проброс в {@link NavigationMenu}: flyout вложенности в compact.
   * @default true (как у NavigationMenu)
   */
  collapsedNestedFlyout?: boolean;
  /**
   * Проброс в {@link NavigationMenu}: авто-раскрытие аккордеона по activeId в развёрнутой колонке.
   * На collapsed flyout не влияет.
   */
  autoExpandNestedOnActive?: boolean;
  expandInteraction?: NavigationMenuExpandInteraction;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpand?: () => void;
  onCollapse?: () => void;
  onExpandedChange?: (expanded: boolean) => void;
  expandCompactWidth?: number;
  expandExpandedWidth?: number;
  offScreenHoverReveal?: boolean;
  offScreenEdgeWidth?: number;
  offScreenRevealed?: boolean;
  defaultOffScreenRevealed?: boolean;
  onOffScreenRevealedChange?: (revealed: boolean) => void;
  onOffScreenShow?: () => void;
  onOffScreenHide?: () => void;
  offScreenZIndex?: number;
  /** Задержка перед скрытием панели после mouseleave (мс) */
  offScreenHideDelayMs?: number;
  /** Рендер кнопки «развернуть / свернуть» панель (подписи + ширина); см. {@link SidemenuExpandToggleRenderContext} */
  expandToggleRender?: (context: SidemenuExpandToggleRenderContext) => React.ReactNode;
  /**
   * Перед сменой состояния панели: клик по **встроенной** кнопке (`event` задан) или вызов **toggleExpanded** из **expandToggleRender** (`event === null`).
   * Для встроенной кнопки: `event.preventDefault()` отменяет переключение.
   */
  onExpandToggleClick?: (event: React.MouseEvent<Element> | null, nextExpanded: boolean) => void;
  /**
   * Встроенная кнопка в шапке дополнительно к режиму **CLICK** / **HOVER** (дублирует переключение).
   * Режим **TOGGLE_BUTTON** уже показывает такую кнопку по умолчанию.
   */
  showExpandToggleButton?: boolean;
  /**
   * Динамическая высота панели по содержимому с layout-анимацией и AnimatePresence для пунктов.
   * **max-height**: `min(100vh - inset×2, 100% - inset×2)`; при переполнении — прокрутка body.
   * @default false
   */
  dynamicHeight?: boolean;
  /**
   * Отступ от краёв родителя / вьюпорта для расчёта max-height (px).
   * @default 16
   */
  dynamicHeightInsetPx?: number;
}

/** Контекст для {@link SidemenuProps.expandToggleRender} */
export type SidemenuExpandToggleRenderContext = {
  /** Панель в развёрнутом виде (подписи и полная ширина) */
  isExpanded: boolean;
  /** Переключить панель (учитывает {@link SidemenuProps.onExpandToggleClick} только без события отмены) */
  toggleExpanded: () => void;
};

/**
 * Пропсы переключателя темы
 * Переключает светлую и тёмную палитру, сохраняя текущий вариант оформления.
 */
export type ThemeToggleProps = BaseComponentProps;

/**
 * Пропсы переключателя варианта оформления (standard / glass).
 * @property showLabel - Показывать текстовую подпись над select
 * @property label - Текст подписи
 * @property ariaLabel - Подпись для скринридеров
 */
export type ThemeVariantSelectorProps = BaseComponentProps & {
  showLabel?: boolean;
  label?: string;
  ariaLabel?: string;
};

/**
 * Пропсы переключателя каталога тем (N тем).
 * @property showLabel - Показывать текстовую подпись над select
 * @property label - Текст подписи
 */
export type ThemeSelectorProps = BaseComponentProps & {
  showLabel?: boolean;
  label?: string;
  /** Подпись для скринридеров (атрибут `aria-label` у select) */
  ariaLabel?: string;
};

/**
 * Пропсы иконки
 * @property name - Название иконки
 * @property size - Размер иконки
 * @property color - Цвет иконки
 * @property variant - Набор иконок (plainer или iconex)
 */
export interface IconProps extends BaseComponentProps {
  name: IconName;
  size?: IconSize;
  color?: string;
  // variant?: IconVariant;
}

/**
 * Режимы работы сетки
 */
export enum GridMode {
  FULLSCREEN = 'fullscreen', // Полноэкранный режим
  CONTAINER = 'container', // Контейнерный режим
}

/**
 * Точки останова для адаптивной сетки
 * Определяет поведение на разных размерах экрана
 */
export interface GridBreakpoint {
  xs?: number | string; // Extra small (мобильные)
  sm?: number | string; // Small (планшеты)
  md?: number | string; // Medium (маленькие десктопы)
  lg?: number | string; // Large (средние десктопы)
  xl?: number | string; // Extra large (большие экраны)
}

/**
 * Пропсы сетки (Grid)
 * Компонент для создания адаптивных макетов
 * @property mode - Режим работы сетки
 * @property container - Контейнер для элементов сетки
 * @property columns - Количество колонок
 * @property rows - Количество строк
 * @property gap - Отступы между элементами
 * @property rowGap - Отступы между строками
 * @property columnGap - Отступы между колонками
 * @property justifyContent - Выравнивание по горизонтали
 * @property alignItems - Выравнивание по вертикали
 * @property width - Ширина сетки
 * @property height - Высота сетки
 * @property minHeight - Минимальная высота
 * @property maxHeight - Максимальная высота
 * @property autoFit - Автоматическое размещение элементов
 * @property autoFill - Автоматическое заполнение
 * @property minColumnWidth - Минимальная ширина колонки
 * @property maxColumnWidth - Максимальная ширина колонки
 */
export interface GridProps extends BaseComponentProps {
  // Основные настройки
  /** Режим работы сетки: `container` ограничивает ширину контейнером, `fullscreen` — на всю ширину */
  mode?: GridMode;
  /** Использовать режим контейнера вместо полноэкранного */
  container?: boolean;

  // Колонки и строки
  /** Число колонок: число, CSS-строка или объект `GridBreakpoint` с точками останова */
  columns?: number | string | GridBreakpoint;
  /** Число строк: число, CSS-строка или объект `GridBreakpoint` с точками останова */
  rows?: number | string | GridBreakpoint;

  // Отступы
  /** Отступ между ячейками по обеим осям */
  gap?: number | string | GridBreakpoint;
  /** Отступ между строками */
  rowGap?: number | string | GridBreakpoint;
  /** Отступ между колонками */
  columnGap?: number | string | GridBreakpoint;

  // Выравнивание
  /** Распределение колонок по горизонтали */
  justifyContent?:
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly';
  /** Выравнивание ячеек по вертикали внутри строки */
  alignItems?: 'start' | 'end' | 'center' | 'stretch' | 'baseline';

  // Размеры
  /** Ширина сетки */
  width?: string | number;
  /** Высота сетки; без неё выравнивание по вертикали не видно */
  height?: string | number;
  /** Минимальная высота сетки */
  minHeight?: string | number;
  /** Максимальная высота сетки */
  maxHeight?: string | number;

  // Дополнительные настройки
  /** Подгонять число колонок под ширину контейнера (`auto-fit`) */
  autoFit?: boolean;
  /** Заполнять строку колонками с сохранением пустых треков (`auto-fill`) */
  autoFill?: boolean;
  /** Минимальная ширина колонки в режимах `autoFit` и `autoFill` */
  minColumnWidth?: string | number;
  /** Максимальная ширина колонки */
  maxColumnWidth?: string | number;

  // Стили
  /** Инлайн-стили корневого элемента сетки */
  style?: React.CSSProperties;
}

/**
 * Пропсы элемента сетки (GridItem)
 * Отдельный элемент в сетке Grid
 * @property column - Позиция в колонке
 * @property row - Позиция в строке
 * @property columnSpan - Растяжение по колонкам
 * @property rowSpan - Растяжение по строкам
 * @property justifySelf - Выравнивание элемента по горизонтали
 * @property alignSelf - Выравнивание элемента по вертикали
 * @property width - Ширина элемента
 * @property height - Высота элемента
 * @property minWidth - Минимальная ширина
 * @property maxWidth - Максимальная ширина
 * @property minHeight - Минимальная высота
 * @property maxHeight - Максимальная высота
 */
export interface GridItemProps extends BaseComponentProps {
  // Расположение в сетке
  column?: number | string;
  row?: number | string;

  // Растяжение по колонкам/строкам
  columnSpan?: number | string;
  rowSpan?: number | string;

  // Выравнивание внутри ячейки
  justifySelf?: 'start' | 'end' | 'center' | 'stretch';
  alignSelf?: 'start' | 'end' | 'center' | 'stretch' | 'baseline';

  // Размеры
  width?: string | number;
  height?: string | number;
  minWidth?: string | number;
  maxWidth?: string | number;
  minHeight?: string | number;
  maxHeight?: string | number;

  // Дополнительные стили
  style?: React.CSSProperties;
}

// --- Таблица ---

/** Плотность строк таблицы */
export type TableSize = 'sm' | 'md';

/**
 * Оболочка таблицы: `card` — карточка с бордером (по умолчанию); `embedded` — без внешнего бордера и скругления.
 */
export type TableShellVariant = 'card' | 'embedded';

/**
 * Прозрачный фон поверхности: `true` — наследуется фон родителя. Shorthand `surfaceBackgrounds: 'transparent'` — все сразу.
 */
export interface TableSurfaceBackgrounds {
  shell?: boolean;
  header?: boolean;
  headerToolbar?: boolean;
  bodyRow?: boolean;
  bodyRowZebra?: boolean;
  bodyRowHover?: boolean;
  bodyRowSelected?: boolean;
  bodyRowDragging?: boolean;
  footer?: boolean;
  pagination?: boolean;
}

export type TableSurfaceBackgroundsInput = TableSurfaceBackgrounds | 'transparent';

/**
 * Обёртка с горизонтальным скроллом и визуалом «карточки» (скругление, фон, тень).
 * @property component - Корневой элемент (по умолчанию `div`)
 * @property elevated - Показать тень как у карточки в макете
 * @property shellInset - Внутренние отступы на белом фоне; внешний бордер карточки, без рамки у сетки
 * @property shellInsetPadding - Внутренний отступ (число — px); по умолчанию из `theme.tables.shell.insetPadding` или padding **Card** MD
 * @property className - Доп. класс
 * @property children - Обычно `Table`
 * @property style - Инлайн-стили корня
 */
export interface TableContainerProps extends BaseComponentProps {
  component?: React.ElementType;
  elevated?: boolean;
  /** `embedded` — без бордера и фона оболочки (для вложения в Card/Panel) */
  shellVariant?: TableShellVariant;
  /**
   * Внутренние отступы: белая оболочка, бордер карточки снаружи, у блока сетки без своей рамки.
   */
  shellInset?: boolean;
  /** Переопределение внутреннего отступа вокруг блока с таблицей */
  shellInsetPadding?: string | number;
  surfaceBackgrounds?: TableSurfaceBackgroundsInput;
  style?: React.CSSProperties;
}

/**
 * Нативная `<table>` + контекст размера и зебры для дочерних строк.
 * @property stickyHeader - Липкий заголовок: без `scrollAreaMaxHeight` — `position: sticky` у `th`; с `scrollAreaMaxHeight` на `TableContainerScroll` — split-layout (шапка вне скролла строк)
 * @property size - Вертикальные отступы ячеек (`sm` | `md`)
 * @property striped - Чередование фона строк в `tbody`; по умолчанию `false` — фон строк как у карточки
 * @property columnDividers - Тонкая вертикальная линия между колонками (`border-inline-end` у ячеек, кроме последней в строке); по умолчанию `true`
 * @property surfaceBackgrounds - Переопределяет фоны из `TableContainer`; иначе из контекста оболочки
 * @property rowColorMap - Карта ключ → CSS-цвет; в `TableRow` передаётся ключ через `rowColorKey`
 * @property columnColorMap - Карта ключ → CSS-цвет; в `TableCell` передаётся ключ через `columnColorKey`
 * @property className - Доп. класс
 * @property children - `TableHead`, `TableBody`, …
 * @property style - Инлайн-стили таблицы
 */
export interface TableProps<
  RowColorKey extends string = string,
  ColumnColorKey extends string = string,
>
  extends
    BaseComponentProps,
    Omit<React.TableHTMLAttributes<HTMLTableElement>, 'children' | 'className' | 'style'> {
  stickyHeader?: boolean;
  size?: TableSize;
  striped?: boolean;
  /** Вертикальные разделители между колонками; по умолчанию включены */
  columnDividers?: boolean;
  surfaceBackgrounds?: TableSurfaceBackgroundsInput;
  /** Карта цветов фона строк; ключ передаётся в `TableRow rowColorKey` */
  rowColorMap?: TableRowColorMap<RowColorKey>;
  /** Карта цветов фона колонок; ключ передаётся в `TableCell columnColorKey` */
  columnColorMap?: TableColumnColorMap<ColumnColorKey>;
  style?: React.CSSProperties;
}

/**
 * Секция заголовка (`thead`).
 * @property className - Доп. класс
 * @property children - Строки `TableRow` с ячейками `TableCell` (`variant="head"` или `component="th"`)
 */
export interface TableHeadProps
  extends
    BaseComponentProps,
    Omit<React.HTMLAttributes<HTMLTableSectionElement>, 'children' | 'className' | 'style'> {
  style?: React.CSSProperties;
}

/**
 * Секция тела (`tbody`).
 */
export interface TableBodyProps
  extends
    BaseComponentProps,
    Omit<React.HTMLAttributes<HTMLTableSectionElement>, 'children' | 'className' | 'style'> {
  style?: React.CSSProperties;
}

/**
 * Секция подвала (`tfoot`), например «Загрузить ещё».
 */
export interface TableFooterProps
  extends
    BaseComponentProps,
    Omit<React.HTMLAttributes<HTMLTableSectionElement>, 'children' | 'className' | 'style'> {
  style?: React.CSSProperties;
}

/**
 * Строка таблицы (`tr`).
 * @property selected - Подсветка выбранной строки (как в макете)
 * @property hover - Подсветка при наведении (по умолчанию true для body-строк)
 * @property disabled - Пониженная непрозрачность (disabled-состояние макета)
 * @property dragging - Строка удерживается при перетаскивании (источник HTML5 DnD): приглушение и подсказка рамкой
 * @property rowColor - CSS-цвет фона строки (уже резолвленный; приоритетнее `rowColorKey`)
 * @property rowColorKey - Ключ из `rowColorMap` родительской `Table` / значение `row.rowColor` в DataGrid
 */
export interface TableRowProps<RowColorKey extends string = string>
  extends BaseComponentProps, React.HTMLAttributes<HTMLTableRowElement> {
  selected?: boolean;
  hover?: boolean;
  disabled?: boolean;
  dragging?: boolean;
  /** CSS-цвет фона строки (явный, без резолва через карту) */
  rowColor?: string;
  /** Ключ цвета из `rowColorMap` таблицы */
  rowColorKey?: RowColorKey;
  style?: React.CSSProperties;
}

/** Вариант ячейки по смыслу секции */
export type TableCellVariant = 'head' | 'body' | 'footer';

/**
 * Ячейка (`th` | `td`).
 * @property align - Горизонтальное выравнивание содержимого
 * @property component - Явный тег/компонент (`th`, `td`, …)
 * @property variant - Влияет на тег по умолчанию: `head` → `th`, иначе `td`
 * @property padding - Узкая колонка чекбокса (`checkbox`), без отступов (`none`), обычная (`normal`)
 * @property activeColumn - Для шапки: усиленная нижняя граница активной сортируемой колонки (макет Figma)
 * @property headerMaxLines - Только шапка: максимум строк текста с многоточием (`line-clamp`); без пропа — одна строка (`nowrap`)
 * @property colSpan / rowSpan / scope — стандартные атрибуты таблицы
 * @property columnColor - CSS-цвет фона ячейки/колонки (явный; приоритетнее `columnColorKey`)
 * @property columnColorKey - Ключ из `columnColorMap` родительской `Table`
 */
export interface TableCellProps<ColumnColorKey extends string = string>
  extends BaseComponentProps, Omit<React.TdHTMLAttributes<HTMLTableCellElement>, 'align'> {
  align?: 'inherit' | 'left' | 'center' | 'right' | 'justify';
  component?: React.ElementType;
  variant?: TableCellVariant;
  padding?: 'normal' | 'checkbox' | 'none';
  /** Подсветка активной колонки в `TableHead` */
  activeColumn?: boolean;
  /** Для `th`: не больше заданного числа строк заголовка (обрезка с «…») */
  headerMaxLines?: number;
  colSpan?: number;
  rowSpan?: number;
  scope?: string;
  /** CSS-цвет фона ячейки (явный, без резолва через карту) */
  columnColor?: string;
  /** Ключ цвета из `columnColorMap` таблицы */
  columnColorKey?: ColumnColorKey;
  style?: React.CSSProperties;
}

/** Выравнивание строки под таблицей: выбор числа строк + плашка страниц */
export type TablePaginationToolbarAlign = 'left' | 'center' | 'right';

/**
 * Пагинация под таблицей (обёртка над `Pagination`, нумерация страниц с нуля).
 * @property count - Всего записей
 * @property page - Номер страницы с нуля
 * @property rowsPerPage - Записей на странице
 * @property onPageChange - `(event, nextPageZeroBased)` при смене страницы
 * @property siblingCount - Соседи вокруг текущей страницы у числовой плашки (только при `paginationVariant="default"`)
 * @property paginationToolbarAlign - Выравнивание строки футера (селект строк, поле «страница», плашка страниц); по умолчанию `right`
 * @property paginationToolbarReverse - Обратный порядок элементов в строке (`Pagination` и поле страницы меняются местами с блоком «строк на странице»)
 * @property paginationVariant - `compact` — только стрелки и номер текущей страницы между ними
 * @property rowsPerPageOptions - Список допустимых размеров страницы для селектора в футере (если пусто/не задано — блок не показывается)
 * @property showRowsPerPageSelect - Показывать ли выбор числа строк; по умолчанию `true`, если задан непустой `rowsPerPageOptions`. При `false` блок скрыт даже при наличии опций
 * @property rowsPerPageSelectVariant - `compact` — короткая подпись по умолчанию («На стр.:») и более компактный селект
 * @property onRowsPerPageChange - Событие смены `rowsPerPage` (совместим с `change` нативного `select`: `event.target.value` — строка)
 * @property labelRowsPerPage - Подпись перед селектором размера страницы; если не задано — зависит от `rowsPerPageSelectVariant`
 * @property showRecordsTotal - Показывать «записей из {count}» после селектора; по умолчанию `true`, если задан `rowsPerPageOptions`
 * @property formatRecordsTotal - Кастомный текст итога; иначе «записей из N» с форматированием `ru-RU`
 * @property showPageJump - Поле «перейти к странице» слева от компонента `Pagination` (по умолчанию `true`; скрыто при одной странице)
 * @property labelPageJump - Подпись перед полем номера страницы (по умолчанию «Страница:»)
 * @property disabled - Отключить пагинацию и селект
 * @property size - Размер внутреннего компонента `Pagination` (`Size` из дизайн-системы)
 */
export interface TablePaginationProps extends BaseComponentProps {
  count: number;
  page: number;
  rowsPerPage: number;
  onPageChange?: (event: unknown, page: number) => void;
  siblingCount?: number;
  rowsPerPageOptions?: number[];
  /** Показать селект размера страницы; по умолчанию совпадает с наличием непустого `rowsPerPageOptions` */
  showRowsPerPageSelect?: boolean;
  /** Внешний вид блока «строк на странице» */
  rowsPerPageSelectVariant?: 'default' | 'compact';
  onRowsPerPageChange?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  labelRowsPerPage?: React.ReactNode;
  /** Показывать текст итога записей после селектора размера страницы */
  showRecordsTotal?: boolean;
  /** Кастомный текст итога; по умолчанию «записей из {count}» */
  formatRecordsTotal?: (totalCount: number) => React.ReactNode;
  /** Поле ввода номера страницы рядом с `Pagination` */
  showPageJump?: boolean;
  /** Подпись перед полем перехода к странице */
  labelPageJump?: React.ReactNode;
  /** Режим плашки страниц: `compact` — только «назад», номер текущей, «вперёд» */
  paginationVariant?: 'default' | 'compact';
  /** Горизонтальное выравнивание группы «строк на странице» + пагинация */
  paginationToolbarAlign?: TablePaginationToolbarAlign;
  /** Обратный порядок блоков в строке футера (`flex-direction: row-reverse`) */
  paginationToolbarReverse?: boolean;
  disabled?: boolean;
  size?: Size;
  style?: React.CSSProperties;
  /**
   * Рендер под гридом ячеек внутри той же «карточки», что и таблица: без внешнего отступа сверху,
   * с разделителем и отступами как у подвала таблицы (например в `DataGrid`).
   */
  embeddedInTableCard?: boolean;
}

/** Направление сортировки колонки */
export type TableSortDirection = 'asc' | 'desc';

/**
 * Кликабельная подпись колонки с иконкой сортировки (нейтральная / asc / desc по макету Figma).
 * @property active - Колонка сортируется сейчас
 * @property direction - Направление при `active`; `false` — без активного направления
 * @property hideSortIcon - Скрыть иконку (только текст)
 * @property disabled - Отключить кнопку
 * @property onClick - Переключение сортировки снаружи
 * @property maxLines - Максимум строк у текста заголовка рядом с иконкой сортировки (`line-clamp`)
 */
export interface TableSortLabelProps
  extends
    BaseComponentProps,
    Omit<
      React.ButtonHTMLAttributes<HTMLButtonElement>,
      'children' | 'className' | 'style' | 'type'
    > {
  active?: boolean;
  direction?: TableSortDirection | false;
  hideSortIcon?: boolean;
  disabled?: boolean;
  style?: React.CSSProperties;
  maxLines?: number;
  /** При сортировке по нескольким полям: порядковый номер (1…n) рядом с шевронами */
  sortPriority?: number;
}

// --- DataGrid (композиция над Table*) ---

/** Идентификатор строки в DataGrid */
export type DataGridRowId = string;

/** Резолвер цвета фона: CSS-строка или функция от палитры UI-kit */
export type TableColorResolver = string | ((colors: Colors) => string);

/** @deprecated Алиас `TableColorResolver` для фона строк */
export type TableRowColorResolver = TableColorResolver;

/** @deprecated Алиас `TableColorResolver` для фона колонок */
export type TableColumnColorResolver = TableColorResolver;

/**
 * Карта ключ → цвет фона (строка или `(colors) => string`).
 */
export type TableColorMap<ColorKey extends string = string> = Readonly<
  Partial<Record<ColorKey, TableColorResolver>>
>;

/**
 * Карта ключ → цвет фона строки для **DataGrid** / **Table**.
 * Ключи совпадают со значениями `row[rowColorField]` (по умолчанию `rowColor`).
 */
export type TableRowColorMap<RowColorKey extends string = string> = TableColorMap<RowColorKey>;

/**
 * Карта ключ → цвет фона колонки для **DataGrid** / **Table**.
 * Ключи совпадают с `columns[].columnColor` или `TableCell columnColorKey`.
 */
export type TableColumnColorMap<ColumnColorKey extends string = string> =
  TableColorMap<ColumnColorKey>;

/** Минимальная строка: обязательный `id` */
export interface DataGridBaseRow<RowColorKey extends string = string> {
  id: DataGridRowId;
  /** Ключ из `rowColorMap` таблицы (не CSS-цвет) */
  rowColor?: RowColorKey;
  [key: string]: unknown;
}

/**
 * Строка DataGrid с типизированным ключом `rowColor`.
 * @typeParam Row — поля строки без `id` и `rowColor`
 * @typeParam RowColorKey — допустимые ключи `rowColor` / `rowColorMap`
 */
export type DataGridRowWithColors<
  Row extends Record<string, unknown>,
  RowColorKey extends string,
> = Omit<Row, 'rowColor' | 'id'> & DataGridBaseRow<RowColorKey>;

/**
 * Пропсы DataGrid с согласованными `rowColor` в `rows` и `rowColorMap`.
 */
export type DataGridWithRowColors<
  Row extends Record<string, unknown>,
  RowColorKey extends string,
> = DataGridProps<DataGridRowWithColors<Row, RowColorKey>, RowColorKey, string>;

/**
 * Колонка DataGrid с типизированным ключом `columnColor`.
 */
export type DataGridColumnWithColors<
  Row extends DataGridBaseRow = DataGridBaseRow,
  ColumnColorKey extends string = string,
> = DataGridColumn<Row, ColumnColorKey>;

/**
 * Пропсы DataGrid с согласованными `columnColor` в `columns` и `columnColorMap`.
 */
export type DataGridWithColumnColors<
  Row extends Record<string, unknown>,
  ColumnColorKey extends string,
> = DataGridProps<DataGridBaseRow & Row, string, ColumnColorKey>;

/**
 * Пропсы DataGrid с типизированными картами цветов строк и колонок.
 */
export type DataGridWithRowAndColumnColors<
  Row extends Record<string, unknown>,
  RowColorKey extends string,
  ColumnColorKey extends string,
> = DataGridProps<DataGridRowWithColors<Row, RowColorKey>, RowColorKey, ColumnColorKey>;

/**
 * Пропсы Table с типизированной картой цветов строк.
 */
export type TableWithRowColors<RowColorKey extends string> = TableProps<RowColorKey, string>;

/**
 * Пропсы Table с типизированной картой цветов колонок.
 */
export type TableWithColumnColors<ColumnColorKey extends string> = TableProps<
  string,
  ColumnColorKey
>;

/**
 * Пропсы Table с типизированными картами цветов строк и колонок.
 */
export type TableWithRowAndColumnColors<
  RowColorKey extends string,
  ColumnColorKey extends string,
> = TableProps<RowColorKey, ColumnColorKey>;

/** Направление сортировки в модели грида */
export type DataGridSortDirection = 'asc' | 'desc';

/** Один критерий сортировки (поле + направление) */
export interface DataGridSortCriterion {
  /** Имя поля из `columns[].field` */
  field: string;
  direction: DataGridSortDirection;
}

/**
 * Модель сортировки грида: одно поле, несколько полей по убыванию приоритета или отсутствие сортировки.
 * При `multiColumnSort` у `DataGrid` удобно передавать массив; при одиночной — объект или массив из одного элемента.
 */
export type DataGridSortModel = DataGridSortCriterion | readonly DataGridSortCriterion[] | null;

/**
 * Вариант фона шапки `DataGrid`: `default` — токен шапки таблицы (обычно серый); `card` — фон карточки (обычно белый).
 */
export type DataGridTableHeaderVariant = 'default' | 'card';

/** Модель пагинации (номер страницы с нуля) */
export interface DataGridPaginationModel {
  page: number;
  pageSize: number;
}

/** Режим пагинации: `client` — срез `rows` внутри грида; `server` — `rows` уже отфильтрованы сервером */
export type DataGridPaginationMode = 'client' | 'server';

/** Параметры глобального `renderCell` и `render` колонки */
export interface DataGridRenderCellParams<Row extends DataGridBaseRow = DataGridBaseRow> {
  row: Row;
  field: string;
  value: unknown;
  rowIndex: number;
}

/**
 * Контекст встроенных и кастомных форматтеров ячеек (`TableCellFormatted`, `DataGrid` при `columns[].format`).
 * @property value — сырое значение поля (в гриде после `valueGetter`, если он задан).
 * @property row — строка данных; в ручной разметке таблицы можно не передавать.
 * @property field — ключ колонки (`field` из описания колонки).
 * @property rowIndex — индекс строки в текущем фрагменте данных (страница клиента и т.п.).
 */
export interface TableCellFormatContext<Row = unknown> {
  value: unknown;
  row?: Row;
  field: string;
  rowIndex: number;
}

/**
 * Стили ячейки в Excel-выгрузке (SpreadsheetML).
 * Цвета — `#RRGGBB` или `#AARRGGBB` (как в CSS).
 */
export interface DataGridExcelExportCellStyle {
  /** Цвет текста */
  textColor?: string;
  /** Заливка фона ячейки */
  backgroundColor?: string;
  /** Жирный шрифт */
  bold?: boolean;
}

/** Значение ячейки для выгрузки: текст и опциональные стили */
export interface DataGridExcelExportCellValue {
  text: string;
  style?: DataGridExcelExportCellStyle;
}

/**
 * Вход для `exportValueGetter`: строка или объект с текстом и стилями.
 */
export type DataGridExcelExportCellValueInput =
  | string
  | number
  | boolean
  | null
  | undefined
  | DataGridExcelExportCellValue;

/** Локаль по умолчанию для пресетов `number` / `currency` / `percent` (можно переопределить в каждом формате). */
export type TableCellFormatDefaultLocale = 'ru-RU';

/**
 * Декларативное форматирование содержимого ячейки: пресеты или кастомный рендер.
 * Приоритет в `DataGrid`: `columns[].render` → `renderCell` → `columns[].format` → строка по умолчанию.
 */
export type TableCellFormat<Row = unknown> =
  | {
      type: 'text';
      /** Преобразование регистра отображаемой строки */
      transform?: 'uppercase' | 'lowercase' | 'capitalize';
    }
  | {
      type: 'number';
      /** Число знаков после запятой */
      decimals?: number;
      /** Локаль `Intl`; по умолчанию `ru-RU` */
      locale?: string;
      /** Текст при некорректном числе или пустом значении */
      fallback?: string;
    }
  | {
      type: 'currency';
      /** Код валюты ISO 4217; по умолчанию `RUB` */
      currency?: string;
      locale?: string;
      decimals?: number;
      fallback?: string;
    }
  | {
      type: 'percent';
      locale?: string;
      decimals?: number;
      /**
       * `true` (по умолчанию) — значение трактуется как доля (`0.25` → «25 %»).
       * `false` — значение уже в процентах (`25` → «25 %»).
       */
      fromFraction?: boolean;
      fallback?: string;
    }
  | {
      type: 'date';
      /** Шаблон dayjs; по умолчанию `DD.MM.YYYY` */
      pattern?: string;
      fallback?: string;
    }
  | {
      type: 'datetime';
      /** Шаблон dayjs; по умолчанию `DD.MM.YYYY HH:mm` */
      pattern?: string;
      fallback?: string;
    }
  | {
      type: 'time';
      /** Шаблон dayjs; по умолчанию `HH:mm` */
      pattern?: string;
      fallback?: string;
    }
  | {
      type: 'mask';
      /** Маска: `#` — цифра, `A` — буква (латиница/кириллица), `*` — любой символ по порядку из значения */
      pattern: string;
    }
  | {
      type: 'phone';
      country?: 'RU' | 'INT';
      /** Своя маска; иначе берётся пресет по `country` */
      mask?: string;
      fallback?: string;
    }
  | {
      type: 'bankAccount';
      fallback?: string;
    }
  | {
      type: 'bankCard';
      fallback?: string;
    }
  | {
      type: 'inn';
      fallback?: string;
    }
  | {
      type: 'snils';
      fallback?: string;
    }
  | {
      type: 'email';
      /** Тема письма (`mailto`) */
      subject?: string | ((row: Row | undefined) => string | undefined);
      /** Тело письма */
      body?: string | ((row: Row | undefined) => string | undefined);
      target?: React.HTMLAttributeAnchorTarget;
      openInNewTab?: boolean;
      textVariant?: 'default' | 'line' | 'muted';
      /** Текст ссылки; по умолчанию — значение ячейки */
      label?: ReactNode | ((params: TableCellFormatContext<Row>) => ReactNode);
      fallback?: string;
    }
  | {
      type: 'link';
      /**
       * URL или шаблон с плейсхолдерами `{поле}` / `{user.id}` по объекту строки.
       * Функция — полный контроль (в т.ч. условный href).
       */
      href: string | ((params: TableCellFormatContext<Row>) => string | undefined | null | false);
      target?: React.HTMLAttributeAnchorTarget;
      rel?: string;
      download?: string | boolean;
      textVariant?: 'default' | 'line' | 'muted';
      openInNewTab?: boolean;
      label?: ReactNode | ((params: TableCellFormatContext<Row>) => ReactNode);
      fallback?: string;
    }
  | {
      type: 'boolean';
      trueLabel?: ReactNode;
      falseLabel?: ReactNode;
      /** Неопределённое значение (`null` / `undefined` / пустая строка) */
      indeterminateLabel?: ReactNode;
    }
  | {
      type: 'enum';
      options:
        | Readonly<Record<string, ReactNode>>
        | ReadonlyArray<{
            readonly value: string | number | boolean;
            readonly label: ReactNode;
            /** Стили ячейки в Excel-выгрузке для этого значения */
            readonly exportStyle?: DataGridExcelExportCellStyle;
          }>;
      fallback?: ReactNode;
    }
  | {
      type: 'custom';
      /** Полный контроль над содержимым ячейки */
      renderCell: (params: TableCellFormatContext<Row>) => ReactNode;
    };

/** Пропсы ячейки с декларативным форматированием (надстройка над `TableCell`). */
export interface TableCellFormattedProps<Row = unknown> extends Omit<TableCellProps, 'children'> {
  /** Значение для форматирования */
  value: unknown;
  /** Строка данных — нужна для шаблонов ссылок и кастомных форматтеров */
  row?: Row;
  /** Имя поля (попадает в контекст форматирования) */
  field?: string;
  rowIndex?: number;
  format?: TableCellFormat<Row>;
  /** Если задано — выводится как есть, без `format` */
  children?: ReactNode;
}

/** Параметры колбэка `onColumnResize`: какая колонка и новая ширина в пикселях (родитель обновляет `columns[].width`) */
export interface DataGridColumnResizeParams {
  /** Идентификатор колонки (как у `field` в `DataGridColumn`) */
  field: string;
  /** Новая ширина колонки в пикселях после отпускания ручки */
  width: number;
}

/** Ширина колонки в процессе жеста ресайза (`onColumnResizeStart`, `onColumnResizeChange`) */
export interface DataGridColumnResizeProgressParams {
  field: string;
  /** Ширина в px: исходная при старте или текущая при перетаскивании */
  width: number;
}

/** Завершение жеста ресайза (отпускание с фиксацией или отмена) */
export interface DataGridColumnResizeEndParams extends DataGridColumnResizeProgressParams {
  /**
   * `true` — отпускание ручки (`pointerup`); при этом, если задан `onColumnResize`, он будет вызван с этой шириной.
   * `false` — `pointercancel` / прерывание без фиксации (`onColumnResize` не вызывается).
   */
  committed: boolean;
}

/** Старт перетаскивания заголовка колонки (`enableColumnDrag`) */
export interface DataGridColumnDragStartParams {
  /** Индекс колонки в текущем массиве `columns` */
  fromIndex: number;
  /** Поле колонки (`columns[].field`) */
  field: string;
}

/** Успешная перестановка колонок (удобнее, чем только индексы у `onColumnDragEnd`) */
export interface DataGridColumnOrderChangeParams {
  fromIndex: number;
  toIndex: number;
  /** Поле переносимой колонки */
  field: string;
}

/** Клик по встроенной кнопке фильтра в заголовке (`filterable` у колонки + `onColumnFilterClick` у грида) */
export interface DataGridColumnFilterClickParams {
  field: string;
  nativeEvent: React.MouseEvent<HTMLButtonElement>;
}

/** Частичные пропсы `Icon` для встроенной иконки фильтра в заголовке колонки `DataGrid` */
export type DataGridColumnFilterIconProps = Partial<
  Pick<IconProps, 'name' | 'size' | 'color' | 'className'>
>;

/**
 * Горизонтальное расположение встроенной кнопки-фильтра в заголовке колонки (`filterable`).
 * - `inlineTitle` — сразу после блока заголовка, без растягивания заголовка на всю ширину ячейки (компактная группа у края выравнивания).
 * - `leading` — у левого края ячейки, перед текстом заголовка.
 * - `trailing` — после заголовка; блок заголовка занимает свободное место, иконка у правого края ячейки (поведение по умолчанию).
 */
export type DataGridColumnFilterIconPosition = 'inlineTitle' | 'leading' | 'trailing';

/** Старт перетаскивания строки за ручку (`enableRowDrag`) */
export interface DataGridRowDragStartParams {
  fromIndex: number;
  rowId: DataGridRowId;
}

/** Описание колонки грида (поле, заголовок, рендер ячейки) */
export interface DataGridColumn<
  Row extends DataGridBaseRow = DataGridBaseRow,
  ColumnColorKey extends string = string,
> {
  /** Ключ поля в строке (строка допускает вложенные пути через точку, напр. `user.name`) */
  field: keyof Row | string;
  /** Заголовок колонки */
  headerName?: ReactNode;
  width?: number | string;
  minWidth?: number | string;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
  /** Кастомное значение ячейки */
  valueGetter?: (row: Row) => unknown;
  /**
   * Значение для Excel-выгрузки (приоритетнее `format` / `render`).
   * Строка или `{ text, style? }` — подпись и опциональные цвета ячейки/текста.
   */
  exportValueGetter?: (row: Row) => DataGridExcelExportCellValueInput;
  /**
   * Стили ячейки в Excel (цвет текста, фон). Объединяется со стилем из `format.enum` / Tag / Pill.
   */
  exportCellStyle?: (row: Row) => DataGridExcelExportCellStyle | undefined;
  /**
   * Декларативное форматирование отображения (ссылки, маски, числа, даты и т.д.);
   * применяется, если не заданы `render` у колонки и глобальный `renderCell` у грида.
   * При выгрузке в Excel для `type: 'enum'` и др. используется та же логика, что и в таблице.
   */
  format?: TableCellFormat<Row>;
  /** Рендер ячейки; приоритетнее глобального `renderCell` у `DataGrid` */
  render?: (params: DataGridRenderCellParams<Row>) => ReactNode;
  /** Не участвует в перестановке колонок drag-and-drop */
  disableReorder?: boolean;
  /** Ключ из `columnColorMap` таблицы (не CSS-цвет) */
  columnColor?: ColumnColorKey;
  /** Скрыть колонку в UI (например служебное поле `rowColor`) */
  hide?: boolean;
  /** Не показывать ручку изменения ширины при `enableColumnResize` и `onColumnResize` */
  disableResize?: boolean;
  /** Максимум строк заголовка; перекрывает `headerMaxLines` у `DataGrid`, если задано */
  headerMaxLines?: number;
  /** Показать кнопку-иконку фильтра в заголовке; клик уходит в `onColumnFilterClick` у `DataGrid` */
  filterable?: boolean;
  /** У фильтруемой колонки: иконка-воронка залита `theme.colors.info` (`IconExFilterFilled`), если условие уже применено */
  filterApplied?: boolean;
  /** Свой узел внутри кнопки фильтра вместо стандартной `Icon`; приоритет над `filterIconProps` и `filterIconPropsApplied` */
  filterIcon?: ReactNode;
  /** Кастомизация встроенной иконки: `name`, `size`, `color`, `className` (мерж поверх `IconExFilter` + `IconSize.XS` + `currentColor`) */
  filterIconProps?: DataGridColumnFilterIconProps;
  /** Доп. мерж поверх `filterIconProps`, когда `filterApplied === true` (например другой `color` или `name`) */
  filterIconPropsApplied?: DataGridColumnFilterIconProps;
  /** Расположение встроенной иконки фильтра; по умолчанию `trailing` */
  filterIconPosition?: DataGridColumnFilterIconPosition;
}

/** Колонка для выгрузки **DataGrid** в Excel (SpreadsheetML `.xls`) */
export interface DataGridExcelExportColumn {
  /** Ключ поля в строке данных */
  key: string;
  /** Заголовок колонки в файле */
  header: string;
  /**
   * Ширина колонки в пикселях (как `columns[].width` в гриде).
   * В файле задаётся через `<Column ss:Width="…"/>`; без значения — ~96px.
   */
  widthPx?: number;
}

/**
 * Загрузка порции строк для выгрузки.
 * @param skip — смещение от начала набора (0-based)
 * @param take — максимальное число строк в порции
 * @param signal — сигнал отмены выгрузки
 */
export type DataGridExcelExportDataFetcher<Row extends DataGridBaseRow = DataGridBaseRow> = (
  skip: number,
  take: number,
  signal?: AbortSignal,
) => Promise<readonly Row[]>;

/** Преобразование строки таблицы в плоский объект для Excel (`ключ` → значение ячейки) */
export type DataGridExcelExportMapRowData<Row extends DataGridBaseRow = DataGridBaseRow> = (
  row: Row,
) => Record<string, unknown>;

/** Тексты модалки выбора диапазона страниц для Excel-выгрузки */
export interface DataGridExcelExportTexts {
  modalTitle?: string;
  modalDescription?: string;
  rangeHint?: string;
  startPageLabel?: string;
  endPageLabel?: string;
  startPagePlaceholder?: string;
  endPagePlaceholder?: string;
  rowsSummary?: (params: { totalRows: number; totalPages: number }) => string;
  cancelLabel?: string;
  exportLabel?: string;
  loadingLabel?: string;
  tooltipText?: string;
  exportButtonAriaLabel?: string;
}

/** Прогресс выгрузки Excel */
export interface DataGridExcelExportProgress {
  loaded: number;
  total: number;
}

/**
 * Настройка встроенной кнопки выгрузки в `headerToolbar` **DataGrid**.
 * Кнопка показывается, если передан `dataFetcher` и `disabled !== true`.
 */
export interface DataGridExcelExportConfig<Row extends DataGridBaseRow = DataGridBaseRow> {
  /** Постраничная загрузка данных для выгрузки (обязательна для отображения кнопки) */
  dataFetcher: DataGridExcelExportDataFetcher<Row>;
  /** Имя файла; по умолчанию `Выгрузка_<timestamp>.xls` */
  fileName?: string;
  /** Имя листа в книге; по умолчанию `Sheet1` */
  sheetName?: string;
  /**
   * Явный список колонок выгрузки.
   * Если не задан — строится из `columns` грида (без `ignoreFields`).
   */
  columns?: readonly DataGridExcelExportColumn[];
  /** Поля (`field` колонок), исключаемые из автосборки колонок */
  ignoreFields?: readonly string[];
  /** Размер страницы при выгрузке; по умолчанию — `paginationModel.pageSize` или `10` */
  pageSize?: number;
  /** Преобразование строки; без него — значения по `field` / `valueGetter` колонок */
  mapRowData?: DataGridExcelExportMapRowData<Row>;
  /** Тексты UI */
  texts?: DataGridExcelExportTexts;
  /** Успешное завершение и скачивание файла */
  onSuccess?: () => void;
  /** Ошибка выгрузки (кроме отмены через `AbortSignal`) */
  onError?: (error: unknown) => void;
  /** Скрыть кнопку выгрузки */
  disabled?: boolean;
}

/** Аргумент `renderRowWrapper`: обёртка над одной строкой `tr` */
export interface DataGridRenderRowWrapperParams<Row extends DataGridBaseRow = DataGridBaseRow> {
  row: Row;
  /** Готовый элемент строки таблицы */
  children: React.ReactElement;
}

/**
 * Статус данных всей таблицы **DataGrid** (первичная загрузка, ошибка API, готовые данные).
 * - `loading` — загрузка (оверлей или скелетон — через `loadingDisplay`)
 * - `ready` — данные отображаются; при пустом `rows` — пустое состояние
 * - `error` — ошибка загрузки (блок в `tbody`, шапка остаётся)
 */
export type DataGridDataStatus = 'loading' | 'ready' | 'error';

/**
 * Как показывать загрузку при `dataStatus="loading"` или `isLoading={true}`.
 * - `overlay` — полупрозрачный оверлей со спиннером (по умолчанию; удобно при обновлении с уже показанными строками)
 * - `skeleton` — строки-скелетоны в `tbody` (если строки уже есть, автоматически переключается на `overlay`)
 */
export type DataGridLoadingDisplay = 'overlay' | 'skeleton';

/** Тон информационной полосы `statusMessage` над строками таблицы */
export type DataGridStatusMessageVariant = 'info' | 'warning' | 'success';

/**
 * Статус данных внутри раскрывающейся подстроки (ленивая загрузка и ошибки).
 * - `idle` — данные ещё не запрашивались или сброшены
 * - `loading` — идёт загрузка только для этой подстроки
 * - `ready` — данные готовы к отображению
 * - `error` — ошибка загрузки (сообщение обычно в `renderExpandedRow`)
 */
export type DataGridExpandedRowDataStatus = 'idle' | 'loading' | 'ready' | 'error';

/** Второй аргумент `renderExpandedRow`: статус и флаг загрузки для кастомного UI */
export interface DataGridExpandedRowRenderContext {
  /** Агрегированный статус данных подстроки */
  dataStatus: DataGridExpandedRowDataStatus;
  /** Эквивалент `dataStatus === 'loading'` — удобно при частичной подстановке пропсов */
  isLoading: boolean;
}

/**
 * Аргумент колбэка `onExpandedRowChange` у `DataGrid`.
 * Вызывается при каждом развороте или сворачивании строки по кнопке раскрытия (после расчёта нового набора id).
 */
export interface DataGridExpandedRowChangeParams {
  /** Идентификатор строки, для которой изменилось состояние раскрытия */
  rowId: DataGridRowId;
  /** `true`, если строка стала развёрнутой; `false`, если свёрнута */
  expanded: boolean;
  /**
   * Полный список id всех развёрнутых строк **после** этого действия (включая или исключая `rowId` в зависимости от `expanded`).
   * Удобно для контролируемого режима: передать тот же массив/Set в `expandedRowIds` без ручного диффа.
   */
  expandedIds: readonly DataGridRowId[];
}

/**
 * Готовая таблица-грид: колонки, строки, выбор, пагинация, сортировка, загрузка, DnD (опционально).
 * @property tableId — `id` у `<table>` и `name` у группы радиокнопок при `multiselect={false}`
 * @property columns — Описание колонок
 * @property rows — Данные (при `paginationMode="client"` можно передать полный набор); пустой массив или отсутствие — пустое состояние в `tbody`, шапка остаётся
 * @property totalRows — Всего записей (для футера и client-среза)
 * @property getRowId — По умолчанию `row => row.id`
 * @property displayRowSelectionColumn — Показать колонку выбора (чекбокс или радио)
 * @property multiselect — Множественный выбор; при `false` и включённой колонке выбора — радиокнопки
 * @property selectedIds — Выбранные id
 * @property disabledIds — Неактивные строки по id
 * @property onRowSelectionChange — Изменение выбора; для single массив из 0–1 элемента
 * @property paginationModel + onPaginationChange — Контролируемая пагинация; без них футер пагинации скрыт
 * @property paginationVariant — Вид плашки страниц у `TablePagination`: `compact` — только стрелки и номер текущей страницы между ними
 * @property paginationToolbarAlign — Выравнивание строки «строк на странице» + пагинация (`TablePagination`); по умолчанию `right`
 * @property paginationToolbarReverse — Реверсивный порядок элементов строки футера
 * @property showRowsPerPageSelect — Показывать ли выбор размера страницы (прокидывается в `TablePagination`)
 * @property showPageJump — Поле ввода номера страницы слева от плашки страниц (`TablePagination`)
 * @property labelPageJump — Подпись к полю перехода к странице
 * @property rowsPerPageSelectVariant — `compact` для сокращённого блока «строк на странице»
 * @property paginationMode — Как интерпретировать `rows` при пагинации
 * @property sortModel + onSortChange — Контролируемая сортировка (одно поле, массив критериев или `null`; данные сортирует родитель)
 * @property multiColumnSort — Режим нескольких полей: клик добавляет asc → desc → снять; порядок в массиве — приоритет
 * @property scrollAreaMaxHeight — Макс. высота зоны строк (пробрасывается в `TableContainerScroll`); со `stickyHeader` — split-layout: шапка и `headerToolbar` вне вертикального скролла `tbody`
 * @property horizontalScroll — Горизонтальный скролл при широкой сетке (по умолчанию `true`); в split-layout полоса только у тела, шапка синхронизируется по `scrollLeft`
 * @property stickyHeader — Липкая шапка (по умолчанию `true` у DataGrid); с `scrollAreaMaxHeight` — шапка вне скролла строк
 * @property tableHeaderVariant — Тон фона шапки и панели `headerToolbar`: `default` (серый из темы) или `card` (фон карточки)
 * @property tableHeaderBackground — Произвольный цвет фона шапки (приоритет над `tableHeaderVariant`)
 * @property rowBackgroundColorByStatus — Фон строки по данным строки
 * @property expandedRowIds — контролируемый набор id развёрнутых строк (`Set` или массив); без пропа раскрытие хранится внутри грида
 * @property onExpandedRowChange — уведомление о клике по раскрытию: аргумент `{ rowId, expanded, expandedIds }` (не использовать удалённое имя `onRowCollapseChange`)
 * @property getRowExpandable + renderExpandedRow — какие строки можно раскрыть и что рендерить под строкой
 * @property getExpandedRowDataStatus + getExpandedRowLoading + onExpandedRowOpen — ленивая загрузка и статусы области раскрытия (отдельно от `isLoading` таблицы)
 * @property renderRowWrapper — Обёртка над `TableRow` (должна сохранять один корневой `tr` или `Fragment` с одним `tr`)
 * @property renderCell — Глобальный рендер ячейки, если у колонки нет `render`
 * @property onColumnDragStart / onColumnDragCancel / onColumnOrderChange — жизненный цикл DnD колонок (успешный drop по-прежнему в `onColumnDragEnd`)
 * @property onColumnDragEnd — Завершение перетаскивания заголовка колонки (индексы в текущем порядке `columns`)
 * @property enableColumnResize + onColumnResize — изменение ширины колонки за правый край заголовка (контролируемо через `columns[].width`)
 * @property onColumnResizeStart / onColumnResizeChange / onColumnResizeEnd — жизненный цикл жеста ресайза
 * @property headerMaxLines — ограничение числа строк в заголовках колонок (`line-clamp`); у колонки можно задать своё `headerMaxLines`
 * @property onRowDragStart / onRowDragCancel — старт и отмена DnD строк (итог в `onRowDragEnd`)
 * @property onRowDragEnd — Новый порядок id после перетаскивания строк (только при `enableRowDrag`)
 * @property onColumnFilterClick — клик по встроенной иконке фильтра (`filterable` у колонки); положение иконки — `columns[].filterIconPosition`
 * @property headerToolbar — дополнительная строка в `thead` над заголовками колонок (слот для иконок-действий)
 * @property headerToolbarAlign — выравнивание содержимого строки `headerToolbar` (flex `justify-content`)
 * @property headerToolbarAriaLabel — подпись для `role="toolbar"` у строки-дополнения шапки
 * @property columnDividers — вертикальные разделители между колонками у вложенной `Table` (по умолчанию `true`)
 * @property striped — зебра строк в `tbody`; в компоненте `DataGrid` по умолчанию `true`, у примитива `Table` — `false`
 * @property size — `Size` дизайн-системы → плотность `Table` и размеры контролов
 */
export interface DataGridProps<
  Row extends DataGridBaseRow<string> = DataGridBaseRow,
  RowColorKey extends string = string,
  ColumnColorKey extends string = string,
> extends BaseComponentProps {
  tableId: string;
  columns: readonly DataGridColumn<Row, ColumnColorKey>[];
  rows?: readonly Row[];
  totalRows: number;
  getRowId?: (row: Row) => DataGridRowId;
  displayRowSelectionColumn?: boolean;
  multiselect?: boolean;
  selectedIds?: ReadonlySet<DataGridRowId> | readonly DataGridRowId[];
  disabledIds?: ReadonlySet<DataGridRowId> | readonly DataGridRowId[];
  onRowSelectionChange?: (nextIds: DataGridRowId[], reason: 'row' | 'header' | 'clear') => void;
  onRowClick?: (row: Row, event: React.MouseEvent<HTMLTableRowElement>) => void;
  onRowDoubleClick?: (row: Row, event: React.MouseEvent<HTMLTableRowElement>) => void;
  paginationModel?: DataGridPaginationModel;
  onPaginationChange?: (model: DataGridPaginationModel) => void;
  /** Режим отображения номеров страниц в подвале (`TablePagination`) */
  paginationVariant?: 'default' | 'compact';
  /** Выравнивание футера пагинации (селект размера страницы + номера страниц) */
  paginationToolbarAlign?: TablePaginationToolbarAlign;
  /** Обратный порядок элементов в строке футера пагинации */
  paginationToolbarReverse?: boolean;
  /** Показать селект «строк на странице» в подвале (см. `TablePagination`) */
  showRowsPerPageSelect?: boolean;
  /** Поле «перейти к странице» слева от плашки страниц */
  showPageJump?: boolean;
  /** Подпись перед полем номера страницы */
  labelPageJump?: React.ReactNode;
  /** Сокращённый вид селектора размера страницы */
  rowsPerPageSelectVariant?: 'default' | 'compact';
  paginationMode?: DataGridPaginationMode;
  rowsPerPageOptions?: number[];
  sortModel?: DataGridSortModel;
  onSortChange?: (model: DataGridSortModel) => void;
  /** Сортировка по нескольким колонкам: модель — массив `DataGridSortCriterion` по приоритету (см. `sortModel`) */
  multiColumnSort?: boolean;
  /**
   * Липкая шапка при вертикальном скролле.
   * Без `scrollAreaMaxHeight` — `position: sticky` у заголовков. С `scrollAreaMaxHeight` — split-layout:
   * `headerToolbar` и заголовки колонок вне скролла строк; горизонтально прокручиваются только колонки (синхронизация `scrollLeft` с телом).
   * @defaultValue true
   */
  stickyHeader?: boolean;
  /**
   * Макс. высота прокручиваемой области **строк** (`tbody`); число трактуется как пиксели.
   * Пробрасывается в `TableContainerScroll`. Вместе со `stickyHeader` включает split-layout;
   * пагинация остаётся под таблицей, вне вертикального скролла.
   */
  scrollAreaMaxHeight?: string | number;
  /**
   * Горизонтальный скролл при широкой сетке (`table-layout: fixed` при ресайзе колонок).
   * `false` — колонки по ширине карточки. В split-layout горизонтальная полоса только у тела.
   * @defaultValue true
   */
  horizontalScroll?: boolean;
  /**
   * Тон фона шапки (`thead`) и панели `headerToolbar`: `default` — `theme.tables.header.background`;
   * `card` — `theme.tables.shell.background` (визуально как белая карточка).
   */
  tableHeaderVariant?: DataGridTableHeaderVariant;
  /**
   * Произвольный цвет фона шапки и панели иконок (`headerToolbar`), например `#f5f5f5` или `color-mix(...)`.
   * Непустая строка перекрывает `tableHeaderVariant`.
   */
  tableHeaderBackground?: string;
  /** Зебра в `tbody`; по умолчанию в `DataGrid` включена (`true`). Для фона строк как у карточки — `false`. */
  striped?: boolean;
  /** Тонкие вертикальные разделители между колонками; по умолчанию `true` (прокидывается в `Table`) */
  columnDividers?: boolean;
  /** Масштаб строк, шрифтов и контролов выбора */
  size?: Size;
  /** Максимум строк текста в заголовке каждой колонки данных (сортировка — через `TableSortLabel.maxLines`) */
  headerMaxLines?: number;
  /**
   * Статус данных таблицы: `loading`, `ready`, `error`.
   * Устаревший `isLoading={true}` эквивалентен `dataStatus="loading"`.
   */
  dataStatus?: DataGridDataStatus;
  /**
   * Вариант отображения загрузки: `overlay` (спиннер поверх таблицы) или `skeleton` (строки-заглушки в `tbody`).
   * При `skeleton` и непустых `rows` автоматически используется `overlay`.
   */
  loadingDisplay?: DataGridLoadingDisplay;
  /**
   * Число строк-скелетонов при `loadingDisplay="skeleton"`; иначе — `paginationModel.pageSize` или 8.
   */
  skeletonRowCount?: number;
  /** Устаревший флаг: то же, что `dataStatus="loading"`. Предпочтительно `dataStatus`. */
  isLoading?: boolean;
  /** Ошибка загрузки (текст для блока ошибки и `renderErrorState`) */
  error?: unknown;
  /** Заголовок встроенного блока ошибки */
  errorStateTitle?: React.ReactNode;
  /** Пояснение блока ошибки; по умолчанию — сообщение из `error` */
  errorStateDescription?: React.ReactNode;
  /** Повтор запроса: кнопка в блоке ошибки; если не задан, но есть `refetch`, используется он */
  onRetry?: () => void;
  /** Подпись кнопки повтора в блоке ошибки */
  errorStateRetryLabel?: React.ReactNode;
  /** Кастомный блок ошибки вместо встроенного (`error`, `onRetry` / `refetch`) */
  renderErrorState?: (error: unknown, retry?: () => void) => React.ReactNode;
  /** Кастомный оверлей при `loadingDisplay="overlay"` */
  renderLoadingOverlay?: () => React.ReactNode;
  /**
   * Информационное сообщение над строками (при `dataStatus="ready"`).
   * Для полного контроля — `renderStatusMessage`.
   */
  statusMessage?: React.ReactNode;
  /** Тон полосы `statusMessage`: `info`, `warning`, `success` */
  statusMessageVariant?: DataGridStatusMessageVariant;
  /** Свой рендер полосы сообщения над данными */
  renderStatusMessage?: () => React.ReactNode;
  /** Цвет фона строки; например по статусу из `row` (возвращает CSS-цвет) */
  rowBackgroundColorByStatus?: (row: Row) => string | undefined;
  /**
   * Карта ключ → цвет фона строки. В `rows` передаётся ключ (`rowColor` по умолчанию),
   * значение резолвится через эту карту и палитру UI-kit.
   */
  rowColorMap?: TableRowColorMap<RowColorKey>;
  /**
   * Имя поля строки с ключом цвета (по умолчанию `rowColor`).
   * Используется после `rowBackgroundColorByStatus`, если тот не вернул цвет.
   */
  rowColorField?: keyof Row | string;
  /**
   * Карта ключ → цвет фона колонки. В `columns[].columnColor` передаётся ключ,
   * значение резолвится через эту карту и палитру UI-kit.
   */
  columnColorMap?: TableColumnColorMap<ColumnColorKey>;
  expandedRowIds?: ReadonlySet<DataGridRowId> | readonly DataGridRowId[];
  getRowExpandable?: (row: Row) => boolean;
  /**
   * Статус данных под раскрывающейся строкой. Если не задан, подстрока считается в состоянии `ready`,
   * либо загрузкой управляет только `getExpandedRowLoading`.
   */
  getExpandedRowDataStatus?: (row: Row) => DataGridExpandedRowDataStatus;
  /**
   * Загрузка только области раскрытия (не перекрывает всю таблицу, в отличие от `isLoading`).
   * Игнорируется, если передан `getExpandedRowDataStatus`.
   */
  getExpandedRowLoading?: (row: Row) => boolean;
  /** Вызывается при развороте строки (удобно запустить ленивую подгрузку по `row.id`) */
  onExpandedRowOpen?: (row: Row) => void;
  /**
   * Клик по кнопке раскрытия строки: уведомление родителя о новом состоянии.
   * В `params` передаются `rowId`, флаг `expanded` для этой строки и полный массив `expandedIds` после операции.
   * При контролируемом `expandedRowIds` обновляйте состояние родителя из этого колбэка; при неконтролируемом (`expandedRowIds` не передан)
   * внутренний набор раскрытых строк обновит сам `DataGrid` после вызова колбэка.
   * Старое имя `onRowCollapseChange` удалено — используйте только этот колбэк.
   */
  onExpandedRowChange?: (params: DataGridExpandedRowChangeParams) => void;
  renderExpandedRow?: (row: Row, context: DataGridExpandedRowRenderContext) => ReactNode;
  renderRowWrapper?: (params: DataGridRenderRowWrapperParams<Row>) => React.ReactElement;
  renderCell?: (params: DataGridRenderCellParams<Row>) => ReactNode;
  enableColumnDrag?: boolean;
  /** Старт перетаскивания заголовка (индекс и поле колонки) */
  onColumnDragStart?: (params: DataGridColumnDragStartParams) => void;
  /** Успешный drop: индексы в текущем порядке `columns` до перестройки массива родителем */
  onColumnDragEnd?: (fromIndex: number, toIndex: number) => void;
  /** То же перемещение, что и `onColumnDragEnd`, плюс `field` переносимой колонки */
  onColumnOrderChange?: (params: DataGridColumnOrderChangeParams) => void;
  /** Drag колонки завершён без смены позиции (drop на ту же колонку или отпускание вне цели) */
  onColumnDragCancel?: () => void;
  /**
   * Ручка на правом краю заголовка колонки; ширину храните в `columns[].width`, обновляя по `onColumnResize`.
   * Включает у `<table>` раскладку `table-layout: fixed`, чтобы при перетаскивании не пересчитывались ширины остальных колонок; для предсказуемости задавайте `width` данным колонкам.
   */
  enableColumnResize?: boolean;
  /** Начало жеста: исходная ширина в px */
  onColumnResizeStart?: (params: DataGridColumnResizeProgressParams) => void;
  /** Перетаскивание ручки: предпросмотр ширины в px */
  onColumnResizeChange?: (params: DataGridColumnResizeProgressParams) => void;
  /** Вызывается после отпускания ручки; передайте обновлённые `columns` с новым `width` (число px) */
  onColumnResize?: (params: DataGridColumnResizeParams) => void;
  /** Конец жеста: `committed` — отпускание без отмены (`pointerup`); `onColumnResize` вызывается только при `committed && onColumnResize` */
  onColumnResizeEnd?: (params: DataGridColumnResizeEndParams) => void;
  /** Верхняя граница ширины при ресайзе (по умолчанию 2000px) */
  columnResizeMaxWidthPx?: number;
  enableRowDrag?: boolean;
  /** Старт перетаскивания строки за ручку (индекс на текущей странице и id строки) */
  onRowDragStart?: (params: DataGridRowDragStartParams) => void;
  onRowDragEnd?: (orderedIds: DataGridRowId[]) => void;
  /** Drop на ту же строку или отпускание вне цели без смены порядка */
  onRowDragCancel?: () => void;
  /** Клик по кнопке фильтра у колонки с `filterable: true` */
  onColumnFilterClick?: (params: DataGridColumnFilterClickParams) => void;
  /**
   * Слот «подшапки»: строка в `thead` **выше** строки с названиями колонок; одна ячейка на всю ширину (`colSpan`).
   * Передавайте ряд `IconButton`, группы действий и т.п. (настройки, экспорт, история изменений, документация).
   * В split-layout (`scrollAreaMaxHeight`) панель фиксирована по ширине карточки и не участвует в горизонтальном скролле колонок.
   */
  headerToolbar?: ReactNode;
  /**
   * Выравнивание содержимого `headerToolbar` по горизонтали (`justify-content` у flex-контейнера).
   * @defaultValue 'end'
   */
  headerToolbarAlign?: 'start' | 'end' | 'center' | 'space-between';
  /**
   * Краткая подпись для доступности (`aria-label` у контейнера с `role="toolbar"`).
   * Если не задана, используется нейтральная подпись по умолчанию в компоненте.
   */
  headerToolbarAriaLabel?: string;
  /**
   * Обновление данных: при передаче в `headerToolbar` показывается кнопка с иконкой обновления.
   */
  refetch?: () => void | Promise<void>;
  /** Состояние загрузки для кнопки `refetch` (`loading` у **IconButton**) */
  isRefetching?: boolean;
  /**
   * Сброс всех фильтров: при передаче в `headerToolbar` показывается кнопка-фильтр.
   * Подсветка «фильтры применены» — через `hasActiveFilters`.
   * Перед вызовом колбэка показывается модалка подтверждения (**Modal**).
   */
  onResetFilters?: () => void;
  /** Есть ли применённые фильтры (заливка кнопки сброса, как `filterApplied` у колонки) */
  hasActiveFilters?: boolean;
  /**
   * Тексты модалки подтверждения сброса фильтров (`title`, `description`, `confirmLabel`, `cancelLabel`).
   * Если не заданы — используются значения по умолчанию на русском языке.
   */
  resetFiltersConfirmTexts?: {
    title?: string;
    description?: string;
    confirmLabel?: string;
    cancelLabel?: string;
  };
  /**
   * Выгрузка в Excel (`.xls`, SpreadsheetML без внешних библиотек).
   * При передаче `dataFetcher` в `headerToolbar` показывается кнопка; по клику — модалка диапазона страниц.
   */
  excelExport?: DataGridExcelExportConfig<Row>;
  /** Заголовок пустого состояния (`rows` пустой или не передан); по умолчанию «Ничего не найдено» */
  emptyStateTitle?: React.ReactNode;
  /** Пояснение пустого состояния; по умолчанию «По заданным критериям ничего не найдено» */
  emptyStateDescription?: React.ReactNode;
  /** Полностью свой блок пустого состояния вместо встроенного */
  renderEmptyState?: () => React.ReactNode;
  hideFooter?: boolean;
  elevated?: boolean;
  /**
   * `embedded` — без бордера и фона оболочки (вложение в **Card** с `padding`; у грида `elevated={false}`).
   * @defaultValue 'card'
   */
  shellVariant?: TableShellVariant;
  /**
   * Внутренние отступы оболочки на белом фоне (см. `TableContainer.shellInset`).
   * Прокидывается в `TableContainer`.
   */
  shellInset?: boolean;
  /** Внутренний отступ вокруг блока с сеткой (число — px) */
  shellInsetPadding?: string | number;
  /**
   * Прозрачные фоны по частям таблицы или `'transparent'` для всех поверхностей.
   * Удобно, когда таблица должна принять фон родительского контейнера.
   */
  surfaceBackgrounds?: TableSurfaceBackgroundsInput;
  tableAriaLabel?: string;
  style?: React.CSSProperties;
}

/** Как рисуется корень панели: отдельная карточка или «плоский» слой внутри уже оформленного `Dropdown` */
export type ColumnFilterPanelPresentation = 'elevatedCard' | 'embeddedInDropdown';

/**
 * Панель фильтра колонки таблицы: слот под любые контролы + футер «Применить» / «Очистить».
 * Внутрь передавайте поля ввода и логику буфера фильтра самостоятельно (как в Admiral Data Table).
 */
export interface ColumnFilterPanelProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** Содержимое области фильтра: DateInput, Select, чекбоксы и т.д. */
  children: ReactNode;
  /** Подтверждение условий фильтра (закрыть оверлей, записать значение в модель фильтра). */
  onApply: () => void;
  /** Сброс фильтра по колонке. */
  onClear: () => void;
  /**
   * Клик по кнопке «Применить»: событие с кнопки (аналитика, `stopPropagation`, `data-*` из `event.currentTarget`).
   * Вызывается перед `onApply`.
   */
  onApplyButtonClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /**
   * Клик по кнопке «Очистить»; вызывается перед `onClear`.
   */
  onClearButtonClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Текст или элемент кнопки применения */
  applyLabel?: ReactNode;
  /** Текст или элемент кнопки сброса */
  clearLabel?: ReactNode;
  /** Плотность корня панели (токены карточки); кнопки футера рендерятся на ступень меньше. */
  size?: Size;
  /** Отключить обе кнопки футера */
  disabled?: boolean;
  /** Отключить только «Применить» */
  applyDisabled?: boolean;
  /** Отключить только «Очистить» */
  clearDisabled?: boolean;
  /** Две кнопки делят ширину футера поровну (\`flex: 1\`); при \`false\` — ширина по содержимому */
  fullWidthButtons?: boolean;
  /**
   * `elevatedCard` (по умолчанию) — фон, тень и отступы как у карточки (отдельный блок, сторис по умолчанию).
   * `embeddedInDropdown` — без второй «карточки» внутри `Dropdown`: только тело + футер, чтобы не дублировать обводку/тень контейнера меню и не обрезаться по ширине.
   */
  presentation?: ColumnFilterPanelPresentation;
}

// export type IconVariant = 'plainer' | 'iconex';
export type IconVariant = keyof typeof icons;
