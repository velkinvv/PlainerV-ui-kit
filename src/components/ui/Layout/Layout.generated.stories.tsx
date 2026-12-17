import type { Meta, StoryObj } from '@storybook/react';
import { Layout } from './Layout';
import docs from './Layout.docs';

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

const meta: Meta<typeof Layout> = {
  title: 'UI Kit (DSL)/Layout/Layout',
  component: Layout,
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

export const Shell: Story = {
  name: 'Шапка, контент, подвал',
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
          'Минимальный каркас страницы: `Header` сверху, `Content` занимает остаток высоты, `Footer` снизу. `minHeight` задаёт минимальную высоту корня.',
      },
      source: {
        type: 'code',
        code: '<Layout minHeight={360}>\n  <Layout.Header>Шапка</Layout.Header>\n  <Layout.Content>Контент</Layout.Content>\n  <Layout.Footer>Подвал</Layout.Footer>\n</Layout>',
        language: 'tsx',
      },
    },
  },
};

export const Sidebar: Story = {
  name: 'Боковая колонка',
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
          'Как только внутри появляется `Layout.Sidebar`, корень переключается на горизонтальную раскладку — `hasSidebar` вручную выставлять не нужно. `width` принимает число в px или CSS-значение.',
      },
      source: {
        type: 'code',
        code: '<Layout minHeight={320}>\n  <Layout.Sidebar width={200}>Меню</Layout.Sidebar>\n  <Layout.Content>Контент</Layout.Content>\n</Layout>',
        language: 'tsx',
      },
    },
  },
};

export const SidebarEnd: Story = {
  name: 'Колонка справа',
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
          '`placement="end"` переносит колонку в конец строки. Порядок меняется через CSS `order`, поэтому в DOM сайдбар остаётся первым.',
      },
      source: {
        type: 'code',
        code: '<Layout minHeight={320}>\n  <Layout.Sidebar placement="end" width={200}>Справа</Layout.Sidebar>\n  <Layout.Content>Контент</Layout.Content>\n</Layout>',
        language: 'tsx',
      },
    },
  },
};

export const Collapsible: Story = {
  name: 'Сворачиваемая панель',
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
          '`collapsible` показывает встроенный триггер, `collapsedWidth` задаёт ширину в свёрнутом виде. Состояние неконтролируемое (`defaultCollapsed`), клик по триггеру работает сразу.',
      },
      source: {
        type: 'code',
        code: '<Layout minHeight={320}>\n  <Layout.Sidebar collapsible width={240} collapsedWidth={56}>\n    Меню\n  </Layout.Sidebar>\n  <Layout.Content>Контент</Layout.Content>\n</Layout>',
        language: 'tsx',
      },
    },
  },
};

export const Overlay: Story = {
  name: 'Панель поверх контента',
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
          '`overlay` выводит развёрнутую панель из потока: контент не сжимается, а в потоке остаётся распорка шириной `collapsedWidth`. Свёрнутая панель при этом снова занимает своё место.',
      },
      source: {
        type: 'code',
        code: '<Layout minHeight={320}>\n  <Layout.Sidebar collapsible overlay width={220} collapsedWidth={56}>\n    Меню\n  </Layout.Sidebar>\n  <Layout.Content>Контент не сжимается</Layout.Content>\n</Layout>',
        language: 'tsx',
      },
    },
  },
};

export const Nested: Story = {
  name: 'Шапка и подвал вокруг колонок',
  render: docs.examples[5].render,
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
          'Классический макет приложения: внешний `Layout` держит шапку и подвал, внутренний — сайдбар и контент. Внутренний корень сам становится строкой, потому что сайдбар — его прямой child.',
      },
      source: {
        type: 'code',
        code: '<Layout minHeight={380}>\n  <Layout.Header>Шапка</Layout.Header>\n  <Layout>\n    <Layout.Sidebar width={180}>Меню</Layout.Sidebar>\n    <Layout.Content>Контент</Layout.Content>\n  </Layout>\n  <Layout.Footer>Подвал</Layout.Footer>\n</Layout>',
        language: 'tsx',
      },
    },
  },
};

export const ContentScroll: Story = {
  name: 'Скролл только у контента',
  render: docs.examples[6].render,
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
          '`scrollMode="content"` отдаёт прокрутку области `Content`: шапка и подвал остаются на месте. Корню нужна высота — в примере её задаёт внешний контейнер.',
      },
      source: {
        type: 'code',
        code: '<div style={{ height: 280, overflow: "hidden" }}>\n  <Layout scrollMode="content" minHeight="100%">\n    <Layout.Header>Шапка вне скролла</Layout.Header>\n    <Layout.Content>\n      {Array.from({ length: 16 }, (_, index) => (\n        <div key={index} style={{ padding: 10, borderBottom: "1px solid rgba(127,127,127,0.2)" }}>\n          Строка {index + 1}\n        </div>\n      ))}\n    </Layout.Content>\n    <Layout.Footer>Подвал вне скролла</Layout.Footer>\n  </Layout>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const StickyHeader: Story = {
  name: 'Липкая шапка',
  render: docs.examples[7].render,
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
          '`sticky` фиксирует шапку у верхнего края прокручиваемой области. Работает только внутри контейнера со скроллом — в примере это внешний `div` с `overflow: auto`.',
      },
      source: {
        type: 'code',
        code: '<div style={{ height: 280, overflow: "auto" }}>\n  <Layout>\n    <Layout.Header sticky>Липкая шапка</Layout.Header>\n    <Layout.Content>\n      {Array.from({ length: 16 }, (_, index) => (\n        <div key={index} style={{ padding: 10, borderBottom: "1px solid rgba(127,127,127,0.2)" }}>\n          Строка {index + 1}\n        </div>\n      ))}\n    </Layout.Content>\n  </Layout>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const SidebarWidthNarrow: Story = {
  name: 'Ширина панели: 180px',
  render: docs.variants?.[0]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Layout minHeight={240}>\n  <Layout.Sidebar width={180}>Меню</Layout.Sidebar>\n  <Layout.Content>Контент</Layout.Content>\n</Layout>',
        language: 'tsx',
      },
    },
  },
};

export const SidebarWidthMedium: Story = {
  name: 'Ширина панели: 260px',
  render: docs.variants?.[0]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Layout minHeight={240}>\n  <Layout.Sidebar width={260}>Меню</Layout.Sidebar>\n  <Layout.Content>Контент</Layout.Content>\n</Layout>',
        language: 'tsx',
      },
    },
  },
};

export const SidebarWidthZero: Story = {
  name: 'Ширина панели: collapsedWidth 0',
  render: docs.variants?.[0]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Layout minHeight={240}>\n  <Layout.Sidebar collapsible defaultCollapsed width={260} collapsedWidth={0}>\n    Меню\n  </Layout.Sidebar>\n  <Layout.Content>Контент</Layout.Content>\n</Layout>',
        language: 'tsx',
      },
    },
  },
};
