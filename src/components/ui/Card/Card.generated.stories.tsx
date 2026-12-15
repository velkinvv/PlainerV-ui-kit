import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';
import docs from './Card.docs';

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

const meta: Meta<typeof Card> = {
  title: 'UI Kit (DSL)/Surfaces/Card',
  component: Card,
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
  name: 'Базовая карточка',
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
          '`elevated` по умолчанию: мягкая тень и скругления, `size` и `padding` берутся из `Size.MD`. Содержимое любое — компонент задаёт только поверхность и отступы.',
      },
      source: {
        type: 'code',
        code: '<Card>\n  <div style={{ fontSize: 16, fontWeight: 600 }}>Еженедельный отчёт</div>\n  <div style={{ marginTop: 8, color: "#5b6779" }}>\n    Готов за прошлую неделю: 12 задач закрыто, 3 в работе.\n  </div>\n</Card>',
        language: 'tsx',
      },
    },
  },
};

export const Variants: Story = {
  name: 'Три варианта поверхности',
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
          '`elevated` — тень, `outlined` — обводка без тени, `filled` — заливка вторичным фоном. Внутри одной страницы держитесь одного варианта для одинаковых по смыслу блоков.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>\n  <Card variant="elevated" style={{ width: 200 }}>\n    <div style={{ fontWeight: 600 }}>Elevated</div>\n    <div style={{ marginTop: 6, color: "#5b6779" }}>Тень</div>\n  </Card>\n  <Card variant="outlined" style={{ width: 200 }}>\n    <div style={{ fontWeight: 600 }}>Outlined</div>\n    <div style={{ marginTop: 6, color: "#5b6779" }}>Обводка</div>\n  </Card>\n  <Card variant="filled" style={{ width: 200 }}>\n    <div style={{ fontWeight: 600 }}>Filled</div>\n    <div style={{ marginTop: 6, color: "#5b6779" }}>Заливка</div>\n  </Card>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Interactive: Story = {
  name: 'Наведение и клик',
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
          '`hoverable` добавляет визуальную реакцию на курсор, `clickable` делает карточку интерактивной. При связке с `onClick` карточка получает `role="button"`, `tabIndex` и обработку `Enter`/`Space` — иначе на неё нельзя было бы попасть с клавиатуры.',
      },
      source: {
        type: 'code',
        code: '<Card hoverable clickable onClick={() => undefined} style={{ maxWidth: 320 }}>\n  <div style={{ fontWeight: 600 }}>Открыть проект</div>\n  <div style={{ marginTop: 6, color: "#5b6779" }}>Клик по карточке запускает действие.</div>\n</Card>',
        language: 'tsx',
      },
    },
  },
};

export const Composition: Story = {
  name: 'Составная карточка',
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
          'Карточка хорошо работает как поверхность для других компонентов кита: шапка с `Badge`, разделитель и `Progress`. Внутренние отступы задаёт `padding`, поэтому собственные `margin` у детей обычно не нужны.',
      },
      source: {
        type: 'code',
        code: '<Card style={{ maxWidth: 380 }}>\n  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>\n    <div style={{ fontWeight: 600 }}>Публикация</div>\n    <Badge>3</Badge>\n  </div>\n  <div style={{ marginTop: 8, color: "#5b6779" }}>Черновик готов к выкладке.</div>\n  <Divider />\n  <Progress value={55} label="Готовность" showValueLabel />\n</Card>',
        language: 'tsx',
      },
    },
  },
};

export const FullWidth: Story = {
  name: 'На всю ширину',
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
          'По умолчанию карточка занимает ширину содержимого. `fullWidth` растягивает её на весь контейнер, `padding` управляет внутренними отступами независимо от `size`.',
      },
      source: {
        type: 'code',
        code: '<Card fullWidth padding={Size.LG}>\n  <div style={{ fontWeight: 600 }}>На всю ширину</div>\n  <div style={{ marginTop: 8, color: "#5b6779" }}>\n    fullWidth снимает ограничение по ширине, padding={Size.LG} увеличивает отступы.\n  </div>\n</Card>',
        language: 'tsx',
      },
    },
  },
};

export const VariantsElevated: Story = {
  name: 'Поверхность: ELEVATED',
  render: docs.variants?.[0]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Card variant="elevated">Тень</Card>',
        language: 'tsx',
      },
    },
  },
};

export const VariantsOutlined: Story = {
  name: 'Поверхность: OUTLINED',
  render: docs.variants?.[0]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Card variant="outlined">Обводка</Card>',
        language: 'tsx',
      },
    },
  },
};

export const VariantsFilled: Story = {
  name: 'Поверхность: FILLED',
  render: docs.variants?.[0]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Card variant="filled">Заливка</Card>',
        language: 'tsx',
      },
    },
  },
};

export const SizesSm: Story = {
  name: 'Размеры: SM',
  render: docs.variants?.[1]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Card size={Size.SM}>SM</Card>',
        language: 'tsx',
      },
    },
  },
};

export const SizesMd: Story = {
  name: 'Размеры: MD',
  render: docs.variants?.[1]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Card size={Size.MD}>MD</Card>',
        language: 'tsx',
      },
    },
  },
};

export const SizesLg: Story = {
  name: 'Размеры: LG',
  render: docs.variants?.[1]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Card size={Size.LG}>LG</Card>',
        language: 'tsx',
      },
    },
  },
};
