import { Accordion } from './Accordion';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Accordion',
    group: 'Data Display',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Раскрывающиеся секции: Accordion.Item, Accordion.Trigger и Accordion.Content. Управляет открытием через defaultOpen, allowMultiple и autoClose, поддерживает заголовок с подзаголовком, выравнивание содержимого и отключение внешних скруглений для встраивания в карточку.',
  },
  examples: [
    {
      id: 'single-item',
      title: 'Одна секция',
      description:
        'Минимальный аккордеон: `Accordion.Item` с `position="start"` замыкает скругления, `Accordion.Trigger` задаёт заголовок и подзаголовок.',
      code: '<Accordion>\n  <Accordion.Item value="shipping" position="start">\n    <Accordion.Trigger title="Доставка" subtitle="Сроки и стоимость" />\n    <Accordion.Content>\n      По Москве — 1–2 дня, по России — 3–5 рабочих дней.\n    </Accordion.Content>\n  </Accordion.Item>\n</Accordion>',
      render: () => (
        <Accordion>
          <Accordion.Item value="shipping" position="start">
            <Accordion.Trigger title="Доставка" subtitle="Сроки и стоимость" />
            <Accordion.Content>
              По Москве — 1–2 дня, по России — 3–5 рабочих дней.
            </Accordion.Content>
          </Accordion.Item>
        </Accordion>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'multiple-items',
      title: 'Несколько секций',
      description:
        'Позиции `start`, `center` и `last` отвечают за скругления по краям стека. По умолчанию открывать можно только одну секцию.',
      code: '<Accordion>\n  <Accordion.Item value="basics" position="start">\n    <Accordion.Trigger title="Начало работы" subtitle="Установка и настройка" />\n    <Accordion.Content>Установите пакет и подключите провайдер темы.</Accordion.Content>\n  </Accordion.Item>\n  <Accordion.Item value="usage" position="center">\n    <Accordion.Trigger title="Использование" subtitle="Базовые сценарии" />\n    <Accordion.Content>Импортируйте компонент и передайте дочерние секции.</Accordion.Content>\n  </Accordion.Item>\n  <Accordion.Item value="deploy" position="last">\n    <Accordion.Trigger title="Публикация" subtitle="Продакшен" />\n    <Accordion.Content>Соберите проект и опубликуйте статику.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>',
      render: () => (
        <Accordion>
          <Accordion.Item value="basics" position="start">
            <Accordion.Trigger title="Начало работы" subtitle="Установка и настройка" />
            <Accordion.Content>Установите пакет и подключите провайдер темы.</Accordion.Content>
          </Accordion.Item>
          <Accordion.Item value="usage" position="center">
            <Accordion.Trigger title="Использование" subtitle="Базовые сценарии" />
            <Accordion.Content>
              Импортируйте компонент и передайте дочерние секции.
            </Accordion.Content>
          </Accordion.Item>
          <Accordion.Item value="deploy" position="last">
            <Accordion.Trigger title="Публикация" subtitle="Продакшен" />
            <Accordion.Content>Соберите проект и опубликуйте статику.</Accordion.Content>
          </Accordion.Item>
        </Accordion>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'allow-multiple',
      title: 'Несколько открытых секций',
      description:
        'С `allowMultiple` секции раскрываются независимо друг от друга — удобно для сравнения содержимого.',
      code: '<Accordion allowMultiple>\n  <Accordion.Item value="pro" position="start">\n    <Accordion.Trigger title="Преимущества" subtitle="Можно открыть вместе с другими" />\n    <Accordion.Content>Секции не закрывают друг друга.</Accordion.Content>\n  </Accordion.Item>\n  <Accordion.Item value="cons" position="last">\n    <Accordion.Trigger title="Ограничения" subtitle="Независимое состояние" />\n    <Accordion.Content>Каждая секция хранит своё состояние раскрытия.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>',
      render: () => (
        <Accordion allowMultiple>
          <Accordion.Item value="pro" position="start">
            <Accordion.Trigger title="Преимущества" subtitle="Можно открыть вместе с другими" />
            <Accordion.Content>Секции не закрывают друг друга.</Accordion.Content>
          </Accordion.Item>
          <Accordion.Item value="cons" position="last">
            <Accordion.Trigger title="Ограничения" subtitle="Независимое состояние" />
            <Accordion.Content>Каждая секция хранит своё состояние раскрытия.</Accordion.Content>
          </Accordion.Item>
        </Accordion>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'auto-close',
      title: 'Автозакрытие других секций',
      description:
        '`autoClose` закрывает остальные секции при открытии новой и имеет приоритет над `allowMultiple`.',
      code: '<Accordion autoClose>\n  <Accordion.Item value="one" position="start">\n    <Accordion.Trigger title="Первая секция" subtitle="Откройте вторую" />\n    <Accordion.Content>При открытии следующей секции эта закроется.</Accordion.Content>\n  </Accordion.Item>\n  <Accordion.Item value="two" position="center">\n    <Accordion.Trigger title="Вторая секция" subtitle="Классическое поведение" />\n    <Accordion.Content>Одновременно открыта только одна секция.</Accordion.Content>\n  </Accordion.Item>\n  <Accordion.Item value="three" position="last">\n    <Accordion.Trigger title="Третья секция" subtitle="Как в FAQ" />\n    <Accordion.Content>Подходит для FAQ и длинных списков.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>',
      render: () => (
        <Accordion autoClose>
          <Accordion.Item value="one" position="start">
            <Accordion.Trigger title="Первая секция" subtitle="Откройте вторую" />
            <Accordion.Content>При открытии следующей секции эта закроется.</Accordion.Content>
          </Accordion.Item>
          <Accordion.Item value="two" position="center">
            <Accordion.Trigger title="Вторая секция" subtitle="Классическое поведение" />
            <Accordion.Content>Одновременно открыта только одна секция.</Accordion.Content>
          </Accordion.Item>
          <Accordion.Item value="three" position="last">
            <Accordion.Trigger title="Третья секция" subtitle="Как в FAQ" />
            <Accordion.Content>Подходит для FAQ и длинных списков.</Accordion.Content>
          </Accordion.Item>
        </Accordion>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'open-by-default',
      title: 'Раскрытая секция по умолчанию',
      description:
        '`defaultOpen` раскрывает секцию со значением `default` — задайте элементу `value="default"` или не указывайте `value`.',
      code: '<Accordion defaultOpen>\n  <Accordion.Item value="default" position="start">\n    <Accordion.Trigger title="Открыто при монтировании" subtitle="defaultOpen" />\n    <Accordion.Content>Содержимое видно сразу после рендера.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>',
      render: () => (
        <Accordion defaultOpen>
          <Accordion.Item value="default" position="start">
            <Accordion.Trigger title="Открыто при монтировании" subtitle="defaultOpen" />
            <Accordion.Content>Содержимое видно сразу после рендера.</Accordion.Content>
          </Accordion.Item>
        </Accordion>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'embedded',
      title: 'Встраивание без внешних скруглений',
      description:
        '`firstItemBorderRadius` и `lastItemBorderRadius` в `false` убирают верхние и нижние скругления — аккордеон примыкает к краям внешней карточки.',
      code: '<Accordion firstItemBorderRadius={false} lastItemBorderRadius={false}>\n  <Accordion.Item value="first" position="start">\n    <Accordion.Trigger title="Первая секция" subtitle="Без верхнего скругления" />\n    <Accordion.Content>Верхний край совпадает с краем контейнера.</Accordion.Content>\n  </Accordion.Item>\n  <Accordion.Item value="last" position="last">\n    <Accordion.Trigger title="Последняя секция" subtitle="Без нижнего скругления" />\n    <Accordion.Content>Нижний край совпадает с краем контейнера.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>',
      render: () => (
        <Accordion firstItemBorderRadius={false} lastItemBorderRadius={false}>
          <Accordion.Item value="first" position="start">
            <Accordion.Trigger title="Первая секция" subtitle="Без верхнего скругления" />
            <Accordion.Content>Верхний край совпадает с краем контейнера.</Accordion.Content>
          </Accordion.Item>
          <Accordion.Item value="last" position="last">
            <Accordion.Trigger title="Последняя секция" subtitle="Без нижнего скругления" />
            <Accordion.Content>Нижний край совпадает с краем контейнера.</Accordion.Content>
          </Accordion.Item>
        </Accordion>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'alignment',
      title: 'Выравнивание',
      columns: 3,
      items: [
        {
          id: 'left',
          title: 'LEFT (по умолчанию)',
          code: '<Accordion>\n  <Accordion.Item value="a" position="start">\n    <Accordion.Trigger title="Заголовок" subtitle="Слева" align="left" />\n    <Accordion.Content align="left">Текст по левому краю.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>',
          render: () => (
            <Accordion>
              <Accordion.Item value="a" position="start">
                <Accordion.Trigger title="Заголовок" subtitle="Слева" align="left" />
                <Accordion.Content align="left">Текст по левому краю.</Accordion.Content>
              </Accordion.Item>
            </Accordion>
          ),
        },
        {
          id: 'center',
          title: 'CENTER',
          code: '<Accordion>\n  <Accordion.Item value="a" position="start">\n    <Accordion.Trigger title="Заголовок" subtitle="По центру" align="center" />\n    <Accordion.Content align="center">Текст по центру.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>',
          render: () => (
            <Accordion>
              <Accordion.Item value="a" position="start">
                <Accordion.Trigger title="Заголовок" subtitle="По центру" align="center" />
                <Accordion.Content align="center">Текст по центру.</Accordion.Content>
              </Accordion.Item>
            </Accordion>
          ),
        },
        {
          id: 'right',
          title: 'RIGHT',
          code: '<Accordion>\n  <Accordion.Item value="a" position="start">\n    <Accordion.Trigger title="Заголовок" subtitle="Справа" align="right" />\n    <Accordion.Content align="right">Текст по правому краю.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>',
          render: () => (
            <Accordion>
              <Accordion.Item value="a" position="start">
                <Accordion.Trigger title="Заголовок" subtitle="Справа" align="right" />
                <Accordion.Content align="right">Текст по правому краю.</Accordion.Content>
              </Accordion.Item>
            </Accordion>
          ),
        },
      ],
    },
  ],
  props: {
    mode: 'autogen',
  },
  a11y: {
    roles: ['button'],
    requiredAttributes: ['type'],
    keyboard: ['Tab', 'Enter', 'Space'],
    notes: [
      'Триггер — нативная кнопка, поэтому `Enter` и `Space` раскрывают секцию без дополнительных обработчиков.',
      'Триггер сообщает состояние через `aria-expanded`, а `data-state="open|closed"` остаётся для стилей и анимации. Триггер рендерится как кнопка с `type="button"`, поэтому не отправляет форму.',
      'Заголовок секции задаётся пропом `title`, поэтому текст кнопки доступен скринридерам как её содержимое.',
    ],
  },
  related: [
    { name: 'Tabs', href: '/components/tabs' },
    { name: 'Sidemenu', href: '/components/sidemenu' },
    { name: 'Dropdown', href: '/components/dropdown' },
  ],
});
