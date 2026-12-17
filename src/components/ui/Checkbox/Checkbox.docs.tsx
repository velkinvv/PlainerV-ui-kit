import { useState } from 'react';
import { Checkbox } from './Checkbox';
import { CheckboxGroup } from './CheckboxGroup';
import { Size } from '../../../types/sizes';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

const options = [
  { id: 'email', label: 'Email' },
  { id: 'push', label: 'Push-уведомления' },
  { id: 'sms', label: 'SMS' },
];

export default defineComponentDocs({
  meta: {
    name: 'Checkbox',
    group: 'Forms',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description: 'Флажок с поддержкой частичного выбора, размеров и состояний формы.',
  },
  examples: [
    {
      id: 'default',
      title: 'Одиночный выбор',
      description:
        'Контролируемый чекбокс: значение приходит из `checked`, изменение — через `onChange`.',
      code: '<Checkbox label="Принять условия" checked onChange={() => undefined} />',
      render: () => {
        const [checked, setChecked] = useState(false);
        return (
          <Checkbox
            label="Принять условия"
            checked={checked}
            onChange={(event) => setChecked(event.target.checked)}
          />
        );
      },
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'validation',
      title: 'Состояние формы',
      description: 'Заголовок поля, обязательность и сообщение ошибки.',
      code: '<Checkbox fieldLabel="Согласие" formRequired label="Принимаю условия" error="Требуется согласие" />',
      render: () => (
        <Checkbox
          fieldLabel="Согласие"
          formRequired
          label="Принимаю условия"
          error="Требуется согласие"
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode', 'contrast'],
      layout: 'block',
    },
    {
      id: 'group',
      title: 'Группа вариантов',
      description: 'Несколько независимых значений внутри CheckboxGroup.',
      code: `<CheckboxGroup label="Каналы уведомлений" helperText="Можно выбрать несколько">
  <Checkbox label="Email" />
  <Checkbox label="Push-уведомления" />
  <Checkbox label="SMS" />
</CheckboxGroup>`,
      render: () => (
        <CheckboxGroup label="Каналы уведомлений" helperText="Можно выбрать несколько">
          {options.map((option) => (
            <Checkbox key={option.id} label={option.label} />
          ))}
        </CheckboxGroup>
      ),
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
          code: '<Checkbox size={Size.SM} label="SM" />',
          render: () => <Checkbox size={Size.SM} label="SM" />,
        },
        {
          id: 'md',
          title: 'MD',
          code: '<Checkbox size={Size.MD} label="MD" />',
          render: () => <Checkbox size={Size.MD} label="MD" />,
        },
        {
          id: 'lg',
          title: 'LG',
          code: '<Checkbox size={Size.LG} label="LG" />',
          render: () => <Checkbox size={Size.LG} label="LG" />,
        },
      ],
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    roles: ['checkbox'],
    requiredAttributes: ['label или aria-label'],
    notes: ['Для частичного выбора используйте indeterminate.'],
  },
  related: [{ name: 'RadioButton', href: '/components/radio-button' }],
});
