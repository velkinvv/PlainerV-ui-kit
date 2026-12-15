import { Avatar } from './Avatar';
import { AvatarState, AvatarStatus } from '../../../types/ui';
import { Size } from '../../../types/sizes';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

const PHOTO =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='96' height='96'><rect width='96' height='96' fill='%2379c4e8'/><circle cx='48' cy='34' r='15' fill='%23ffffff'/><ellipse cx='48' cy='86' rx='28' ry='24' fill='%23ffffff'/></svg>";

export default defineComponentDocs({
  meta: {
    name: 'Avatar',
    group: 'Data Display',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Аватар пользователя: изображение, инициалы или произвольный `fallback`, бейдж с количеством сообщений, иконка состояния (`pin`, `sub`, `contact`, `like`, `close`) и подсказка с именем. Цвет фона для инициалов детерминированно вычисляется из `userName`, поэтому один и тот же пользователь всегда получает один и тот же оттенок.',
  },
  examples: [
    {
      id: 'initials',
      title: 'Инициалы из имени',
      description:
        'Без `src` аватар показывает инициалы: две первые буквы одного слова или первые буквы двух первых слов. Цвет фона и его прозрачность зависят от `userName` и настройки темы `avatars.settings.backgroundAlpha`.',
      code: '<Avatar userName="Иван Петров" status="online" messageCount={3} />',
      render: () => <Avatar userName="Иван Петров" status={AvatarStatus.ONLINE} messageCount={3} />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'sizes',
      title: 'Размеры',
      description:
        'Пять размеров от `XS` до `XL`. Размер задаёт диаметр, кегль инициалов и размер бейджа — на `LG` и `XL` бейдж переходит на ступень больше.',
      code: '<div style={{ display: "flex", gap: 12, alignItems: "center" }}>\n  <Avatar size="XS" userName="Анна" />\n  <Avatar size="SM" userName="Борис" />\n  <Avatar size="MD" userName="Вера" />\n  <Avatar size="LG" userName="Глеб" />\n  <Avatar size="XL" userName="Дина" />\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Avatar size={Size.XS} userName="Анна" />
          <Avatar size={Size.SM} userName="Борис" />
          <Avatar size={Size.MD} userName="Вера" />
          <Avatar size={Size.LG} userName="Глеб" />
          <Avatar size={Size.XL} userName="Дина" />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'states',
      title: 'Состояния с иконкой',
      description:
        '`state` подменяет угол аватара иконкой: `pin`, `sub`, `contact`, `like` и `unpin` показывают смысловую иконку, `close` — кнопку закрытия. Обработчик задаётся `onIconClick`, размер иконки берётся из размера аватара.',
      code: '<div style={{ display: "flex", gap: 12, alignItems: "center" }}>\n  <Avatar userName="Анна" state="pin" status="online" />\n  <Avatar userName="Борис" state="sub" status="danger" />\n  <Avatar userName="Вера" state="contact" status="offline" />\n  <Avatar userName="Глеб" state="like" status="online" />\n  <Avatar userName="Дина" state="unpin" status="warning" />\n  <Avatar userName="Егор" state="close" status="danger" messageCount={2} />\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Avatar userName="Анна" state={AvatarState.PIN} status={AvatarStatus.ONLINE} />
          <Avatar userName="Борис" state={AvatarState.SUB} status={AvatarStatus.DANGER} />
          <Avatar userName="Вера" state={AvatarState.CONTACT} status={AvatarStatus.OFFLINE} />
          <Avatar userName="Глеб" state={AvatarState.LIKE} status={AvatarStatus.ONLINE} />
          <Avatar userName="Дина" state={AvatarState.UNPIN} status={AvatarStatus.WARNING} />
          <Avatar
            userName="Егор"
            state={AvatarState.CLOSE}
            status={AvatarStatus.DANGER}
            messageCount={2}
          />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'fallback',
      title: 'Запасной контент',
      description:
        'Порядок выбора: `fallback` → инициалы из `userName` → первая буква `alt` → «U». В `fallback` можно передать любой узел, например иконку или эмодзи.',
      code: '<div style={{ display: "flex", gap: 12, alignItems: "center" }}>\n  <Avatar alt="Мария" />\n  <Avatar fallback="Я" />\n  <Avatar fallback={<span style={{ fontSize: 20 }}>👤</span>} />\n  <Avatar />\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Avatar alt="Мария" />
          <Avatar fallback="Я" />
          <Avatar fallback={<span style={{ fontSize: 20 }}>👤</span>} />
          <Avatar />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'photo',
      title: 'Изображение',
      description:
        'С `src` аватар показывает картинку, а `alt` берётся из `alt` или `userName`. Если изображение не загрузилось, `onError` переключает аватар на инициалы — отдельный обработчик не нужен.',
      code: "<Avatar src=\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='96' height='96'><rect width='96' height='96' fill='%2379c4e8'/><circle cx='48' cy='34' r='15' fill='%23ffffff'/><ellipse cx='48' cy='86' rx='28' ry='24' fill='%23ffffff'/></svg>\" userName=\"Иван Петров\" size=\"LG\" status=\"online\" />",
      render: () => (
        <Avatar src={PHOTO} userName="Иван Петров" size={Size.LG} status={AvatarStatus.ONLINE} />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'message-badge',
      title: 'Бейдж с количеством сообщений',
      description:
        '`messageCount` рисует бейдж в правом верхнем углу, цвет берётся из `status`. Бейдж форматирует число: 0–9 показываются как есть, всё больше 9 — как «9+» (так работает `formatBadgeDisplayContent` в `Badge`), поэтому точное количество на бейдже не читается. Бейдж вынесен за пределы контейнера с `overflow: hidden`, поэтому не обрезается.',
      code: '<div style={{ display: "flex", gap: 16, alignItems: "center" }}>\n  <Avatar userName="Анна" status="online" messageCount={1} />\n  <Avatar userName="Борис" status="danger" messageCount={5} />\n  <Avatar userName="Вера" status="warning" messageCount={9} />\n  <Avatar userName="Глеб" status="offline" messageCount={12} />\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <Avatar userName="Анна" status={AvatarStatus.ONLINE} messageCount={1} />
          <Avatar userName="Борис" status={AvatarStatus.DANGER} messageCount={5} />
          <Avatar userName="Вера" status={AvatarStatus.WARNING} messageCount={9} />
          <Avatar userName="Глеб" status={AvatarStatus.OFFLINE} messageCount={12} />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'tooltip',
      title: 'Подсказка с именем',
      description:
        '`showTooltip` оборачивает аватар в `Tooltip`. Текст выбирается по цепочке `tooltipText` → `userName` → `alt` → «Пользователь», поэтому имя подставляется автоматически.',
      code: '<div style={{ display: "flex", gap: 16, alignItems: "center" }}>\n  <Avatar userName="Иван Петров" showTooltip status="online" messageCount={3} />\n  <Avatar userName="Иван Петров" tooltipText="Администратор системы" showTooltip status="danger" />\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <Avatar
            userName="Иван Петров"
            showTooltip
            status={AvatarStatus.ONLINE}
            messageCount={3}
          />
          <Avatar
            userName="Иван Петров"
            tooltipText="Администратор системы"
            showTooltip
            status={AvatarStatus.DANGER}
          />
        </div>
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
      items: [
        {
          id: 'xs',
          title: 'XS',
          code: '<Avatar size="XS" userName="Анна" />',
          render: () => <Avatar size={Size.XS} userName="Анна" />,
        },
        {
          id: 'sm',
          title: 'SM',
          code: '<Avatar size="SM" userName="Борис" />',
          render: () => <Avatar size={Size.SM} userName="Борис" />,
        },
        {
          id: 'md',
          title: 'MD (по умолчанию)',
          code: '<Avatar size="MD" userName="Вера" />',
          render: () => <Avatar size={Size.MD} userName="Вера" />,
        },
        {
          id: 'lg',
          title: 'LG',
          code: '<Avatar size="LG" userName="Глеб" />',
          render: () => <Avatar size={Size.LG} userName="Глеб" />,
        },
        {
          id: 'xl',
          title: 'XL',
          code: '<Avatar size="XL" userName="Дина" />',
          render: () => <Avatar size={Size.XL} userName="Дина" />,
        },
      ],
    },
    {
      id: 'statuses',
      title: 'Статусы',
      items: [
        {
          id: 'online',
          title: 'ONLINE',
          code: '<Avatar userName="Анна" status="online" messageCount={1} />',
          render: () => <Avatar userName="Анна" status={AvatarStatus.ONLINE} messageCount={1} />,
        },
        {
          id: 'offline',
          title: 'OFFLINE',
          code: '<Avatar userName="Борис" status="offline" messageCount={4} />',
          render: () => <Avatar userName="Борис" status={AvatarStatus.OFFLINE} messageCount={4} />,
        },
        {
          id: 'danger',
          title: 'DANGER',
          code: '<Avatar userName="Вера" status="danger" messageCount={7} />',
          render: () => <Avatar userName="Вера" status={AvatarStatus.DANGER} messageCount={7} />,
        },
        {
          id: 'warning',
          title: 'WARNING',
          code: '<Avatar userName="Глеб" status="warning" messageCount={12} />',
          render: () => <Avatar userName="Глеб" status={AvatarStatus.WARNING} messageCount={12} />,
        },
      ],
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    notes: [
      'Корень аватара — `div` без ARIA-роли: для скринридера это набор текста и картинки, а не «аватар пользователя». Если аватар передаёт смысл (профиль собеседника), подпишите его текстом рядом или через `aria-label` на обёртке.',
      'У изображения `alt` вычисляется по цепочке `alt` → `userName` → `Пользователь`, поэтому `alt` всегда непустой. При ошибке загрузки картинка заменяется инициалами — `alt` при этом пропадает из разметки.',
      '`fallback` и инициалы читаются как обычный текст: «ИП» будет озвучено как буквы, а не как имя.',
      'Бейдж с `messageCount` показывает только грубую величину: 0–9 как есть, больше 9 — «9+», без пояснения, что это непрочитанные сообщения. Для точного числа выведите его текстом рядом.',
      '`onClick` не делает аватар доступным с клавиатуры: нет `role`, `tabIndex` и обработки `Enter`/`Space`. Для кликабельного аватара оберните его в `button` или `a`.',
      '`state="close"` рендерит настоящий `button`, но без `aria-label` — кнопка останется безымянной. Иконки остальных состояний (`pin`, `sub`, `contact`, `like`, `unpin`) — это `div` с `onClick`, недоступный с клавиатуры; если действие важно, вынесите его в отдельную кнопку.',
      '`showTooltip` оборачивает аватар в `Tooltip` и связывает подсказку через `aria-describedby`, но на тач-устройствах hover недоступен — текст подсказки должен дублироваться в интерфейсе, если он значим.',
      'Декларативного статуса доступности у аватара нет: цвет бейджа `status` передаётся только цветом и не озвучивается, поэтому состояние пользователя нужно дублировать текстом.',
    ],
  },
  related: [
    { name: 'AvatarGroup', href: '/components/avatargroup' },
    { name: 'Badge', href: '/components/badge' },
    { name: 'Tooltip', href: '/components/tooltip' },
  ],
});
