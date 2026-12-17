import { List } from './List';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'List',
    group: 'Data Display',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Типографический список (ordered / unordered) с настраиваемым стилем маркеров и вложенностью.',
  },
  examples: [
    {
      id: 'unordered',
      title: 'Маркированный список',
      description: 'Стандартный маркированный список (ul).',
      code: '<List variant="unordered" markerStyle="bullet"><List.Item>Первый пункт</List.Item><List.Item>Второй пункт</List.Item><List.Item>Третий пункт</List.Item></List>',
      render: () => (
        <List variant="unordered" markerStyle="bullet">
          <List.Item>Первый пункт</List.Item>
          <List.Item>Второй пункт</List.Item>
          <List.Item>Третий пункт</List.Item>
        </List>
      ),
      showCode: true,
      layout: 'block',
    },
    {
      id: 'ordered',
      title: 'Нумерованный список',
      description: 'Список с числовыми маркерами (ol).',
      code: '<List variant="ordered" markerStyle="numbers"><List.Item>Шаг один</List.Item><List.Item>Шаг два</List.Item><List.Item>Шаг три</List.Item></List>',
      render: () => (
        <List variant="ordered" markerStyle="numbers">
          <List.Item>Шаг один</List.Item>
          <List.Item>Шаг два</List.Item>
          <List.Item>Шаг три</List.Item>
        </List>
      ),
      showCode: true,
      layout: 'block',
    },
    {
      id: 'icons',
      title: 'С иконками',
      description: 'Маркеры-иконки через List.Icon.',
      code: '<List variant="unordered" markerStyle="icon"><List.Item><List.Icon name="IconExCheck" />Готово</List.Item><List.Item><List.Icon name="IconExInfoCircle" />Информация</List.Item></List>',
      render: () => (
        <List variant="unordered" markerStyle="icon">
          <List.Item>
            <List.Icon name="IconExCheck" />
            Готово
          </List.Item>
          <List.Item>
            <List.Icon name="IconExInfoCircle" />
            Информация
          </List.Item>
        </List>
      ),
      showCode: true,
      layout: 'block',
    },
  ],
  props: { mode: 'autogen' },
});
