import type { Meta, StoryObj } from '@storybook/react';
import { Accordion } from './Accordion';
import docs from './Accordion.docs';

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

const meta: Meta<typeof Accordion> = {
  title: 'UI Kit (DSL)/Data Display/Accordion',
  component: Accordion,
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

export const SingleItem: Story = {
  name: 'Одна секция',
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
          'Минимальный аккордеон: `Accordion.Item` с `position="start"` замыкает скругления, `Accordion.Trigger` задаёт заголовок и подзаголовок.',
      },
      source: {
        type: 'code',
        code: '<Accordion>\n  <Accordion.Item value="shipping" position="start">\n    <Accordion.Trigger title="Доставка" subtitle="Сроки и стоимость" />\n    <Accordion.Content>\n      По Москве — 1–2 дня, по России — 3–5 рабочих дней.\n    </Accordion.Content>\n  </Accordion.Item>\n</Accordion>',
        language: 'tsx',
      },
    },
  },
};

export const MultipleItems: Story = {
  name: 'Несколько секций',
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
          'Позиции `start`, `center` и `last` отвечают за скругления по краям стека. По умолчанию открывать можно только одну секцию.',
      },
      source: {
        type: 'code',
        code: '<Accordion>\n  <Accordion.Item value="basics" position="start">\n    <Accordion.Trigger title="Начало работы" subtitle="Установка и настройка" />\n    <Accordion.Content>Установите пакет и подключите провайдер темы.</Accordion.Content>\n  </Accordion.Item>\n  <Accordion.Item value="usage" position="center">\n    <Accordion.Trigger title="Использование" subtitle="Базовые сценарии" />\n    <Accordion.Content>Импортируйте компонент и передайте дочерние секции.</Accordion.Content>\n  </Accordion.Item>\n  <Accordion.Item value="deploy" position="last">\n    <Accordion.Trigger title="Публикация" subtitle="Продакшен" />\n    <Accordion.Content>Соберите проект и опубликуйте статику.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>',
        language: 'tsx',
      },
    },
  },
};

export const AllowMultiple: Story = {
  name: 'Несколько открытых секций',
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
          'С `allowMultiple` секции раскрываются независимо друг от друга — удобно для сравнения содержимого.',
      },
      source: {
        type: 'code',
        code: '<Accordion allowMultiple>\n  <Accordion.Item value="pro" position="start">\n    <Accordion.Trigger title="Преимущества" subtitle="Можно открыть вместе с другими" />\n    <Accordion.Content>Секции не закрывают друг друга.</Accordion.Content>\n  </Accordion.Item>\n  <Accordion.Item value="cons" position="last">\n    <Accordion.Trigger title="Ограничения" subtitle="Независимое состояние" />\n    <Accordion.Content>Каждая секция хранит своё состояние раскрытия.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>',
        language: 'tsx',
      },
    },
  },
};

export const AutoClose: Story = {
  name: 'Автозакрытие других секций',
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
          '`autoClose` закрывает остальные секции при открытии новой и имеет приоритет над `allowMultiple`.',
      },
      source: {
        type: 'code',
        code: '<Accordion autoClose>\n  <Accordion.Item value="one" position="start">\n    <Accordion.Trigger title="Первая секция" subtitle="Откройте вторую" />\n    <Accordion.Content>При открытии следующей секции эта закроется.</Accordion.Content>\n  </Accordion.Item>\n  <Accordion.Item value="two" position="center">\n    <Accordion.Trigger title="Вторая секция" subtitle="Классическое поведение" />\n    <Accordion.Content>Одновременно открыта только одна секция.</Accordion.Content>\n  </Accordion.Item>\n  <Accordion.Item value="three" position="last">\n    <Accordion.Trigger title="Третья секция" subtitle="Как в FAQ" />\n    <Accordion.Content>Подходит для FAQ и длинных списков.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>',
        language: 'tsx',
      },
    },
  },
};

export const OpenByDefault: Story = {
  name: 'Раскрытая секция по умолчанию',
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
          '`defaultOpen` раскрывает секцию со значением `default` — задайте элементу `value="default"` или не указывайте `value`.',
      },
      source: {
        type: 'code',
        code: '<Accordion defaultOpen>\n  <Accordion.Item value="default" position="start">\n    <Accordion.Trigger title="Открыто при монтировании" subtitle="defaultOpen" />\n    <Accordion.Content>Содержимое видно сразу после рендера.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>',
        language: 'tsx',
      },
    },
  },
};

export const Embedded: Story = {
  name: 'Встраивание без внешних скруглений',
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
          '`firstItemBorderRadius` и `lastItemBorderRadius` в `false` убирают верхние и нижние скругления — аккордеон примыкает к краям внешней карточки.',
      },
      source: {
        type: 'code',
        code: '<Accordion firstItemBorderRadius={false} lastItemBorderRadius={false}>\n  <Accordion.Item value="first" position="start">\n    <Accordion.Trigger title="Первая секция" subtitle="Без верхнего скругления" />\n    <Accordion.Content>Верхний край совпадает с краем контейнера.</Accordion.Content>\n  </Accordion.Item>\n  <Accordion.Item value="last" position="last">\n    <Accordion.Trigger title="Последняя секция" subtitle="Без нижнего скругления" />\n    <Accordion.Content>Нижний край совпадает с краем контейнера.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>',
        language: 'tsx',
      },
    },
  },
};

export const AlignmentLeft: Story = {
  name: 'Выравнивание: LEFT (по умолчанию)',
  render: docs.variants?.[0]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Accordion>\n  <Accordion.Item value="a" position="start">\n    <Accordion.Trigger title="Заголовок" subtitle="Слева" align="left" />\n    <Accordion.Content align="left">Текст по левому краю.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>',
        language: 'tsx',
      },
    },
  },
};

export const AlignmentCenter: Story = {
  name: 'Выравнивание: CENTER',
  render: docs.variants?.[0]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Accordion>\n  <Accordion.Item value="a" position="start">\n    <Accordion.Trigger title="Заголовок" subtitle="По центру" align="center" />\n    <Accordion.Content align="center">Текст по центру.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>',
        language: 'tsx',
      },
    },
  },
};

export const AlignmentRight: Story = {
  name: 'Выравнивание: RIGHT',
  render: docs.variants?.[0]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Accordion>\n  <Accordion.Item value="a" position="start">\n    <Accordion.Trigger title="Заголовок" subtitle="Справа" align="right" />\n    <Accordion.Content align="right">Текст по правому краю.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>',
        language: 'tsx',
      },
    },
  },
};
