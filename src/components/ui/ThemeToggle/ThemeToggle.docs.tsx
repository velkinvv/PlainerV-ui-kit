import { ThemeToggle } from './ThemeToggle';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'ThemeToggle',
    group: 'Theming',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Переключатель светлой и тёмной палитры с сохранением текущего варианта темы.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовый',
      description: 'Переключает color scheme в ThemeProvider.',
      code: '<ThemeToggle />',
      render: () => <ThemeToggle />,
      showCode: true,
      layout: 'inline',
    },
  ],
  props: { mode: 'autogen' },
});
