import { Slider } from './Slider';
import { RangeSlider } from './RangeSlider';
import { Size } from '../../../types/sizes';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

const formatPercent = (value: number) => `${value} %`;

export default defineComponentDocs({
  meta: {
    name: 'Slider',
    group: 'Inputs',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description: 'Одиночный слайдер и выбор диапазона с настройкой шкалы и форматирования.',
  },
  examples: [
    {
      id: 'single',
      title: 'Одиночное значение',
      description: 'Укажите границы, шаг и формат подписей.',
      code: '<Slider label="Громкость" min={0} max={100} step={5} defaultValue={40} />',
      render: () => (
        <Slider
          label="Громкость"
          min={0}
          max={100}
          step={5}
          defaultValue={40}
          formatValue={formatPercent}
          formatMinLabel={() => '0 %'}
          formatMaxLabel={() => '100 %'}
          fullWidth
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'range',
      title: 'Диапазон значений',
      description: 'RangeSlider позволяет выбрать нижнюю и верхнюю границы.',
      code: '<RangeSlider min={0} max={100} defaultValue={[25, 75]} />',
      render: () => (
        <RangeSlider
          label="Диапазон цены"
          min={0}
          max={100}
          defaultValue={[25, 75]}
          formatValue={formatPercent}
          formatMinLabel={() => '0 %'}
          formatMaxLabel={() => '100 %'}
          fullWidth
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'disabled',
      title: 'Отключённое состояние',
      code: '<Slider min={0} max={100} value={40} disabled />',
      render: () => <Slider min={0} max={100} value={40} disabled fullWidth />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'sizes',
      title: 'Размер бегунка',
      columns: 3,
      items: [
        {
          id: 'sm',
          title: 'SM',
          code: '<Slider size={Size.SM} defaultValue={50} />',
          render: () => <Slider size={Size.SM} defaultValue={50} fullWidth />,
        },
        {
          id: 'md',
          title: 'MD',
          code: '<Slider size={Size.MD} defaultValue={50} />',
          render: () => <Slider size={Size.MD} defaultValue={50} fullWidth />,
        },
        {
          id: 'lg',
          title: 'LG',
          code: '<Slider size={Size.LG} defaultValue={50} />',
          render: () => <Slider size={Size.LG} defaultValue={50} fullWidth />,
        },
      ],
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    roles: ['slider'],
    requiredAttributes: ['доступное имя через label или aria-label'],
    keyboard: ['ArrowLeft', 'ArrowRight', 'Home', 'End'],
  },
  related: [{ name: 'Input', href: '/components/input' }],
});
