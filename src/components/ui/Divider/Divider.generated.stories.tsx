import type { Meta, StoryObj } from '@storybook/react';
import { Divider } from './Divider';
import docs from './Divider.docs';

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

const meta: Meta<typeof Divider> = {
  title: 'UI Kit (DSL)/Surfaces/Divider',
  component: Divider,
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

export const Horizontal: Story = {
  name: 'Горизонтальный',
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
          'Значение по умолчанию: линия на всю ширину контейнера, толщина `Size.MD`. Высота считается от `size`, поэтому разделитель не растягивается по содержимому.',
      },
      source: {
        type: 'code',
        code: '<div style={{ maxWidth: 360 }}>\n  <div style={{ fontWeight: 600 }}>План релиза</div>\n  <Divider />\n  <div style={{ color: "#5b6779" }}>Черновик собран, ждём проверки.</div>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Vertical: Story = {
  name: 'Вертикальный',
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
          '`orientation="vertical"` даёт `height: 100%`, поэтому родитель обязан задавать высоту — flex-строка с `alignItems: "stretch"` или фиксированный `height`. Без этого линия схлопнется в ноль.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", alignItems: "stretch", gap: 12, height: 40 }}>\n  <span>Черновик</span>\n  <Divider orientation="vertical" />\n  <span>Ревью</span>\n  <Divider orientation="vertical" />\n  <span>Публикация</span>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Sizes: Story = {
  name: 'Толщина',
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
          '`size` меняет толщину линии, но не её длину: горизонтальный разделитель всегда занимает всю ширину родителя.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 360 }}>\n  <Divider size={Size.SM} />\n  <Divider size={Size.MD} />\n  <Divider size={Size.LG} />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const InList: Story = {
  name: 'Список',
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
          'Между строками списка. Отступы строк задаются вручную: разделитель добавляет только линию, чтобы не навязывать ритм.',
      },
      source: {
        type: 'code',
        code: '<div style={{ maxWidth: 320 }}>\n  <div style={{ padding: "10px 0" }}>Черновики</div>\n  <Divider />\n  <div style={{ padding: "10px 0" }}>На проверке</div>\n  <Divider />\n  <div style={{ padding: "10px 0" }}>Опубликовано</div>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const InCard: Story = {
  name: 'Внутри карточки',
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
          'Частый сценарий — отделить итоговую строку в `Card`. Для декоративной линии внутри плотного блока задайте `aria-hidden="true"`, чтобы не добавлять лишних объявлений скринридеру.',
      },
      source: {
        type: 'code',
        code: '<Card style={{ maxWidth: 380 }}>\n  <div style={{ display: "flex", justifyContent: "space-between" }}>\n    <span style={{ fontWeight: 600 }}>Итого</span>\n    <span>12 400 ₽</span>\n  </div>\n  <Divider aria-hidden="true" />\n  <div style={{ color: "#5b6779" }}>Скидка применена к трём позициям.</div>\n</Card>',
        language: 'tsx',
      },
    },
  },
};

export const OrientationHorizontal: Story = {
  name: 'Ориентация: HORIZONTAL',
  render: docs.variants?.[0]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<div style={{ maxWidth: 220 }}>\n  <Divider />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const OrientationVertical: Story = {
  name: 'Ориентация: VERTICAL',
  render: docs.variants?.[0]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", alignItems: "stretch", height: 48 }}>\n  <Divider orientation="vertical" />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const SizesSm: Story = {
  name: 'Толщина: SM',
  render: docs.variants?.[1]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Divider size={Size.SM} />',
        language: 'tsx',
      },
    },
  },
};

export const SizesMd: Story = {
  name: 'Толщина: MD',
  render: docs.variants?.[1]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Divider size={Size.MD} />',
        language: 'tsx',
      },
    },
  },
};

export const SizesLg: Story = {
  name: 'Толщина: LG',
  render: docs.variants?.[1]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Divider size={Size.LG} />',
        language: 'tsx',
      },
    },
  },
};
