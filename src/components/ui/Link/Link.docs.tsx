import { Link } from './Link';
import { ButtonVariant, LinkMode } from '../../../types/ui';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Link',
    group: 'Navigation',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Унифицированная ссылка: текстовая или с видом кнопки (Button), с обязательным href.',
  },
  examples: [
    {
      id: 'text',
      title: 'Текстовая ссылка',
      description: 'Обычная ссылка в текстовом режиме.',
      code: '<Link href="https://example.com" mode={LinkMode.TEXT} textVariant="default">Текстовая ссылка</Link>',
      render: () => (
        <Link href="https://example.com" mode={LinkMode.TEXT} textVariant="default">
          Текстовая ссылка
        </Link>
      ),
      showCode: true,
      layout: 'inline',
    },
    {
      id: 'button',
      title: 'Ссылка-кнопка',
      description: 'Вид кнопки с параметрами Button и обязательным href.',
      code: '<Link href="https://example.com" mode={LinkMode.BUTTON} variant="outline">Открыть</Link>',
      render: () => (
        <Link href="https://example.com" mode={LinkMode.BUTTON} variant={ButtonVariant.OUTLINE}>
          Открыть
        </Link>
      ),
      showCode: true,
      layout: 'inline',
    },
  ],
  props: { mode: 'autogen' },
});
