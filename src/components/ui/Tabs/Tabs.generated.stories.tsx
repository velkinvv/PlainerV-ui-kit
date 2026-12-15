import type { Meta, StoryObj } from '@storybook/react';
import { Tabs } from './Tabs';
import docs from './Tabs.docs';

const buildDslDocsDescription = () => {
  const sections: string[] = [];

  if (docs.meta.description?.trim()) {
    sections.push(docs.meta.description.trim());
  }

  if (docs.meta.deprecated?.since) {
    const replacement = docs.meta.deprecated.replacement
      ? ` Замена: ${docs.meta.deprecated.replacement}.`
      : '';
    const reason = docs.meta.deprecated.reason ? ` Причина: ${docs.meta.deprecated.reason}.` : '';
    sections.push(`**Deprecated since ${docs.meta.deprecated.since}.**${reason}${replacement}`);
  }

  if (docs.a11y) {
    const a11yLines: string[] = [];
    if (docs.a11y.roles?.length) a11yLines.push(`- Roles: ${docs.a11y.roles.join(', ')}`);
    if (docs.a11y.requiredAttributes?.length) {
      a11yLines.push(`- Required attributes: ${docs.a11y.requiredAttributes.join(', ')}`);
    }
    if (docs.a11y.keyboard?.length) a11yLines.push(`- Keyboard: ${docs.a11y.keyboard.join('; ')}`);
    if (docs.a11y.notes?.length) a11yLines.push(`- Notes: ${docs.a11y.notes.join('; ')}`);
    if (a11yLines.length > 0) {
      sections.push(`### Accessibility\n${a11yLines.join('\n')}`);
    }
  }

  if (docs.related?.length) {
    const relatedLines = docs.related.map(
      (item) => `- [${item.name}](${item.href})${item.reason ? ` — ${item.reason}` : ''}`,
    );
    sections.push(`### Related\n${relatedLines.join('\n')}`);
  }

  if (docs.props) {
    const modeLine = `Mode: ${docs.props.mode}`;
    const includeLine = docs.props.include?.length
      ? `Included: ${docs.props.include.join(', ')}`
      : null;
    const excludeLine = docs.props.exclude?.length
      ? `Excluded: ${docs.props.exclude.join(', ')}`
      : null;
    const manualLine = docs.props.manual?.length
      ? `Manual props: ${docs.props.manual.length}`
      : null;
    const manualItems = docs.props.manual?.length
      ? docs.props.manual.map((prop) => {
          const required = prop.required ? ' required' : '';
          const deprecated = prop.deprecated ? ' deprecated' : '';
          const defaultValue = prop.defaultValue ? ` (default: ${prop.defaultValue})` : '';
          const description = prop.description ? ` — ${prop.description}` : '';
          return `- \`${prop.name}\` (${prop.type})${required}${deprecated}${defaultValue}${description}`;
        })
      : [];
    const propsLines = [modeLine, includeLine, excludeLine, manualLine, ...manualItems].filter(
      Boolean,
    );
    sections.push(`### Props source\n${propsLines.join('\n')}`);
  }

  return sections.join('\n\n');
};

const meta: Meta<typeof Tabs> = {
  title: 'UI Kit (DSL)/Navigation/Tabs',
  component: Tabs,
  tags: ['autodocs', 'dsl-generated'],
  parameters: {
    docs: { description: { component: buildDslDocsDescription() } },
    dsl: {
      platform: docs.meta.platform,
      since: docs.meta.since,
      status: docs.meta.status,
      deprecated: docs.meta.deprecated ?? null,
      props: docs.props ?? null,
      a11y: docs.a11y ?? null,
      related: docs.related ?? null,
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Segments: Story = {
  name: 'Сегменты без панелей',
  render: docs.examples[0].render,
  parameters: {
    layout: 'padded',
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: 'block',
      themes: ['theme', 'colorMode'],
      showCode: true,
    },
    docs: {
      description: {
        story:
          'Горизонтальный `pill`-трек по умолчанию. Активный сегмент задаётся через `defaultValue`, переключение работает без внешнего состояния.',
      },
      source: {
        type: 'code',
        code: '<Tabs defaultValue="overview" ariaLabel="Разделы">\n  <TabItem value="overview" label="Обзор" />\n  <TabItem value="details" label="Детали" />\n  <TabItem value="settings" label="Настройки" />\n</Tabs>',
        language: 'tsx',
      },
    },
  },
};

export const Panels: Story = {
  name: 'Вкладки с панелями',
  render: docs.examples[1].render,
  parameters: {
    layout: 'padded',
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: 'block',
      themes: ['theme', 'colorMode'],
      showCode: true,
    },
    docs: {
      description: {
        story:
          'Если у `TabItem` есть `children`, под треком появляется панель контента — показывается только у активной вкладки.',
      },
      source: {
        type: 'code',
        code: '<Tabs defaultValue="profile" ariaLabel="Настройки профиля">\n  <TabItem value="profile" label="Профиль">\n    Панель профиля\n  </TabItem>\n  <TabItem value="security" label="Безопасность">\n    Панель безопасности\n  </TabItem>\n</Tabs>',
        language: 'tsx',
      },
    },
  },
};

export const IconsAndBadge: Story = {
  name: 'Иконки и счётчики',
  render: docs.examples[2].render,
  parameters: {
    layout: 'padded',
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: 'block',
      themes: ['theme', 'colorMode'],
      showCode: true,
    },
    docs: {
      description: {
        story:
          '`iconStart` / `iconEnd` добавляют иконку на триггер, `badge` рендерит счётчик через `Badge`.',
      },
      source: {
        type: 'code',
        code: '<Tabs defaultValue="inbox" ariaLabel="Почта">\n  <TabItem\n    value="inbox"\n    label="Входящие"\n    badge={3}\n    iconStart={<Icon name="IconExHome" size="md" />}\n  />\n  <TabItem\n    value="archive"\n    label="Архив"\n    badge={12}\n    iconStart={<Icon name="IconExUser" size="md" />}\n  />\n</Tabs>',
        language: 'tsx',
      },
    },
  },
};

