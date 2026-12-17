import { MultiInput } from './MultiInput';
import { defineComponentDocs } from '../../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'MultiInput',
    group: 'Inputs',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Мультиввод: массив строк-токенов в поле, ввод по Enter или запятой, вставка списком и очистка.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовый',
      description: 'Несколько токенов по умолчанию.',
      code: '<MultiInput label="Теги" placeholder="Введите и нажмите Enter" defaultValue={["первый", "второй"]} displayClearIcon />',
      render: () => (
        <MultiInput
          label="Теги"
          placeholder="Введите и нажмите Enter"
          defaultValue={['первый', 'второй']}
          displayClearIcon
        />
      ),
      showCode: true,
      layout: 'block',
    },
    {
      id: 'max-items',
      title: 'Ограничение количества',
      description: 'Не более трёх значений.',
      code: '<MultiInput label="До 3 значений" maxItems={3} helperText="Четвёртое значение не добавится" displayClearIcon />',
      render: () => (
        <MultiInput
          label="До 3 значений"
          maxItems={3}
          helperText="Четвёртое значение не добавится"
          displayClearIcon
        />
      ),
      showCode: true,
      layout: 'block',
    },
  ],
  props: { mode: 'autogen' },
});
