import { SliderInput } from './SliderInput';
import { defineComponentDocs } from '../../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'SliderInput',
    group: 'Inputs',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Поле «слайдер + ввод числа»: одиночное значение или диапазон «от / до» в оболочке Input.',
  },
  examples: [
    {
      id: 'single',
      title: 'Одиночное значение',
      description: 'Слайдер с полем ввода числа.',
      code: '<SliderInput label="Объём" defaultValue={42} min={0} max={100} step={1} />',
      render: () => (
        <SliderInput label="Объём" defaultValue={42} min={0} max={100} step={1} />
      ),
      showCode: true,
      layout: 'block',
    },
    {
      id: 'range',
      title: 'Диапазон',
      description: 'Пара значений «от / до».',
      code: '<SliderInput label="Цена" range defaultValue={[20, 80]} min={0} max={100} />',
      render: () => (
        <SliderInput label="Цена" range defaultValue={[20, 80]} min={0} max={100} />
      ),
      showCode: true,
      layout: 'block',
    },
  ],
  props: { mode: 'autogen' },
});
