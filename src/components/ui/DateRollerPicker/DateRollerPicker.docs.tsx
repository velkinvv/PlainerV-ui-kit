import { DateRollerPicker } from './DateRollerPicker';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'DateRollerPicker',
    group: 'Inputs',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Роллеры выбора даты (день / месяц / год) с прокруткой и ограничениями minDate / maxDate.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовый',
      description: 'Три колонки для выбора даты.',
      code: '<DateRollerPicker value={new Date(2025, 8, 18)} onChange={() => undefined} />',
      render: () => (
        <DateRollerPicker value={new Date(2025, 8, 18)} onChange={() => undefined} />
      ),
      showCode: true,
      layout: 'inline',
    },
  ],
  props: { mode: 'autogen' },
});
