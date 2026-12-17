import { Tag } from './Tag';
import { Icon } from '../Icon/Icon';
import { IconSize, Size } from '../../../types/sizes';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Tag',
    group: 'Data Display',
    platform: 'web',
    since: '0.1.3',
    status: 'stable',
    description:
      'Компактная «пилюля» с текстом и иконками: палитра темы, заливка `filled` или обводка `outline`, режим `statusDisplay="marker"` с цветным кружком статуса, кастомные цвета поверхности, обрезка длинного текста и плейсхолдер загрузки. Через `onClick` тег становится кликабельным, а `as="button"` переводит его в нативную кнопку.',
  },
  examples: [
    {
      id: 'base',
      title: 'Базовый тег',
      description:
        'Без `onClick` и группы тег неинтерактивен и рендерится как `span`: только текст и нейтральная палитра.',
      code: '<Tag>Черновик</Tag>',
      render: () => <Tag>Черновик</Tag>,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'inline',
    },
    {
      id: 'appearance',
      title: 'Заливка и обводка',
      description:
        '`appearance` выбирает мягкую заливку `filled` или прозрачный фон с контрастной обводкой `outline`. Палитра задаётся отдельно через `colorVariant`.',
      code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Tag appearance="filled">filled</Tag>\n  <Tag appearance="outline">outline</Tag>\n  <Tag colorVariant="primary" appearance="filled">primary</Tag>\n  <Tag colorVariant="primary" appearance="outline">primary outline</Tag>\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Tag appearance="filled">filled</Tag>
          <Tag appearance="outline">outline</Tag>
          <Tag colorVariant="primary" appearance="filled">
            primary
          </Tag>
          <Tag colorVariant="primary" appearance="outline">
            primary outline
          </Tag>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'palette',
      title: 'Палитра темы',
      description:
        'Семантические цвета (`neutral`, `primary`, `danger`, `success`, `warning`, `info`) и расширенные акценты (`secondary`, `purple`, `teal`, `cyan`, `pink`). Цвета берутся из темы, поэтому автоматически меняются вместе с ней.',
      code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Tag colorVariant="neutral">neutral</Tag>\n  <Tag colorVariant="primary">primary</Tag>\n  <Tag colorVariant="danger">danger</Tag>\n  <Tag colorVariant="success">success</Tag>\n  <Tag colorVariant="warning">warning</Tag>\n  <Tag colorVariant="info">info</Tag>\n  <Tag colorVariant="secondary">secondary</Tag>\n  <Tag colorVariant="purple">purple</Tag>\n  <Tag colorVariant="teal">teal</Tag>\n  <Tag colorVariant="cyan">cyan</Tag>\n  <Tag colorVariant="pink">pink</Tag>\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Tag colorVariant="neutral">neutral</Tag>
          <Tag colorVariant="primary">primary</Tag>
          <Tag colorVariant="danger">danger</Tag>
          <Tag colorVariant="success">success</Tag>
          <Tag colorVariant="warning">warning</Tag>
          <Tag colorVariant="info">info</Tag>
          <Tag colorVariant="secondary">secondary</Tag>
          <Tag colorVariant="purple">purple</Tag>
          <Tag colorVariant="teal">teal</Tag>
          <Tag colorVariant="cyan">cyan</Tag>
          <Tag colorVariant="pink">pink</Tag>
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
        '`size` меняет высоту, отступы и размер шрифта: от `XS` до `XL`, по умолчанию `SM`. Значение `XL` совпадает по метрикам с `LG`.',
      code: '<div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>\n  <Tag size="XS">XS</Tag>\n  <Tag size="SM">SM</Tag>\n  <Tag size="MD">MD</Tag>\n  <Tag size="LG">LG</Tag>\n  <Tag size="XL">XL</Tag>\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <Tag size={Size.XS}>XS</Tag>
          <Tag size={Size.SM}>SM</Tag>
          <Tag size={Size.MD}>MD</Tag>
          <Tag size={Size.LG}>LG</Tag>
          <Tag size={Size.XL}>XL</Tag>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'marker',
      title: 'Метка статуса',
      description:
        '`statusDisplay="marker"` оставляет фон нейтральным и выводит цветной кружок слева. Кружок декоративный (`aria-hidden`) — смысл статуса должен нести текст тега.',
      code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Tag statusDisplay="marker" colorVariant="success">Активен</Tag>\n  <Tag statusDisplay="marker" colorVariant="warning">На проверке</Tag>\n  <Tag statusDisplay="marker" colorVariant="danger">Ошибка</Tag>\n  <Tag statusDisplay="marker" colorVariant="neutral" appearance="outline">Черновик</Tag>\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Tag statusDisplay="marker" colorVariant="success">
            Активен
          </Tag>
          <Tag statusDisplay="marker" colorVariant="warning">
            На проверке
          </Tag>
          <Tag statusDisplay="marker" colorVariant="danger">
            Ошибка
          </Tag>
          <Tag statusDisplay="marker" colorVariant="neutral" appearance="outline">
            Черновик
          </Tag>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'custom-colors',
      title: 'Кастомные цвета',
      description:
        '`customColors.background` включает полностью свою поверхность: фон, рамку, цвет текста и фон при наведении. Если задан только `marker`, палитра остаётся из темы, а переопределяется лишь цвет кружка в режиме `statusDisplay="marker"`.',
      code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Tag\n    customColors={{\n      background: "#eef2ff",\n      border: "#6366f1",\n      backgroundHover: "#e0e7ff",\n      color: "#312e81",\n    }}\n  >\n    Своя палитра\n  </Tag>\n  <Tag\n    statusDisplay="marker"\n    colorVariant="neutral"\n    customColors={{ marker: "#f97316" }}\n  >\n    Оранжевая метка\n  </Tag>\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Tag
            customColors={{
              background: '#eef2ff',
              border: '#6366f1',
              backgroundHover: '#e0e7ff',
              color: '#312e81',
            }}
          >
            Своя палитра
          </Tag>
          <Tag statusDisplay="marker" colorVariant="neutral" customColors={{ marker: '#f97316' }}>
            Оранжевая метка
          </Tag>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'icons',
      title: 'Иконки',
      description:
        '`leftIcon` и `rightIcon` вставляют иконку до и после текста. Слоты помечены `aria-hidden`, поэтому смысл должен оставаться в тексте тега.',
      code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Tag leftIcon={<Icon name="IconExCopy" size="xs" />}>Копировать</Tag>\n  <Tag rightIcon={<Icon name="IconExCopy" size="xs" />} colorVariant="success">\n    Готово\n  </Tag>\n  <Tag\n    leftIcon={<Icon name="IconExCopy" size="xs" />}\n    rightIcon={<Icon name="IconExCopy" size="xs" />}\n    appearance="outline"\n  >\n    С двух сторон\n  </Tag>\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Tag leftIcon={<Icon name="IconExCopy" size={IconSize.XS} />}>Копировать</Tag>
          <Tag rightIcon={<Icon name="IconExCopy" size={IconSize.XS} />} colorVariant="success">
            Готово
          </Tag>
          <Tag
            leftIcon={<Icon name="IconExCopy" size={IconSize.XS} />}
            rightIcon={<Icon name="IconExCopy" size={IconSize.XS} />}
            appearance="outline"
          >
            С двух сторон
          </Tag>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'truncation',
      title: 'Обрезка и подсказка',
      description:
        '`maxWidth` или `width` включают ellipsis. С `tooltipWhenTruncated` при фактической обрезке появляется `Tooltip`, а без него полный текст остаётся в атрибуте `title`.',
      code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Tag maxWidth={140} tooltipWhenTruncated>\n    Длинный текст тега с подсказкой\n  </Tag>\n  <Tag maxWidth={140}>Длинный текст тега с title</Tag>\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Tag maxWidth={140} tooltipWhenTruncated>
            Длинный текст тега с подсказкой
          </Tag>
          <Tag maxWidth={140}>Длинный текст тега с title</Tag>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'interactive',
      title: 'Кликабельный тег',
      description:
        '`onClick` добавляет `role="button"`, `tabIndex=0` и активацию по Enter/Space. `as="button"` рендерит нативную кнопку с `type="button"` — этот вариант предпочтительнее, когда тег действительно действие.',
      code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Tag onClick={() => {}}>Снять фильтр</Tag>\n  <Tag as="button" colorVariant="primary" onClick={() => {}}>\n    Кнопка-тег\n  </Tag>\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Tag onClick={() => undefined}>Снять фильтр</Tag>
          <Tag as="button" colorVariant="primary" onClick={() => undefined}>
            Кнопка-тег
          </Tag>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'disabled',
      title: 'Неактивное состояние',
      description:
        '`disabled` приглушает заливку, меняет курсор на `not-allowed`, снимает hover и уводит тег из tab-порядка. Клик по нему не вызывает обработчик.',
      code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Tag disabled>Недоступно</Tag>\n  <Tag disabled onClick={() => {}}>Было кликабельным</Tag>\n  <Tag disabled appearance="outline" colorVariant="danger">Ошибка</Tag>\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Tag disabled>Недоступно</Tag>
          <Tag disabled onClick={() => undefined}>
            Было кликабельным
          </Tag>
          <Tag disabled appearance="outline" colorVariant="danger">
            Ошибка
          </Tag>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'skeleton',
      title: 'Скелетон',
      description:
        '`skeleton` заменяет содержимое шиммером и выставляет `aria-busy="true"`. Ширина по умолчанию зависит от `size`, явная задаётся через `skeletonWidth`.',
      code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Tag skeleton />\n  <Tag skeleton size="MD" />\n  <Tag skeleton size="LG" skeletonWidth={160} />\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Tag skeleton />
          <Tag skeleton size={Size.MD} />
          <Tag skeleton size={Size.LG} skeletonWidth={160} />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'appearance',
      title: 'Внешний вид',
      items: [
        {
          id: 'filled',
          title: 'filled',
          code: '<Tag appearance="filled">filled</Tag>',
          render: () => <Tag appearance="filled">filled</Tag>,
        },
        {
          id: 'outline',
          title: 'outline',
          code: '<Tag appearance="outline">outline</Tag>',
          render: () => <Tag appearance="outline">outline</Tag>,
        },
      ],
    },
    {
      id: 'sizes',
      title: 'Размер',
      items: [
        {
          id: 'xs',
          title: 'XS',
          code: '<Tag size="XS">XS</Tag>',
          render: () => <Tag size={Size.XS}>XS</Tag>,
        },
        {
          id: 'sm',
          title: 'SM (по умолчанию)',
          code: '<Tag size="SM">SM</Tag>',
          render: () => <Tag size={Size.SM}>SM</Tag>,
        },
        {
          id: 'md',
          title: 'MD',
          code: '<Tag size="MD">MD</Tag>',
          render: () => <Tag size={Size.MD}>MD</Tag>,
        },
        {
          id: 'lg',
          title: 'LG',
          code: '<Tag size="LG">LG</Tag>',
          render: () => <Tag size={Size.LG}>LG</Tag>,
        },
        {
          id: 'xl',
          title: 'XL',
          code: '<Tag size="XL">XL</Tag>',
          render: () => <Tag size={Size.XL}>XL</Tag>,
        },
      ],
    },
    {
      id: 'palette',
      title: 'Палитра',
      items: [
        {
          id: 'neutral',
          title: 'neutral',
          code: '<Tag colorVariant="neutral">neutral</Tag>',
          render: () => <Tag colorVariant="neutral">neutral</Tag>,
        },
        {
          id: 'primary',
          title: 'primary',
          code: '<Tag colorVariant="primary">primary</Tag>',
          render: () => <Tag colorVariant="primary">primary</Tag>,
        },
        {
          id: 'danger',
          title: 'danger',
          code: '<Tag colorVariant="danger">danger</Tag>',
          render: () => <Tag colorVariant="danger">danger</Tag>,
        },
        {
          id: 'success',
          title: 'success',
          code: '<Tag colorVariant="success">success</Tag>',
          render: () => <Tag colorVariant="success">success</Tag>,
        },
        {
          id: 'warning',
          title: 'warning',
          code: '<Tag colorVariant="warning">warning</Tag>',
          render: () => <Tag colorVariant="warning">warning</Tag>,
        },
        {
          id: 'info',
          title: 'info',
          code: '<Tag colorVariant="info">info</Tag>',
          render: () => <Tag colorVariant="info">info</Tag>,
        },
      ],
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    notes: [
      'Кликабельный тег на `span` получает `role="button"`, `tabIndex=0` и обработку `Enter` / `Space`. Если тег — настоящее действие, предпочтителен `as="button"`: тогда работает нативная семантика и `type="button"`.',
      'При `disabled` тег получает `aria-disabled="true"` (для `span` / `div`) или нативный `disabled` (для `button`), а `tabIndex` уходит в `-1` — с клавиатуры он недоступен.',
      'Кружок режима `statusDisplay="marker"` помечен `aria-hidden`: он только дублирует цветом смысл, который должен быть в тексте тега.',
      'Слоты `leftIcon` и `rightIcon` обёрнуты в `aria-hidden` — иконки не попадают в имя тега, поэтому не оставляйте иконку единственным носителем смысла.',
      'Скелетон выставляет `aria-busy="true"`, но не добавляет роль и подпись: состояние загрузки нужно дублировать текстом рядом, иначе скринридер его не объявит.',
      'При `maxWidth` / `width` текст обрезается через ellipsis без потери доступности: с `tooltipWhenTruncated` полный текст показывает `Tooltip` только при фактической обрезке, без него — атрибут `title`.',
      'С `tooltipWhenTruncated` вокруг тега появляется обёртка `Tooltip`, у которой есть собственный `tabIndex`: у кликабельного тега внутри возникает вторая точка табуляции. Для тегов-действий подсказку лучше не включать.',
      'Палитра и кастомные цвета не несут семантики сами по себе: `danger` — это только красный фон, а не признак ошибки для скринридера. Статус дублируйте словом.',
    ],
  },
  related: [
    { name: 'Chip', href: '/components/chip' },
    { name: 'Badge', href: '/components/badge' },
    { name: 'Dropdown', href: '/components/dropdown' },
  ],
});
