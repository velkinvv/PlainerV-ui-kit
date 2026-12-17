import { RadioButton } from './RadioButton';
import { Size } from '../../../types/sizes';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'RadioButton',
    group: 'Forms',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description: 'Радиокнопка для выбора одного значения из группы.',
  },
  examples: [
    {
      id: 'default',
      title: 'Группа вариантов',
      description: 'Объединяйте варианты общим name и различайте их по value.',
      code: '<RadioButton name="delivery" value="courier" label="Курьер" checked />',
      render: () => (
        <fieldset>
          <legend>Способ доставки</legend>
          <RadioButton name="delivery" value="courier" label="Курьер" checked />
          <RadioButton name="delivery" value="pickup" label="Самовывоз" />
        </fieldset>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'validation',
      title: 'Обязательный выбор с ошибкой',
      description: 'Текст ошибки и дополнительная подпись поля.',
      code: '<RadioButton name="plan" value="pro" label="Pro" fieldLabel="Тариф" required error="Выберите тариф" />',
      render: () => (
        <RadioButton
          name="plan"
          value="pro"
          label="Pro"
          fieldLabel="Тариф"
          required
          error="Выберите тариф"
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode', 'contrast'],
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
          code: '<RadioButton size={Size.SM} label="SM" />',
          render: () => <RadioButton size={Size.SM} name="size" value="sm" label="SM" />,
        },
        {
          id: 'md',
          title: 'MD',
          code: '<RadioButton size={Size.MD} label="MD" />',
          render: () => <RadioButton size={Size.MD} name="size" value="md" label="MD" />,
        },
        {
          id: 'lg',
          title: 'LG',
          code: '<RadioButton size={Size.LG} label="LG" />',
          render: () => <RadioButton size={Size.LG} name="size" value="lg" label="LG" />,
        },
      ],
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    roles: ['radio'],
    requiredAttributes: ['name', 'value', 'label или aria-label'],
    keyboard: ['ArrowUp', 'ArrowDown', 'Space'],
  },
  related: [{ name: 'Checkbox', href: '/components/checkbox' }],
});
