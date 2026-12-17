import { Typography } from './Typography';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Typography',
    group: 'Data Display',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Типографика по дизайн-системе: варианты заголовков и текста, цвета, выравнивание и полиморфный HTML-тег.',
  },
  examples: [
    {
      id: 'body',
      title: 'Базовый текст',
      description: 'Основной текстовый вариант.',
      code: '<Typography variant="body">Текст компонента Typography</Typography>',
      render: () => <Typography variant="body">Текст компонента Typography</Typography>,
      showCode: true,
      layout: 'block',
    },
    {
      id: 'heading',
      title: 'Заголовок',
      description: 'Заголовок с семантическим тегом по варианту.',
      code: '<Typography variant="h3">Заголовок раздела</Typography>',
      render: () => <Typography variant="h3">Заголовок раздела</Typography>,
      showCode: true,
      layout: 'block',
    },
    {
      id: 'colors',
      title: 'Цвета',
      description: 'Семантические цвета текста из темы.',
      code: '<Typography variant="bodySmall" color="secondary">Вторичный текст</Typography>',
      render: () => (
        <Typography variant="bodySmall" color="secondary">
          Вторичный текст
        </Typography>
      ),
      showCode: true,
      layout: 'block',
    },
  ],
  props: { mode: 'autogen' },
});
