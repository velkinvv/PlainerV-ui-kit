import type { Meta, StoryObj } from '@storybook/react';
import { Snackbar } from './Snackbar';
import docs from './Snackbar.docs';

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

const meta: Meta<typeof Snackbar> = {
  title: 'UI Kit (DSL)/Feedback/Snackbar',
  component: Snackbar,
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
  name: 'Сообщение',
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
          'Минимальная полоса: только текст и крестик. `duration: 0` отключает автоскрытие — полоса висит до явного закрытия. В обычном сценарии провайдер сам вызывает `showSnackbar("…")` и закрывает полосу через 4000 мс.',
      },
      source: {
        type: 'code',
        code: '<Snackbar\n  snackbar={{ id: "saved", message: "Изменения сохранены", duration: 0 }}\n  onClose={() => undefined}\n  onActionClick={() => undefined}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const WithAction: Story = {
  name: 'С кнопкой действия',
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
          '`actionLabel` добавляет кнопку справа от сообщения; клик вызывает `onAction` из `SnackbarItem`, после чего провайдер закрывает полосу. Для таких сообщений задавайте `duration: 0`, иначе пользователь не успеет нажать.',
      },
      source: {
        type: 'code',
        code: '<Snackbar\n  snackbar={{\n    id: "undo",\n    message: "Изменения отменены",\n    duration: 0,\n    actionLabel: "Отменить",\n    onAction: () => undefined,\n  }}\n  onClose={() => undefined}\n  onActionClick={() => undefined}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const Stack: Story = {
  name: 'Стек сообщений',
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
          'Провайдер выстраивает полосы друг под другом в порядке поступления. Одновременно может быть несколько записей — `clearSnackbars()` убирает все сразу.',
      },
      source: {
        type: 'code',
        code: '<div style={{ display: "flex", flexDirection: "column", gap: 8, width: 460 }}>\n  <Snackbar\n    snackbar={{ id: "upload", message: "Файл загружен", duration: 0 }}\n    onClose={() => undefined}\n    onActionClick={() => undefined}\n  />\n  <Snackbar\n    snackbar={{ id: "sync", message: "Синхронизация завершена", duration: 0 }}\n    onClose={() => undefined}\n    onActionClick={() => undefined}\n  />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const LongMessage: Story = {
  name: 'Длинный текст',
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
          'Сообщение переносится по словам, кнопка действия и крестик остаются прижатыми к правому краю. Держите текст коротким: полоса рассчитана на одну-две строки.',
      },
      source: {
        type: 'code',
        code: '<Snackbar\n  snackbar={{\n    id: "import",\n    message: "Импорт завершён: 128 записей обновлено, 4 пропущено из-за конфликта ключей",\n    duration: 0,\n    actionLabel: "Подробнее",\n    onAction: () => undefined,\n  }}\n  onClose={() => undefined}\n  onActionClick={() => undefined}\n/>',
        language: 'tsx',
      },
    },
  },
};
