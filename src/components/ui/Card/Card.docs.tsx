import { Card } from './Card';
import { Badge } from '../Badge/Badge';
import { Divider } from '../Divider/Divider';
import { Progress } from '../Progress/Progress';
import { Size } from '../../../types/sizes';
import { CardVariant } from '../../../types/ui';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

const noop = () => undefined;

const titleStyle = { fontSize: 16, fontWeight: 600 } as const;
const textStyle = { marginTop: 8, color: '#5b6779' } as const;

export default defineComponentDocs({
  meta: {
    name: 'Card',
    group: 'Surfaces',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Контейнер для группировки контента: `elevated`, `outlined` и `filled`, размеры `XS`–`XL`, независимые `size` и `padding`, эффект наведения и кликабельность. `fullWidth` снимает ограничение по ширине. Карточка не задаёт структуру содержимого — заголовки и отступы внутри остаются на вашей стороне.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовая карточка',
      description:
        '`elevated` по умолчанию: мягкая тень и скругления, `size` и `padding` берутся из `Size.MD`. Содержимое любое — компонент задаёт только поверхность и отступы.',
      code: '<Card>\n  <div style={{ fontSize: 16, fontWeight: 600 }}>Еженедельный отчёт</div>\n  <div style={{ marginTop: 8, color: "#5b6779" }}>\n    Готов за прошлую неделю: 12 задач закрыто, 3 в работе.\n  </div>\n</Card>',
      render: () => (
        <Card style={{ maxWidth: 420 }}>
          <div style={titleStyle}>Еженедельный отчёт</div>
          <div style={textStyle}>Готов за прошлую неделю: 12 задач закрыто, 3 в работе.</div>
        </Card>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'variants',
      title: 'Три варианта поверхности',
      description:
        '`elevated` — тень, `outlined` — обводка без тени, `filled` — заливка вторичным фоном. Внутри одной страницы держитесь одного варианта для одинаковых по смыслу блоков.',
      code: '<div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>\n  <Card variant="elevated" style={{ width: 200 }}>\n    <div style={{ fontWeight: 600 }}>Elevated</div>\n    <div style={{ marginTop: 6, color: "#5b6779" }}>Тень</div>\n  </Card>\n  <Card variant="outlined" style={{ width: 200 }}>\n    <div style={{ fontWeight: 600 }}>Outlined</div>\n    <div style={{ marginTop: 6, color: "#5b6779" }}>Обводка</div>\n  </Card>\n  <Card variant="filled" style={{ width: 200 }}>\n    <div style={{ fontWeight: 600 }}>Filled</div>\n    <div style={{ marginTop: 6, color: "#5b6779" }}>Заливка</div>\n  </Card>\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <Card variant={CardVariant.ELEVATED} style={{ width: 200 }}>
            <div style={{ fontWeight: 600 }}>Elevated</div>
            <div style={{ marginTop: 6, color: '#5b6779' }}>Тень</div>
          </Card>
          <Card variant={CardVariant.OUTLINED} style={{ width: 200 }}>
            <div style={{ fontWeight: 600 }}>Outlined</div>
            <div style={{ marginTop: 6, color: '#5b6779' }}>Обводка</div>
          </Card>
          <Card variant={CardVariant.FILLED} style={{ width: 200 }}>
            <div style={{ fontWeight: 600 }}>Filled</div>
            <div style={{ marginTop: 6, color: '#5b6779' }}>Заливка</div>
          </Card>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'interactive',
      title: 'Наведение и клик',
      description:
        '`hoverable` добавляет визуальную реакцию на курсор, `clickable` делает карточку интерактивной. При связке с `onClick` карточка получает `role="button"`, `tabIndex` и обработку `Enter`/`Space` — иначе на неё нельзя было бы попасть с клавиатуры.',
      code: '<Card hoverable clickable onClick={() => undefined} style={{ maxWidth: 320 }}>\n  <div style={{ fontWeight: 600 }}>Открыть проект</div>\n  <div style={{ marginTop: 6, color: "#5b6779" }}>Клик по карточке запускает действие.</div>\n</Card>',
      render: () => (
        <Card hoverable clickable onClick={noop} style={{ maxWidth: 320 }}>
          <div style={{ fontWeight: 600 }}>Открыть проект</div>
          <div style={{ marginTop: 6, color: '#5b6779' }}>Клик по карточке запускает действие.</div>
        </Card>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'composition',
      title: 'Составная карточка',
      description:
        'Карточка хорошо работает как поверхность для других компонентов кита: шапка с `Badge`, разделитель и `Progress`. Внутренние отступы задаёт `padding`, поэтому собственные `margin` у детей обычно не нужны.',
      code: '<Card style={{ maxWidth: 380 }}>\n  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>\n    <div style={{ fontWeight: 600 }}>Публикация</div>\n    <Badge>3</Badge>\n  </div>\n  <div style={{ marginTop: 8, color: "#5b6779" }}>Черновик готов к выкладке.</div>\n  <Divider />\n  <Progress value={55} label="Готовность" showValueLabel />\n</Card>',
      render: () => (
        <Card style={{ maxWidth: 380 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontWeight: 600 }}>Публикация</div>
            <Badge>3</Badge>
          </div>
          <div style={textStyle}>Черновик готов к выкладке.</div>
          <Divider />
          <Progress value={55} label="Готовность" showValueLabel />
        </Card>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'full-width',
      title: 'На всю ширину',
      description:
        'По умолчанию карточка занимает ширину содержимого. `fullWidth` растягивает её на весь контейнер, `padding` управляет внутренними отступами независимо от `size`.',
      code: '<Card fullWidth padding={Size.LG}>\n  <div style={{ fontWeight: 600 }}>На всю ширину</div>\n  <div style={{ marginTop: 8, color: "#5b6779" }}>\n    fullWidth снимает ограничение по ширине, padding={Size.LG} увеличивает отступы.\n  </div>\n</Card>',
      render: () => (
        <Card fullWidth padding={Size.LG}>
          <div style={{ fontWeight: 600 }}>На всю ширину</div>
          <div style={textStyle}>
            fullWidth снимает ограничение по ширине, padding=Size.LG увеличивает отступы.
          </div>
        </Card>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'variants',
      title: 'Поверхность',
      description: 'Три варианта оформления фона и границы.',
      columns: 3,
      items: [
        {
          id: 'elevated',
          title: 'ELEVATED',
          code: '<Card variant="elevated">Тень</Card>',
          render: () => <Card variant={CardVariant.ELEVATED}>Тень</Card>,
        },
        {
          id: 'outlined',
          title: 'OUTLINED',
          code: '<Card variant="outlined">Обводка</Card>',
          render: () => <Card variant={CardVariant.OUTLINED}>Обводка</Card>,
        },
        {
          id: 'filled',
          title: 'FILLED',
          code: '<Card variant="filled">Заливка</Card>',
          render: () => <Card variant={CardVariant.FILLED}>Заливка</Card>,
        },
      ],
    },
    {
      id: 'sizes',
      title: 'Размеры',
      description: '`size` задаёт скругления и масштаб типографики, `padding` — отступы.',
      columns: 3,
      items: [
        {
          id: 'sm',
          title: 'SM',
          code: '<Card size={Size.SM}>SM</Card>',
          render: () => <Card size={Size.SM}>SM</Card>,
        },
        {
          id: 'md',
          title: 'MD',
          code: '<Card size={Size.MD}>MD</Card>',
          render: () => <Card size={Size.MD}>MD</Card>,
        },
        {
          id: 'lg',
          title: 'LG',
          code: '<Card size={Size.LG}>LG</Card>',
          render: () => <Card size={Size.LG}>LG</Card>,
        },
      ],
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    roles: ['button'],
    requiredAttributes: ['role', 'tabindex'],
    keyboard: ['Tab', 'Enter', 'Space'],
    notes: [
      '`Card` — обычный `div`. При `clickable` вместе с `onClick` он получает `role="button"`, `tabIndex={0}` и обработку `Enter`/`Space` — без этого карточка была бы недоступна с клавиатуры.',
      'Кликабельный `div` не даёт браузерных возможностей ссылки: нет «открыть в новой вкладке» и контекстного меню. Если карточка ведёт на другую страницу, лучше положить внутрь настоящую ссылку или кнопку.',
      '`hoverable` — только визуальная реакция, интерактивной карточку он не делает.',
      'Вложенные интерактивные элементы внутри `clickable` карточки должны останавливать всплытие, иначе клик сработает и на карточке.',
      'Уровень заголовка внутри карточки компонент не задаёт — выбирайте `h2`/`h3` по структуре страницы.',
      'При смене `variant` контраст текста остаётся прежним: `filled` использует вторичный фон, проверяйте читаемость для мелкого текста.',
    ],
  },
  related: [
    { name: 'Button', href: '/components/button' },
    { name: 'Divider', href: '/components/divider' },
    { name: 'Progress', href: '/components/progress' },
  ],
});
