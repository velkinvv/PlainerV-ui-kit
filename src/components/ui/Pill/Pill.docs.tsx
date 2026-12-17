import { Pill } from './Pill';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Pill',
    group: 'Data Display',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Чип с круглым индикатором слева: выбираемое состояние, статусы, загрузка и скелетон.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовый',
      description: 'Чип с подписью и индикатором.',
      code: '<Pill>Pill</Pill>',
      render: () => <Pill>Pill</Pill>,
      showCode: true,
      layout: 'inline',
    },
    {
      id: 'selected',
      title: 'Выбранный',
      description: 'Выбранное состояние с акцентом статуса.',
      code: '<Pill selected status="success">Выбрано</Pill>',
      render: () => (
        <Pill selected status="success">
          Выбрано
        </Pill>
      ),
      showCode: true,
      layout: 'inline',
    },
    {
      id: 'loading',
      title: 'Загрузка',
      description: 'Состояние загрузки блокирует клик и показывает спиннер.',
      code: '<Pill loading selected status="info">Сохранение…</Pill>',
      render: () => (
        <Pill loading selected status="info">
          Сохранение…
        </Pill>
      ),
      showCode: true,
      layout: 'inline',
    },
  ],
  props: { mode: 'autogen' },
});
