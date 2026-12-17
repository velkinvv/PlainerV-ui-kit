import { Menu } from './Menu';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Menu',
    group: 'Navigation',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Список действий с клавиатурной навигацией: пункты Menu.Item, иконки и destructive-действия.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовое меню',
      description: 'Набор пунктов действий.',
      code: '<Menu aria-label="Демо меню"><Menu.Item>Вырезать</Menu.Item><Menu.Item>Копировать</Menu.Item><Menu.Item>Вставить</Menu.Item></Menu>',
      render: () => (
        <Menu aria-label="Демо меню">
          <Menu.Item>Вырезать</Menu.Item>
          <Menu.Item>Копировать</Menu.Item>
          <Menu.Item>Вставить</Menu.Item>
        </Menu>
      ),
      showCode: true,
      layout: 'block',
    },
    {
      id: 'destructive',
      title: 'С destructive-пунктом',
      description: 'Опасное действие выделяется визуально.',
      code: '<Menu aria-label="Действия"><Menu.Item>Редактировать</Menu.Item><Menu.Item destructive>Удалить</Menu.Item></Menu>',
      render: () => (
        <Menu aria-label="Действия">
          <Menu.Item>Редактировать</Menu.Item>
          <Menu.Item destructive>Удалить</Menu.Item>
        </Menu>
      ),
      showCode: true,
      layout: 'block',
    },
  ],
  props: { mode: 'autogen' },
});
