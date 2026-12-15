import { Layout } from './Layout';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Layout',
    group: 'Layout',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Каркас страницы из четырёх слотов: `Layout.Header`, `Layout.Sidebar`, `Layout.Content`, `Layout.Footer`. Корень сам переключается на строку, когда внутри есть сайдбар, умеет отдавать прокрутку контенту (`scrollMode="content"`) и управляет сворачиванием колонки: триггер, ширина, `overlay`, порог по брейкпоинту.',
  },
  examples: [
    {
      id: 'shell',
      title: 'Шапка, контент, подвал',
      description:
        'Минимальный каркас страницы: `Header` сверху, `Content` занимает остаток высоты, `Footer` снизу. `minHeight` задаёт минимальную высоту корня.',
      code: '<Layout minHeight={360}>\n  <Layout.Header>Шапка</Layout.Header>\n  <Layout.Content>Контент</Layout.Content>\n  <Layout.Footer>Подвал</Layout.Footer>\n</Layout>',
      render: () => (
        <Layout minHeight={360}>
          <Layout.Header>Шапка</Layout.Header>
          <Layout.Content>Контент</Layout.Content>
          <Layout.Footer>Подвал</Layout.Footer>
        </Layout>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'sidebar',
      title: 'Боковая колонка',
      description:
        'Как только внутри появляется `Layout.Sidebar`, корень переключается на горизонтальную раскладку — `hasSidebar` вручную выставлять не нужно. `width` принимает число в px или CSS-значение.',
      code: '<Layout minHeight={320}>\n  <Layout.Sidebar width={200}>Меню</Layout.Sidebar>\n  <Layout.Content>Контент</Layout.Content>\n</Layout>',
      render: () => (
        <Layout minHeight={320}>
          <Layout.Sidebar width={200}>Меню</Layout.Sidebar>
          <Layout.Content>Контент</Layout.Content>
        </Layout>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'sidebar-end',
      title: 'Колонка справа',
      description:
        '`placement="end"` переносит колонку в конец строки. Порядок меняется через CSS `order`, поэтому в DOM сайдбар остаётся первым.',
      code: '<Layout minHeight={320}>\n  <Layout.Sidebar placement="end" width={200}>Справа</Layout.Sidebar>\n  <Layout.Content>Контент</Layout.Content>\n</Layout>',
      render: () => (
        <Layout minHeight={320}>
          <Layout.Sidebar placement="end" width={200}>
            Справа
          </Layout.Sidebar>
          <Layout.Content>Контент</Layout.Content>
        </Layout>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'collapsible',
      title: 'Сворачиваемая панель',
      description:
        '`collapsible` показывает встроенный триггер, `collapsedWidth` задаёт ширину в свёрнутом виде. Состояние неконтролируемое (`defaultCollapsed`), клик по триггеру работает сразу.',
      code: '<Layout minHeight={320}>\n  <Layout.Sidebar collapsible width={240} collapsedWidth={56}>\n    Меню\n  </Layout.Sidebar>\n  <Layout.Content>Контент</Layout.Content>\n</Layout>',
      render: () => (
        <Layout minHeight={320}>
          <Layout.Sidebar collapsible width={240} collapsedWidth={56}>
            Меню
          </Layout.Sidebar>
          <Layout.Content>Контент</Layout.Content>
        </Layout>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'overlay',
      title: 'Панель поверх контента',
      description:
        '`overlay` выводит развёрнутую панель из потока: контент не сжимается, а в потоке остаётся распорка шириной `collapsedWidth`. Свёрнутая панель при этом снова занимает своё место.',
      code: '<Layout minHeight={320}>\n  <Layout.Sidebar collapsible overlay width={220} collapsedWidth={56}>\n    Меню\n  </Layout.Sidebar>\n  <Layout.Content>Контент не сжимается</Layout.Content>\n</Layout>',
      render: () => (
        <Layout minHeight={320}>
          <Layout.Sidebar collapsible overlay width={220} collapsedWidth={56}>
            Меню
          </Layout.Sidebar>
          <Layout.Content>Контент не сжимается</Layout.Content>
        </Layout>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'nested',
      title: 'Шапка и подвал вокруг колонок',
      description:
        'Классический макет приложения: внешний `Layout` держит шапку и подвал, внутренний — сайдбар и контент. Внутренний корень сам становится строкой, потому что сайдбар — его прямой child.',
      code: '<Layout minHeight={380}>\n  <Layout.Header>Шапка</Layout.Header>\n  <Layout>\n    <Layout.Sidebar width={180}>Меню</Layout.Sidebar>\n    <Layout.Content>Контент</Layout.Content>\n  </Layout>\n  <Layout.Footer>Подвал</Layout.Footer>\n</Layout>',
      render: () => (
        <Layout minHeight={380}>
          <Layout.Header>Шапка</Layout.Header>
          <Layout>
            <Layout.Sidebar width={180}>Меню</Layout.Sidebar>
            <Layout.Content>Контент</Layout.Content>
          </Layout>
          <Layout.Footer>Подвал</Layout.Footer>
        </Layout>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'content-scroll',
      title: 'Скролл только у контента',
      description:
        '`scrollMode="content"` отдаёт прокрутку области `Content`: шапка и подвал остаются на месте. Корню нужна высота — в примере её задаёт внешний контейнер.',
      code: '<div style={{ height: 280, overflow: "hidden" }}>\n  <Layout scrollMode="content" minHeight="100%">\n    <Layout.Header>Шапка вне скролла</Layout.Header>\n    <Layout.Content>\n      {Array.from({ length: 16 }, (_, index) => (\n        <div key={index} style={{ padding: 10, borderBottom: "1px solid rgba(127,127,127,0.2)" }}>\n          Строка {index + 1}\n        </div>\n      ))}\n    </Layout.Content>\n    <Layout.Footer>Подвал вне скролла</Layout.Footer>\n  </Layout>\n</div>',
      render: () => (
        <div style={{ height: 280, overflow: 'hidden' }}>
          <Layout scrollMode="content" minHeight="100%">
            <Layout.Header>Шапка вне скролла</Layout.Header>
            <Layout.Content>
              {Array.from({ length: 16 }, (_, index) => (
                <div
                  key={index}
                  style={{ padding: 10, borderBottom: '1px solid rgba(127,127,127,0.2)' }}
                >
                  Строка {index + 1}
                </div>
              ))}
            </Layout.Content>
            <Layout.Footer>Подвал вне скролла</Layout.Footer>
          </Layout>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'sticky-header',
      title: 'Липкая шапка',
      description:
        '`sticky` фиксирует шапку у верхнего края прокручиваемой области. Работает только внутри контейнера со скроллом — в примере это внешний `div` с `overflow: auto`.',
      code: '<div style={{ height: 280, overflow: "auto" }}>\n  <Layout>\n    <Layout.Header sticky>Липкая шапка</Layout.Header>\n    <Layout.Content>\n      {Array.from({ length: 16 }, (_, index) => (\n        <div key={index} style={{ padding: 10, borderBottom: "1px solid rgba(127,127,127,0.2)" }}>\n          Строка {index + 1}\n        </div>\n      ))}\n    </Layout.Content>\n  </Layout>\n</div>',
      render: () => (
        <div style={{ height: 280, overflow: 'auto' }}>
          <Layout>
            <Layout.Header sticky>Липкая шапка</Layout.Header>
            <Layout.Content>
              {Array.from({ length: 16 }, (_, index) => (
                <div
                  key={index}
                  style={{ padding: 10, borderBottom: '1px solid rgba(127,127,127,0.2)' }}
                >
                  Строка {index + 1}
                </div>
              ))}
            </Layout.Content>
          </Layout>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'sidebar-width',
      title: 'Ширина панели',
      description:
        '`width` принимает число в px или CSS-строку, `collapsedWidth` — ширину в свёрнутом состоянии. При `collapsedWidth={0}` в свёрнутом виде панель исчезает, а триггер встаёт у края.',
      columns: 3,
      items: [
        {
          id: 'narrow',
          title: '180px',
          code: '<Layout minHeight={240}>\n  <Layout.Sidebar width={180}>Меню</Layout.Sidebar>\n  <Layout.Content>Контент</Layout.Content>\n</Layout>',
          render: () => (
            <Layout minHeight={240}>
              <Layout.Sidebar width={180}>Меню</Layout.Sidebar>
              <Layout.Content>Контент</Layout.Content>
            </Layout>
          ),
        },
        {
          id: 'medium',
          title: '260px',
          code: '<Layout minHeight={240}>\n  <Layout.Sidebar width={260}>Меню</Layout.Sidebar>\n  <Layout.Content>Контент</Layout.Content>\n</Layout>',
          render: () => (
            <Layout minHeight={240}>
              <Layout.Sidebar width={260}>Меню</Layout.Sidebar>
              <Layout.Content>Контент</Layout.Content>
            </Layout>
          ),
        },
        {
          id: 'zero',
          title: 'collapsedWidth 0',
          code: '<Layout minHeight={240}>\n  <Layout.Sidebar collapsible defaultCollapsed width={260} collapsedWidth={0}>\n    Меню\n  </Layout.Sidebar>\n  <Layout.Content>Контент</Layout.Content>\n</Layout>',
          render: () => (
            <Layout minHeight={240}>
              <Layout.Sidebar collapsible defaultCollapsed width={260} collapsedWidth={0}>
                Меню
              </Layout.Sidebar>
              <Layout.Content>Контент</Layout.Content>
            </Layout>
          ),
        },
      ],
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    notes: [
      'Слоты рендерятся семантическими элементами: `Header` → `<header>`, `Content` → `<main>`, `Footer` → `<footer>`, `Sidebar` → `<aside>`.',
      '`<main>` должен быть один на страницу: во вложенном каркасе (пример «Шапка и подвал вокруг колонок») внутри оказываются два `Content`, то есть два `<main>`. Оставьте `main` только у внешнего каркаса — например, оберните внутренний контент в `section` или передайте разметку без `Layout.Content`.',
      'Встроенный триггер сайдбара — кнопка с подписью «Свернуть панель» / «Развернуть панель», `aria-expanded` и `aria-controls` на `<aside>`.',
      'При `collapsedWidth={0}` свёрнутая панель скрывается из дерева доступности (`aria-hidden`, `visibility: hidden`), а триггер выносится за её пределы — управление остаётся доступным.',
      'Кастомный `trigger` оборачивается в `div role="presentation"` с `onClick`: сам контейнер не фокусируется, поэтому внутрь нужно класть интерактивный элемент (`Button`, ссылку).',
      '`placement="end"` меняет порядок через CSS `order`: в DOM сайдбар остаётся первым, и порядок чтения скринридером не совпадает с визуальным.',
      '`overlay` не модальный: фокус не переносится, `Escape` не закрывает панель, фон остаётся интерактивным. Для модального меню нужен отдельный диалог с ловушкой фокуса.',
      '`breakpoint` сворачивает панель сам при сужении окна — состояние меняется без действия пользователя. Уведомляйте об этом через `onBreakpointChange`.',
      '`scrollMode="content"` даёт `overflow: auto` на `<main>`: колесо и тачпад работают, а для прокрутки с клавиатуры в части браузеров контейнер должен быть фокусируемым (`tabIndex={0}`).',
      'Переход ширины отключается при `prefers-reduced-motion` — анимация не навязывается.',
    ],
  },
  related: [
    { name: 'Grid', href: '/components/grid' },
    { name: 'Card', href: '/components/card' },
    { name: 'Divider', href: '/components/divider' },
  ],
});
