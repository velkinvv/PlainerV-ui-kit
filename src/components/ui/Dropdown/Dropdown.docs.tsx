import { Dropdown } from './Dropdown';
import { Icon } from '../Icon/Icon';
import { Size, IconSize } from '../../../types/sizes';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';
import { ButtonVariant, type DropdownMenuItemProps, type DropdownProps } from '../../../types/ui';

const actionItems: DropdownMenuItemProps[] = [
  { label: 'Просмотр', value: 'view' },
  { label: 'Редактировать', value: 'edit' },
  { label: 'Удалить', value: 'delete', tone: 'danger' },
];

const channelItems: DropdownMenuItemProps[] = [
  { label: 'Email', value: 'email' },
  { label: 'Push', value: 'push' },
  { label: 'SMS', value: 'sms' },
];

const searchableItems: DropdownMenuItemProps[] = [
  { label: 'Профиль пользователя', value: 'profile', description: 'Имя, аватар, контакты' },
  { label: 'Команды', value: 'teams', description: 'Участники и роли' },
  { label: 'Биллинг', value: 'billing', description: 'Подписки и счета' },
  { label: 'API-токены', value: 'tokens', description: 'Доступ для интеграций' },
];

const groupedItems: DropdownProps['items'] = [
  {
    title: 'Действия',
    items: [
      { label: 'Создать', value: 'create' },
      { label: 'Дублировать', value: 'duplicate' },
    ],
  },
  {
    title: 'Опасная зона',
    description: 'Необратимые операции',
    items: [{ label: 'Удалить', value: 'delete', tone: 'danger' }],
  },
];

const richItems: DropdownMenuItemProps[] = [
  {
    label: 'Настройки',
    value: 'settings',
    description: 'Профиль и внешний вид',
    icon: <Icon name="IconExSettings" size={IconSize.SM} />,
  },
  {
    label: 'Уведомления',
    value: 'notifications',
    description: 'Почта и пуш',
    icon: <Icon name="IconExHeart" size={IconSize.SM} />,
  },
  { label: 'Архив', value: 'archive', description: 'Недоступно на текущем плане', disabled: true },
];

