import type { Meta, StoryObj } from '@storybook/react';
import { Tooltip } from './Tooltip';
import docs from './Tooltip.docs';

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

const meta: Meta<typeof Tooltip> = {
  title: 'UI Kit (DSL)/Feedback/Tooltip',
  component: Tooltip,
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
  name: 'Базовая подсказка',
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
          'Оберните элемент и передайте `content`. Подсказка показывается по наведению и по фокусу — наведите курсор или нажмите `Tab`.',
      },
      source: {
        type: 'code',
        code: '<Tooltip content="Подсказка к действию">\n  <Button variant={ButtonVariant.PRIMARY}>Наведите</Button>\n</Tooltip>',
        language: 'tsx',
      },
    },
  },
};

export const Positions: Story = {
  name: 'Позиции',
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
          '`position` задаёт предпочтительное направление. Если подсказка не помещается у границы вьюпорта, направление меняется на противоположное.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 16 }}>\n  <Tooltip content="Сверху" position="top">\n    <Button variant={ButtonVariant.PRIMARY}>TOP</Button>\n  </Tooltip>\n  <Tooltip content="Снизу" position="bottom">\n    <Button variant={ButtonVariant.SECONDARY}>BOTTOM</Button>\n  </Tooltip>\n  <Tooltip content="Слева" position="left">\n    <Button variant={ButtonVariant.OUTLINE}>LEFT</Button>\n  </Tooltip>\n  <Tooltip content="Справа" position="right">\n    <Button variant={ButtonVariant.GHOST}>RIGHT</Button>\n  </Tooltip>\n</div>',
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
      description: { story: '`size` меняет масштаб текста и внутренние отступы подсказки.' },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 16 }}>\n  <Tooltip content="Маленькая подсказка" size={Size.SM}>\n    <Button variant={ButtonVariant.OUTLINE}>SM</Button>\n  </Tooltip>\n  <Tooltip content="Средняя подсказка" size={Size.MD}>\n    <Button variant={ButtonVariant.OUTLINE}>MD</Button>\n  </Tooltip>\n  <Tooltip content="Большая подсказка" size={Size.LG}>\n    <Button variant={ButtonVariant.OUTLINE}>LG</Button>\n  </Tooltip>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Delay: Story = {
  name: 'Задержка',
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
          '`delay` — миллисекунды от наведения или фокуса до показа. `0` показывает сразу; уход курсора и потеря фокуса скрывают подсказку без задержки.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 16 }}>\n  <Tooltip content="Мгновенно" delay={0}>\n    <Button variant={ButtonVariant.SECONDARY}>0 мс</Button>\n  </Tooltip>\n  <Tooltip content="Задержка 500 мс" delay={500}>\n    <Button variant={ButtonVariant.SECONDARY}>500 мс</Button>\n  </Tooltip>\n  <Tooltip content="Задержка 1000 мс" delay={1000}>\n    <Button variant={ButtonVariant.SECONDARY}>1000 мс</Button>\n  </Tooltip>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const RichContent: Story = {
  name: 'Разметка в контенте',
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
          '`content` принимает любой `ReactNode`: абзацы, выделение, ссылки. Держите текст коротким — подсказка не предназначена для длинных инструкций.',
      },
      source: {
        type: 'code',
        code: '<Tooltip\n  content={\n    <div>\n      <strong>Заголовок</strong>\n      <br />\n      <em>Уточнение курсивом</em>\n    </div>\n  }\n>\n  <Button variant={ButtonVariant.LINE}>Разметка</Button>\n</Tooltip>',
        language: 'tsx',
      },
    },
  },
};

export const IconTrigger: Story = {
  name: 'Триггер-иконка',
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
          'Частый сценарий — пояснить иконку без текста. Триггер получает `tabIndex`, поэтому подсказка доступна и с клавиатуры.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 16 }}>\n  <Tooltip content="Справка">\n    <Icon name="IconExInfoSquare" size="md" />\n  </Tooltip>\n  <Tooltip content="Настройки">\n    <Icon name="IconExSettings" size="md" />\n  </Tooltip>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const PositionTop: Story = {
  name: 'Позиция: TOP',
  render: docs.variants?.[0]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tooltip content="Сверху" position="top">\n  <Button variant={ButtonVariant.OUTLINE}>TOP</Button>\n</Tooltip>',
        language: 'tsx',
      },
    },
  },
};

export const PositionBottom: Story = {
  name: 'Позиция: BOTTOM',
  render: docs.variants?.[0]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tooltip content="Снизу" position="bottom">\n  <Button variant={ButtonVariant.OUTLINE}>BOTTOM</Button>\n</Tooltip>',
        language: 'tsx',
      },
    },
  },
};

export const PositionLeft: Story = {
  name: 'Позиция: LEFT',
  render: docs.variants?.[0]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tooltip content="Слева" position="left">\n  <Button variant={ButtonVariant.OUTLINE}>LEFT</Button>\n</Tooltip>',
        language: 'tsx',
      },
    },
  },
};

export const PositionRight: Story = {
  name: 'Позиция: RIGHT',
  render: docs.variants?.[0]?.items?.[3]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tooltip content="Справа" position="right">\n  <Button variant={ButtonVariant.OUTLINE}>RIGHT</Button>\n</Tooltip>',
        language: 'tsx',
      },
    },
  },
};
