import { Skeleton } from './Skeleton';
import { SkeletonGroupDirection, SkeletonVariant } from '../../../types/ui';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Skeleton',
    group: 'Feedback',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Плейсхолдер загрузки: формы `rect` и `circle`, предустановки `text`, `avatar`, `button`, повтор через `count`, направление группы, скорость shimmer и inline-режим. Размеры задаются числом в пикселях или любым CSS-значением, скругление переопределяется через `borderRadius`. Для доступности выставляет `role="status"` и `aria-busy`.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовый плейсхолдер',
      description:
        '`width` и `height` принимают число в пикселях или CSS-строку. Без размеров скелетон занимает `100%` ширины и `16px` высоты.',
      code: '<Skeleton width={320} height={16} />',
      render: () => <Skeleton width={320} height={16} />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'variants',
      title: 'Предустановленные варианты',
      description:
        '`variant="text"` — строка текста, `avatar` — круг 48×48, `button` — плашка 120×40. Собственные размеры переопределяют предустановку. В песочнице варианты заданы строками, потому что `SkeletonVariant` не экспортируется из корня кита.',
      code: '<div style={{ display: "flex", gap: 16, alignItems: "center" }}>\n  <Skeleton variant="text" width={160} />\n  <Skeleton variant="avatar" />\n  <Skeleton variant="button" />\n  <Skeleton width={64} height={64} borderRadius={16} />\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <Skeleton variant={SkeletonVariant.TEXT} width={160} />
          <Skeleton variant={SkeletonVariant.AVATAR} />
          <Skeleton variant={SkeletonVariant.BUTTON} />
          <Skeleton width={64} height={64} borderRadius={16} />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'count',
      title: 'Несколько строк',
      description:
        '`count` повторяет элемент, `gap` задаёт отступ между копиями. Роль `status` в этом случае висит на группе, а не на каждой строке.',
      code: '<Skeleton count={3} width={320} height={14} gap={8} />',
      render: () => <Skeleton count={3} width={320} height={14} gap={8} />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'circle',
      title: 'Круглые плейсхолдеры',
      description:
        '`shape="circle"` задаёт скругление `999px` — для аватаров и иконок. Значение переопределяется пропом `borderRadius`.',
      code: '<div style={{ display: "flex", gap: 16, alignItems: "center" }}>\n  <Skeleton shape="circle" width={32} height={32} />\n  <Skeleton shape="circle" width={48} height={48} />\n  <Skeleton shape="circle" width={72} height={72} />\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <Skeleton shape="circle" width={32} height={32} />
          <Skeleton shape="circle" width={48} height={48} />
          <Skeleton shape="circle" width={72} height={72} />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'card',
      title: 'Скелетон карточки',
      description:
        'Из нескольких плейсхолдеров собирается структура карточки: аватар, заголовок и две строки описания. Так пользователь видит будущую компоновку, а не пустое место.',
      code: '<div style={{ display: "flex", gap: 16, width: 360, padding: 16, border: "1px solid #e5e7eb", borderRadius: 12 }}>\n  <Skeleton shape="circle" width={48} height={48} />\n  <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>\n    <Skeleton width="60%" height={14} />\n    <Skeleton count={2} height={14} gap={6} />\n  </div>\n</div>',
      render: () => (
        <div
          style={{
            display: 'flex',
            gap: 16,
            width: 360,
            padding: 16,
            border: '1px solid #e5e7eb',
            borderRadius: 12,
          }}
        >
          <Skeleton shape="circle" width={48} height={48} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
            <Skeleton width="60%" height={14} />
            <Skeleton count={2} height={14} gap={6} />
          </div>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'inline',
      title: 'Inline-режим',
      description:
        '`inline` переключает элемент на `display: inline-block` — чтобы плейсхолдер стоял в строке с текстом, а не разрывал абзац.',
      code: '<div style={{ display: "flex", alignItems: "center", gap: 8 }}>\n  <span>Загрузка</span>\n  <Skeleton inline width={96} height={14} />\n</div>',
      render: () => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>Загрузка</span>
          <Skeleton inline width={96} height={14} />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'animation',
      title: 'Анимация',
      description:
        '`animated={false}` полностью отключает shimmer. `animationSpeed` задаёт длительность цикла и ограничивается диапазоном 0.1–5 секунд.',
      columns: 3,
      items: [
        {
          id: 'animated-fast',
          title: 'ANIMATED 0.5S',
          code: '<Skeleton animationSpeed={0.5} width={160} height={14} />',
          render: () => <Skeleton animationSpeed={0.5} width={160} height={14} />,
        },
        {
          id: 'animated-default',
          title: 'ANIMATED 1.5S',
          code: '<Skeleton width={160} height={14} />',
          render: () => <Skeleton width={160} height={14} />,
        },
        {
          id: 'animated-off',
          title: 'STATIC',
          code: '<Skeleton animated={false} width={160} height={14} />',
          render: () => <Skeleton animated={false} width={160} height={14} />,
        },
      ],
    },
    {
      id: 'direction',
      title: 'Направление группы',
      description:
        '`direction` действует при `count > 1`: `column` (по умолчанию) выстраивает копии друг под другом, `row` — в строку.',
      columns: 2,
      items: [
        {
          id: 'direction-column',
          title: 'COLUMN',
          code: '<Skeleton count={3} width={220} height={14} gap={8} />',
          render: () => <Skeleton count={3} width={220} height={14} gap={8} />,
        },
        {
          id: 'direction-row',
          title: 'ROW',
          code: '<Skeleton count={3} width={56} height={14} gap={8} direction="row" />',
          render: () => (
            <Skeleton
              count={3}
              width={56}
              height={14}
              gap={8}
              direction={SkeletonGroupDirection.ROW}
            />
          ),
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
      'Корень получает `role="status"` и `aria-label` — по умолчанию «Загрузка контента»; переопределяется пропом `ariaLabel`.',
      'При `count > 1` роль висит на группе, а не на каждом элементе: скринридер объявит состояние один раз, а не N раз.',
      '`aria-busy` берётся из пропа `animated`, а не из факта загрузки. При `animated={false}` атрибут станет `false`, хотя данные ещё не пришли — если это важно, задайте `ariaLabel` с явным текстом статуса.',
      'Скелетон не фокусируется и не перехватывает клавиатуру, поэтому не блокирует работу со страницей.',
      'Декоративные плейсхолдеры, дублирующие реальный текст карточки, стоит скрывать от скринридера через `aria-hidden` на обёртке — компонент этого не делает сам.',
      'Для процесса с известным прогрессом используйте `Progress`, а для коротких операций — `Spinner`: у них состояние передаётся точнее.',
    ],
  },
  related: [
    { name: 'Spinner', href: '/components/spinner' },
    { name: 'Progress', href: '/components/progress' },
    { name: 'Table', href: '/components/table' },
  ],
});
