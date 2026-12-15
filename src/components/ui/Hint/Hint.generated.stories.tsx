import type { Meta, StoryObj } from '@storybook/react';
import { Hint } from './Hint';
import docs from './Hint.docs';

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

const meta: Meta<typeof Hint> = {
  title: 'UI Kit (DSL)/Feedback/Hint',
  component: Hint,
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
          'Оберните элемент и передайте `content`. По умолчанию подсказка появляется по наведению с задержкой 500 мс, а по фокусу — сразу.',
      },
      source: {
        type: 'code',
        code: '<Hint content="Подсказка с подробностями">\n  <Button variant={ButtonVariant.PRIMARY}>Наведите</Button>\n</Hint>',
        language: 'tsx',
      },
    },
  },
};

export const Triggers: Story = {
  name: 'Наведение и клик',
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
          '`visibilityTrigger="click"` переключает подсказку по клику и делает триггер фокусируемым (`tabIndex={0}`). В режиме `hover` триггер фокусируется только если внутри есть интерактивный элемент.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 16 }}>\n  <Hint content="Появляется по наведению" visibilityTrigger="hover">\n    <Button variant={ButtonVariant.PRIMARY}>HOVER</Button>\n  </Hint>\n  <Hint content="Появляется по клику" visibilityTrigger="click">\n    <Button variant={ButtonVariant.SECONDARY}>CLICK</Button>\n  </Hint>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Variants: Story = {
  name: 'Тональности',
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
          '`variant` меняет цветовую схему подсказки: нейтральная, информационная, успех, предупреждение и ошибка.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>\n  <Hint content="Обычная подсказка" variant={HintVariant.DEFAULT}>\n    <Button variant={ButtonVariant.OUTLINE}>DEFAULT</Button>\n  </Hint>\n  <Hint content="Информация" variant={HintVariant.INFO}>\n    <Button variant={ButtonVariant.OUTLINE}>INFO</Button>\n  </Hint>\n  <Hint content="Успех" variant={HintVariant.SUCCESS}>\n    <Button variant={ButtonVariant.OUTLINE}>SUCCESS</Button>\n  </Hint>\n  <Hint content="Предупреждение" variant={HintVariant.WARNING}>\n    <Button variant={ButtonVariant.OUTLINE}>WARNING</Button>\n  </Hint>\n  <Hint content="Ошибка" variant={HintVariant.ERROR}>\n    <Button variant={ButtonVariant.OUTLINE}>ERROR</Button>\n  </Hint>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Placements: Story = {
  name: 'Позиции',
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
          '`placement` задаёт предпочтительное направление. При `positioningMode="autoFlip"` (по умолчанию) у границы вьюпорта направление меняется на противоположное.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>\n  <Hint content="Сверху" placement="top">\n    <Button variant={ButtonVariant.OUTLINE}>TOP</Button>\n  </Hint>\n  <Hint content="Снизу" placement="bottom">\n    <Button variant={ButtonVariant.OUTLINE}>BOTTOM</Button>\n  </Hint>\n  <Hint content="Слева" placement="left">\n    <Button variant={ButtonVariant.OUTLINE}>LEFT</Button>\n  </Hint>\n  <Hint content="Справа" placement="right">\n    <Button variant={ButtonVariant.OUTLINE}>RIGHT</Button>\n  </Hint>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Rich: Story = {
  name: 'Иконка, стрелка и футер',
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
          '`icon`, `footer` и `showArrow` превращают подсказку в полноценную карточку. `maxWidth` ограничивает ширину, `size` масштабирует текст.',
      },
      source: {
        type: 'code',
        code: '<Hint\n  content="Здесь хранятся черновики: их видно только вам."\n  icon={<Icon name="IconExInfoSquare" size="md" />}\n  footer={<span style={{ opacity: 0.7 }}>Подробнее в документации</span>}\n  showArrow\n  maxWidth={280}\n  size={Size.SM}\n>\n  <Button variant={ButtonVariant.LINE}>С иконкой</Button>\n</Hint>',
        language: 'tsx',
      },
    },
  },
};

export const Tour: Story = {
  name: 'Шаг обучающего тура',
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
          '`tourStep` и `tourTotalSteps` добавляют счётчик, `showTourControls` — кнопки перехода. Триггер подсвечивается рамкой, поэтому шаг заметен без наведения.',
      },
      source: {
        type: 'code',
        code: '<Hint\n  content="Первый шаг знакомства: здесь настраивается профиль."\n  tourStep={1}\n  tourTotalSteps={3}\n  showTourControls\n  visibilityTrigger="click"\n  onTourNext={() => undefined}\n  onTourPrev={() => undefined}\n>\n  <Button variant={ButtonVariant.SECONDARY}>Тур</Button>\n</Hint>',
        language: 'tsx',
      },
    },
  },
};

export const VariantDefault: Story = {
  name: 'Тональность: DEFAULT',
  render: docs.variants?.[0]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Hint content="Обычная подсказка" variant={HintVariant.DEFAULT}>\n  <Button variant={ButtonVariant.OUTLINE}>DEFAULT</Button>\n</Hint>',
        language: 'tsx',
      },
    },
  },
};

export const VariantInfo: Story = {
  name: 'Тональность: INFO',
  render: docs.variants?.[0]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Hint content="Информация" variant={HintVariant.INFO}>\n  <Button variant={ButtonVariant.OUTLINE}>INFO</Button>\n</Hint>',
        language: 'tsx',
      },
    },
  },
};

export const VariantSuccess: Story = {
  name: 'Тональность: SUCCESS',
  render: docs.variants?.[0]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Hint content="Успех" variant={HintVariant.SUCCESS}>\n  <Button variant={ButtonVariant.OUTLINE}>SUCCESS</Button>\n</Hint>',
        language: 'tsx',
      },
    },
  },
};

export const VariantWarning: Story = {
  name: 'Тональность: WARNING',
  render: docs.variants?.[0]?.items?.[3]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Hint content="Предупреждение" variant={HintVariant.WARNING}>\n  <Button variant={ButtonVariant.OUTLINE}>WARNING</Button>\n</Hint>',
        language: 'tsx',
      },
    },
  },
};

export const VariantError: Story = {
  name: 'Тональность: ERROR',
  render: docs.variants?.[0]?.items?.[4]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Hint content="Ошибка" variant={HintVariant.ERROR}>\n  <Button variant={ButtonVariant.OUTLINE}>ERROR</Button>\n</Hint>',
        language: 'tsx',
      },
    },
  },
};
