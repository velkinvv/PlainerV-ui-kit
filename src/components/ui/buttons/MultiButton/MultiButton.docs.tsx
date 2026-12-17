import { MultiButton } from './MultiButton';
import { defineComponentDocs } from '../../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'MultiButton',
    group: 'Buttons',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Split-кнопка: основное действие и шеврон с выпадающим меню дополнительных действий.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовый',
      description: 'Основная кнопка и меню дополнительных действий.',
      code: '<MultiButton items={[{ value: "draft", label: "Сохранить черновик" }, { value: "export", label: "Экспорт" }]}>Сохранить</MultiButton>',
      render: () => (
        <MultiButton
          items={[
            { value: 'draft', label: 'Сохранить черновик' },
            { value: 'export', label: 'Экспорт' },
          ]}
        >
          Сохранить
        </MultiButton>
      ),
      showCode: true,
      layout: 'inline',
    },
    {
      id: 'disabled-main',
      title: 'Только основная кнопка disabled',
      description: 'Меню остаётся доступным при disabledMainButton.',
      code: '<MultiButton disabledMainButton items={[{ value: "draft", label: "Черновик" }]}>Сохранить</MultiButton>',
      render: () => (
        <MultiButton
          disabledMainButton
          items={[{ value: 'draft', label: 'Черновик' }]}
        >
          Сохранить
        </MultiButton>
      ),
      showCode: true,
      layout: 'inline',
    },
  ],
  props: { mode: 'autogen' },
});
