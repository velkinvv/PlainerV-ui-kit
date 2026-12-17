import type { Meta, StoryObj } from '@storybook/react';
import { Tag } from './Tag';
import docs from './Tag.docs';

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

const meta: Meta<typeof Tag> = {
  title: 'UI Kit (DSL)/Data Display/Tag',
  component: Tag,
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
  name: 'Базовый тег',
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
          'Без `onClick` и группы тег неинтерактивен и рендерится как `span`: только текст и нейтральная палитра.',
      },
      source: {
        type: 'code',
        code: '<Tag>Черновик</Tag>',
        language: 'tsx',
      },
    },
  },
};

export const Appearance: Story = {
  name: 'Заливка и обводка',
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
          '`appearance` выбирает мягкую заливку `filled` или прозрачный фон с контрастной обводкой `outline`. Палитра задаётся отдельно через `colorVariant`.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Tag appearance="filled">filled</Tag>\n  <Tag appearance="outline">outline</Tag>\n  <Tag colorVariant="primary" appearance="filled">primary</Tag>\n  <Tag colorVariant="primary" appearance="outline">primary outline</Tag>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Palette: Story = {
  name: 'Палитра темы',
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
          'Семантические цвета (`neutral`, `primary`, `danger`, `success`, `warning`, `info`) и расширенные акценты (`secondary`, `purple`, `teal`, `cyan`, `pink`). Цвета берутся из темы, поэтому автоматически меняются вместе с ней.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Tag colorVariant="neutral">neutral</Tag>\n  <Tag colorVariant="primary">primary</Tag>\n  <Tag colorVariant="danger">danger</Tag>\n  <Tag colorVariant="success">success</Tag>\n  <Tag colorVariant="warning">warning</Tag>\n  <Tag colorVariant="info">info</Tag>\n  <Tag colorVariant="secondary">secondary</Tag>\n  <Tag colorVariant="purple">purple</Tag>\n  <Tag colorVariant="teal">teal</Tag>\n  <Tag colorVariant="cyan">cyan</Tag>\n  <Tag colorVariant="pink">pink</Tag>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Sizes: Story = {
  name: 'Размеры',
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
          '`size` меняет высоту, отступы и размер шрифта: от `XS` до `XL`, по умолчанию `SM`. Значение `XL` совпадает по метрикам с `LG`.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>\n  <Tag size="XS">XS</Tag>\n  <Tag size="SM">SM</Tag>\n  <Tag size="MD">MD</Tag>\n  <Tag size="LG">LG</Tag>\n  <Tag size="XL">XL</Tag>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Marker: Story = {
  name: 'Метка статуса',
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
          '`statusDisplay="marker"` оставляет фон нейтральным и выводит цветной кружок слева. Кружок декоративный (`aria-hidden`) — смысл статуса должен нести текст тега.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Tag statusDisplay="marker" colorVariant="success">Активен</Tag>\n  <Tag statusDisplay="marker" colorVariant="warning">На проверке</Tag>\n  <Tag statusDisplay="marker" colorVariant="danger">Ошибка</Tag>\n  <Tag statusDisplay="marker" colorVariant="neutral" appearance="outline">Черновик</Tag>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const CustomColors: Story = {
  name: 'Кастомные цвета',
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
          '`customColors.background` включает полностью свою поверхность: фон, рамку, цвет текста и фон при наведении. Если задан только `marker`, палитра остаётся из темы, а переопределяется лишь цвет кружка в режиме `statusDisplay="marker"`.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Tag\n    customColors={{\n      background: "#eef2ff",\n      border: "#6366f1",\n      backgroundHover: "#e0e7ff",\n      color: "#312e81",\n    }}\n  >\n    Своя палитра\n  </Tag>\n  <Tag\n    statusDisplay="marker"\n    colorVariant="neutral"\n    customColors={{ marker: "#f97316" }}\n  >\n    Оранжевая метка\n  </Tag>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Icons: Story = {
  name: 'Иконки',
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
          '`leftIcon` и `rightIcon` вставляют иконку до и после текста. Слоты помечены `aria-hidden`, поэтому смысл должен оставаться в тексте тега.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Tag leftIcon={<Icon name="IconExCopy" size="xs" />}>Копировать</Tag>\n  <Tag rightIcon={<Icon name="IconExCopy" size="xs" />} colorVariant="success">\n    Готово\n  </Tag>\n  <Tag\n    leftIcon={<Icon name="IconExCopy" size="xs" />}\n    rightIcon={<Icon name="IconExCopy" size="xs" />}\n    appearance="outline"\n  >\n    С двух сторон\n  </Tag>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Truncation: Story = {
  name: 'Обрезка и подсказка',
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
          '`maxWidth` или `width` включают ellipsis. С `tooltipWhenTruncated` при фактической обрезке появляется `Tooltip`, а без него полный текст остаётся в атрибуте `title`.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Tag maxWidth={140} tooltipWhenTruncated>\n    Длинный текст тега с подсказкой\n  </Tag>\n  <Tag maxWidth={140}>Длинный текст тега с title</Tag>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Interactive: Story = {
  name: 'Кликабельный тег',
  render: docs.examples[8].render,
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
          '`onClick` добавляет `role="button"`, `tabIndex=0` и активацию по Enter/Space. `as="button"` рендерит нативную кнопку с `type="button"` — этот вариант предпочтительнее, когда тег действительно действие.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Tag onClick={() => {}}>Снять фильтр</Tag>\n  <Tag as="button" colorVariant="primary" onClick={() => {}}>\n    Кнопка-тег\n  </Tag>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Disabled: Story = {
  name: 'Неактивное состояние',
  render: docs.examples[9].render,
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
          '`disabled` приглушает заливку, меняет курсор на `not-allowed`, снимает hover и уводит тег из tab-порядка. Клик по нему не вызывает обработчик.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Tag disabled>Недоступно</Tag>\n  <Tag disabled onClick={() => {}}>Было кликабельным</Tag>\n  <Tag disabled appearance="outline" colorVariant="danger">Ошибка</Tag>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Skeleton: Story = {
  name: 'Скелетон',
  render: docs.examples[10].render,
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
          '`skeleton` заменяет содержимое шиммером и выставляет `aria-busy="true"`. Ширина по умолчанию зависит от `size`, явная задаётся через `skeletonWidth`.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Tag skeleton />\n  <Tag skeleton size="MD" />\n  <Tag skeleton size="LG" skeletonWidth={160} />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const AppearanceFilled: Story = {
  name: 'Внешний вид: filled',
  render: docs.variants?.[0]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tag appearance="filled">filled</Tag>',
        language: 'tsx',
      },
    },
  },
};