export default defineComponentDocs({
  meta: {
    name: 'Dropdown',
    group: 'Navigation',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Выпадающее меню: кнопка-триггер и панель со списком. Пункты задаются массивом `items` — плоским или сгруппированным (`title` + `items`), с иконкой, описанием, `tone: "danger"` и `disabled`. Поддерживает одиночный и множественный выбор, поиск, ленивую загрузку, панели сверху и снизу, контролируемое открытие и режим `inline` без портала.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовое меню',
      description:
        'Список из `items` и встроенная кнопка-триггер через `buttonProps`. `tone: "danger"` подкрашивает деструктивный пункт. Меню откроется по клику на кнопку.',
      code: '<Dropdown\n  inline\n  buttonProps={{ variant: ButtonVariant.OUTLINE, children: "Действия" }}\n  items={[\n    { label: "Просмотр", value: "view" },\n    { label: "Редактировать", value: "edit" },\n    { label: "Удалить", value: "delete", tone: "danger" },\n  ]}\n/>',
      render: () => (
        <Dropdown
          inline
          buttonProps={{ variant: ButtonVariant.OUTLINE, children: 'Действия' }}
          items={actionItems}
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'open-panel',
      title: 'Открытая панель',
      description:
        '`defaultOpen` раскрывает меню при монтировании — так показывают содержимое без клика. В остальных примерах меню закрыто: откройте его кнопкой.',
      code: '<Dropdown\n  inline\n  defaultOpen\n  buttonProps={{ variant: ButtonVariant.OUTLINE, children: "Действия" }}\n  items={[\n    { label: "Просмотр", value: "view" },\n    { label: "Редактировать", value: "edit" },\n    { label: "Удалить", value: "delete", tone: "danger" },\n  ]}\n/>',
      render: () => (
        <Dropdown
          inline
          defaultOpen
          buttonProps={{ variant: ButtonVariant.OUTLINE, children: 'Действия' }}
          items={actionItems}
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'selection',
      title: 'Выбранный пункт',
      description:
        'Проп `value` сравнивается с `value` пункта и подсвечивает его. `onSelect` получает значение и нативное событие клика. Меню откроется по клику на кнопку.',
      code: '<Dropdown\n  inline\n  value="edit"\n  buttonProps={{ variant: ButtonVariant.SECONDARY, children: "Режим" }}\n  items={[\n    { label: "Чтение", value: "read" },\n    { label: "Редактирование", value: "edit" },\n    { label: "Комментирование", value: "comment" },\n  ]}\n/>',
      render: () => (
        <Dropdown
          inline
          value="edit"
          buttonProps={{ variant: ButtonVariant.SECONDARY, children: 'Режим' }}
          items={[
            { label: 'Чтение', value: 'read' },
            { label: 'Редактирование', value: 'edit' },
            { label: 'Комментирование', value: 'comment' },
          ]}
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'multi-select',
      title: 'Множественный выбор',
      description:
        'При `multiSelection` значение — массив, в пунктах появляются чекбоксы, меню не закрывается при выборе. `showCheckbox={false}` оставляет выбор по клику на строку. Меню откроется по клику на кнопку.',
      code: '<Dropdown\n  inline\n  multiSelection\n  value={["email", "push"]}\n  buttonProps={{ variant: ButtonVariant.PRIMARY, children: "Каналы" }}\n  items={[\n    { label: "Email", value: "email" },\n    { label: "Push", value: "push" },\n    { label: "SMS", value: "sms" },\n  ]}\n/>',
      render: () => (
        <Dropdown
          inline
          multiSelection
          value={['email', 'push']}
          buttonProps={{ variant: ButtonVariant.PRIMARY, children: 'Каналы' }}
          items={channelItems}
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'searchable',
      title: 'Поиск по пунктам',
      description:
        '`searchable` добавляет поле ввода над списком. Фильтрация идёт по `label` и `description`, `searchFormat="word"` ищет каждое слово запроса отдельно, `searchFilter` заменяет логику целиком. Меню откроется по клику на кнопку.',
      code: '<Dropdown\n  inline\n  searchable\n  searchPlaceholder="Найти пункт"\n  buttonProps={{ variant: ButtonVariant.OUTLINE, children: "Разделы" }}\n  items={[\n    { label: "Профиль пользователя", value: "profile", description: "Имя, аватар, контакты" },\n    { label: "Команды", value: "teams", description: "Участники и роли" },\n    { label: "Биллинг", value: "billing", description: "Подписки и счета" },\n  ]}\n/>',
      render: () => (
        <Dropdown
          inline
          searchable
          searchPlaceholder="Найти пункт"
          buttonProps={{ variant: ButtonVariant.OUTLINE, children: 'Разделы' }}
          items={searchableItems}
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'groups',
      title: 'Группы и описание',
      description:
        'В `items` можно передавать группы `{ title, description, items }`. У группы есть заголовок и подпись, `pinned: "top" | "bottom"` прижимает её к краю списка. Меню откроется по клику на кнопку.',
      code: '<Dropdown\n  inline\n  buttonProps={{ variant: ButtonVariant.OUTLINE, children: "Операции" }}\n  items={[\n    { title: "Действия", items: [{ label: "Создать", value: "create" }] },\n    { title: "Опасная зона", description: "Необратимые операции", items: [{ label: "Удалить", value: "delete", tone: "danger" }] },\n  ]}\n/>',
      render: () => (
        <Dropdown
          inline
          buttonProps={{ variant: ButtonVariant.OUTLINE, children: 'Операции' }}
          items={groupedItems}
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'rich-items',
      title: 'Иконки, описания и отключённые пункты',
      description:
        'Пункт принимает `icon`, `description`, `rightSlot` и `disabled`. Здесь меню закрыто — откройте его кнопкой.',
      code: '<Dropdown\n  inline\n  buttonProps={{ variant: ButtonVariant.SECONDARY, children: "Настройки" }}\n  items={[\n    { label: "Настройки", value: "settings", description: "Профиль и внешний вид" },\n    { label: "Уведомления", value: "notifications", description: "Почта и пуш" },\n    { label: "Архив", value: "archive", disabled: true },\n  ]}\n/>',
      render: () => (
        <Dropdown
          inline
          buttonProps={{ variant: ButtonVariant.SECONDARY, children: 'Настройки' }}
          items={richItems}
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'sizes',
      title: 'Размеры',
      description: '`size` задаёт высоту триггера, отступы и типографику меню.',
      columns: 2,
      items: [
        {
          id: 'sm',
          title: 'SM',
          code: '<Dropdown inline size={Size.SM} buttonProps={{ variant: ButtonVariant.OUTLINE, children: "SM" }} items={[{ label: "Первый пункт", value: "1" }, { label: "Второй пункт", value: "2" }]} />',
          render: () => (
            <Dropdown
              inline
              size={Size.SM}
              buttonProps={{ variant: ButtonVariant.OUTLINE, children: 'SM' }}
              items={actionItems}
            />
          ),
        },
        {
          id: 'md',
          title: 'MD',
          code: '<Dropdown inline size={Size.MD} buttonProps={{ variant: ButtonVariant.OUTLINE, children: "MD" }} items={[{ label: "Первый пункт", value: "1" }, { label: "Второй пункт", value: "2" }]} />',
          render: () => (
            <Dropdown
              inline
              size={Size.MD}
              buttonProps={{ variant: ButtonVariant.OUTLINE, children: 'MD' }}
              items={actionItems}
            />
          ),
        },
        {
          id: 'lg',
          title: 'LG',
          code: '<Dropdown inline size={Size.LG} buttonProps={{ variant: ButtonVariant.OUTLINE, children: "LG" }} items={[{ label: "Первый пункт", value: "1" }, { label: "Второй пункт", value: "2" }]} />',
          render: () => (
            <Dropdown
              inline
              size={Size.LG}
              buttonProps={{ variant: ButtonVariant.OUTLINE, children: 'LG' }}
              items={actionItems}
            />
          ),
        },
      ],
    },
    {
      id: 'variants',
      title: 'Оформление панели',
      description: '`default` — базовый, `elevated` — усиленная тень, `outlined` — рамка.',
      columns: 2,
      items: [
        {
          id: 'default',
          title: 'DEFAULT',
          code: '<Dropdown inline variant="default" buttonProps={{ variant: ButtonVariant.OUTLINE, children: "Default" }} items={[{ label: "Просмотр", value: "view" }, { label: "Удалить", value: "delete", tone: "danger" }]} />',
          render: () => (
            <Dropdown
              inline
              variant="default"
              buttonProps={{ variant: ButtonVariant.OUTLINE, children: 'Default' }}
              items={actionItems}
            />
          ),
        },
        {
          id: 'elevated',
          title: 'ELEVATED',
          code: '<Dropdown inline variant="elevated" buttonProps={{ variant: ButtonVariant.SECONDARY, children: "Elevated" }} items={[{ label: "Просмотр", value: "view" }, { label: "Удалить", value: "delete", tone: "danger" }]} />',
          render: () => (
            <Dropdown
              inline
              variant="elevated"
              buttonProps={{ variant: ButtonVariant.SECONDARY, children: 'Elevated' }}
              items={actionItems}
            />
          ),
        },
        {
          id: 'outlined',
          title: 'OUTLINED',
          code: '<Dropdown inline variant="outlined" buttonProps={{ variant: ButtonVariant.GHOST, children: "Outlined" }} items={[{ label: "Просмотр", value: "view" }, { label: "Удалить", value: "delete", tone: "danger" }]} />',
          render: () => (
            <Dropdown
              inline
              variant="outlined"
              buttonProps={{ variant: ButtonVariant.GHOST, children: 'Outlined' }}
              items={actionItems}
            />
          ),
        },
      ],
    },
  ],
  props: {
    mode: 'autogen',
  },
  a11y: {
    roles: ['menu', 'menuitem', 'button', 'checkbox', 'status', 'alert'],
    requiredAttributes: ['aria-label'],
    keyboard: ['Enter', 'Space', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'Escape', 'Tab'],
    notes: [
      'Панель рендерится как `role="menu"`, пункты — `role="menuitem"`; при `multiSelection` в пункте появляется нативный `input[type="checkbox"]`.',
      '`Escape` закрывает меню: обработчик висит на `document`, пока панель открыта.',
      'При `enableKeyboardNavigation` (по умолчанию `true`) внутри меню работают `ArrowUp`/`ArrowDown`/`Home`/`End`/`Tab`, а фокус удерживается в пределах панели.',
      'Клик вне триггера и меню закрывает панель; в режиме `multiSelection` выбор пункта меню не закрывает.',
      'Состояния объявляются голосом: загрузка — `role="status"` + `aria-live="polite"`, ошибка загрузки — `role="alert"` + `aria-live="assertive"` с кнопкой «Повторить».',
      'Встроенная кнопка получает фокус при монтировании, если она в пределах вьюпорта; отключается `disableAutoFocus`.',
      'Кастомный `trigger` оборачивается в `div` с `onClick` — внутри должен быть семантичный контрол (кнопка), иначе клавиатурная активация не работает.',
    ],
  },
  related: [
    { name: 'Select', href: '/components/select' },
    { name: 'Tabs', href: '/components/tabs' },
    { name: 'Sidemenu', href: '/components/sidemenu' },
  ],
});
