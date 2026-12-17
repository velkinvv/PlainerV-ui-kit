import { ThemeVariantSelector } from './ThemeVariantSelector';
import { ThemeToggle } from '../ThemeToggle';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'ThemeVariantSelector',
    group: 'Theming',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Переключатель варианта оформления темы (standard, glass и др.) с сохранением палитры.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Вариант оформления',
      description: 'Выбор варианта темы из каталога.',
      code: '<ThemeVariantSelector />',
      render: () => <ThemeVariantSelector />,
      showCode: true,
      layout: 'inline',
    },
    {
      id: 'with-toggle',
      title: 'Вариант и палитра',
      description: 'Совместное использование с ThemeToggle.',
      code: '<div style={{ display: "flex", gap: 12, alignItems: "center" }}><ThemeVariantSelector /><ThemeToggle /></div>',
      render: () => (
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <ThemeVariantSelector />
          <ThemeToggle />
        </div>
      ),
      showCode: true,
      layout: 'inline',
    },
  ],
  props: { mode: 'autogen' },
});
