import type { Meta, StoryObj } from '@storybook/react';
import { Pagination } from './Pagination';
import docs from './Pagination.docs';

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

const meta: Meta<typeof Pagination> = {
  title: 'UI Kit (DSL)/Navigation/Pagination',
  component: Pagination,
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
  name: 'Базовая пагинация',
  render: docs.examples[0].render,
  parameters: {
    layout: 'centered',
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: 'inline',
      themes: ['theme', 'colorMode'],
      showCode: true,
    },
    docs: {
      description: {
        story:
          'Неконтролируемый режим: компонент сам хранит текущую страницу, начальная задаётся через `defaultPage`.',
      },
      source: {
        type: 'code',
        code: '<Pagination totalPages={10} defaultPage={1} />',
        language: 'tsx',
      },
    },
  },
};

export const ManyPages: Story = {
  name: 'Много страниц',
  render: docs.examples[1].render,
  parameters: {
    layout: 'centered',
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: 'inline',
      themes: ['theme', 'colorMode'],
      showCode: true,
    },
    docs: {
      description: {
        story:
          'При большом `totalPages` лишние номера сворачиваются в «…»; `siblingCount` задаёт число соседей вокруг текущей страницы.',
      },
      source: {
        type: 'code',
        code: '<Pagination totalPages={42} defaultPage={20} siblingCount={1} />',
        language: 'tsx',
      },
    },
  },
};

export const Compact: Story = {
  name: 'Компактный вид',
  render: docs.examples[2].render,
  parameters: {
    layout: 'centered',
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: 'inline',
      themes: ['theme', 'colorMode'],
      showCode: true,
    },
    docs: {
      description: {
        story:
          '`variant="compact"` оставляет только стрелки и номер текущей страницы между ними — для узких панелей и тулбаров.',
      },
      source: {
        type: 'code',
        code: '<Pagination totalPages={24} defaultPage={5} variant="compact" />',
        language: 'tsx',
      },
    },
  },
};

export const WithoutArrows: Story = {
  name: 'Без стрелок',
  render: docs.examples[3].render,
  parameters: {
    layout: 'centered',
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: 'inline',
      themes: ['theme', 'colorMode'],
      showCode: true,
    },
    docs: {
      description: {
        story: '`showPrevNext={false}` убирает кнопки перехода — остаются только номера страниц.',
      },
      source: {
        type: 'code',
        code: '<Pagination totalPages={8} defaultPage={3} showPrevNext={false} />',
        language: 'tsx',
      },
    },
  },
};

export const Disabled: Story = {
  name: 'Отключённая',
  render: docs.examples[4].render,
  parameters: {
    layout: 'centered',
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: 'inline',
      themes: ['theme', 'colorMode'],
      showCode: true,
    },
    docs: {
      description: {
        story:
          '`disabled` блокирует все кнопки; в контролируемом режиме страница приходит из `page`.',
      },
      source: {
        type: 'code',
        code: '<Pagination totalPages={5} page={2} disabled />',
        language: 'tsx',
      },
    },
  },
};

export const SizesSm: Story = {
  name: 'Размеры: SM',
  render: docs.variants?.[0]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Pagination totalPages={10} defaultPage={3} size={Size.SM} />',
        language: 'tsx',
      },
    },
  },
};

export const SizesMd: Story = {
  name: 'Размеры: MD',
  render: docs.variants?.[0]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Pagination totalPages={10} defaultPage={3} size={Size.MD} />',
        language: 'tsx',
      },
    },
  },
};

export const SizesLg: Story = {
  name: 'Размеры: LG',
  render: docs.variants?.[0]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Pagination totalPages={10} defaultPage={3} size={Size.LG} />',
        language: 'tsx',
      },
    },
  },
};

export const SizesXl: Story = {
  name: 'Размеры: XL',
  render: docs.variants?.[0]?.items?.[3]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Pagination totalPages={10} defaultPage={3} size={Size.XL} />',
        language: 'tsx',
      },
    },
  },
};

export const ColorsInfo: Story = {
  name: 'Акцентный цвет: INFO (по умолчанию)',
  render: docs.variants?.[1]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Pagination totalPages={10} defaultPage={3} color="info" />',
        language: 'tsx',
      },
    },
  },
};

export const ColorsSuccess: Story = {
  name: 'Акцентный цвет: SUCCESS',
  render: docs.variants?.[1]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Pagination totalPages={10} defaultPage={3} color="success" />',
        language: 'tsx',
      },
    },
  },
};

export const ColorsCustom: Story = {
  name: 'Акцентный цвет: Произвольный CSS-цвет',
  render: docs.variants?.[1]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Pagination totalPages={10} defaultPage={3} color="#9c27b0" />',
        language: 'tsx',
      },
    },
  },
};
