import type { Meta, StoryObj } from '@storybook/react';
import { Progress } from './Progress';
import docs from './Progress.docs';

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

const meta: Meta<typeof Progress> = {
  title: 'UI Kit (DSL)/Data Display/Progress',
  component: Progress,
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

export const Linear: Story = {
  name: 'Линейный прогресс',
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
          'Базовый вариант: `value` из `max` (по умолчанию 100), подпись через `label`, проценты справа — `showValueLabel`.',
      },
      source: {
        type: 'code',
        code: '<Progress value={64} label="Загрузка файла" showValueLabel />',
        language: 'tsx',
      },
    },
  },
};

export const Circle: Story = {
  name: 'Круговой прогресс',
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
          '`variant="circle"` рисует кольцо: диаметр берётся из `size`, значение — в центре. При 100% и `showCheckmarkOnComplete` вместо числа появляется галочка.',
      },
      source: {
        type: 'code',
        code: '<Progress variant="circle" value={72} label="Спринт 12" size={Size.MD} showCheckmarkOnComplete />',
        language: 'tsx',
      },
    },
  },
};

export const CircleInfo: Story = {
  name: 'Круг с информационным блоком',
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
          '`variant="circle-info"` добавляет справа карточку: `info.title`, `info.value` и `info.description`. Если `info.value` не задан, подставляется форматированное значение прогресса.',
      },
      source: {
        type: 'code',
        code: '<Progress\n  variant="circle-info"\n  value={84}\n  size={Size.MD}\n  info={{ title: "OKR: Выручка", description: "8 из 10 инициатив завершено" }}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const Statuses: Story = {
  name: 'Статусы',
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
          '`status` задаёт цвет из темы: `await` — серый, `loading` — акцентный с пульсацией и спиннером, `success` — зелёный, `error` — красный. `applyStatusColorsToText` распространяет цвет на подпись и проценты. Статус `success` подставляется автоматически при 100%.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", flexDirection: "column", gap: 16 }}>\n  <Progress value={20} label="Ожидание" status="await" />\n  <Progress value={60} label="Загрузка" status="loading" />\n  <Progress value={100} label="Готово" status="success" />\n  <Progress value={45} label="Ошибка" status="error" applyStatusColorsToText />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Stepper: Story = {
  name: 'Степпер',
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
          '`variant="stepper"` делит полосу на число шагов из `steps` и заполняет её по `activeStep`. `showAllSteps` показывает весь список с отметками, `stepperOrientation="vertical"` разворачивает его, `onStepClick` делает шаги кликабельными.',
      },
      source: {
        type: 'code',
        code: '<Progress\n  variant="stepper"\n  activeStep={1}\n  size={Size.MD}\n  steps={[\n    { id: "cart", label: "Корзина", description: "Товары и промокод" },\n    { id: "payment", label: "Оплата", description: "Карта или счёт" },\n    { id: "done", label: "Готово", description: "Подтверждение заказа" },\n  ]}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const Buffer: Story = {
  name: 'Буфер и сегменты',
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
          '`variant="buffer"` рисует второй, приглушённый слой по `bufferValue` — как у видео. `variant="segmented"` собирает полосу из кусков `segments` с собственным цветом и подписью у каждого.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", flexDirection: "column", gap: 24 }}>\n  <Progress variant="buffer" value={60} bufferValue={80} label="Загрузка видео" size={Size.MD} />\n  <Progress\n    variant="segmented"\n    label="Прогресс по категориям"\n    segments={[\n      { value: 30, color: "#2e9e5b", label: "Завершено" },\n      { value: 80, color: "#e0a52b", label: "В процессе" },\n      { value: 100, color: "#d5dbe6", label: "Ожидание" },\n    ]}\n  />\n</div>',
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
        code: '<Progress value={50} label="XS" size={Size.XS} />',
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
        code: '<Progress value={50} label="SM" size={Size.SM} />',
        language: 'tsx',
      },
    },
  },
};

export const SizesMd: Story = {
  name: 'Размеры: MD',
  render: docs.variants?.[0]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Progress value={50} label="MD" size={Size.MD} />',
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
        code: '<Progress value={50} label="LG" size={Size.LG} />',
        language: 'tsx',
      },
    },
  },
};

export const ColorsCustom: Story = {
  name: 'Цвет и заливка: CUSTOM',
  render: docs.variants?.[1]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Progress value={55} label="Кастомные цвета" trackColor="#dfe7f5" progressColor="#6c4cf1" />',
        language: 'tsx',
      },
    },
  },
};

export const ColorsGradient: Story = {
  name: 'Цвет и заливка: GRADIENT',
  render: docs.variants?.[1]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Progress value={75} label="Градиент" showGradient status="loading" />',
        language: 'tsx',
      },
    },
  },
};

export const ColorsIndeterminate: Story = {
  name: 'Цвет и заливка: INDETERMINATE',
  render: docs.variants?.[1]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Progress label="Подключение..." indeterminate />',
        language: 'tsx',
      },
    },
  },
};
