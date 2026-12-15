import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from './Skeleton';
import docs from './Skeleton.docs';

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

const meta: Meta<typeof Skeleton> = {
  title: 'UI Kit (DSL)/Feedback/Skeleton',
  component: Skeleton,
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

export const Basic: Story = {
  name: 'Базовый плейсхолдер',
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
          '`width` и `height` принимают число в пикселях или CSS-строку. Без размеров скелетон занимает `100%` ширины и `16px` высоты.',
      },
      source: {
        type: 'code',
        code: '<Skeleton width={320} height={16} />',
        language: 'tsx',
      },
    },
  },
};

export const Variants: Story = {
  name: 'Предустановленные варианты',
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
          '`variant="text"` — строка текста, `avatar` — круг 48×48, `button` — плашка 120×40. Собственные размеры переопределяют предустановку. В песочнице варианты заданы строками, потому что `SkeletonVariant` не экспортируется из корня кита.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 16, alignItems: "center" }}>\n  <Skeleton variant="text" width={160} />\n  <Skeleton variant="avatar" />\n  <Skeleton variant="button" />\n  <Skeleton width={64} height={64} borderRadius={16} />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Count: Story = {
  name: 'Несколько строк',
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
          '`count` повторяет элемент, `gap` задаёт отступ между копиями. Роль `status` в этом случае висит на группе, а не на каждой строке.',
      },
      source: {
        type: 'code',
        code: '<Skeleton count={3} width={320} height={14} gap={8} />',
        language: 'tsx',
      },
    },
  },
};

export const Circle: Story = {
  name: 'Круглые плейсхолдеры',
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
          '`shape="circle"` задаёт скругление `999px` — для аватаров и иконок. Значение переопределяется пропом `borderRadius`.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 16, alignItems: "center" }}>\n  <Skeleton shape="circle" width={32} height={32} />\n  <Skeleton shape="circle" width={48} height={48} />\n  <Skeleton shape="circle" width={72} height={72} />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Card: Story = {
  name: 'Скелетон карточки',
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
          'Из нескольких плейсхолдеров собирается структура карточки: аватар, заголовок и две строки описания. Так пользователь видит будущую компоновку, а не пустое место.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 16, width: 360, padding: 16, border: "1px solid #e5e7eb", borderRadius: 12 }}>\n  <Skeleton shape="circle" width={48} height={48} />\n  <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>\n    <Skeleton width="60%" height={14} />\n    <Skeleton count={2} height={14} gap={6} />\n  </div>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Inline: Story = {
  name: 'Inline-режим',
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
          '`inline` переключает элемент на `display: inline-block` — чтобы плейсхолдер стоял в строке с текстом, а не разрывал абзац.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", alignItems: "center", gap: 8 }}>\n  <span>Загрузка</span>\n  <Skeleton inline width={96} height={14} />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const AnimationAnimatedFast: Story = {
  name: 'Анимация: ANIMATED 0.5S',
  render: docs.variants?.[0]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Skeleton animationSpeed={0.5} width={160} height={14} />',
        language: 'tsx',
      },
    },
  },
};

export const AnimationAnimatedDefault: Story = {
  name: 'Анимация: ANIMATED 1.5S',
  render: docs.variants?.[0]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Skeleton width={160} height={14} />',
        language: 'tsx',
      },
    },
  },
};

export const AnimationAnimatedOff: Story = {
  name: 'Анимация: STATIC',
  render: docs.variants?.[0]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Skeleton animated={false} width={160} height={14} />',
        language: 'tsx',
      },
    },
  },
};

export const DirectionDirectionColumn: Story = {
  name: 'Направление группы: COLUMN',
  render: docs.variants?.[1]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Skeleton count={3} width={220} height={14} gap={8} />',
        language: 'tsx',
      },
    },
  },
};

export const DirectionDirectionRow: Story = {
  name: 'Направление группы: ROW',
  render: docs.variants?.[1]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Skeleton count={3} width={56} height={14} gap={8} direction="row" />',
        language: 'tsx',
      },
    },
  },
};
