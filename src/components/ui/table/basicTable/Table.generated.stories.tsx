import type { Meta, StoryObj } from '@storybook/react';
import { Table } from './Table';
import docs from './Table.docs';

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

const meta: Meta<typeof Table> = {
  title: 'UI Kit (DSL)/Data Display/Table',
  component: Table,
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

export const BasicTable: Story = {
  name: 'Базовая таблица',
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
          '`TableContainer` с тенью, горизонтальный скролл через `TableContainerScroll`, шапка и две строки.',
      },
      source: {
        type: 'code',
        code: '<TableContainer elevated>\n  <TableContainerScroll>\n    <Table size="md" aria-label="Сотрудники">\n      <TableHead>\n        <TableRow>\n          <TableCell>Имя</TableCell>\n          <TableCell>Роль</TableCell>\n        </TableRow>\n      </TableHead>\n      <TableBody>\n        <TableRow>\n          <TableCell>Анна Иванова</TableCell>\n          <TableCell>Designer</TableCell>\n        </TableRow>\n        <TableRow>\n          <TableCell>Иван Петров</TableCell>\n          <TableCell>Frontend</TableCell>\n        </TableRow>\n      </TableBody>\n    </Table>\n  </TableContainerScroll>\n</TableContainer>',
        language: 'tsx',
      },
    },
  },
};

export const StripedCompact: Story = {
  name: 'Зебра и плотность',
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
          '`striped` включает чередование фона строк, `size="sm"` уменьшает вертикальные отступы ячеек.',
      },
      source: {
        type: 'code',
        code: '<TableContainer elevated>\n  <TableContainerScroll>\n    <Table size="sm" striped aria-label="Плотная таблица">\n      <TableHead>\n        <TableRow>\n          <TableCell>Имя</TableCell>\n          <TableCell>Роль</TableCell>\n        </TableRow>\n      </TableHead>\n      <TableBody>\n        <TableRow>\n          <TableCell>Анна Иванова</TableCell>\n          <TableCell>Designer</TableCell>\n        </TableRow>\n        <TableRow>\n          <TableCell>Иван Петров</TableCell>\n          <TableCell>Frontend</TableCell>\n        </TableRow>\n        <TableRow>\n          <TableCell>Мария Смирнова</TableCell>\n          <TableCell>QA</TableCell>\n        </TableRow>\n      </TableBody>\n    </Table>\n  </TableContainerScroll>\n</TableContainer>',
        language: 'tsx',
      },
    },
  },
};

export const SortableHead: Story = {
  name: 'Сортировка в шапке',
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
          '`TableSortLabel` с `active` и `direction` показывает текущую сортировку; `activeColumn` у ячейки усиливает нижнюю границу колонки.',
      },
      source: {
        type: 'code',
        code: '<TableContainer elevated>\n  <TableContainerScroll>\n    <Table aria-label="Сортировка по имени">\n      <TableHead>\n        <TableRow>\n          <TableCell activeColumn>\n            <TableSortLabel active direction="asc">\n              Имя\n            </TableSortLabel>\n          </TableCell>\n          <TableCell>Роль</TableCell>\n        </TableRow>\n      </TableHead>\n      <TableBody>\n        <TableRow>\n          <TableCell>Анна Иванова</TableCell>\n          <TableCell>Designer</TableCell>\n        </TableRow>\n        <TableRow>\n          <TableCell>Иван Петров</TableCell>\n          <TableCell>Frontend</TableCell>\n        </TableRow>\n      </TableBody>\n    </Table>\n  </TableContainerScroll>\n</TableContainer>',
        language: 'tsx',
      },
    },
  },
};
