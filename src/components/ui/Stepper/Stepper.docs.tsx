import { Stepper } from './Stepper';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Stepper',
    group: 'Navigation',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Индикатор прохождения шагов: компактная панель с прогрессом или линейная цепочка шагов.',
  },
  examples: [
    {
      id: 'compact',
      title: 'Компактный',
      description: 'Компактная панель с кольцом прогресса и заголовком.',
      code: '<Stepper variant="compact" currentStep={1} totalSteps={3} title="Активный шаг" subtitle="Следующий шаг" />',
      render: () => (
        <Stepper
          variant="compact"
          currentStep={1}
          totalSteps={3}
          title="Активный шаг"
          subtitle="Следующий шаг"
        />
      ),
      showCode: true,
      layout: 'block',
    },
    {
      id: 'linear',
      title: 'Линейный',
      description: 'Шаги с соединителями.',
      code: '<Stepper variant="linear" steps={[{ title: "Шаг 1" }, { title: "Шаг 2" }, { title: "Шаг 3" }]} activeStepIndex={0} />',
      render: () => (
        <Stepper
          variant="linear"
          steps={[{ title: 'Шаг 1' }, { title: 'Шаг 2' }, { title: 'Шаг 3' }]}
          activeStepIndex={0}
        />
      ),
      showCode: true,
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'variants',
      title: 'Варианты',
      columns: 2,
      items: [
        {
          id: 'compact',
          title: 'Compact',
          code: '<Stepper variant="compact" currentStep={1} totalSteps={3} title="Активный шаг" subtitle="Следующий шаг" />',
          render: () => (
            <Stepper
              variant="compact"
              currentStep={1}
              totalSteps={3}
              title="Активный шаг"
              subtitle="Следующий шаг"
            />
          ),
        },
        {
          id: 'linear',
          title: 'Linear',
          code: '<Stepper variant="linear" steps={[{ title: "Шаг 1" }, { title: "Шаг 2" }]} activeStepIndex={0} />',
          render: () => (
            <Stepper
              variant="linear"
              steps={[{ title: 'Шаг 1' }, { title: 'Шаг 2' }]}
              activeStepIndex={0}
            />
          ),
        },
      ],
    },
  ],
  props: { mode: 'autogen' },
});
