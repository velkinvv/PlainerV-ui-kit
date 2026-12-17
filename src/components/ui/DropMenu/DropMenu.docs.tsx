import { DropMenu } from './DropMenu';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'DropMenu',
    group: 'Navigation',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Кнопка-триггер с выпадающим меню действий: выбор пункта, поиск, множественный выбор и кастомный триггер.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовый',
      description: 'Кнопка с меню действий по умолчанию.',
      code: '<DropMenu items={[{ value: "edit", label: "Редактировать" }, { value: "copy", label: "Копировать" }]} buttonProps={{ children: "Действия" }} />',
      render: () => (
        <DropMenu
          items={[
            { value: 'edit', label: 'Редактировать' },
            { value: 'copy', label: 'Копировать' },
          ]}
          buttonProps={{ children: 'Действия' }}
        />
      ),
      showCode: true,
      layout: 'inline',
    },
    {
      id: 'loading',
      title: 'Загрузка',
      description: 'Состояние загрузки блокирует меню.',
      code: '<DropMenu items={[{ value: "edit", label: "Редактировать" }]} loading buttonProps={{ children: "Загрузка" }} />',
      render: () => (
        <DropMenu
          items={[{ value: 'edit', label: 'Редактировать' }]}
          loading
          buttonProps={{ children: 'Загрузка' }}
        />
      ),
      showCode: true,
      layout: 'inline',
    },
  ],
  props: { mode: 'autogen' },
});
