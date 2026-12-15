import { Progress } from './Progress';
import { Size } from '../../../types/sizes';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';
import type { ProgressStep } from '../../../types/ui';

const checkoutSteps: ProgressStep[] = [
  { id: 'cart', label: 'Корзина', description: 'Товары и промокод' },
  { id: 'payment', label: 'Оплата', description: 'Карта или счёт' },
  { id: 'done', label: 'Готово', description: 'Подтверждение заказа' },
];

const statusRows = [
  { value: 20, label: 'Ожидание', status: 'await' as const },
  { value: 60, label: 'Загрузка', status: 'loading' as const },
  { value: 100, label: 'Готово', status: 'success' as const },
  { value: 45, label: 'Ошибка', status: 'error' as const },
];

export default defineComponentDocs({
  meta: {
    name: 'Progress',
    group: 'Data Display',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Индикатор выполнения: линейный, круговой, с информационным блоком, степпер, буфер и сегменты. Семь вариантов через `variant`, четыре статуса (`await`, `loading`, `success`, `error`) с автоподбором цвета из темы, неопределённый режим `indeterminate`, галочка при завершении, оценка времени и скорость, пауза и повтор при ошибке.',
  },
  examples: [
    {
      id: 'linear',
      title: 'Линейный прогресс',
      description:
        'Базовый вариант: `value` из `max` (по умолчанию 100), подпись через `label`, проценты справа — `showValueLabel`.',
      code: '<Progress value={64} label="Загрузка файла" showValueLabel />',
      render: () => <Progress value={64} label="Загрузка файла" showValueLabel />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'circle',
      title: 'Круговой прогресс',
      description:
        '`variant="circle"` рисует кольцо: диаметр берётся из `size`, значение — в центре. При 100% и `showCheckmarkOnComplete` вместо числа появляется галочка.',
      code: '<Progress variant="circle" value={72} label="Спринт 12" size={Size.MD} showCheckmarkOnComplete />',
      render: () => (
        <Progress
          variant="circle"
          value={72}
          label="Спринт 12"
          size={Size.MD}
          showCheckmarkOnComplete
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'circle-info',
      title: 'Круг с информационным блоком',
      description:
        '`variant="circle-info"` добавляет справа карточку: `info.title`, `info.value` и `info.description`. Если `info.value` не задан, подставляется форматированное значение прогресса.',
      code: '<Progress\n  variant="circle-info"\n  value={84}\n  size={Size.MD}\n  info={{ title: "OKR: Выручка", description: "8 из 10 инициатив завершено" }}\n/>',
      render: () => (
        <Progress
          variant="circle-info"
          value={84}
          size={Size.MD}
          info={{ title: 'OKR: Выручка', description: '8 из 10 инициатив завершено' }}
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'statuses',
      title: 'Статусы',
      description:
        '`status` задаёт цвет из темы: `await` — серый, `loading` — акцентный с пульсацией и спиннером, `success` — зелёный, `error` — красный. `applyStatusColorsToText` распространяет цвет на подпись и проценты. Статус `success` подставляется автоматически при 100%.',
      code: '<div style={{ display: "flex", flexDirection: "column", gap: 16 }}>\n  <Progress value={20} label="Ожидание" status="await" />\n  <Progress value={60} label="Загрузка" status="loading" />\n  <Progress value={100} label="Готово" status="success" />\n  <Progress value={45} label="Ошибка" status="error" applyStatusColorsToText />\n</div>',
      render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {statusRows.map((row) => (
            <Progress
              key={row.status}
              value={row.value}
              label={row.label}
              status={row.status}
              applyStatusColorsToText={row.status === 'error'}
            />
          ))}
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'stepper',
      title: 'Степпер',
      description:
        '`variant="stepper"` делит полосу на число шагов из `steps` и заполняет её по `activeStep`. `showAllSteps` показывает весь список с отметками, `stepperOrientation="vertical"` разворачивает его, `onStepClick` делает шаги кликабельными.',
      code: '<Progress\n  variant="stepper"\n  activeStep={1}\n  size={Size.MD}\n  steps={[\n    { id: "cart", label: "Корзина", description: "Товары и промокод" },\n    { id: "payment", label: "Оплата", description: "Карта или счёт" },\n    { id: "done", label: "Готово", description: "Подтверждение заказа" },\n  ]}\n/>',
      render: () => (
        <Progress variant="stepper" activeStep={1} size={Size.MD} steps={checkoutSteps} />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'buffer',
      title: 'Буфер и сегменты',
      description:
        '`variant="buffer"` рисует второй, приглушённый слой по `bufferValue` — как у видео. `variant="segmented"` собирает полосу из кусков `segments` с собственным цветом и подписью у каждого.',
      code: '<div style={{ display: "flex", flexDirection: "column", gap: 24 }}>\n  <Progress variant="buffer" value={60} bufferValue={80} label="Загрузка видео" size={Size.MD} />\n  <Progress\n    variant="segmented"\n    label="Прогресс по категориям"\n    segments={[\n      { value: 30, color: "#2e9e5b", label: "Завершено" },\n      { value: 80, color: "#e0a52b", label: "В процессе" },\n      { value: 100, color: "#d5dbe6", label: "Ожидание" },\n    ]}\n  />\n</div>',
      render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Progress
            variant="buffer"
            value={60}
            bufferValue={80}
            label="Загрузка видео"
            size={Size.MD}
          />
          <Progress
            variant="segmented"
            label="Прогресс по категориям"
            segments={[
              { value: 30, color: '#2e9e5b', label: 'Завершено' },
              { value: 80, color: '#e0a52b', label: 'В процессе' },
              { value: 100, color: '#d5dbe6', label: 'Ожидание' },
            ]}
          />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'sizes',
      title: 'Размеры',
      description: '`size` задаёт высоту полосы и диаметр кольца.',
      columns: 2,
      items: [
        {
          id: 'xs',
          title: 'XS',
          code: '<Progress value={50} label="XS" size={Size.XS} />',
          render: () => <Progress value={50} label="XS" size={Size.XS} />,
        },
        {
          id: 'sm',
          title: 'SM',
          code: '<Progress value={50} label="SM" size={Size.SM} />',
          render: () => <Progress value={50} label="SM" size={Size.SM} />,
        },
        {
          id: 'md',
          title: 'MD',
          code: '<Progress value={50} label="MD" size={Size.MD} />',
          render: () => <Progress value={50} label="MD" size={Size.MD} />,
        },
        {
          id: 'lg',
          title: 'LG',
          code: '<Progress value={50} label="LG" size={Size.LG} />',
          render: () => <Progress value={50} label="LG" size={Size.LG} />,
        },
      ],
    },
    {
      id: 'colors',
      title: 'Цвет и заливка',
      description:
        '`trackColor` и `progressColor` перекрывают цвета темы. `showGradient` включает градиент, `indeterminate` — бесконечную анимацию без значения.',
      columns: 2,
      items: [
        {
          id: 'custom',
          title: 'CUSTOM',
          code: '<Progress value={55} label="Кастомные цвета" trackColor="#dfe7f5" progressColor="#6c4cf1" />',
          render: () => (
            <Progress
              value={55}
              label="Кастомные цвета"
              trackColor="#dfe7f5"
              progressColor="#6c4cf1"
            />
          ),
        },
        {
          id: 'gradient',
          title: 'GRADIENT',
          code: '<Progress value={75} label="Градиент" showGradient status="loading" />',
          render: () => <Progress value={75} label="Градиент" showGradient status="loading" />,
        },
        {
          id: 'indeterminate',
          title: 'INDETERMINATE',
          code: '<Progress label="Подключение..." indeterminate />',
          render: () => <Progress label="Подключение..." indeterminate />,
        },
      ],
    },
  ],
  props: {
    mode: 'autogen',
  },
  a11y: {
    roles: ['progressbar'],
    requiredAttributes: ['aria-valuenow', 'aria-valuemin', 'aria-valuemax', 'aria-label'],
    keyboard: ['Tab'],
    notes: [
      'Корень получает `role="progressbar"`, `aria-valuemin={0}`, `aria-valuemax` из `max` и округлённый `aria-valuenow`.',
      'Включены `aria-live="polite"` и `aria-atomic`: изменение значения озвучивается, но не перебивает пользователя.',
      'В режиме `indeterminate` `aria-valuenow` не выставляется, вместо него `aria-busy="true"`.',
      '`status="loading"` добавляет `aria-busy="true"`. Статус передаётся в `aria-valuetext` («75% — Завершено»), поэтому `success` и `error` озвучиваются, а не только передаются цветом.',
      '`label` связывается через `aria-labelledby`, строковый — через `aria-label`. Без `label` подставляется общий текст статуса.',
      '`info.description` в варианте `circle-info` подключается как `aria-describedby`.',
      'Кнопки «Повторить» и «Пауза» появляются только при `onRetry` и `onPause` — это обычные `button`, доступные с клавиатуры; сам индикатор не фокусируется.',
    ],
  },
  related: [
    { name: 'Spinner', href: '/components/spinner' },
    { name: 'Skeleton', href: '/components/skeleton' },
    { name: 'Alert', href: '/components/alert' },
  ],
});
