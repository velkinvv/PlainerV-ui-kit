import { Calendar } from './Calendar';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Calendar',
    group: 'Inputs',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Календарь для выбора одной даты или диапазона: управляемый месяц, ограничения min/max и режимы шапки.',
  },
  examples: [
    {
      id: 'single',
      title: 'Одна дата',
      description: 'Выбор даты в календаре.',
      code: '<Calendar defaultValue={new Date(2025, 8, 18)} defaultVisibleMonth={new Date(2025, 8, 1)} showTitle />',
      render: () => (
        <Calendar
          defaultValue={new Date(2025, 8, 18)}
          defaultVisibleMonth={new Date(2025, 8, 1)}
          showTitle
        />
      ),
      showCode: true,
      layout: 'block',
    },
    {
      id: 'range',
      title: 'Диапазон дат',
      description: 'Режим выбора пары дат.',
      code: '<Calendar selectionMode="range" defaultVisibleMonth={new Date(2025, 8, 1)} showTitle />',
      render: () => (
        <Calendar
          selectionMode="range"
          defaultVisibleMonth={new Date(2025, 8, 1)}
          showTitle
        />
      ),
      showCode: true,
      layout: 'block',
    },
  ],
  props: { mode: 'autogen' },
});
