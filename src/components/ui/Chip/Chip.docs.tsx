import { Chip } from './Chip';
import { Chips } from './Chips';
import { Icon } from '../Icon/Icon';
import { IconSize, Size } from '../../../types/sizes';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Chip',
    group: 'Data Display',
    platform: 'web',
    since: '0.2.6',
    status: 'stable',
    description:
      'Компактная капсула для тега, фильтра или выбранного значения: текст, иконки по краям, `badge` со числом и кнопка удаления через `onClose`. Внутри `Chips` чип становится вариантом выбора: `selectionMode` задаёт одиночный или множественный режим, а стрелки клавиатуры переключают фокус между чипами.',
  },
  examples: [
    {
      id: 'base',
      title: 'Базовый чип',
      description:
        'Минимальный `Chip` — это капсула с текстом. Без `onClick`, `onClose` и группы чип неинтерактивен и рендерится как `span`.',
      code: '<Chip>Текст чипа</Chip>',
      render: () => <Chip>Текст чипа</Chip>,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'inline',
    },
    {
      id: 'appearance',
      title: 'Заливка и выбранное состояние',
      description:
        '`appearance` выбирает между мягкой заливкой `filled` и обводкой `outline`. `selected` включает акцентный цвет и применяется вне группы или как переопределение.',
      code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Chip appearance="filled">filled</Chip>\n  <Chip appearance="outline">outline</Chip>\n  <Chip selected>selected</Chip>\n  <Chip selected appearance="outline">selected outline</Chip>\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Chip appearance="filled">filled</Chip>
          <Chip appearance="outline">outline</Chip>
          <Chip selected>selected</Chip>
          <Chip selected appearance="outline">
            selected outline
          </Chip>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'icons-badge',
      title: 'Иконки и счётчик',
      description:
        '`leftIcon` и `rightIcon` вставляют иконку перед текстом и после него, `badge` показывает число через `Badge` (значение `0` не выводится). Слоты иконок помечены `aria-hidden`, поэтому смысл должен нести текст.',
      code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Chip leftIcon={<Icon name="IconExCopy" size="xs" />}>Копировать</Chip>\n  <Chip badge={5}>С бейджем</Chip>\n  <Chip leftIcon={<Icon name="IconExCopy" size="xs" />} badge={3} selected>\n    Всё сразу\n  </Chip>\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Chip leftIcon={<Icon name="IconExCopy" size={IconSize.XS} />}>Копировать</Chip>
          <Chip badge={5}>С бейджем</Chip>
          <Chip leftIcon={<Icon name="IconExCopy" size={IconSize.XS} />} badge={3} selected>
            Всё сразу
          </Chip>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'closable',
      title: 'Удаление',
      description:
        '`onClose` добавляет кнопку-крестик с подписью «Удалить «текст»». Клик по ней не всплывает как выбор чипа. Если передан `rightIcon`, он скрывается — кнопка удаления занимает правый край.',
      code: '<div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Chip onClose={() => {}}>Токен 1</Chip>\n  <Chip onClose={() => {}} selected>Токен 2</Chip>\n  <Chip disabled onClose={() => {}}>Недоступен</Chip>\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Chip onClose={() => undefined}>Токен 1</Chip>
          <Chip onClose={() => undefined} selected>
            Токен 2
          </Chip>
          <Chip disabled onClose={() => undefined}>
            Недоступен
          </Chip>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'truncated',
      title: 'Обрезка и подсказка',
      description:
        'Текст всегда обрезается по `maxWidth`. С `tooltipWhenTruncated` при фактической обрезке появляется `Tooltip`; подпись берётся из `tooltipContent` или из строкового `children`.',
      code: '<Chip maxWidth={140} tooltipWhenTruncated onClose={() => {}}>\n  Длинная подпись чипа для обрезки\n</Chip>',
      render: () => (
        <Chip maxWidth={140} tooltipWhenTruncated onClose={() => undefined}>
          Длинная подпись чипа для обрезки
        </Chip>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'single',
      title: 'Группа с одиночным выбором',
      description:
        '`selectionMode="single"` превращает `Chips` в `radiogroup`: выбран ровно один чип, повторный клик не снимает выбор. Без `value` группа неконтролируемая — `defaultValue` задаёт стартовое значение, а переключение работает само.',
      code: '<Chips selectionMode="single" defaultValue="filter">\n  <Chip value="filter">Фильтр</Chip>\n  <Chip value="sort">Сортировка</Chip>\n  <Chip value="view">Вид</Chip>\n</Chips>',
      render: () => (
        <Chips selectionMode="single" defaultValue="filter">
          <Chip value="filter">Фильтр</Chip>
          <Chip value="sort">Сортировка</Chip>
          <Chip value="view">Вид</Chip>
        </Chips>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'multiple',
      title: 'Множественный выбор',
      description:
        '`selectionMode="multiple"` даёт набор переключателей: `value` — массив выбранных идентификаторов, повторный клик снимает выбор. Дефолты `size`, `appearance` и `color` задаются на группе и наследуются чипами.',
      code: '<Chips selectionMode="multiple" defaultValue={["react"]} appearance="outline" color="success">\n  <Chip value="react">React</Chip>\n  <Chip value="vue">Vue</Chip>\n  <Chip value="svelte">Svelte</Chip>\n</Chips>',
      render: () => (
        <Chips
          selectionMode="multiple"
          defaultValue={['react']}
          appearance="outline"
          color="success"
        >
          <Chip value="react">React</Chip>
          <Chip value="vue">Vue</Chip>
          <Chip value="svelte">Svelte</Chip>
        </Chips>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'layout-only',
      title: 'Группа без выбора',
      description:
        '`selectionMode="none"` оставляет только раскладку: чипы не выбираются, но сохраняют собственные `onClose`, `onClick` и `badge` — удобно для списка тегов или активных фильтров.',
      code: '<Chips selectionMode="none" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>\n  <Chip onClose={() => {}}>Токен 1</Chip>\n  <Chip onClose={() => {}}>Токен 2</Chip>\n  <Chip badge={2}>Токен 3</Chip>\n</Chips>',
      render: () => (
        <Chips selectionMode="none" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Chip onClose={() => undefined}>Токен 1</Chip>
          <Chip onClose={() => undefined}>Токен 2</Chip>
          <Chip badge={2}>Токен 3</Chip>
        </Chips>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'appearance',
      title: 'Вид заливки',
      items: [
        {
          id: 'filled',
          title: 'filled (по умолчанию)',
          code: '<Chip appearance="filled">filled</Chip>',
          render: () => <Chip appearance="filled">filled</Chip>,
        },
        {
          id: 'outline',
          title: 'outline',
          code: '<Chip appearance="outline">outline</Chip>',
          render: () => <Chip appearance="outline">outline</Chip>,
        },
      ],
    },
    {
      id: 'sizes',
      title: 'Размер',
      items: [
        {
          id: 'sm',
          title: 'SM (по умолчанию)',
          code: '<Chip size="SM">SM</Chip>',
          render: () => <Chip size={Size.SM}>SM</Chip>,
        },
        {
          id: 'md',
          title: 'MD',
          code: '<Chip size="MD">MD</Chip>',
          render: () => <Chip size={Size.MD}>MD</Chip>,
        },
      ],
    },
    {
      id: 'colors',
      title: 'Акцент выбранного',
      items: [
        {
          id: 'primary',
          title: 'primary',
          code: '<Chip selected color="primary">primary</Chip>',
          render: () => (
            <Chip selected color="primary">
              primary
            </Chip>
          ),
        },
        {
          id: 'success',
          title: 'success',
          code: '<Chip selected color="success">success</Chip>',
          render: () => (
            <Chip selected color="success">
              success
            </Chip>
          ),
        },
        {
          id: 'error',
          title: 'error',
          code: '<Chip selected color="error">error</Chip>',
          render: () => (
            <Chip selected color="error">
              error
            </Chip>
          ),
        },
        {
          id: 'custom',
          title: 'произвольный CSS-цвет',
          code: '<Chip selected color="#9c27b0">custom</Chip>',
          render: () => (
            <Chip selected color="#9c27b0">
              custom
            </Chip>
          ),
        },
      ],
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    notes: [
      'При `onClose` корень не может быть `button` — внутри уже есть кнопка удаления. Чип рендерится как `span`, а крестик получает `aria-label="Удалить «текст»"`; клик по нему не вызывает выбор.',
      'В группе `selectionMode="single"` контейнер — `radiogroup`, каждый чип — `radio` с `aria-checked`. В режиме `multiple` контейнер — `group`, а выбранное состояние передаётся через `aria-pressed`.',
      'Стрелки `ArrowRight` / `ArrowLeft` переводят фокус между чипами одной группы и не меняют выбор — выбор выполняется `Enter` или `Space`. `Tab` уходит за пределы группы.',
      'Чип без `onClick`, без выбора в группе и без `onClose` неинтерактивен: `tabIndex` не выставляется, роль не добавляется. Не делайте такой чип носителем единственного смысла, если он выглядит нажимаемым.',
      'При `disabled` корень получает `aria-disabled` (для `span`) или атрибут `disabled` (для нативного `button`), а `tabIndex` уходит в `-1` — чип недоступен с клавиатуры.',
      'Кнопка удаления внутри группы не перехватывает стрелки: `onMouseDown` гасит всплытие, поэтому фокус не уезжает при удалении.',
      'Текст обрезается через ellipsis без потери доступности: полный текст лежит в `title`, а `tooltipWhenTruncated` добавляет подсказку только при фактической обрезке.',
    ],
  },
  related: [
    { name: 'Badge', href: '/components/badge' },
    { name: 'Tag', href: '/components/tag' },
    { name: 'Select', href: '/components/select' },
  ],
});
