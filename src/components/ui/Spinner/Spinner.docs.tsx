import { Spinner } from './Spinner';
import { Size } from '../../../types/sizes';
import { SpinnerVariant } from '../../../types/ui';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Spinner',
    group: 'Feedback',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Индикатор загрузки с четырьмя вариантами: `circle`, `dots`, `bars` и `pulse`. Размеры `XS`–`XL`, цвет, скорость и толщина линии, подпись в четырёх позициях и центрирование в контейнере. Для доступности выставляет `role="status"` и `aria-busy`.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовая загрузка',
      description:
        '`size` управляет диаметром, `label` добавляет подпись снизу. Подпись-строка автоматически попадает в `aria-label`.',
      code: '<Spinner size={Size.MD} label="Загрузка..." />',
      render: () => <Spinner size={Size.MD} label="Загрузка..." />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'variants',
      title: 'Визуальные варианты',
      description:
        '`circle` — классическое кольцо, `dots` — три точки, `bars` — три полосы, `pulse` — пульсирующий круг. В песочнице варианты заданы строками, потому что `SpinnerVariant` не экспортируется из корня кита.',
      code: '<div style={{ display: "flex", gap: 24, alignItems: "center" }}>\n  <Spinner size={Size.MD} />\n  <Spinner variant="dots" size={Size.MD} />\n  <Spinner variant="bars" size={Size.MD} />\n  <Spinner variant="pulse" size={Size.MD} />\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          <Spinner size={Size.MD} />
          <Spinner variant={SpinnerVariant.DOTS} size={Size.MD} />
          <Spinner variant={SpinnerVariant.BARS} size={Size.MD} />
          <Spinner variant={SpinnerVariant.PULSE} size={Size.MD} />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'sizes',
      title: 'Размеры',
      description: 'Пять размеров от `Size.XS` до `Size.XL`.',
      code: '<div style={{ display: "flex", gap: 24, alignItems: "center" }}>\n  <Spinner size={Size.XS} />\n  <Spinner size={Size.SM} />\n  <Spinner size={Size.MD} />\n  <Spinner size={Size.LG} />\n  <Spinner size={Size.XL} />\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          <Spinner size={Size.XS} />
          <Spinner size={Size.SM} />
          <Spinner size={Size.MD} />
          <Spinner size={Size.LG} />
          <Spinner size={Size.XL} />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'colors',
      title: 'Цвет',
      description:
        '`color` принимает любой CSS-цвет. По умолчанию — `#68d5f8`; на тёмной теме задайте цвет вручную, если он недостаточно контрастен.',
      code: '<div style={{ display: "flex", gap: 24, alignItems: "center" }}>\n  <Spinner color="#2f6fed" size={Size.MD} />\n  <Spinner color="#e5484d" size={Size.MD} />\n  <Spinner color="#2fa84f" size={Size.MD} />\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          <Spinner color="#2f6fed" size={Size.MD} />
          <Spinner color="#e5484d" size={Size.MD} />
          <Spinner color="#2fa84f" size={Size.MD} />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'label-positions',
      title: 'Положение подписи',
      description:
        '`labelPosition` принимает `top`, `bottom` (по умолчанию), `left` и `right`. При `left`/`right` подпись выстраивается в строку со спиннером.',
      code: '<div style={{ display: "flex", gap: 32, alignItems: "center" }}>\n  <Spinner label="Снизу" labelPosition="bottom" />\n  <Spinner label="Сверху" labelPosition="top" />\n  <Spinner label="Слева" labelPosition="left" />\n  <Spinner label="Справа" labelPosition="right" />\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
          <Spinner label="Снизу" labelPosition="bottom" />
          <Spinner label="Сверху" labelPosition="top" />
          <Spinner label="Слева" labelPosition="left" />
          <Spinner label="Справа" labelPosition="right" />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'centered',
      title: 'Центрирование в контейнере',
      description:
        '`centered` растягивает обёртку на весь контейнер и центрирует спиннер — удобно для пустых состояний таблиц и карточек.',
      code: '<div style={{ width: 240, height: 120, border: "1px dashed #d7dde8", borderRadius: 12 }}>\n  <Spinner size={Size.MD} label="Загрузка данных" centered />\n</div>',
      render: () => (
        <div style={{ width: 240, height: 120, border: '1px dashed #d7dde8', borderRadius: 12 }}>
          <Spinner size={Size.MD} label="Загрузка данных" centered />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'speed',
      title: 'Скорость анимации',
      description:
        '`speed` задаёт длительность оборота в секундах и ограничивается диапазоном 0.1–5.',
      columns: 3,
      items: [
        {
          id: 'speed-fast',
          title: 'SPEED 0.5',
          code: '<Spinner speed={0.5} size={Size.MD} />',
          render: () => <Spinner speed={0.5} size={Size.MD} />,
        },
        {
          id: 'speed-default',
          title: 'SPEED 1',
          code: '<Spinner speed={1} size={Size.MD} />',
          render: () => <Spinner speed={1} size={Size.MD} />,
        },
        {
          id: 'speed-slow',
          title: 'SPEED 2',
          code: '<Spinner speed={2} size={Size.MD} />',
          render: () => <Spinner speed={2} size={Size.MD} />,
        },
      ],
    },
    {
      id: 'thickness',
      title: 'Толщина линии',
      description:
        '`thickness` действует только на `circle` и `pulse`; значение ограничивается диапазоном 1–10.',
      columns: 3,
      items: [
        {
          id: 'thickness-thin',
          title: 'THICKNESS 1',
          code: '<Spinner thickness={1} size={Size.MD} />',
          render: () => <Spinner thickness={1} size={Size.MD} />,
        },
        {
          id: 'thickness-default',
          title: 'THICKNESS 2',
          code: '<Spinner thickness={2} size={Size.MD} />',
          render: () => <Spinner thickness={2} size={Size.MD} />,
        },
        {
          id: 'thickness-thick',
          title: 'THICKNESS 4',
          code: '<Spinner thickness={4} size={Size.MD} />',
          render: () => <Spinner thickness={4} size={Size.MD} />,
        },
      ],
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    roles: ['status'],
    requiredAttributes: ['aria-label'],
    keyboard: [],
    notes: [
      'Корень получает `role="status"`, `aria-busy="true"` и `aria-label` — по умолчанию «Загрузка».',
      '`aria-label` вычисляется как `ariaLabel`, затем строка или число из `label`, затем «Загрузка»; если `label` — JSX-узел, он в ARIA не попадает, поэтому задайте `ariaLabel` явно.',
      'Спиннер не фокусируется и не перехватывает клавиатуру, поэтому не блокирует работу со страницей.',
      'Для процесса с известным прогрессом используйте `Progress` — у него есть `aria-valuenow`, а у спиннера состояние неопределённое.',
      '`prefers-reduced-motion` не учитывается: анимация всегда бесконечная. Если это критично, отключайте её стилями на уровне приложения.',
    ],
  },
  related: [
    { name: 'Progress', href: '/components/progress' },
    { name: 'Skeleton', href: '/components/skeleton' },
    { name: 'Alert', href: '/components/alert' },
  ],
});
