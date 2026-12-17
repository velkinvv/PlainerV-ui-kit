import { Tree } from './Tree';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Tree',
    group: 'Data Display',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Иерархическое дерево: раскрытие узлов, выбор строк, checkbox/radio-контролы и drag-and-drop.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовое дерево',
      description: 'Дерево с раскрытым узлом.',
      code: '<Tree aria-label="Каталог" defaultExpandedIds={["docs"]} items={[{ id: "docs", label: "Документы", children: [{ id: "report", label: "Отчёт" }, { id: "plan", label: "План" }] }, { id: "archive", label: "Архив" }]} />',
      render: () => (
        <Tree
          aria-label="Каталог"
          defaultExpandedIds={['docs']}
          items={[
            {
              id: 'docs',
              label: 'Документы',
              children: [
                { id: 'report', label: 'Отчёт' },
                { id: 'plan', label: 'План' },
              ],
            },
            { id: 'archive', label: 'Архив' },
          ]}
        />
      ),
      showCode: true,
      layout: 'block',
    },
    {
      id: 'checkable',
      title: 'С чекбоксами',
      description: 'Каскадный выбор узлов через чекбоксы.',
      code: '<Tree aria-label="Разделы" checkable defaultExpandedIds={["docs"]} items={[{ id: "docs", label: "Документы", children: [{ id: "report", label: "Отчёт" }] }]} />',
      render: () => (
        <Tree
          aria-label="Разделы"
          checkable
          defaultExpandedIds={['docs']}
          items={[
            {
              id: 'docs',
              label: 'Документы',
              children: [{ id: 'report', label: 'Отчёт' }],
            },
          ]}
        />
      ),
      showCode: true,
      layout: 'block',
    },
  ],
  props: { mode: 'autogen' },
});
