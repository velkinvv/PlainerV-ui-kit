import type { Meta, StoryObj } from '@storybook/react';
import { Spinner } from './Spinner';
import docs from './Spinner.docs';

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

const meta: Meta<typeof Spinner> = {
  title: 'UI Kit (DSL)/Feedback/Spinner',
  component: Spinner,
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
  name: 'Базовая загрузка',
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
          '`size` управляет диаметром, `label` добавляет подпись снизу. Подпись-строка автоматически попадает в `aria-label`.',
      },
      source: {
        type: 'code',
        code: '<Spinner size={Size.MD} label="Загрузка..." />',
        language: 'tsx',
      },
    },
  },
};

export const Variants: Story = {
  name: 'Визуальные варианты',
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
          '`circle` — классическое кольцо, `dots` — три точки, `bars` — три полосы, `pulse` — пульсирующий круг. В песочнице варианты заданы строками, потому что `SpinnerVariant` не экспортируется из корня кита.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 24, alignItems: "center" }}>\n  <Spinner size={Size.MD} />\n  <Spinner variant="dots" size={Size.MD} />\n  <Spinner variant="bars" size={Size.MD} />\n  <Spinner variant="pulse" size={Size.MD} />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Sizes: Story = {
  name: 'Размеры',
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
      description: { story: 'Пять размеров от `Size.XS` до `Size.XL`.' },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 24, alignItems: "center" }}>\n  <Spinner size={Size.XS} />\n  <Spinner size={Size.SM} />\n  <Spinner size={Size.MD} />\n  <Spinner size={Size.LG} />\n  <Spinner size={Size.XL} />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Colors: Story = {
  name: 'Цвет',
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
          '`color` принимает любой CSS-цвет. По умолчанию — `#68d5f8`; на тёмной теме задайте цвет вручную, если он недостаточно контрастен.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 24, alignItems: "center" }}>\n  <Spinner color="#2f6fed" size={Size.MD} />\n  <Spinner color="#e5484d" size={Size.MD} />\n  <Spinner color="#2fa84f" size={Size.MD} />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const LabelPositions: Story = {
  name: 'Положение подписи',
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
          '`labelPosition` принимает `top`, `bottom` (по умолчанию), `left` и `right`. При `left`/`right` подпись выстраивается в строку со спиннером.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 32, alignItems: "center" }}>\n  <Spinner label="Снизу" labelPosition="bottom" />\n  <Spinner label="Сверху" labelPosition="top" />\n  <Spinner label="Слева" labelPosition="left" />\n  <Spinner label="Справа" labelPosition="right" />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Centered: Story = {
  name: 'Центрирование в контейнере',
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
          '`centered` растягивает обёртку на весь контейнер и центрирует спиннер — удобно для пустых состояний таблиц и карточек.',
      },
      source: {
        type: 'code',
        code: '<div style={{ width: 240, height: 120, border: "1px dashed #d7dde8", borderRadius: 12 }}>\n  <Spinner size={Size.MD} label="Загрузка данных" centered />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const SpeedSpeedFast: Story = {
  name: 'Скорость анимации: SPEED 0.5',
  render: docs.variants?.[0]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Spinner speed={0.5} size={Size.MD} />',
        language: 'tsx',
      },
    },
  },
};

export const SpeedSpeedDefault: Story = {
  name: 'Скорость анимации: SPEED 1',
  render: docs.variants?.[0]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Spinner speed={1} size={Size.MD} />',
        language: 'tsx',
      },
    },
  },
};

export const SpeedSpeedSlow: Story = {
  name: 'Скорость анимации: SPEED 2',
  render: docs.variants?.[0]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Spinner speed={2} size={Size.MD} />',
        language: 'tsx',
      },
    },
  },
};

export const ThicknessThicknessThin: Story = {
  name: 'Толщина линии: THICKNESS 1',
  render: docs.variants?.[1]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Spinner thickness={1} size={Size.MD} />',
        language: 'tsx',
      },
    },
  },
};

export const ThicknessThicknessDefault: Story = {
  name: 'Толщина линии: THICKNESS 2',
  render: docs.variants?.[1]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Spinner thickness={2} size={Size.MD} />',
        language: 'tsx',
      },
    },
  },
};

export const ThicknessThicknessThick: Story = {
  name: 'Толщина линии: THICKNESS 4',
  render: docs.variants?.[1]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Spinner thickness={4} size={Size.MD} />',
        language: 'tsx',
      },
    },
  },
};
