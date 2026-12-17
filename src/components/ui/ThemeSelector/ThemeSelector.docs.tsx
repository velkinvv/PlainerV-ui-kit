import { ThemeSelector } from './ThemeSelector';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'ThemeSelector',
    group: 'Theming',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Выпадающий список тем из каталога ThemeProvider для переключения по id темы.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовый',
      description: 'Выбор темы из каталога текущего ThemeProvider.',
      code: '<ThemeSelector />',
      render: () => <ThemeSelector />,
      showCode: true,
      layout: 'inline',
    },
  ],
  props: { mode: 'autogen' },
});
