import { Popover } from './Popover';
import { Button } from '../buttons/Button/Button';
import { ButtonVariant } from '../../../types/ui';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Popover',
    group: 'Surfaces',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Всплывающая панель с произвольным содержимым, привязанная к триггеру: варианты, размеры, позиционирование и inline-режим.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовый',
      description: 'Клик по триггеру открывает панель.',
      code: '<Popover trigger={<Button variant="secondary">Открыть popover</Button>}><span>Содержимое панели</span></Popover>',
      render: () => (
        <Popover trigger={<Button variant={ButtonVariant.SECONDARY}>Открыть popover</Button>}>
          <span>Содержимое панели</span>
        </Popover>
      ),
      showCode: true,
      layout: 'inline',
    },
    {
      id: 'inline',
      title: 'Inline',
      description: 'Панель позиционируется внутри контейнера без портала.',
      code: '<Popover inline trigger={<Button variant="outline">Inline popover</Button>}><span>Текст внутри карточки</span></Popover>',
      render: () => (
        <Popover inline trigger={<Button variant={ButtonVariant.OUTLINE}>Inline popover</Button>}>
          <span>Текст внутри карточки</span>
        </Popover>
      ),
      showCode: true,
      layout: 'block',
    },
  ],
  props: { mode: 'autogen' },
});
