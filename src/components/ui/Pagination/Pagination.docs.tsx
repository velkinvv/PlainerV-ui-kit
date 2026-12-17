import { Pagination } from './Pagination';
import { Size } from '../../../types/sizes';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Pagination',
    group: 'Navigation',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Постраничная навигация: номера страниц с разрывами «…» и контурные стрелки по краям. Поддерживает контролируемый режим (`page` + `onPageChange`) и неконтролируемый (`defaultPage`), а также сокращённый вид `variant="compact"`.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовая пагинация',
      description:
        'Неконтролируемый режим: компонент сам хранит текущую страницу, начальная задаётся через `defaultPage`.',
      code: '<Pagination totalPages={10} defaultPage={1} />',
      render: () => <Pagination totalPages={10} defaultPage={1} />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'inline',
    },
    {
      id: 'many-pages',
      title: 'Много страниц',
      description:
        'При большом `totalPages` лишние номера сворачиваются в «…»; `siblingCount` задаёт число соседей вокруг текущей страницы.',
      code: '<Pagination totalPages={42} defaultPage={20} siblingCount={1} />',
      render: () => <Pagination totalPages={42} defaultPage={20} siblingCount={1} />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'inline',
    },
    {
      id: 'compact',
      title: 'Компактный вид',
      description:
        '`variant="compact"` оставляет только стрелки и номер текущей страницы между ними — для узких панелей и тулбаров.',
      code: '<Pagination totalPages={24} defaultPage={5} variant="compact" />',
      render: () => <Pagination totalPages={24} defaultPage={5} variant="compact" />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'inline',
    },
    {
      id: 'without-arrows',
      title: 'Без стрелок',
      description:
        '`showPrevNext={false}` убирает кнопки перехода — остаются только номера страниц.',
      code: '<Pagination totalPages={8} defaultPage={3} showPrevNext={false} />',
      render: () => <Pagination totalPages={8} defaultPage={3} showPrevNext={false} />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'inline',
    },
    {
      id: 'disabled',
      title: 'Отключённая',
      description:
        '`disabled` блокирует все кнопки; в контролируемом режиме страница приходит из `page`.',
      code: '<Pagination totalPages={5} page={2} disabled />',
      render: () => <Pagination totalPages={5} page={2} disabled />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'inline',
    },
  ],
  variants: [
    {
      id: 'sizes',
      title: 'Размеры',
      columns: 2,
      items: [
        {
          id: 'sm',
          title: 'SM',
          code: '<Pagination totalPages={10} defaultPage={3} size={Size.SM} />',
          render: () => <Pagination totalPages={10} defaultPage={3} size={Size.SM} />,
        },
        {
          id: 'md',
          title: 'MD',
          code: '<Pagination totalPages={10} defaultPage={3} size={Size.MD} />',
          render: () => <Pagination totalPages={10} defaultPage={3} size={Size.MD} />,
        },
        {
          id: 'lg',
          title: 'LG',
          code: '<Pagination totalPages={10} defaultPage={3} size={Size.LG} />',
          render: () => <Pagination totalPages={10} defaultPage={3} size={Size.LG} />,
        },
        {
          id: 'xl',
          title: 'XL',
          code: '<Pagination totalPages={10} defaultPage={3} size={Size.XL} />',
          render: () => <Pagination totalPages={10} defaultPage={3} size={Size.XL} />,
        },
      ],
    },
    {
      id: 'colors',
      title: 'Акцентный цвет',
      columns: 2,
      items: [
        {
          id: 'info',
          title: 'INFO (по умолчанию)',
          code: '<Pagination totalPages={10} defaultPage={3} color="info" />',
          render: () => <Pagination totalPages={10} defaultPage={3} color="info" />,
        },
        {
          id: 'success',
          title: 'SUCCESS',
          code: '<Pagination totalPages={10} defaultPage={3} color="success" />',
          render: () => <Pagination totalPages={10} defaultPage={3} color="success" />,
        },
        {
          id: 'custom',
          title: 'Произвольный CSS-цвет',
          code: '<Pagination totalPages={10} defaultPage={3} color="#9c27b0" />',
          render: () => <Pagination totalPages={10} defaultPage={3} color="#9c27b0" />,
        },
      ],
    },
  ],
  props: {
    mode: 'autogen',
  },
  a11y: {
    roles: ['navigation'],
    requiredAttributes: ['aria-label'],
    keyboard: ['Tab', 'Enter', 'Space'],
    notes: [
      'Активная страница помечается `aria-current="page"`.',
      'Стрелки подписаны `aria-label="Предыдущая страница"` и `aria-label="Следующая страница"`.',
      'Подпись `nav` меняется через `ariaLabel`.',
    ],
  },
  related: [
    { name: 'Table', href: '/components/table' },
    { name: 'DataGrid', href: '/components/datagrid' },
  ],
});
