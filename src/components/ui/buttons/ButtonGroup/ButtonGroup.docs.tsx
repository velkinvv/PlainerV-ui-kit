import { ButtonGroup } from './ButtonGroup';
import { Button } from '../Button/Button';
import { ButtonVariant } from '../../../../types/ui';
import { defineComponentDocs } from '../../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'ButtonGroup',
    group: 'Buttons',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Группа кнопок: общий контур, склеенные сегменты, ориентация и режим переключателя.',
  },
  examples: [
    {
      id: 'attached',
      title: 'Склеенная группа',
      description: 'Кнопки с общим контуром и внешними скруглениями.',
      code: '<ButtonGroup attached ariaLabel="Формат"><Button variant="outline">День</Button><Button variant="outline">Неделя</Button></ButtonGroup>',
      render: () => (
        <ButtonGroup attached ariaLabel="Формат">
          <Button variant={ButtonVariant.OUTLINE}>День</Button>
          <Button variant={ButtonVariant.OUTLINE}>Неделя</Button>
        </ButtonGroup>
      ),
      showCode: true,
      layout: 'inline',
    },
    {
      id: 'vertical',
      title: 'Вертикальная группа',
      description: 'Панель кнопок друг под другом.',
      code: '<ButtonGroup orientation="vertical" ariaLabel="Действия"><Button variant="secondary">Сохранить</Button><Button variant="outline">Отмена</Button></ButtonGroup>',
      render: () => (
        <ButtonGroup orientation="vertical" ariaLabel="Действия">
          <Button variant={ButtonVariant.SECONDARY}>Сохранить</Button>
          <Button variant={ButtonVariant.OUTLINE}>Отмена</Button>
        </ButtonGroup>
      ),
      showCode: true,
      layout: 'inline',
    },
  ],
  props: { mode: 'autogen' },
});
