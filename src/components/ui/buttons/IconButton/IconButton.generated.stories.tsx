import type { Meta, StoryObj } from '@storybook/react';
import { IconButton } from './IconButton';
import docs from './IconButton.docs';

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

const meta: Meta<typeof IconButton> = {
  title: 'UI Kit (DSL)/Buttons/IconButton',
  component: IconButton,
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

export const DefaultAction: Story = {
  name: 'Основное действие',
  render: docs.examples[0].render,
  parameters: {
    docs: {
      description: {
        story:
          'Укажите доступное имя через aria-label: сама иконка обычно не передаёт назначение кнопки скринридеру.',
      },
      source: {
        type: 'code',
        code: '<IconButton aria-label="Настройки" icon={<Icon name="IconExSettings" size={IconSize.MD} />} />',
        language: 'tsx',
      },
    },
  },
};

export const SizesAndDisabled: Story = {
  name: 'Размеры и отключённое состояние',
  render: docs.examples[1].render,
  parameters: {
    docs: {
      description: {
        story:
          'Размер выбирайте по плотности интерфейса. Отключённая кнопка остаётся видимой, но не выполняет действие.',
      },
      source: {
        type: 'code',
        code: '<>\n  <IconButton aria-label="Добавить" size={Size.SM} icon={<Icon name="IconExCheck" size={IconSize.SM} />} />\n  <IconButton aria-label="Удалить" size={Size.MD} disabled icon={<Icon name="IconExTrash" size={IconSize.MD} />} />\n</>',
        language: 'tsx',
      },
    },
  },
};

export const VariantsPrimary: Story = {
  name: 'Варианты: PRIMARY',
  render: docs.variants?.[0]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<IconButton aria-label="Избранное" variant={ButtonVariant.PRIMARY} icon={<Icon name="IconExHeart" size={IconSize.MD} />} />',
        language: 'tsx',
      },
    },
  },
};

export const VariantsGhost: Story = {
  name: 'Варианты: GHOST',
  render: docs.variants?.[0]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<IconButton aria-label="Избранное" variant={ButtonVariant.GHOST} icon={<Icon name="IconExHeart" size={IconSize.MD} />} />',
        language: 'tsx',
      },
    },
  },
};
