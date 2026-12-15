import type { Meta, StoryObj } from '@storybook/react';
import { Chip } from './Chip';
import docs from './Chip.docs';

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

const meta: Meta<typeof Chip> = {
  title: 'UI Kit (DSL)/Data Display/Chip',
  component: Chip,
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

export const Base: Story = {
  name: 'Базовый чип',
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
          'Минимальный `Chip` — это капсула с текстом. Без `onClick`, `onClose` и группы чип неинтерактивен и рендерится как `span`.',
      },
      source: {
        type: 'code',
        code: '<Chip>Текст чипа</Chip>',
        language: 'tsx',
      },
    },
  },
};

export const Appearance: Story = {
  name: 'Заливка и выбранное состояние',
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
          '`appearance` выбирает между мягкой заливкой `filled` и обводкой `outline`. `selected` включает акцентный цвет и применяется вне группы или как переопределение.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Chip appearance="filled">filled</Chip>\n  <Chip appearance="outline">outline</Chip>\n  <Chip selected>selected</Chip>\n  <Chip selected appearance="outline">selected outline</Chip>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const IconsBadge: Story = {
  name: 'Иконки и счётчик',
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
          '`leftIcon` и `rightIcon` вставляют иконку перед текстом и после него, `badge` показывает число через `Badge` (значение `0` не выводится). Слоты иконок помечены `aria-hidden`, поэтому смысл должен нести текст.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Chip leftIcon={<Icon name="IconExCopy" size="xs" />}>Копировать</Chip>\n  <Chip badge={5}>С бейджем</Chip>\n  <Chip leftIcon={<Icon name="IconExCopy" size="xs" />} badge={3} selected>\n    Всё сразу\n  </Chip>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Closable: Story = {
  name: 'Удаление',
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
          '`onClose` добавляет кнопку-крестик с подписью «Удалить «текст»». Клик по ней не всплывает как выбор чипа. Если передан `rightIcon`, он скрывается — кнопка удаления занимает правый край.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Chip onClose={() => {}}>Токен 1</Chip>\n  <Chip onClose={() => {}} selected>Токен 2</Chip>\n  <Chip disabled onClose={() => {}}>Недоступен</Chip>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Truncated: Story = {
  name: 'Обрезка и подсказка',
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
          'Текст всегда обрезается по `maxWidth`. С `tooltipWhenTruncated` при фактической обрезке появляется `Tooltip`; подпись берётся из `tooltipContent` или из строкового `children`.',
      },
      source: {
        type: 'code',
        code: '<Chip maxWidth={140} tooltipWhenTruncated onClose={() => {}}>\n  Длинная подпись чипа для обрезки\n</Chip>',
        language: 'tsx',
      },
    },
  },
};

export const Single: Story = {
  name: 'Группа с одиночным выбором',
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
          '`selectionMode="single"` превращает `Chips` в `radiogroup`: выбран ровно один чип, повторный клик не снимает выбор. Без `value` группа неконтролируемая — `defaultValue` задаёт стартовое значение, а переключение работает само.',
      },
      source: {
        type: 'code',
        code: '<Chips selectionMode="single" defaultValue="filter">\n  <Chip value="filter">Фильтр</Chip>\n  <Chip value="sort">Сортировка</Chip>\n  <Chip value="view">Вид</Chip>\n</Chips>',
        language: 'tsx',
      },
    },
  },
};

export const Multiple: Story = {
  name: 'Множественный выбор',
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
          '`selectionMode="multiple"` даёт набор переключателей: `value` — массив выбранных идентификаторов, повторный клик снимает выбор. Дефолты `size`, `appearance` и `color` задаются на группе и наследуются чипами.',
      },
      source: {
        type: 'code',
        code: '<Chips selectionMode="multiple" defaultValue={["react"]} appearance="outline" color="success">\n  <Chip value="react">React</Chip>\n  <Chip value="vue">Vue</Chip>\n  <Chip value="svelte">Svelte</Chip>\n</Chips>',
        language: 'tsx',
      },
    },
  },
};

export const LayoutOnly: Story = {
  name: 'Группа без выбора',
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
          '`selectionMode="none"` оставляет только раскладку: чипы не выбираются, но сохраняют собственные `onClose`, `onClick` и `badge` — удобно для списка тегов или активных фильтров.',
      },
      source: {
        type: 'code',
        code: '<Chips selectionMode="none" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Chip onClose={() => {}}>Токен 1</Chip>\n  <Chip onClose={() => {}}>Токен 2</Chip>\n  <Chip badge={2}>Токен 3</Chip>\n</Chips>',
        language: 'tsx',
      },
    },
  },
};

export const AppearanceFilled: Story = {
  name: 'Вид заливки: filled (по умолчанию)',
  render: docs.variants?.[0]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Chip appearance="filled">filled</Chip>',
        language: 'tsx',
      },
    },
  },
};

export const AppearanceOutline: Story = {
  name: 'Вид заливки: outline',
  render: docs.variants?.[0]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Chip appearance="outline">outline</Chip>',
        language: 'tsx',
      },
    },
  },
};

export const SizesSm: Story = {
  name: 'Размер: SM (по умолчанию)',
  render: docs.variants?.[1]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Chip size="SM">SM</Chip>',
        language: 'tsx',
      },
    },
  },
};

export const SizesMd: Story = {
  name: 'Размер: MD',
  render: docs.variants?.[1]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Chip size="MD">MD</Chip>',
        language: 'tsx',
      },
    },
  },
};

export const ColorsPrimary: Story = {
  name: 'Акцент выбранного: primary',
  render: docs.variants?.[2]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Chip selected color="primary">primary</Chip>',
        language: 'tsx',
      },
    },
  },
};

export const ColorsSuccess: Story = {
  name: 'Акцент выбранного: success',
  render: docs.variants?.[2]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Chip selected color="success">success</Chip>',
        language: 'tsx',
      },
    },
  },
};

export const ColorsError: Story = {
  name: 'Акцент выбранного: error',
  render: docs.variants?.[2]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Chip selected color="error">error</Chip>',
        language: 'tsx',
      },
    },
  },
};

export const ColorsCustom: Story = {
  name: 'Акцент выбранного: произвольный CSS-цвет',
  render: docs.variants?.[2]?.items?.[3]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Chip selected color="#9c27b0">custom</Chip>',
        language: 'tsx',
      },
    },
  },
};
