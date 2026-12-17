import { Divider } from './Divider';
import { Card } from '../Card/Card';
import { Size } from '../../../types/sizes';
import { DividerOrientation } from '../../../types/ui';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

const mutedTextStyle = { color: '#5b6779' } as const;
const listRowStyle = { padding: '10px 0' } as const;

export default defineComponentDocs({
  meta: {
    name: 'Divider',
    group: 'Surfaces',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Тонкая линия-разделитель: горизонтальная (`width: 100%`) и вертикальная (`height: 100%`), толщина берётся из шкалы `Size`. Отступы компонент не задаёт — расстояние до соседних блоков остаётся на вашей стороне.',
  },
  examples: [
    {
      id: 'horizontal',
      title: 'Горизонтальный',
      description:
        'Значение по умолчанию: линия на всю ширину контейнера, толщина `Size.MD`. Высота считается от `size`, поэтому разделитель не растягивается по содержимому.',
      code: '<div style={{ maxWidth: 360 }}>\n  <div style={{ fontWeight: 600 }}>План релиза</div>\n  <Divider />\n  <div style={{ color: "#5b6779" }}>Черновик собран, ждём проверки.</div>\n</div>',
      render: () => (
        <div style={{ maxWidth: 360 }}>
          <div style={{ fontWeight: 600 }}>План релиза</div>
          <Divider />
          <div style={mutedTextStyle}>Черновик собран, ждём проверки.</div>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'vertical',
      title: 'Вертикальный',
      description:
        '`orientation="vertical"` даёт `height: 100%`, поэтому родитель обязан задавать высоту — flex-строка с `alignItems: "stretch"` или фиксированный `height`. Без этого линия схлопнется в ноль.',
      code: '<div style={{ display: "flex", alignItems: "stretch", gap: 12, height: 40 }}>\n  <span>Черновик</span>\n  <Divider orientation="vertical" />\n  <span>Ревью</span>\n  <Divider orientation="vertical" />\n  <span>Публикация</span>\n</div>',
      render: () => (
        <div style={{ display: 'flex', alignItems: 'stretch', gap: 12, height: 40 }}>
          <span>Черновик</span>
          <Divider orientation={DividerOrientation.VERTICAL} />
          <span>Ревью</span>
          <Divider orientation={DividerOrientation.VERTICAL} />
          <span>Публикация</span>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'sizes',
      title: 'Толщина',
      description:
        '`size` меняет толщину линии, но не её длину: горизонтальный разделитель всегда занимает всю ширину родителя.',
      code: '<div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 360 }}>\n  <Divider size={Size.SM} />\n  <Divider size={Size.MD} />\n  <Divider size={Size.LG} />\n</div>',
      render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 360 }}>
          <Divider size={Size.SM} />
          <Divider size={Size.MD} />
          <Divider size={Size.LG} />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'in-list',
      title: 'Список',
      description:
        'Между строками списка. Отступы строк задаются вручную: разделитель добавляет только линию, чтобы не навязывать ритм.',
      code: '<div style={{ maxWidth: 320 }}>\n  <div style={{ padding: "10px 0" }}>Черновики</div>\n  <Divider />\n  <div style={{ padding: "10px 0" }}>На проверке</div>\n  <Divider />\n  <div style={{ padding: "10px 0" }}>Опубликовано</div>\n</div>',
      render: () => (
        <div style={{ maxWidth: 320 }}>
          <div style={listRowStyle}>Черновики</div>
          <Divider />
          <div style={listRowStyle}>На проверке</div>
          <Divider />
          <div style={listRowStyle}>Опубликовано</div>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'in-card',
      title: 'Внутри карточки',
      description:
        'Частый сценарий — отделить итоговую строку в `Card`. Для декоративной линии внутри плотного блока задайте `aria-hidden="true"`, чтобы не добавлять лишних объявлений скринридеру.',
      code: '<Card style={{ maxWidth: 380 }}>\n  <div style={{ display: "flex", justifyContent: "space-between" }}>\n    <span style={{ fontWeight: 600 }}>Итого</span>\n    <span>12 400 ₽</span>\n  </div>\n  <Divider aria-hidden="true" />\n  <div style={{ color: "#5b6779" }}>Скидка применена к трём позициям.</div>\n</Card>',
      render: () => (
        <Card style={{ maxWidth: 380 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 600 }}>Итого</span>
            <span>12 400 ₽</span>
          </div>
          <Divider aria-hidden="true" />
          <div style={mutedTextStyle}>Скидка применена к трём позициям.</div>
        </Card>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'orientation',
      title: 'Ориентация',
      description: 'Горизонтальный занимает ширину, вертикальный — высоту родителя.',
      columns: 2,
      items: [
        {
          id: 'horizontal',
          title: 'HORIZONTAL',
          code: '<div style={{ maxWidth: 220 }}>\n  <Divider />\n</div>',
          render: () => (
            <div style={{ maxWidth: 220 }}>
              <Divider />
            </div>
          ),
        },
        {
          id: 'vertical',
          title: 'VERTICAL',
          code: '<div style={{ display: "flex", alignItems: "stretch", height: 48 }}>\n  <Divider orientation="vertical" />\n</div>',
          render: () => (
            <div style={{ display: 'flex', alignItems: 'stretch', height: 48 }}>
              <Divider orientation={DividerOrientation.VERTICAL} />
            </div>
          ),
        },
      ],
    },
    {
      id: 'sizes',
      title: 'Толщина',
      description: '`size` из общей шкалы: от `XS` до `XL`.',
      columns: 3,
      items: [
        {
          id: 'sm',
          title: 'SM',
          code: '<Divider size={Size.SM} />',
          render: () => <Divider size={Size.SM} />,
        },
        {
          id: 'md',
          title: 'MD',
          code: '<Divider size={Size.MD} />',
          render: () => <Divider size={Size.MD} />,
        },
        {
          id: 'lg',
          title: 'LG',
          code: '<Divider size={Size.LG} />',
          render: () => <Divider size={Size.LG} />,
        },
      ],
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    roles: ['separator'],
    requiredAttributes: ['aria-orientation'],
    keyboard: [],
    notes: [
      'Корень получает `role="separator"` и `aria-orientation` по значению `orientation` — скринридер объявляет смысловую границу.',
      'Для декоративной линии внутри карточки или между визуальными блоками задайте `aria-hidden="true"`: роль `separator` там только добавляет шум.',
      'Вертикальный разделитель имеет `height: 100%` и без высоты у родителя схлопывается в ноль — это самая частая ошибка при вставке в разметку.',
      '`size` управляет толщиной, но не длиной: горизонтальный разделитель всегда `width: 100%`, поэтому ширина ограничивается контейнером.',
      'Отступы компонент не задаёт: `margin` до и после линии рассчитывайте сами или полагайтесь на `gap` у родителя.',
      'Разделитель не фокусируется и не попадает в порядок табуляции — он не интерактивен.',
    ],
  },
  related: [
    { name: 'Card', href: '/components/card' },
    { name: 'Table', href: '/components/table' },
    { name: 'Accordion', href: '/components/accordion' },
  ],
});
