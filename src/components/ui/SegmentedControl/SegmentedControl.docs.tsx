import { SegmentedControl } from './SegmentedControl';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'SegmentedControl',
    group: 'Buttons',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Сегментированный контрол: выбор одного или нескольких сегментов в склеенной группе.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовый',
      description: 'Одиночный выбор из списка options.',
      code: '<SegmentedControl ariaLabel="Вид" options={[{ value: "list", label: "Список" }, { value: "grid", label: "Сетка" }]} defaultValue="list" />',
      render: () => (
        <SegmentedControl
          ariaLabel="Вид"
          options={[
            { value: 'list', label: 'Список' },
            { value: 'grid', label: 'Сетка' },
          ]}
          defaultValue="list"
        />
      ),
      showCode: true,
      layout: 'inline',
    },
    {
      id: 'multiple',
      title: 'Множественный выбор',
      description: 'Режим selectionMode="multiple" позволяет выбирать несколько сегментов.',
      code: '<SegmentedControl ariaLabel="Фильтры" selectionMode="multiple" defaultValue={["fast"]} options={[{ value: "fast", label: "Быстро" }, { value: "safe", label: "Надёжно" }]} />',
      render: () => (
        <SegmentedControl
          ariaLabel="Фильтры"
          selectionMode="multiple"
          defaultValue={['fast']}
          options={[
            { value: 'fast', label: 'Быстро' },
            { value: 'safe', label: 'Надёжно' },
          ]}
        />
      ),
      showCode: true,
      layout: 'inline',
    },
  ],
  props: { mode: 'autogen' },
});
