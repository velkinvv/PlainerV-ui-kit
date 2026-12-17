import { NumberInput } from './NumberInput';
import { defineComponentDocs } from '../../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'NumberInput',
    group: 'Inputs',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Числовое поле с видом и пропсами Input: ввод цифр, дробная часть и минус по необходимости.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Целое число',
      description: 'Поле ограничено целыми значениями.',
      code: '<NumberInput label="Количество" placeholder="0" allowDecimal={false} helperText="Только целые числа" />',
      render: () => (
        <NumberInput
          label="Количество"
          placeholder="0"
          allowDecimal={false}
          helperText="Только целые числа"
        />
      ),
      showCode: true,
      layout: 'block',
    },
    {
      id: 'decimal',
      title: 'Дробное значение',
      description: 'Разрешает десятичную точку.',
      code: '<NumberInput label="Сумма" allowDecimal defaultValue="0.00" helperText="Дробная часть через точку" />',
      render: () => (
        <NumberInput
          label="Сумма"
          allowDecimal
          defaultValue="0.00"
          helperText="Дробная часть через точку"
        />
      ),
      showCode: true,
      layout: 'block',
    },
  ],
  props: { mode: 'autogen' },
});
