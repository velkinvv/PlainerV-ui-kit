import type { Meta, StoryObj } from '@storybook/react';
import { Rating } from './Rating';
import docs from './Rating.docs';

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

const meta: Meta<typeof Rating> = {
  title: 'UI Kit (DSL)/Data Display/Rating',
  component: Rating,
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
  name: 'Базовый рейтинг',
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
          'По умолчанию это `icons` с пятью звёздами и шагом 1. Без `value` компонент неконтролируемый: `defaultValue` задаёт стартовую оценку, а клик и стрелки клавиатуры меняют её самостоятельно.',
      },
      source: {
        type: 'code',
        code: '<Rating defaultValue={3} />',
        language: 'tsx',
      },
    },
  },
};

export const Variants: Story = {
  name: 'Четыре визуальных варианта',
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
          '`variant` переключает представление: `icons` — звёзды с частичной заливкой, `bar` — полоса, `faces` — лица настроения, `dots` — сегменты. Логика значения, клавиатура и `onChange` у всех вариантов общие.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", flexDirection: "column", gap: 16 }}>\n  <Rating variant={RatingVariant.BAR} defaultValue={3} />\n  <Rating variant={RatingVariant.FACES} defaultValue={3} />\n  <Rating variant={RatingVariant.DOTS} defaultValue={3} />\n  <Rating variant={RatingVariant.ICONS} defaultValue={3} />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Precision: Story = {
  name: 'Дробный шаг',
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
          '`precision={0.5}` делит каждую звезду на две зоны и разрешает оценки вида 2.5. Значение округляется к ближайшему шагу, а `showValueLabel` выводит число рядом со шкалой.',
      },
      source: {
        type: 'code',
        code: '<Rating precision={0.5} defaultValue={2.5} showValueLabel />',
        language: 'tsx',
      },
    },
  },
};

export const Max: Story = {
  name: 'Своя шкала',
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
          '`max` задаёт верх шкалы: здесь десять звёзд и оценка 7 из 10. Для варианта `faces` набор из пяти лиц равномерно пересобирается под нужное количество.',
      },
      source: {
        type: 'code',
        code: '<Rating max={10} defaultValue={7} showValueLabel />',
        language: 'tsx',
      },
    },
  },
};

export const Colors: Story = {
  name: 'Цветовые шкалы',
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
          '`colorScale` управляет заливкой. `default` — обычный акцентный цвет темы, `traffic` — интерполяция по шкале «плохо → хорошо», массив цветов задаёт собственные опорные точки. У варианта `bar` шкала `traffic` включена по умолчанию.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", flexDirection: "column", gap: 16 }}>\n  <Rating variant="bar" colorScale="default" defaultValue={3} />\n  <Rating variant="bar" colorScale="traffic" defaultValue={3} />\n  <Rating variant="dots" colorScale={["#d92d20", "#f79009", "#12b76a"]} defaultValue={4} />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const ReadonlyDisabled: Story = {
  name: 'Только чтение и блокировка',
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
          '`readOnly` убирает взаимодействие, но оставляет семантику значения: корень получает `role="img"` и подпись «Оценка N из M». `disabled` дополнительно гасит цвета, но роли и подписи не оставляет — для отображения готовой оценки используйте `readOnly`.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 32, alignItems: "center" }}>\n  <Rating value={4} readOnly />\n  <Rating defaultValue={4} disabled />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const FacesRange: Story = {
  name: 'Диапазон у лиц',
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
          'У варианта `faces` включён `highlightSelectedOnly`: подсвечивается только точно выбранное лицо. С `highlightSelectedOnly={false}` подсвечивается весь диапазон до выбранной оценки, а остальные лица приглушаются.',
      },
      source: {
        type: 'code',
        code: '<Rating variant="faces" defaultValue={5} highlightSelectedOnly={false} />',
        language: 'tsx',
      },
    },
  },
};

export const Clearable: Story = {
  name: 'Сброс значения',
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
          'С `clearable` повторный клик (или `Enter` на выбранной радиокнопке) по текущей оценке сбрасывает её в `null`. В подписи значения появляется «—», а `onChange` получает `null`.',
      },
      source: {
        type: 'code',
        code: '<Rating defaultValue={4} clearable showValueLabel />',
        language: 'tsx',
      },
    },
  },
};

export const VariantsIcons: Story = {
  name: 'Вариант: icons (по умолчанию)',
  render: docs.variants?.[0]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Rating variant="icons" defaultValue={3} />',
        language: 'tsx',
      },
    },
  },
};

export const VariantsBar: Story = {
  name: 'Вариант: bar',
  render: docs.variants?.[0]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Rating variant="bar" defaultValue={3} />',
        language: 'tsx',
      },
    },
  },
};

export const VariantsFaces: Story = {
  name: 'Вариант: faces',
  render: docs.variants?.[0]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Rating variant="faces" defaultValue={3} />',
        language: 'tsx',
      },
    },
  },
};

export const VariantsDots: Story = {
  name: 'Вариант: dots',
  render: docs.variants?.[0]?.items?.[3]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Rating variant="dots" defaultValue={3} />',
        language: 'tsx',
      },
    },
  },
};

export const SizesSm: Story = {
  name: 'Размер: SM',
  render: docs.variants?.[1]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Rating size="SM" defaultValue={3} />',
        language: 'tsx',
      },
    },
  },
};

export const SizesMd: Story = {
  name: 'Размер: MD (по умолчанию)',
  render: docs.variants?.[1]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Rating size="MD" defaultValue={3} />',
        language: 'tsx',
      },
    },
  },
};

export const SizesLg: Story = {
  name: 'Размер: LG',
  render: docs.variants?.[1]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Rating size="LG" defaultValue={3} />',
        language: 'tsx',
      },
    },
  },
};