export const Vertical: Story = {
  name: 'Вертикальные вкладки',
  render: docs.examples[3].render,
  parameters: {
    layout: 'padded',
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: 'block',
      themes: ['theme', 'colorMode'],
      showCode: true,
    },
    docs: {
      description: {
        story:
          '`direction="vertical"` ставит трек сбоку от панели; сторона управляется `tabsPosition` (`start` / `end`).',
      },
      source: {
        type: 'code',
        code: '<Tabs direction="vertical" defaultValue="overview" ariaLabel="Разделы">\n  <TabItem value="overview" label="Обзор">\n    Панель обзора\n  </TabItem>\n  <TabItem value="details" label="Детали">\n    Панель деталей\n  </TabItem>\n</Tabs>',
        language: 'tsx',
      },
    },
  },
};

export const Items: Story = {
  name: 'Вкладки из массива items',
  render: docs.examples[4].render,
  parameters: {
    layout: 'padded',
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: 'block',
      themes: ['theme', 'colorMode'],
      showCode: true,
    },
    docs: {
      description: {
        story:
          'Один массив `items` на корне заменяет дочерние `TabItem` — удобно, когда вкладки приходят из данных.',
      },
      source: {
        type: 'code',
        code: '<Tabs\n  defaultValue="reports"\n  ariaLabel="Отчёты"\n  items={[\n    { value: "reports", label: "Отчёты" },\n    { value: "analytics", label: "Аналитика" },\n    { value: "archive", label: "Архив", disabled: true },\n  ]}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const VariantsPill: Story = {
  name: 'Варианты оформления: PILL (по умолчанию)',
  render: docs.variants?.[0]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tabs variant={TabsVariant.PILL} defaultValue="a" ariaLabel="pill">\n  <TabItem value="a" label="Вкладка A" />\n  <TabItem value="b" label="Вкладка B" />\n</Tabs>',
        language: 'tsx',
      },
    },
  },
};

export const VariantsMinimal: Story = {
  name: 'Варианты оформления: MINIMAL',
  render: docs.variants?.[0]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tabs variant={TabsVariant.MINIMAL} defaultValue="a" ariaLabel="minimal">\n  <TabItem value="a" label="Вкладка A" />\n  <TabItem value="b" label="Вкладка B" />\n</Tabs>',
        language: 'tsx',
      },
    },
  },
};

export const VariantsLine: Story = {
  name: 'Варианты оформления: LINE',
  render: docs.variants?.[0]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tabs variant={TabsVariant.LINE} defaultValue="a" ariaLabel="line">\n  <TabItem value="a" label="Вкладка A" />\n  <TabItem value="b" label="Вкладка B" />\n</Tabs>',
        language: 'tsx',
      },
    },
  },
};

export const VariantsUnderline: Story = {
  name: 'Варианты оформления: UNDERLINE',
  render: docs.variants?.[0]?.items?.[3]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tabs variant={TabsVariant.UNDERLINE} defaultValue="a" ariaLabel="underline">\n  <TabItem value="a" label="Вкладка A" />\n  <TabItem value="b" label="Вкладка B" />\n</Tabs>',
        language: 'tsx',
      },
    },
  },
};

export const StatesStatesMix: Story = {
  name: 'Состояния вкладок: loading / skeleton / disabled',
  render: docs.variants?.[1]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tabs defaultValue="ready" ariaLabel="Состояния">\n  <TabItem value="ready" label="Готово" />\n  <TabItem value="loading" label="Загрузка" loading />\n  <TabItem value="locked" label="Недоступно" disabled />\n</Tabs>',
        language: 'tsx',
      },
    },
  },
};