export const AppearanceOutline: Story = {
  name: 'Внешний вид: outline',
  render: docs.variants?.[0]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tag appearance="outline">outline</Tag>',
        language: 'tsx',
      },
    },
  },
};

export const SizesXs: Story = {
  name: 'Размер: XS',
  render: docs.variants?.[1]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tag size="XS">XS</Tag>',
        language: 'tsx',
      },
    },
  },
};

export const SizesSm: Story = {
  name: 'Размер: SM (по умолчанию)',
  render: docs.variants?.[1]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tag size="SM">SM</Tag>',
        language: 'tsx',
      },
    },
  },
};

export const SizesMd: Story = {
  name: 'Размер: MD',
  render: docs.variants?.[1]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tag size="MD">MD</Tag>',
        language: 'tsx',
      },
    },
  },
};

export const SizesLg: Story = {
  name: 'Размер: LG',
  render: docs.variants?.[1]?.items?.[3]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tag size="LG">LG</Tag>',
        language: 'tsx',
      },
    },
  },
};

export const SizesXl: Story = {
  name: 'Размер: XL',
  render: docs.variants?.[1]?.items?.[4]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tag size="XL">XL</Tag>',
        language: 'tsx',
      },
    },
  },
};

export const PaletteNeutral: Story = {
  name: 'Палитра: neutral',
  render: docs.variants?.[2]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tag colorVariant="neutral">neutral</Tag>',
        language: 'tsx',
      },
    },
  },
};

export const PalettePrimary: Story = {
  name: 'Палитра: primary',
  render: docs.variants?.[2]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tag colorVariant="primary">primary</Tag>',
        language: 'tsx',
      },
    },
  },
};

export const PaletteDanger: Story = {
  name: 'Палитра: danger',
  render: docs.variants?.[2]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tag colorVariant="danger">danger</Tag>',
        language: 'tsx',
      },
    },
  },
};

export const PaletteSuccess: Story = {
  name: 'Палитра: success',
  render: docs.variants?.[2]?.items?.[3]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tag colorVariant="success">success</Tag>',
        language: 'tsx',
      },
    },
  },
};

export const PaletteWarning: Story = {
  name: 'Палитра: warning',
  render: docs.variants?.[2]?.items?.[4]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tag colorVariant="warning">warning</Tag>',
        language: 'tsx',
      },
    },
  },
};

export const PaletteInfo: Story = {
  name: 'Палитра: info',
  render: docs.variants?.[2]?.items?.[5]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Tag colorVariant="info">info</Tag>',
        language: 'tsx',
      },
    },
  },
};
