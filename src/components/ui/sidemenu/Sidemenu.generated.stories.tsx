import type { Meta, StoryObj } from '@storybook/react';
import { Sidemenu } from './Sidemenu';
import docs from './Sidemenu.docs';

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

const meta: Meta<typeof Sidemenu> = {
  title: 'UI Kit (DSL)/Navigation/Sidemenu',
  component: Sidemenu,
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

export const Expanded: Story = {
  name: 'Развёрнутая панель',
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
          'Базовый вид с логотипом и активным пунктом. Ширина развёрнутой панели по умолчанию 310px, компактной — 100px.',
      },
      source: {
        type: 'code',
        code: '<div style={{ position: "relative", width: 340, height: 460, transform: "translateZ(0)", overflow: "hidden" }}>\n  <Sidemenu\n    logo={{ title: "Плайнер" }}\n    items={[\n      { id: "home", label: "Главная", active: true, icon: <Icon name="IconExHome" size="md" /> },\n      { id: "projects", label: "Проекты", notificationCount: 4, icon: <Icon name="IconExSettings" size="md" /> },\n      { id: "team", label: "Команда", icon: <Icon name="IconExUsers" size="md" /> },\n    ]}\n  />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Collapsed: Story = {
  name: 'Свёрнутая панель',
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
          '`variant="collapsed"` оставляет только иконки, подписи появляются в подсказках. Счётчик уведомлений остаётся видимым.',
      },
      source: {
        type: 'code',
        code: '<div style={{ position: "relative", width: 340, height: 460, transform: "translateZ(0)", overflow: "hidden" }}>\n  <Sidemenu\n    variant="collapsed"\n    items={[\n      { id: "home", label: "Главная", active: true, icon: <Icon name="IconExHome" size="md" /> },\n      { id: "projects", label: "Проекты", notificationCount: 4, icon: <Icon name="IconExSettings" size="md" /> },\n    ]}\n  />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Nested: Story = {
  name: 'Вложенные пункты',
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
          'Поле `items` у пункта задаёт вложенность любого уровня. В свёрнутом виде вложенность раскрывается flyout-панелью (`collapsedNestedFlyout`).',
      },
      source: {
        type: 'code',
        code: '<div style={{ position: "relative", width: 340, height: 460, transform: "translateZ(0)", overflow: "hidden" }}>\n  <Sidemenu\n    logo={{ title: "Плайнер" }}\n    items={[\n      { id: "home", label: "Главная", icon: <Icon name="IconExHome" size="md" /> },\n      {\n        id: "projects",\n        label: "Проекты",\n        icon: <Icon name="IconExSettings" size="md" />,\n        items: [\n          { id: "projects-active", label: "Активные", active: true },\n          { id: "projects-archive", label: "Архив" },\n        ],\n      },\n      { id: "team", label: "Команда", icon: <Icon name="IconExUsers" size="md" /> },\n    ]}\n  />\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const ToggleButton: Story = {
  name: 'Раскрытие кнопкой в шапке',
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
          '`expandInteraction="toggleButton"` показывает встроенную кнопку: она получает `aria-expanded` и подпись «Свернуть / Развернуть боковую панель». Ширина анимируется между `expandCompactWidth` и `expandExpandedWidth`.',
      },
      source: {
        type: 'code',
        code: '<div style={{ position: "relative", width: 340, height: 460, transform: "translateZ(0)", overflow: "hidden" }}>\n  <Sidemenu\n    variant="collapsed"\n    expandInteraction="toggleButton"\n    logo={{ title: "Плайнер" }}\n    items={[\n      { id: "home", label: "Главная", active: true, icon: <Icon name="IconExHome" size="md" /> },\n      { id: "projects", label: "Проекты", icon: <Icon name="IconExSettings" size="md" /> },\n    ]}\n  />\n</div>',
        language: 'tsx',
      },
    },
  },
};
