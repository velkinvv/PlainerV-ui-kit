import type { Meta, StoryObj } from '@storybook/react';
import { FloatButton } from './FloatButton';
import docs from './FloatButton.docs';

const buildDslDocsDescription = () => {
  const sections: string[] = [];

  if (docs.meta.description?.trim()) {
    sections.push(docs.meta.description.trim());
  }

  if (docs.meta.deprecated?.since) {
    const replacement = docs.meta.deprecated.replacement ? ` Замена: ${docs.meta.deprecated.replacement}.` : "";
    const reason = docs.meta.deprecated.reason ? ` Причина: ${docs.meta.deprecated.reason}.` : "";
    sections.push(`**Deprecated since ${docs.meta.deprecated.since}.**${reason}${replacement}`);
  }

  if (docs.a11y) {
    const a11yLines: string[] = [];
    if (docs.a11y.roles?.length) a11yLines.push(`- Roles: ${docs.a11y.roles.join(", ")}`);
    if (docs.a11y.requiredAttributes?.length) {
      a11yLines.push(`- Required attributes: ${docs.a11y.requiredAttributes.join(", ")}`);
    }
    if (docs.a11y.keyboard?.length) a11yLines.push(`- Keyboard: ${docs.a11y.keyboard.join("; ")}`);
    if (docs.a11y.notes?.length) a11yLines.push(`- Notes: ${docs.a11y.notes.join("; ")}`);
    if (a11yLines.length > 0) {
      sections.push(`### Accessibility\n${a11yLines.join("\n")}`);
    }
  }

  if (docs.related?.length) {
    const relatedLines = docs.related.map((item) => `- [${item.name}](${item.href})${item.reason ? ` — ${item.reason}` : ""}`);
    sections.push(`### Related\n${relatedLines.join("\n")}`);
  }

  if (docs.props) {
    const modeLine = `Mode: ${docs.props.mode}`;
    const includeLine = docs.props.include?.length ? `Included: ${docs.props.include.join(", ")}` : null;
    const excludeLine = docs.props.exclude?.length ? `Excluded: ${docs.props.exclude.join(", ")}` : null;
    const manualLine = docs.props.manual?.length ? `Manual props: ${docs.props.manual.length}` : null;
    const manualItems = docs.props.manual?.length
      ? docs.props.manual.map((prop) => {
          const required = prop.required ? " required" : "";
          const deprecated = prop.deprecated ? " deprecated" : "";
          const defaultValue = prop.defaultValue ? ` (default: ${prop.defaultValue})` : "";
          const description = prop.description ? ` — ${prop.description}` : "";
          return `- \`${prop.name}\` (${prop.type})${required}${deprecated}${defaultValue}${description}`;
        })
      : [];
    const propsLines = [modeLine, includeLine, excludeLine, manualLine, ...manualItems].filter(Boolean);
    sections.push(`### Props source\n${propsLines.join("\n")}`);
  }

  return sections.join("\n\n");
};

const meta: Meta<typeof FloatButton> = {
  title: "UI Kit (DSL)/Buttons/FloatButton",
  component: FloatButton,
  tags: ["autodocs","dsl-generated"],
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
  name: "Базовый",
  render: docs.examples[0].render,
  parameters: {
    layout: "padded",
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: "block",
      showCode: true,
    },
    docs: {
      description: { story: "Круглая плавающая кнопка с иконкой внутри локального контейнера." },
      source: {
        type: 'code',
        code: "(() => {\n  let container = null;\n  return (\n    <div\n      ref={(node) => {\n        container = node;\n      }}\n      style={{ position: 'relative', width: '100%', minHeight: 180 }}\n    >\n      <FloatButton\n        icon={<Icon name=\"IconPlainerPlus\" size={IconSize.SM} />}\n        aria-label=\"Добавить\"\n        insetPx={16}\n        getContainer={() => container}\n      />\n    </div>\n  );\n})()",
        language: 'tsx',
      },
    },
  },
};

export const WithLabel: Story = {
  name: "С подписью и бейджем",
  render: docs.examples[1].render,
  parameters: {
    layout: "padded",
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: "block",
      showCode: true,
    },
    docs: {
      description: { story: "Подпись рядом с иконкой и числовой бейдж внутри локального контейнера." },
      source: {
        type: 'code',
        code: "(() => {\n  let container = null;\n  return (\n    <div\n      ref={(node) => {\n        container = node;\n      }}\n      style={{ position: 'relative', width: '100%', minHeight: 180 }}\n    >\n      <FloatButton\n        icon={<Icon name=\"IconPlainerPlus\" size={IconSize.SM} />}\n        label=\"Создать\"\n        badge={3}\n        getContainer={() => container}\n      />\n    </div>\n  );\n})()",
        language: 'tsx',
      },
    },
  },
};

