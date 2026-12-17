import { Switch } from './Switch';
import { Size } from '../../../types/sizes';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Switch',
    group: 'Forms',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description: 'Переключатель двоичного состояния с подписями и состояниями формы.',
  },
  examples: [
    {
      id: 'default',
      title: 'Переключатель уведомлений',
      description: 'Неконтролируемое начальное состояние.',
      code: '<Switch label="Email-уведомления" defaultChecked name="email-notifications" />',
      render: () => <Switch label="Email-уведомления" defaultChecked name="email-notifications" />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'error',
      title: 'С сообщением об ошибке',
      description: 'Ошибка отображается под контролом.',
      code: '<Switch label="Согласие" error="Подтвердите согласие" name="terms" />',
      render: () => <Switch label="Согласие" error="Подтвердите согласие" name="terms" />,
      showCode: true,
      themes: ['theme', 'colorMode', 'contrast'],
      layout: 'block',
    },
    {
      id: 'disabled',
      title: 'Отключённое состояние',
      code: '<Switch label="Недоступно" disabled defaultChecked />',
      render: () => <Switch label="Недоступно" disabled defaultChecked />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'sizes',
      title: 'Размеры',
      columns: 3,
      items: [
        {
          id: 'sm',
          title: 'SM',
          code: '<Switch size={Size.SM} label="SM" />',
          render: () => <Switch size={Size.SM} label="SM" />,
        },
        {
          id: 'md',
          title: 'MD',
          code: '<Switch size={Size.MD} label="MD" />',
          render: () => <Switch size={Size.MD} label="MD" />,
        },
        {
          id: 'lg',
          title: 'LG',
          code: '<Switch size={Size.LG} label="LG" />',
          render: () => <Switch size={Size.LG} label="LG" />,
        },
      ],
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    roles: ['switch'],
    requiredAttributes: ['label или aria-label'],
    notes: ['Состояние передаётся через checked/defaultChecked.'],
  },
  related: [{ name: 'Checkbox', href: '/components/checkbox' }],
});
