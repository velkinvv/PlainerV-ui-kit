import { AvatarGroup } from './AvatarGroup';
import { AvatarGroupVariant, AvatarStatus } from '../../../types/ui';
import { Size } from '../../../types/sizes';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

const TEAM = [
  { id: 'anna', userName: 'Анна Смирнова', status: AvatarStatus.ONLINE },
  { id: 'boris', userName: 'Борис Петров', status: AvatarStatus.ONLINE },
  { id: 'vera', userName: 'Вера Козлова', status: AvatarStatus.OFFLINE },
  { id: 'gleb', userName: 'Глеб Морозов', status: AvatarStatus.WARNING },
  { id: 'dina', userName: 'Дина Волкова', status: AvatarStatus.DANGER },
  { id: 'egor', userName: 'Егор Соколов', status: AvatarStatus.ONLINE },
  { id: 'zhanna', userName: 'Жанна Лебедева', status: AvatarStatus.OFFLINE },
  { id: 'ivan', userName: 'Иван Кузнецов', status: AvatarStatus.ONLINE },
];

export default defineComponentDocs({
  meta: {
    name: 'AvatarGroup',
    group: 'Data Display',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Группа аватаров в одном из трёх вариантов раскладки: `stack` (наложение с перекрытием), `row` (в ряд с отступом) и `grid` (сетка 3×2). Аватары сверх `maxVisible` сворачиваются в счётчик «+N», по которому можно повесить обработчик. Все свойства `Avatar` задаются прямо в элементах массива `avatars`, а размер и подсказки группа задаёт общими пропами.',
  },
  examples: [
    {
      id: 'stack',
      title: 'Наложение (по умолчанию)',
      description:
        'Вариант `stack` перекрывает аватары: каждый следующий сдвинут на отрицательный отступ и лежит выше предыдущего. Видны первые `maxVisible` (по умолчанию 3), остальные сворачиваются в счётчик «+4».',
      code: '<AvatarGroup\n  maxVisible={3}\n  avatars={[\n    { userName: "Анна Смирнова", status: "online" },\n    { userName: "Борис Петров", status: "online" },\n    { userName: "Вера Козлова", status: "offline" },\n    { userName: "Глеб Морозов", status: "warning" },\n    { userName: "Дина Волкова", status: "danger" },\n    { userName: "Егор Соколов", status: "online" },\n    { userName: "Жанна Лебедева", status: "offline" },\n  ]}\n/>',
      render: () => <AvatarGroup avatars={TEAM} maxVisible={3} />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'row',
      title: 'В ряд',
      description:
        'Вариант `row` выстраивает аватары без перекрытия, отступ между ними задаёт `spacing` (по умолчанию 8 px). В отличие от `stack`, здесь нет наложения, поэтому видно бейджи и статусы всех аватаров.',
      code: '<AvatarGroup\n  variant="row"\n  spacing={12}\n  maxVisible={5}\n  avatars={[\n    { userName: "Анна Смирнова", status: "online" },\n    { userName: "Борис Петров", status: "online" },\n    { userName: "Вера Козлова", status: "offline" },\n    { userName: "Глеб Морозов", status: "warning" },\n    { userName: "Дина Волкова", status: "danger" },\n    { userName: "Егор Соколов", status: "online" },\n    { userName: "Жанна Лебедева", status: "offline" },\n  ]}\n/>',
      render: () => (
        <AvatarGroup avatars={TEAM} variant={AvatarGroupVariant.ROW} spacing={12} maxVisible={5} />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'grid',
      title: 'Сетка 3×2',
      description:
        'Вариант `grid` раскладывает аватары по сетке 3 × 2 и игнорирует `maxVisible`: всегда видны 6 аватаров, остальные уходят в счётчик, который занимает следующую ячейку.',
      code: '<AvatarGroup\n  variant="grid"\n  avatars={[\n    { userName: "Анна Смирнова" },\n    { userName: "Борис Петров" },\n    { userName: "Вера Козлова" },\n    { userName: "Глеб Морозов" },\n    { userName: "Дина Волкова" },\n    { userName: "Егор Соколов" },\n    { userName: "Жанна Лебедева" },\n    { userName: "Иван Кузнецов" },\n  ]}\n/>',
      render: () => <AvatarGroup avatars={TEAM} variant={AvatarGroupVariant.GRID} />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'visible-limit',
      title: 'Порог счётчика',
      description:
        'Счётчик появляется только когда аватаров больше, чем `maxVisible`. Слева `maxVisible={1}` на трёх аватарах даёт «+2», справа все три помещаются и счётчика нет.',
      code: '<div style={{ display: "flex", gap: 24, alignItems: "center" }}>\n  <AvatarGroup\n    maxVisible={1}\n    avatars={[\n      { userName: "Анна Смирнова" },\n      { userName: "Борис Петров" },\n      { userName: "Вера Козлова" },\n    ]}\n  />\n  <AvatarGroup\n    maxVisible={3}\n    avatars={[\n      { userName: "Анна Смирнова" },\n      { userName: "Борис Петров" },\n      { userName: "Вера Козлова" },\n    ]}\n  />\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          <AvatarGroup avatars={TEAM} maxVisible={1} />
          <AvatarGroup avatars={TEAM} maxVisible={3} />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'sizes',
      title: 'Размеры',
      description:
        '`size` задаёт диаметр всех аватаров группы и масштаб счётчика. Каждый аватар может переопределить размер своим `size` — тогда в одной группе окажутся разные диаметры.',
      code: '<div style={{ display: "flex", gap: 24, alignItems: "center" }}>\n  <AvatarGroup size="SM" maxVisible={3} avatars={[\n    { userName: "Анна Смирнова" },\n    { userName: "Борис Петров" },\n    { userName: "Вера Козлова" },\n    { userName: "Глеб Морозов" },\n  ]} />\n  <AvatarGroup size="MD" maxVisible={3} avatars={[\n    { userName: "Анна Смирнова" },\n    { userName: "Борис Петров" },\n    { userName: "Вера Козлова" },\n    { userName: "Глеб Морозов" },\n  ]} />\n  <AvatarGroup size="LG" maxVisible={3} avatars={[\n    { userName: "Анна Смирнова" },\n    { userName: "Борис Петров" },\n    { userName: "Вера Козлова" },\n    { userName: "Глеб Морозов" },\n  ]} />\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          <AvatarGroup avatars={TEAM} size={Size.SM} maxVisible={3} />
          <AvatarGroup avatars={TEAM} size={Size.MD} maxVisible={3} />
          <AvatarGroup avatars={TEAM} size={Size.LG} maxVisible={3} />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'messages',
      title: 'Непрочитанные сообщения',
      description:
        'Бейдж задаётся полем `messageCount` у аватара, цвет бейджа берётся из его `status`. Помните про форматирование: 0–9 показываются как есть, всё больше 9 — как «9+», поэтому 12 и 99 на бейдже неразличимы (подробности на странице `Avatar`).',
      code: '<AvatarGroup\n  variant="row"\n  spacing={16}\n  maxVisible={4}\n  avatars={[\n    { userName: "Анна Смирнова", status: "online", messageCount: 3 },\n    { userName: "Борис Петров", status: "danger", messageCount: 12 },\n    { userName: "Вера Козлова", status: "warning", messageCount: 99 },\n    { userName: "Глеб Морозов", status: "offline", messageCount: 1 },\n  ]}\n/>',
      render: () => (
        <AvatarGroup
          avatars={[
            { userName: 'Анна Смирнова', status: AvatarStatus.ONLINE, messageCount: 3 },
            { userName: 'Борис Петров', status: AvatarStatus.DANGER, messageCount: 12 },
            { userName: 'Вера Козлова', status: AvatarStatus.WARNING, messageCount: 99 },
            { userName: 'Глеб Морозов', status: AvatarStatus.OFFLINE, messageCount: 1 },
          ]}
          variant={AvatarGroupVariant.ROW}
          spacing={16}
          maxVisible={4}
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'counter-click',
      title: 'Кликабельный счётчик',
      description:
        'С `onCounterClick` счётчик становится кнопкой: получает `role="button"`, попадает в порядок табуляции, активируется мышью, `Enter` и `Space`, а скринридер объявляет его как «Показать ещё N пользователей». Обработчик получает массив аватаров, которые не поместились.',
      code: '<AvatarGroup\n  maxVisible={2}\n  avatars={[\n    { userName: "Анна Смирнова" },\n    { userName: "Борис Петров" },\n    { userName: "Вера Козлова" },\n    { userName: "Глеб Морозов" },\n  ]}\n  onCounterClick={(remaining) => console.log("Скрытые участники:", remaining)}\n/>',
      render: () => (
        <AvatarGroup
          avatars={TEAM}
          maxVisible={2}
          // eslint-disable-next-line no-console -- демонстрация полезной нагрузки обработчика
          onCounterClick={(remaining) => console.log('Скрытые участники:', remaining)}
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'per-avatar',
      title: 'Настройки отдельного аватара',
      description:
        'Пропсы группы действуют как значения по умолчанию: аватар может задать свой `size` или `showTooltip` и переопределить общее значение. Здесь средний аватар крупнее остальных и без подсказки.',
      code: '<AvatarGroup\n  size="SM"\n  maxVisible={3}\n  avatars={[\n    { userName: "Анна Смирнова" },\n    { userName: "Борис Петров", size: "LG", showTooltip: false },\n    { userName: "Вера Козлова" },\n  ]}\n/>',
      render: () => (
        <AvatarGroup
          avatars={[
            { userName: 'Анна Смирнова' },
            { userName: 'Борис Петров', size: Size.LG, showTooltip: false },
            { userName: 'Вера Козлова' },
          ]}
          size={Size.SM}
          maxVisible={3}
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'variants',
      title: 'Раскладка',
      items: [
        {
          id: 'stack',
          title: 'stack',
          code: '<AvatarGroup maxVisible={3} avatars={[{ userName: "Анна Смирнова" }, { userName: "Борис Петров" }, { userName: "Вера Козлова" }, { userName: "Глеб Морозов" }]} />',
          render: () => <AvatarGroup avatars={TEAM} maxVisible={3} />,
        },
        {
          id: 'row',
          title: 'row',
          code: '<AvatarGroup variant="row" spacing={12} maxVisible={3} avatars={[{ userName: "Анна Смирнова" }, { userName: "Борис Петров" }, { userName: "Вера Козлова" }, { userName: "Глеб Морозов" }]} />',
          render: () => (
            <AvatarGroup
              avatars={TEAM}
              variant={AvatarGroupVariant.ROW}
              spacing={12}
              maxVisible={3}
            />
          ),
        },
        {
          id: 'grid',
          title: 'grid',
          code: '<AvatarGroup variant="grid" avatars={[{ userName: "Анна Смирнова" }, { userName: "Борис Петров" }, { userName: "Вера Козлова" }, { userName: "Глеб Морозов" }]} />',
          render: () => <AvatarGroup avatars={TEAM} variant={AvatarGroupVariant.GRID} />,
        },
      ],
    },
    {
      id: 'sizes',
      title: 'Размер',
      items: [
        {
          id: 'sm',
          title: 'SM',
          code: '<AvatarGroup size="SM" maxVisible={3} avatars={[{ userName: "Анна Смирнова" }, { userName: "Борис Петров" }, { userName: "Вера Козлова" }, { userName: "Глеб Морозов" }]} />',
          render: () => <AvatarGroup avatars={TEAM} size={Size.SM} maxVisible={3} />,
        },
        {
          id: 'md',
          title: 'MD (по умолчанию)',
          code: '<AvatarGroup size="MD" maxVisible={3} avatars={[{ userName: "Анна Смирнова" }, { userName: "Борис Петров" }, { userName: "Вера Козлова" }, { userName: "Глеб Морозов" }]} />',
          render: () => <AvatarGroup avatars={TEAM} size={Size.MD} maxVisible={3} />,
        },
        {
          id: 'lg',
          title: 'LG',
          code: '<AvatarGroup size="LG" maxVisible={3} avatars={[{ userName: "Анна Смирнова" }, { userName: "Борис Петров" }, { userName: "Вера Козлова" }, { userName: "Глеб Морозов" }]} />',
          render: () => <AvatarGroup avatars={TEAM} size={Size.LG} maxVisible={3} />,
        },
      ],
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    notes: [
      'Корень группы — `div` без ARIA-роли: список участников не объявляется ни как `group`, ни как `list`. Если перечень важен, дублируйте его текстом или используйте собственный `ul`/`li` с аватарами внутри.',
      'Счётчик «+N» с `onCounterClick` получает `role="button"`, `tabIndex={0}` и `aria-label` вида «Показать ещё 4 пользователя»; активация — клик, `Enter` и `Space`. Без `onCounterClick` счётчик остаётся обычным текстом «+N» без роли, и скринридер не сообщает, что за ним скрыты участники.',
      '`spacing` действует только на вариант `row`: в `stack` аватары перекрываются фиксированным отрицательным отступом темы, а в `grid` используется шаг сетки.',
      'Вариант `grid` не учитывает `maxVisible`: видимы всегда 6 аватаров, остальные сворачиваются в счётчик.',
      'Аватары с `onClick` или при заданном `onAvatarSelect` получают курсор-указатель, но остаются `div` без `role` и `tabIndex` — выбрать участника с клавиатуры нельзя. Для доступного выбора оберните группу в список кнопок или добавьте рядом текстовое представление.',
      '`onAvatarSelect` вызывается только если у аватара есть `id`; без `id` обработчик молча не сработает.',
      '`showTooltip` по умолчанию включён, поэтому имя участника доступно только по наведению (и через `aria-describedby` для подсказки). На тач-устройствах hover недоступен — значимые имена дублируйте текстом.',
      'Статус участника (`status`) передаётся только цветом рамки/бейджа и голосом не объявляется; состояние нужно дублировать текстом, если оно несёт смысл.',
    ],
  },
  related: [
    { name: 'Avatar', href: '/components/avatar' },
    { name: 'Badge', href: '/components/badge' },
    { name: 'Tooltip', href: '/components/tooltip' },
  ],
});
