import { Sheet } from './Sheet';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Sheet',
    group: 'Surfaces',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Выдвижная панель (bottom sheet и другие стороны) с оверлеем, заголовком и управлением жизненным циклом.',
  },
  examples: [
    {
      id: 'bottom',
      title: 'Открыт снизу',
      description: 'Панель по умолчанию выезжает снизу.',
      code: '<Sheet isOpen onClose={() => undefined} placement="bottom" title="Действия"><p>Содержимое sheet.</p></Sheet>',
      render: () => (
        <Sheet isOpen onClose={() => undefined} placement="bottom" title="Действия">
          <p>Содержимое sheet.</p>
        </Sheet>
      ),
      showCode: true,
      themes: ['theme', 'colorMode', 'motion'],
      layout: 'block',
    },
    {
      id: 'right',
      title: 'Открыт справа',
      description: 'Боковая панель справа.',
      code: '<Sheet isOpen onClose={() => undefined} placement="right" title="Фильтры"><p>Содержимое панели.</p></Sheet>',
      render: () => (
        <Sheet isOpen onClose={() => undefined} placement="right" title="Фильтры">
          <p>Содержимое панели.</p>
        </Sheet>
      ),
      showCode: true,
      themes: ['theme', 'colorMode', 'motion'],
      layout: 'block',
    },
  ],
  props: { mode: 'autogen' },
});
