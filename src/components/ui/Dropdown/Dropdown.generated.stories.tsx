import type { Meta, StoryObj } from '@storybook/react';
import { Dropdown } from './Dropdown';
import docs from './Dropdown.docs';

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

const meta: Meta<typeof Dropdown> = {
  title: 'UI Kit (DSL)/Navigation/Dropdown',
  component: Dropdown,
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
  name: 'Базовое меню',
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
          'Список из `items` и встроенная кнопка-триггер через `buttonProps`. `tone: "danger"` подкрашивает деструктивный пункт. Меню откроется по клику на кнопку.',
      },
      source: {
        type: 'code',
        code: '<Dropdown\n  inline\n  buttonProps={{ variant: ButtonVariant.OUTLINE, children: "Действия" }}\n  items={[\n    { label: "Просмотр", value: "view" },\n    { label: "Редактировать", value: "edit" },\n    { label: "Удалить", value: "delete", tone: "danger" },\n  ]}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const OpenPanel: Story = {
  name: 'Открытая панель',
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
          '`defaultOpen` раскрывает меню при монтировании — так показывают содержимое без клика. В остальных примерах меню закрыто: откройте его кнопкой.',
      },
      source: {
        type: 'code',
        code: '<Dropdown\n  inline\n  defaultOpen\n  buttonProps={{ variant: ButtonVariant.OUTLINE, children: "Действия" }}\n  items={[\n    { label: "Просмотр", value: "view" },\n    { label: "Редактировать", value: "edit" },\n    { label: "Удалить", value: "delete", tone: "danger" },\n  ]}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const Selection: Story = {
  name: 'Выбранный пункт',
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
          'Проп `value` сравнивается с `value` пункта и подсвечивает его. `onSelect` получает значение и нативное событие клика. Меню откроется по клику на кнопку.',
      },
      source: {
        type: 'code',
        code: '<Dropdown\n  inline\n  value="edit"\n  buttonProps={{ variant: ButtonVariant.SECONDARY, children: "Режим" }}\n  items={[\n    { label: "Чтение", value: "read" },\n    { label: "Редактирование", value: "edit" },\n    { label: "Комментирование", value: "comment" },\n  ]}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const MultiSelect: Story = {
  name: 'Множественный выбор',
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
          'При `multiSelection` значение — массив, в пунктах появляются чекбоксы, меню не закрывается при выборе. `showCheckbox={false}` оставляет выбор по клику на строку. Меню откроется по клику на кнопку.',
      },
      source: {
        type: 'code',
        code: '<Dropdown\n  inline\n  multiSelection\n  value={["email", "push"]}\n  buttonProps={{ variant: ButtonVariant.PRIMARY, children: "Каналы" }}\n  items={[\n    { label: "Email", value: "email" },\n    { label: "Push", value: "push" },\n    { label: "SMS", value: "sms" },\n  ]}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const Searchable: Story = {
  name: 'Поиск по пунктам',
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
          '`searchable` добавляет поле ввода над списком. Фильтрация идёт по `label` и `description`, `searchFormat="word"` ищет каждое слово запроса отдельно, `searchFilter` заменяет логику целиком. Меню откроется по клику на кнопку.',
      },
      source: {
        type: 'code',
        code: '<Dropdown\n  inline\n  searchable\n  searchPlaceholder="Найти пункт"\n  buttonProps={{ variant: ButtonVariant.OUTLINE, children: "Разделы" }}\n  items={[\n    { label: "Профиль пользователя", value: "profile", description: "Имя, аватар, контакты" },\n    { label: "Команды", value: "teams", description: "Участники и роли" },\n    { label: "Биллинг", value: "billing", description: "Подписки и счета" },\n  ]}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const Groups: Story = {
  name: 'Группы и описание',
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
          'В `items` можно передавать группы `{ title, description, items }`. У группы есть заголовок и подпись, `pinned: "top" | "bottom"` прижимает её к краю списка. Меню откроется по клику на кнопку.',
      },
      source: {
        type: 'code',
        code: '<Dropdown\n  inline\n  buttonProps={{ variant: ButtonVariant.OUTLINE, children: "Операции" }}\n  items={[\n    { title: "Действия", items: [{ label: "Создать", value: "create" }] },\n    { title: "Опасная зона", description: "Необратимые операции", items: [{ label: "Удалить", value: "delete", tone: "danger" }] },\n  ]}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const RichItems: Story = {
  name: 'Иконки, описания и отключённые пункты',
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
          'Пункт принимает `icon`, `description`, `rightSlot` и `disabled`. Здесь меню закрыто — откройте его кнопкой.',
      },
      source: {
        type: 'code',
        code: '<Dropdown\n  inline\n  buttonProps={{ variant: ButtonVariant.SECONDARY, children: "Настройки" }}\n  items={[\n    { label: "Настройки", value: "settings", description: "Профиль и внешний вид" },\n    { label: "Уведомления", value: "notifications", description: "Почта и пуш" },\n    { label: "Архив", value: "archive", disabled: true },\n  ]}\n/>',
        language: 'tsx',
      },
    },
  },
};

export const SizesSm: Story = {
  name: 'Размеры: SM',
  render: docs.variants?.[0]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Dropdown inline size={Size.SM} buttonProps={{ variant: ButtonVariant.OUTLINE, children: "SM" }} items={[{ label: "Первый пункт", value: "1" }, { label: "Второй пункт", value: "2" }]} />',
        language: 'tsx',
      },
    },
  },
};

export const SizesMd: Story = {
  name: 'Размеры: MD',
  render: docs.variants?.[0]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Dropdown inline size={Size.MD} buttonProps={{ variant: ButtonVariant.OUTLINE, children: "MD" }} items={[{ label: "Первый пункт", value: "1" }, { label: "Второй пункт", value: "2" }]} />',
        language: 'tsx',
      },
    },
  },
};

export const SizesLg: Story = {
  name: 'Размеры: LG',
  render: docs.variants?.[0]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Dropdown inline size={Size.LG} buttonProps={{ variant: ButtonVariant.OUTLINE, children: "LG" }} items={[{ label: "Первый пункт", value: "1" }, { label: "Второй пункт", value: "2" }]} />',
        language: 'tsx',
      },
    },
  },
};

export const VariantsDefault: Story = {
  name: 'Оформление панели: DEFAULT',
  render: docs.variants?.[1]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Dropdown inline variant="default" buttonProps={{ variant: ButtonVariant.OUTLINE, children: "Default" }} items={[{ label: "Просмотр", value: "view" }, { label: "Удалить", value: "delete", tone: "danger" }]} />',
        language: 'tsx',
      },
    },
  },
};

export const VariantsElevated: Story = {
  name: 'Оформление панели: ELEVATED',
  render: docs.variants?.[1]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Dropdown inline variant="elevated" buttonProps={{ variant: ButtonVariant.SECONDARY, children: "Elevated" }} items={[{ label: "Просмотр", value: "view" }, { label: "Удалить", value: "delete", tone: "danger" }]} />',
        language: 'tsx',
      },
    },
  },
};

export const VariantsOutlined: Story = {
  name: 'Оформление панели: OUTLINED',
  render: docs.variants?.[1]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Dropdown inline variant="outlined" buttonProps={{ variant: ButtonVariant.GHOST, children: "Outlined" }} items={[{ label: "Просмотр", value: "view" }, { label: "Удалить", value: "delete", tone: "danger" }]} />',
        language: 'tsx',
      },
    },
  },
};
