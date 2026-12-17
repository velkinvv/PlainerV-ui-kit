import { TimeInput } from './TimeInput';
import { defineComponentDocs } from '../../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'TimeInput',
    group: 'Inputs',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Поле выбора времени: одиночное значение или диапазон, секунды, сегментированный ввод и ограничения.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовый',
      description: 'Поле времени с подсказкой формата.',
      code: '<TimeInput label="Время" placeholder="14:30" />',
      render: () => <TimeInput label="Время" placeholder="14:30" />,
      showCode: true,
      layout: 'block',
    },
    {
      id: 'range',
      title: 'Диапазон времени',
      description: 'Выбор интервала start / end.',
      code: '<TimeInput label="Рабочие часы" range />',
      render: () => <TimeInput label="Рабочие часы" range />,
      showCode: true,
      layout: 'block',
    },
  ],
  props: { mode: 'autogen' },
});
