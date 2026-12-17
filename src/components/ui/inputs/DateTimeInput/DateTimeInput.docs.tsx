import { DateTimeInput } from './DateTimeInput';
import { defineComponentDocs } from '../../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'DateTimeInput',
    group: 'Inputs',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Поле даты и времени: одиночное значение или диапазон, роллеры даты, секунды и управление черновиком.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовый',
      description: 'Поле даты и времени с меткой.',
      code: '<DateTimeInput label="Дата и время события" placeholder="Выберите дату и время" />',
      render: () => (
        <DateTimeInput label="Дата и время события" placeholder="Выберите дату и время" />
      ),
      showCode: true,
      layout: 'block',
    },
    {
      id: 'range',
      title: 'Диапазон',
      description: 'Выбор интервала даты и времени.',
      code: '<DateTimeInput label="Период" range />',
      render: () => <DateTimeInput label="Период" range />,
      showCode: true,
      layout: 'block',
    },
  ],
  props: { mode: 'autogen' },
});
