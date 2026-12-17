import { Pulse } from './Pulse';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Pulse',
    group: 'Feedback',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Статусная точка с расходящейся волной: индикатор активности или статуса в семантическом цвете.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовый',
      description: 'Точка статуса по умолчанию.',
      code: '<Pulse status="info" />',
      render: () => <Pulse status="info" />,
      showCode: true,
      layout: 'inline',
    },
    {
      id: 'custom-color',
      title: 'Кастомный цвет',
      description: 'Цвет фона можно переопределить через customColors.',
      code: '<Pulse status="success" customColors={{ background: "#7c3aed" }} />',
      render: () => <Pulse status="success" customColors={{ background: '#7c3aed' }} />,
      showCode: true,
      layout: 'inline',
    },
  ],
  props: { mode: 'autogen' },
});
