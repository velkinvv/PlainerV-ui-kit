import type { Meta, StoryObj } from '@storybook/react';
import { Grid } from './Grid';
import docs from './Grid.docs';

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

const meta: Meta<typeof Grid> = {
  title: 'UI Kit (DSL)/Layout/Grid',
  component: Grid,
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
  name: 'Базовая сетка',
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
          '`columns` задаёт число колонок, `gap` — общий отступ между ячейками. Дети раскладываются по сетке в порядке разметки.',
      },
      source: {
        type: 'code',
        code: '<Grid columns={3} gap={16}>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>1</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>2</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>3</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>4</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>5</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>6</div>\n</Grid>',
        language: 'tsx',
      },
    },
  },
};

export const Responsive: Story = {
  name: 'Адаптивные колонки',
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
          'Объект `GridBreakpoint` (`xs`/`sm`/`md`/`lg`/`xl`) задаёт значение для каждой точки останова. Так же работают `rows` и все три вида `gap`.',
      },
      source: {
        type: 'code',
        code: '<Grid columns={{ xs: 1, sm: 2, md: 3, lg: 4 }} gap={{ xs: 8, sm: 12, md: 16, lg: 20 }}>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>1</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>2</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>3</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>4</div>\n</Grid>',
        language: 'tsx',
      },
    },
  },
};

export const AutoFit: Story = {
  name: 'Auto-fit и Auto-fill',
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
          '`autoFit` подгоняет число колонок под ширину контейнера, `autoFill` сохраняет пустые треки. `minColumnWidth` задаёт минимум для колонки, `maxColumnWidth` ограничивает её сверху.',
      },
      source: {
        type: 'code',
        code: '<Grid autoFit minColumnWidth="160px" gap={16}>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>Auto-fit 1</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>Auto-fit 2</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>Auto-fit 3</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>Auto-fit 4</div>\n</Grid>',
        language: 'tsx',
      },
    },
  },
};

export const Span: Story = {
  name: 'Растяжение ячеек',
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
          '`GridItem` управляет позицией внутри сетки: `columnSpan` и `rowSpan` растягивают ячейку, `column` и `row` ставят её в конкретную линию, `justifySelf` и `alignSelf` выравнивают содержимое.',
      },
      source: {
        type: 'code',
        code: '<Grid columns={3} rows={2} gap={16} height={320}>\n  <GridItem columnSpan={2}>\n    <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.28)", textAlign: "center", height: "100%" }}>На 2 колонки</div>\n  </GridItem>\n  <GridItem rowSpan={2}>\n    <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center", height: "100%" }}>На 2 строки</div>\n  </GridItem>\n  <GridItem>\n    <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center", height: "100%" }}>Обычная</div>\n  </GridItem>\n  <GridItem>\n    <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center", height: "100%" }}>Обычная</div>\n  </GridItem>\n</Grid>',
        language: 'tsx',
      },
    },
  },
};

export const Alignment: Story = {
  name: 'Выравнивание',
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
          '`justifyContent` распределяет колонки по горизонтали, `alignItems` — по вертикали. Чтобы выравнивание было заметно, сетке нужна высота.',
      },
      source: {
        type: 'code',
        code: '<Grid columns={3} gap={16} height={240} justifyContent="space-between" alignItems="center">\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>start</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>center</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>end</div>\n</Grid>',
        language: 'tsx',
      },
    },
  },
};

export const Nested: Story = {
  name: 'Вложенная сетка',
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
          '`Grid` можно вкладывать: внутренняя сетка живёт в границах своей ячейки и не влияет на внешнюю. Это основной способ собирать составные макеты.',
      },
      source: {
        type: 'code',
        code: '<Grid columns={2} gap={20}>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.12)" }}>\n    <Grid columns={2} gap={8}>\n      <div style={{ padding: 12, borderRadius: 6, background: "rgba(104,213,248,0.28)", textAlign: "center" }}>1</div>\n      <div style={{ padding: 12, borderRadius: 6, background: "rgba(104,213,248,0.28)", textAlign: "center" }}>2</div>\n    </Grid>\n  </div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(16,214,146,0.12)" }}>\n    <Grid columns={1} gap={8}>\n      <div style={{ padding: 12, borderRadius: 6, background: "rgba(16,214,146,0.28)", textAlign: "center" }}>3</div>\n      <div style={{ padding: 12, borderRadius: 6, background: "rgba(16,214,146,0.28)", textAlign: "center" }}>4</div>\n    </Grid>\n  </div>\n</Grid>',
        language: 'tsx',
      },
    },
  },
};

export const GapSm: Story = {
  name: 'Отступы: SM',
  render: docs.variants?.[0]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Grid columns={2} gap="8px">\n  <div style={{ padding: 12, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>1</div>\n  <div style={{ padding: 12, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>2</div>\n</Grid>',
        language: 'tsx',
      },
    },
  },
};

export const GapMd: Story = {
  name: 'Отступы: MD',
  render: docs.variants?.[0]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Grid columns={2} gap="16px">\n  <div style={{ padding: 12, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>1</div>\n  <div style={{ padding: 12, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>2</div>\n</Grid>',
        language: 'tsx',
      },
    },
  },
};

export const GapLg: Story = {
  name: 'Отступы: LG',
  render: docs.variants?.[0]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Grid columns={2} gap="32px">\n  <div style={{ padding: 12, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>1</div>\n  <div style={{ padding: 12, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>2</div>\n</Grid>',
        language: 'tsx',
      },
    },
  },
};

export const ModeContainer: Story = {
  name: 'Режим: CONTAINER',
  render: docs.variants?.[1]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Grid mode={GridMode.CONTAINER} columns={2} gap={16}>\n  <div style={{ padding: 12, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>1</div>\n  <div style={{ padding: 12, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>2</div>\n</Grid>',
        language: 'tsx',
      },
    },
  },
};

export const ModeFullscreen: Story = {
  name: 'Режим: FULLSCREEN',
  render: docs.variants?.[1]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Grid mode={GridMode.FULLSCREEN} columns={2} gap={16}>\n  <div style={{ padding: 12, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>1</div>\n  <div style={{ padding: 12, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>2</div>\n</Grid>',
        language: 'tsx',
      },
    },
  },
};
