import { Breadcrumb } from './Breadcrumb';
import { Icon } from '../Icon/Icon';
import { Size, IconSize } from '../../../types/sizes';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';
import type { BreadcrumbItem } from '../../../types/ui';

const demoItems: BreadcrumbItem[] = [
  { id: 'home', label: 'Главная', href: '/' },
  { id: 'catalog', label: 'Каталог', href: '/catalog' },
  { id: 'current', label: 'Текущая страница' },
];

const iconItems: BreadcrumbItem[] = [
  {
    id: 'home',
    label: 'Главная',
    href: '/',
    icon: <Icon name="IconExHome" size={IconSize.SM} />,
  },
  { id: 'catalog', label: 'Каталог', href: '/catalog' },
  { id: 'current', label: 'Текущая страница' },
];

const ellipsisItems: BreadcrumbItem[] = [
  { id: 'home', label: 'Главная', href: '/' },
  { id: 'more', label: '…', ellipsis: true, onClick: () => undefined },
  { id: 'news', label: 'Новости', href: '/news' },
  { id: 'article', label: 'Статья' },
];

const plainCurrentItems: BreadcrumbItem[] = [
  { id: 'home', label: 'Главная', href: '/' },
  { id: 'current', label: 'Текущая страница', crumbStyle: 'plain' },
];

export default defineComponentDocs({
  meta: {
    name: 'Breadcrumb',
    group: 'Navigation',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Хлебные крошки: `nav` + `ol`, шеврон между уровнями, капсула у текущей страницы и сегмент «…» для скрытых уровней. Пункт задаётся объектом `items`: ссылка (`href`), кнопка (`onClick`), текстовый пункт, иконка, `disabled` и `crumbStyle` (`pill` / `plain`).',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовая цепочка',
      description:
        'Последний пункт без `href` и `onClick` считается текущей страницей: получает `aria-current="page"` и капсулу с фоном.',
      code: '<Breadcrumb\n  items={[\n    { label: "Главная", href: "/" },\n    { label: "Каталог", href: "/catalog" },\n    { label: "Текущая страница" },\n  ]}\n/>',
      render: () => <Breadcrumb items={demoItems} />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'links-and-actions',
      title: 'Ссылки и кнопки',
      description:
        'Пункт с `onClick` рендерится кнопкой, а не ссылкой — удобно для навигации внутри SPA без роутера. Ссылки получают `rel`, рассчитанный из `target`.',
      code: '<Breadcrumb\n  items={[\n    { label: "Раздел", onClick: () => undefined },\n    { label: "Подраздел", onClick: () => undefined },\n    { label: "Текущая страница" },\n  ]}\n/>',
      render: () => (
        <Breadcrumb
          items={[
            { id: 'section', label: 'Раздел', onClick: () => undefined },
            { id: 'subsection', label: 'Подраздел', onClick: () => undefined },
            { id: 'current', label: 'Текущая страница' },
          ]}
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'text-separator',
      title: 'Текстовый разделитель',
      description:
        'По умолчанию между пунктами стоит иконка-шеврон; `separator` принимает строку или произвольный узел.',
      code: '<Breadcrumb\n  separator="/"\n  items={[\n    { label: "Главная", href: "/" },\n    { label: "Каталог", href: "/catalog" },\n    { label: "Текущая страница" },\n  ]}\n/>',
      render: () => <Breadcrumb items={demoItems} separator="/" />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'with-icons',
      title: 'Иконки в пунктах',
      description:
        'Поле `icon` добавляет иконку перед подписью. У `disabled`-пункта иконка автоматически приглушается, а ссылка заменяется текстом с `aria-disabled="true"`.',
      code: '<Breadcrumb\n  items={[\n    { label: "Главная", href: "/", icon: <Icon name="IconExHome" size="sm" /> },\n    { label: "Каталог", href: "/catalog" },\n    { label: "Текущая страница" },\n  ]}\n/>',
      render: () => <Breadcrumb items={iconItems} />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'ellipsis',
      title: 'Свёрнутые уровни',
      description:
        'Пункт с `ellipsis: true` рендерит кнопку «…» с подписью `ellipsisAriaLabel`. Обработчик `onClick` обычно раскрывает пропущенные уровни.',
      code: '<Breadcrumb\n  items={[\n    { label: "Главная", href: "/" },\n    { label: "…", ellipsis: true, onClick: () => undefined },\n    { label: "Новости", href: "/news" },\n    { label: "Статья" },\n  ]}\n/>',
      render: () => <Breadcrumb items={ellipsisItems} />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'plain-current',
      title: 'Текущая страница без капсулы',
      description:
        '`crumbStyle: "plain"` снимает капсулу у текущего пункта, `crumbStyle: "pill"` — наоборот, добавляет её любому пункту.',
      code: '<Breadcrumb\n  items={[\n    { label: "Главная", href: "/" },\n    { label: "Текущая страница", crumbStyle: "plain" },\n  ]}\n/>',
      render: () => <Breadcrumb items={plainCurrentItems} />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'sizes',
      title: 'Размеры',
      description: 'Кегль и высота крошек задаются пропом `size`.',
      columns: 2,
      items: [
        {
          id: 'sm',
          title: 'SM',
          code: '<Breadcrumb size={Size.SM} items={[{ label: "Главная", href: "/" }, { label: "Каталог", href: "/catalog" }, { label: "Текущая страница" }]} />',
          render: () => <Breadcrumb size={Size.SM} items={demoItems} />,
        },
        {
          id: 'md',
          title: 'MD',
          code: '<Breadcrumb size={Size.MD} items={[{ label: "Главная", href: "/" }, { label: "Каталог", href: "/catalog" }, { label: "Текущая страница" }]} />',
          render: () => <Breadcrumb size={Size.MD} items={demoItems} />,
        },
        {
          id: 'lg',
          title: 'LG',
          code: '<Breadcrumb size={Size.LG} items={[{ label: "Главная", href: "/" }, { label: "Каталог", href: "/catalog" }, { label: "Текущая страница" }]} />',
          render: () => <Breadcrumb size={Size.LG} items={demoItems} />,
        },
      ],
    },
  ],
  props: {
    mode: 'autogen',
  },
  a11y: {
    roles: ['navigation', 'list', 'listitem', 'button'],
    requiredAttributes: ['aria-label', 'aria-current'],
    keyboard: ['Tab', 'Enter', 'Space'],
    notes: [
      '`nav` получает `aria-label` — по умолчанию «Навигационная цепочка», переопределяется пропом `ariaLabel`.',
      'Текущий пункт помечается `aria-current="page"`. Логика: `current: true` либо последний пункт без `href` и `onClick`; `current: false` принудительно снимает пометку.',
      'Сегмент «…» — это `button` с подписью из `ellipsisAriaLabel` (по умолчанию «Показать скрытые уровни навигации»). Без `onClick` кнопка остаётся фокусируемой, но ничего не делает — задавайте обработчик.',
      'Пункт с `disabled` и `href` рендерится текстом с `aria-disabled="true"`, а не ссылкой, поэтому в порядок табуляции не попадает.',
    ],
  },
  related: [
    { name: 'Tabs', href: '/components/tabs' },
    { name: 'Pagination', href: '/components/pagination' },
    { name: 'Sidemenu', href: '/components/sidemenu' },
  ],
});
