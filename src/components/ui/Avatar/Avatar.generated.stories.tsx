import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from './Avatar';
import docs from './Avatar.docs';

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

const meta: Meta<typeof Avatar> = {
  title: 'UI Kit (DSL)/Data Display/Avatar',
  component: Avatar,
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

export const Initials: Story = {
  name: 'Инициалы из имени',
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
          'Без `src` аватар показывает инициалы: две первые буквы одного слова или первые буквы двух первых слов. Цвет фона и его прозрачность зависят от `userName` и настройки темы `avatars.settings.backgroundAlpha`.',
      },
      source: {
        type: 'code',
        code: '<Avatar userName="Иван Петров" status="online" messageCount={3} />',
        language: 'tsx',
      },
    },
  },
};

export const Sizes: Story = {
  name: 'Размеры',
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
          'Пять размеров от `XS` до `XL`. Размер задаёт диаметр, кегль инициалов и размер бейджа — на `LG` и `XL` бейдж переходит на ступень больше.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 12, alignItems: "center" }}>\n  <Avatar size="XS" userName="Анна" />\n  <Avatar size="SM" userName="Борис" />\n  <Avatar size="MD" userName="Вера" />\n  <Avatar size="LG" userName="Глеб" />\n  <Avatar size="XL" userName="Дина" />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const States: Story = {
  name: 'Состояния с иконкой',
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
          '`state` подменяет угол аватара иконкой: `pin`, `sub`, `contact`, `like` и `unpin` показывают смысловую иконку, `close` — кнопку закрытия. Обработчик задаётся `onIconClick`, размер иконки берётся из размера аватара.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 12, alignItems: "center" }}>\n  <Avatar userName="Анна" state="pin" status="online" />\n  <Avatar userName="Борис" state="sub" status="danger" />\n  <Avatar userName="Вера" state="contact" status="offline" />\n  <Avatar userName="Глеб" state="like" status="online" />\n  <Avatar userName="Дина" state="unpin" status="warning" />\n  <Avatar userName="Егор" state="close" status="danger" messageCount={2} />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Fallback: Story = {
  name: 'Запасной контент',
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
          'Порядок выбора: `fallback` → инициалы из `userName` → первая буква `alt` → «U». В `fallback` можно передать любой узел, например иконку или эмодзи.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 12, alignItems: "center" }}>\n  <Avatar alt="Мария" />\n  <Avatar fallback="Я" />\n  <Avatar fallback={<span style={{ fontSize: 20 }}>👤</span>} />\n  <Avatar />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Photo: Story = {
  name: 'Изображение',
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
          'С `src` аватар показывает картинку, а `alt` берётся из `alt` или `userName`. Если изображение не загрузилось, `onError` переключает аватар на инициалы — отдельный обработчик не нужен.',
      },
      source: {
        type: 'code',
        code: "<Avatar src=\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='96' height='96'><rect width='96' height='96' fill='%2379c4e8'/><circle cx='48' cy='34' r='15' fill='%23ffffff'/><ellipse cx='48' cy='86' rx='28' ry='24' fill='%23ffffff'/></svg>\" userName=\"Иван Петров\" size=\"LG\" status=\"online\" />",
        language: 'tsx',
      },
    },
  },
};

export const MessageBadge: Story = {
  name: 'Бейдж с количеством сообщений',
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
          '`messageCount` рисует бейдж в правом верхнем углу, цвет берётся из `status`. Бейдж форматирует число: 0–9 показываются как есть, всё больше 9 — как «9+» (так работает `formatBadgeDisplayContent` в `Badge`), поэтому точное количество на бейдже не читается. Бейдж вынесен за пределы контейнера с `overflow: hidden`, поэтому не обрезается.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 16, alignItems: "center" }}>\n  <Avatar userName="Анна" status="online" messageCount={1} />\n  <Avatar userName="Борис" status="danger" messageCount={5} />\n  <Avatar userName="Вера" status="warning" messageCount={9} />\n  <Avatar userName="Глеб" status="offline" messageCount={12} />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Tooltip: Story = {
  name: 'Подсказка с именем',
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
          '`showTooltip` оборачивает аватар в `Tooltip`. Текст выбирается по цепочке `tooltipText` → `userName` → `alt` → «Пользователь», поэтому имя подставляется автоматически.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 16, alignItems: "center" }}>\n  <Avatar userName="Иван Петров" showTooltip status="online" messageCount={3} />\n  <Avatar userName="Иван Петров" tooltipText="Администратор системы" showTooltip status="danger" />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const SizesXs: Story = {
  name: 'Размеры: XS',
  render: docs.variants?.[0]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Avatar size="XS" userName="Анна" />',
        language: 'tsx',
      },
    },
  },
};

export const SizesSm: Story = {
  name: 'Размеры: SM',
  render: docs.variants?.[0]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Avatar size="SM" userName="Борис" />',
        language: 'tsx',
      },
    },
  },
};

export const SizesMd: Story = {
  name: 'Размеры: MD (по умолчанию)',
  render: docs.variants?.[0]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Avatar size="MD" userName="Вера" />',
        language: 'tsx',
      },
    },
  },
};

export const SizesLg: Story = {
  name: 'Размеры: LG',
  render: docs.variants?.[0]?.items?.[3]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Avatar size="LG" userName="Глеб" />',
        language: 'tsx',
      },
    },
  },
};

export const SizesXl: Story = {
  name: 'Размеры: XL',
  render: docs.variants?.[0]?.items?.[4]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Avatar size="XL" userName="Дина" />',
        language: 'tsx',
      },
    },
  },
};

export const StatusesOnline: Story = {
  name: 'Статусы: ONLINE',
  render: docs.variants?.[1]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Avatar userName="Анна" status="online" messageCount={1} />',
        language: 'tsx',
      },
    },
  },
};

export const StatusesOffline: Story = {
  name: 'Статусы: OFFLINE',
  render: docs.variants?.[1]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Avatar userName="Борис" status="offline" messageCount={4} />',
        language: 'tsx',
      },
    },
  },
};

export const StatusesDanger: Story = {
  name: 'Статусы: DANGER',
  render: docs.variants?.[1]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Avatar userName="Вера" status="danger" messageCount={7} />',
        language: 'tsx',
      },
    },
  },
};

export const StatusesWarning: Story = {
  name: 'Статусы: WARNING',
  render: docs.variants?.[1]?.items?.[3]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Avatar userName="Глеб" status="warning" messageCount={12} />',
        language: 'tsx',
      },
    },
  },
};
