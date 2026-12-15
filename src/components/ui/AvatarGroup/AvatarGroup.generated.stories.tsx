import type { Meta, StoryObj } from '@storybook/react';
import { AvatarGroup } from './AvatarGroup';
import docs from './AvatarGroup.docs';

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

const meta: Meta<typeof AvatarGroup> = {
  title: 'UI Kit (DSL)/Data Display/AvatarGroup',
  component: AvatarGroup,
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

export const Stack: Story = {
  name: 'Наложение (по умолчанию)',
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
          'Вариант `stack` перекрывает аватары: каждый следующий сдвинут на отрицательный отступ и лежит выше предыдущего. Видны первые `maxVisible` (по умолчанию 3), остальные сворачиваются в счётчик «+4».',
      },
      source: {
        type: 'code',
        code: '<AvatarGroup\n  maxVisible={3}\n  avatars={[\n    { userName: "Анна Смирнова", status: "online" },\n    { userName: "Борис Петров", status: "online" },\n    { userName: "Вера Козлова", status: "offline" },\n    { userName: "Глеб Морозов", status: "warning" },\n    { userName: "Дина Волкова", status: "danger" },\n    { userName: "Егор Соколов", status: "online" },\n    { userName: "Жанна Лебедева", status: "offline" },\n  ]}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const Row: Story = {
  name: 'В ряд',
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
          'Вариант `row` выстраивает аватары без перекрытия, отступ между ними задаёт `spacing` (по умолчанию 8 px). В отличие от `stack`, здесь нет наложения, поэтому видно бейджи и статусы всех аватаров.',
      },
      source: {
        type: 'code',
        code: '<AvatarGroup\n  variant="row"\n  spacing={12}\n  maxVisible={5}\n  avatars={[\n    { userName: "Анна Смирнова", status: "online" },\n    { userName: "Борис Петров", status: "online" },\n    { userName: "Вера Козлова", status: "offline" },\n    { userName: "Глеб Морозов", status: "warning" },\n    { userName: "Дина Волкова", status: "danger" },\n    { userName: "Егор Соколов", status: "online" },\n    { userName: "Жанна Лебедева", status: "offline" },\n  ]}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const Grid: Story = {
  name: 'Сетка 3×2',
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
          'Вариант `grid` раскладывает аватары по сетке 3 × 2 и игнорирует `maxVisible`: всегда видны 6 аватаров, остальные уходят в счётчик, который занимает следующую ячейку.',
      },
      source: {
        type: 'code',
        code: '<AvatarGroup\n  variant="grid"\n  avatars={[\n    { userName: "Анна Смирнова" },\n    { userName: "Борис Петров" },\n    { userName: "Вера Козлова" },\n    { userName: "Глеб Морозов" },\n    { userName: "Дина Волкова" },\n    { userName: "Егор Соколов" },\n    { userName: "Жанна Лебедева" },\n    { userName: "Иван Кузнецов" },\n  ]}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const VisibleLimit: Story = {
  name: 'Порог счётчика',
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
          'Счётчик появляется только когда аватаров больше, чем `maxVisible`. Слева `maxVisible={1}` на трёх аватарах даёт «+2», справа все три помещаются и счётчика нет.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 24, alignItems: "center" }}>\n  <AvatarGroup\n    maxVisible={1}\n    avatars={[\n      { userName: "Анна Смирнова" },\n      { userName: "Борис Петров" },\n      { userName: "Вера Козлова" },\n    ]}\n  />\n  <AvatarGroup\n    maxVisible={3}\n    avatars={[\n      { userName: "Анна Смирнова" },\n      { userName: "Борис Петров" },\n      { userName: "Вера Козлова" },\n    ]}\n  />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Sizes: Story = {
  name: 'Размеры',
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
          '`size` задаёт диаметр всех аватаров группы и масштаб счётчика. Каждый аватар может переопределить размер своим `size` — тогда в одной группе окажутся разные диаметры.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 24, alignItems: "center" }}>\n  <AvatarGroup size="SM" maxVisible={3} avatars={[\n    { userName: "Анна Смирнова" },\n    { userName: "Борис Петров" },\n    { userName: "Вера Козлова" },\n    { userName: "Глеб Морозов" },\n  ]} />\n  <AvatarGroup size="MD" maxVisible={3} avatars={[\n    { userName: "Анна Смирнова" },\n    { userName: "Борис Петров" },\n    { userName: "Вера Козлова" },\n    { userName: "Глеб Морозов" },\n  ]} />\n  <AvatarGroup size="LG" maxVisible={3} avatars={[\n    { userName: "Анна Смирнова" },\n    { userName: "Борис Петров" },\n    { userName: "Вера Козлова" },\n    { userName: "Глеб Морозов" },\n  ]} />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Messages: Story = {
  name: 'Непрочитанные сообщения',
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
          'Бейдж задаётся полем `messageCount` у аватара, цвет бейджа берётся из его `status`. Помните про форматирование: 0–9 показываются как есть, всё больше 9 — как «9+», поэтому 12 и 99 на бейдже неразличимы (подробности на странице `Avatar`).',
      },
      source: {
        type: 'code',
        code: '<AvatarGroup\n  variant="row"\n  spacing={16}\n  maxVisible={4}\n  avatars={[\n    { userName: "Анна Смирнова", status: "online", messageCount: 3 },\n    { userName: "Борис Петров", status: "danger", messageCount: 12 },\n    { userName: "Вера Козлова", status: "warning", messageCount: 99 },\n    { userName: "Глеб Морозов", status: "offline", messageCount: 1 },\n  ]}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const CounterClick: Story = {
  name: 'Кликабельный счётчик',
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
          'С `onCounterClick` счётчик становится кнопкой: получает `role="button"`, попадает в порядок табуляции, активируется мышью, `Enter` и `Space`, а скринридер объявляет его как «Показать ещё N пользователей». Обработчик получает массив аватаров, которые не поместились.',
      },
      source: {
        type: 'code',
        code: '<AvatarGroup\n  maxVisible={2}\n  avatars={[\n    { userName: "Анна Смирнова" },\n    { userName: "Борис Петров" },\n    { userName: "Вера Козлова" },\n    { userName: "Глеб Морозов" },\n  ]}\n  onCounterClick={(remaining) => console.log("Скрытые участники:", remaining)}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const PerAvatar: Story = {
  name: 'Настройки отдельного аватара',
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
          'Пропсы группы действуют как значения по умолчанию: аватар может задать свой `size` или `showTooltip` и переопределить общее значение. Здесь средний аватар крупнее остальных и без подсказки.',
      },
      source: {
        type: 'code',
        code: '<AvatarGroup\n  size="SM"\n  maxVisible={3}\n  avatars={[\n    { userName: "Анна Смирнова" },\n    { userName: "Борис Петров", size: "LG", showTooltip: false },\n    { userName: "Вера Козлова" },\n  ]}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const VariantsStack: Story = {
  name: 'Раскладка: stack',
  render: docs.variants?.[0]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<AvatarGroup maxVisible={3} avatars={[{ userName: "Анна Смирнова" }, { userName: "Борис Петров" }, { userName: "Вера Козлова" }, { userName: "Глеб Морозов" }]} />',
        language: 'tsx',
      },
    },
  },
};

