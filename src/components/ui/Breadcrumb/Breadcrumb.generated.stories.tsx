import type { Meta, StoryObj } from '@storybook/react';
import { Breadcrumb } from './Breadcrumb';
import docs from './Breadcrumb.docs';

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

const meta: Meta<typeof Breadcrumb> = {
  title: 'UI Kit (DSL)/Navigation/Breadcrumb',
  component: Breadcrumb,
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
  name: 'Базовая цепочка',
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
          'Последний пункт без `href` и `onClick` считается текущей страницей: получает `aria-current="page"` и капсулу с фоном.',
      },
      source: {
        type: 'code',
        code: '<Breadcrumb\n  items={[\n    { label: "Главная", href: "/" },\n    { label: "Каталог", href: "/catalog" },\n    { label: "Текущая страница" },\n  ]}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const LinksAndActions: Story = {
  name: 'Ссылки и кнопки',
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
          'Пункт с `onClick` рендерится кнопкой, а не ссылкой — удобно для навигации внутри SPA без роутера. Ссылки получают `rel`, рассчитанный из `target`.',
      },
      source: {
        type: 'code',
        code: '<Breadcrumb\n  items={[\n    { label: "Раздел", onClick: () => undefined },\n    { label: "Подраздел", onClick: () => undefined },\n    { label: "Текущая страница" },\n  ]}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const TextSeparator: Story = {
  name: 'Текстовый разделитель',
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
          'По умолчанию между пунктами стоит иконка-шеврон; `separator` принимает строку или произвольный узел.',
      },
      source: {
        type: 'code',
        code: '<Breadcrumb\n  separator="/"\n  items={[\n    { label: "Главная", href: "/" },\n    { label: "Каталог", href: "/catalog" },\n    { label: "Текущая страница" },\n  ]}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const WithIcons: Story = {
  name: 'Иконки в пунктах',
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
          'Поле `icon` добавляет иконку перед подписью. У `disabled`-пункта иконка автоматически приглушается, а ссылка заменяется текстом с `aria-disabled="true"`.',
      },
      source: {
        type: 'code',
        code: '<Breadcrumb\n  items={[\n    { label: "Главная", href: "/", icon: <Icon name="IconExHome" size="sm" /> },\n    { label: "Каталог", href: "/catalog" },\n    { label: "Текущая страница" },\n  ]}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const Ellipsis: Story = {
  name: 'Свёрнутые уровни',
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
          'Пункт с `ellipsis: true` рендерит кнопку «…» с подписью `ellipsisAriaLabel`. Обработчик `onClick` обычно раскрывает пропущенные уровни.',
      },
      source: {
        type: 'code',
        code: '<Breadcrumb\n  items={[\n    { label: "Главная", href: "/" },\n    { label: "…", ellipsis: true, onClick: () => undefined },\n    { label: "Новости", href: "/news" },\n    { label: "Статья" },\n  ]}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const PlainCurrent: Story = {
  name: 'Текущая страница без капсулы',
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
          '`crumbStyle: "plain"` снимает капсулу у текущего пункта, `crumbStyle: "pill"` — наоборот, добавляет её любому пункту.',
      },
      source: {
        type: 'code',
        code: '<Breadcrumb\n  items={[\n    { label: "Главная", href: "/" },\n    { label: "Текущая страница", crumbStyle: "plain" },\n  ]}\n/>',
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
        code: '<Breadcrumb size={Size.SM} items={[{ label: "Главная", href: "/" }, { label: "Каталог", href: "/catalog" }, { label: "Текущая страница" }]} />',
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
        code: '<Breadcrumb size={Size.MD} items={[{ label: "Главная", href: "/" }, { label: "Каталог", href: "/catalog" }, { label: "Текущая страница" }]} />',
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
        code: '<Breadcrumb size={Size.LG} items={[{ label: "Главная", href: "/" }, { label: "Каталог", href: "/catalog" }, { label: "Текущая страница" }]} />',
        language: 'tsx',
      },
    },
  },
};
