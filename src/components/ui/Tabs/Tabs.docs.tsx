import { Tabs } from './Tabs';
import { TabItem } from './TabItem';
import { Icon } from '../Icon/Icon';
import { TabsDirection, TabsVariant } from '../../../types/ui';
import { IconSize } from '../../../types/sizes';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Tabs',
    group: 'Navigation',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Вкладки и сегменты: дочерние TabItem (или Tabs.Item) либо массив items. Поддерживает варианты pill, minimal, line и underline, горизонтальное и вертикальное расположение, прокрутку трека, иконки, счётчики и состояния loading / skeleton / disabled.',
  },
  examples: [
    {
      id: 'segments',
      title: 'Сегменты без панелей',
      description:
        'Горизонтальный `pill`-трек по умолчанию. Активный сегмент задаётся через `defaultValue`, переключение работает без внешнего состояния.',
      code: '<Tabs defaultValue="overview" ariaLabel="Разделы">\n  <TabItem value="overview" label="Обзор" />\n  <TabItem value="details" label="Детали" />\n  <TabItem value="settings" label="Настройки" />\n</Tabs>',
      render: () => (
        <Tabs defaultValue="overview" ariaLabel="Разделы">
          <TabItem value="overview" label="Обзор" />
          <TabItem value="details" label="Детали" />
          <TabItem value="settings" label="Настройки" />
        </Tabs>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'panels',
      title: 'Вкладки с панелями',
      description:
        'Если у `TabItem` есть `children`, под треком появляется панель контента — показывается только у активной вкладки.',
      code: '<Tabs defaultValue="profile" ariaLabel="Настройки профиля">\n  <TabItem value="profile" label="Профиль">\n    Панель профиля\n  </TabItem>\n  <TabItem value="security" label="Безопасность">\n    Панель безопасности\n  </TabItem>\n</Tabs>',
      render: () => (
        <Tabs defaultValue="profile" ariaLabel="Настройки профиля">
          <TabItem value="profile" label="Профиль">
            Панель профиля
          </TabItem>
          <TabItem value="security" label="Безопасность">
            Панель безопасности
          </TabItem>
        </Tabs>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'icons-and-badge',
      title: 'Иконки и счётчики',
      description:
        '`iconStart` / `iconEnd` добавляют иконку на триггер, `badge` рендерит счётчик через `Badge`.',
      code: '<Tabs defaultValue="inbox" ariaLabel="Почта">\n  <TabItem\n    value="inbox"\n    label="Входящие"\n    badge={3}\n    iconStart={<Icon name="IconExHome" size="md" />}\n  />\n  <TabItem\n    value="archive"\n    label="Архив"\n    badge={12}\n    iconStart={<Icon name="IconExUser" size="md" />}\n  />\n</Tabs>',
      render: () => (
        <Tabs defaultValue="inbox" ariaLabel="Почта">
          <TabItem
            value="inbox"
            label="Входящие"
            badge={3}
            iconStart={<Icon name="IconExHome" size={IconSize.MD} />}
          />
          <TabItem
            value="archive"
            label="Архив"
            badge={12}
            iconStart={<Icon name="IconExUser" size={IconSize.MD} />}
          />
        </Tabs>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'vertical',
      title: 'Вертикальные вкладки',
      description:
        '`direction="vertical"` ставит трек сбоку от панели; сторона управляется `tabsPosition` (`start` / `end`).',
      code: '<Tabs direction="vertical" defaultValue="overview" ariaLabel="Разделы">\n  <TabItem value="overview" label="Обзор">\n    Панель обзора\n  </TabItem>\n  <TabItem value="details" label="Детали">\n    Панель деталей\n  </TabItem>\n</Tabs>',
      render: () => (
        <Tabs direction={TabsDirection.VERTICAL} defaultValue="overview" ariaLabel="Разделы">
          <TabItem value="overview" label="Обзор">
            Панель обзора
          </TabItem>
          <TabItem value="details" label="Детали">
            Панель деталей
          </TabItem>
        </Tabs>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'items',
      title: 'Вкладки из массива items',
      description:
        'Один массив `items` на корне заменяет дочерние `TabItem` — удобно, когда вкладки приходят из данных.',
      code: '<Tabs\n  defaultValue="reports"\n  ariaLabel="Отчёты"\n  items={[\n    { value: "reports", label: "Отчёты" },\n    { value: "analytics", label: "Аналитика" },\n    { value: "archive", label: "Архив", disabled: true },\n  ]}\n/>',
      render: () => (
        <Tabs
          defaultValue="reports"
          ariaLabel="Отчёты"
          items={[
            { value: 'reports', label: 'Отчёты' },
            { value: 'analytics', label: 'Аналитика' },
            { value: 'archive', label: 'Архив', disabled: true },
          ]}
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'variants',
      title: 'Варианты оформления',
      columns: 2,
      items: [
        {
          id: 'pill',
          title: 'PILL (по умолчанию)',
          code: '<Tabs variant={TabsVariant.PILL} defaultValue="a" ariaLabel="pill">\n  <TabItem value="a" label="Вкладка A" />\n  <TabItem value="b" label="Вкладка B" />\n</Tabs>',
          render: () => (
            <Tabs variant={TabsVariant.PILL} defaultValue="a" ariaLabel="pill">
              <TabItem value="a" label="Вкладка A" />
              <TabItem value="b" label="Вкладка B" />
            </Tabs>
          ),
        },
        {
          id: 'minimal',
          title: 'MINIMAL',
          code: '<Tabs variant={TabsVariant.MINIMAL} defaultValue="a" ariaLabel="minimal">\n  <TabItem value="a" label="Вкладка A" />\n  <TabItem value="b" label="Вкладка B" />\n</Tabs>',
          render: () => (
            <Tabs variant={TabsVariant.MINIMAL} defaultValue="a" ariaLabel="minimal">
              <TabItem value="a" label="Вкладка A" />
              <TabItem value="b" label="Вкладка B" />
            </Tabs>
          ),
        },
        {
          id: 'line',
          title: 'LINE',
          code: '<Tabs variant={TabsVariant.LINE} defaultValue="a" ariaLabel="line">\n  <TabItem value="a" label="Вкладка A" />\n  <TabItem value="b" label="Вкладка B" />\n</Tabs>',
          render: () => (
            <Tabs variant={TabsVariant.LINE} defaultValue="a" ariaLabel="line">
              <TabItem value="a" label="Вкладка A" />
              <TabItem value="b" label="Вкладка B" />
            </Tabs>
          ),
        },
        {
          id: 'underline',
          title: 'UNDERLINE',
          code: '<Tabs variant={TabsVariant.UNDERLINE} defaultValue="a" ariaLabel="underline">\n  <TabItem value="a" label="Вкладка A" />\n  <TabItem value="b" label="Вкладка B" />\n</Tabs>',
          render: () => (
            <Tabs variant={TabsVariant.UNDERLINE} defaultValue="a" ariaLabel="underline">
              <TabItem value="a" label="Вкладка A" />
              <TabItem value="b" label="Вкладка B" />
            </Tabs>
          ),
        },
      ],
    },
    {
      id: 'states',
      title: 'Состояния вкладок',
      columns: 1,
      items: [
        {
          id: 'states-mix',
          title: 'loading / skeleton / disabled',
          code: '<Tabs defaultValue="ready" ariaLabel="Состояния">\n  <TabItem value="ready" label="Готово" />\n  <TabItem value="loading" label="Загрузка" loading />\n  <TabItem value="locked" label="Недоступно" disabled />\n</Tabs>',
          render: () => (
            <Tabs defaultValue="ready" ariaLabel="Состояния">
              <TabItem value="ready" label="Готово" />
              <TabItem value="loading" label="Загрузка" loading />
              <TabItem value="locked" label="Недоступно" disabled />
            </Tabs>
          ),
        },
      ],
    },
  ],
  props: {
    mode: 'autogen',
  },
  a11y: {
    roles: ['group'],
    requiredAttributes: ['aria-label'],
    keyboard: ['Tab', 'Enter', 'Space'],
    notes: [
      'Корень группы получает `role="group"` и `aria-label` из пропа `ariaLabel`; для сегментов без панелей его рекомендуется задавать явно.',
      'Активный триггер помечается `aria-pressed="true"`.',
      'Вкладка в состоянии `loading` получает `aria-busy="true"` и не переключается; `skeleton` рендерит плейсхолдер с `aria-hidden` без интерактива.',
    ],
  },
  related: [
    { name: 'Accordion', href: '/components/accordion' },
    { name: 'Sidemenu', href: '/components/sidemenu' },
    { name: 'Badge', href: '/components/badge' },
  ],
});