export const VariantsRow: Story = {
  name: 'Раскладка: row',
  render: docs.variants?.[0]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<AvatarGroup variant="row" spacing={12} maxVisible={3} avatars={[{ userName: "Анна Смирнова" }, { userName: "Борис Петров" }, { userName: "Вера Козлова" }, { userName: "Глеб Морозов" }]} />',
        language: 'tsx',
      },
    },
  },
};

export const VariantsGrid: Story = {
  name: 'Раскладка: grid',
  render: docs.variants?.[0]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<AvatarGroup variant="grid" avatars={[{ userName: "Анна Смирнова" }, { userName: "Борис Петров" }, { userName: "Вера Козлова" }, { userName: "Глеб Морозов" }]} />',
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
        code: '<AvatarGroup size="SM" maxVisible={3} avatars={[{ userName: "Анна Смирнова" }, { userName: "Борис Петров" }, { userName: "Вера Козлова" }, { userName: "Глеб Морозов" }]} />',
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
        code: '<AvatarGroup size="MD" maxVisible={3} avatars={[{ userName: "Анна Смирнова" }, { userName: "Борис Петров" }, { userName: "Вера Козлова" }, { userName: "Глеб Морозов" }]} />',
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
        code: '<AvatarGroup size="LG" maxVisible={3} avatars={[{ userName: "Анна Смирнова" }, { userName: "Борис Петров" }, { userName: "Вера Козлова" }, { userName: "Глеб Морозов" }]} />',
        language: 'tsx',
      },
    },
  },
};
