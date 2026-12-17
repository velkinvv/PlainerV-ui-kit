import { Tooltip } from './Tooltip';
import { Button } from '../buttons/Button/Button';
import { Icon } from '../Icon/Icon';
import { Size, IconSize } from '../../../types/sizes';
import { ButtonVariant, TooltipPosition } from '../../../types/ui';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

const rowStyle = { display: 'flex', gap: 16, flexWrap: 'wrap' } as const;

export default defineComponentDocs({
  meta: {
    name: 'Tooltip',
    group: 'Feedback',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Всплывающая подсказка: появляется по наведению и фокусу, позиционируется с автопереворотом у границ вьюпорта, поддерживает задержку, размер и `disabled`. Рендерится в портал `document.body`, поэтому не наследует позиционирование родителя.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовая подсказка',
      description:
        'Оберните элемент и передайте `content`. Подсказка показывается по наведению и по фокусу — наведите курсор или нажмите `Tab`.',
      code: '<Tooltip content="Подсказка к действию">\n  <Button variant={ButtonVariant.PRIMARY}>Наведите</Button>\n</Tooltip>',
      render: () => (
        <Tooltip content="Подсказка к действию">
          <Button variant={ButtonVariant.PRIMARY}>Наведите</Button>
        </Tooltip>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'positions',
      title: 'Позиции',
      description:
        '`position` задаёт предпочтительное направление. Если подсказка не помещается у границы вьюпорта, направление меняется на противоположное.',
      code: '<div style={{ display: "flex", gap: 16 }}>\n  <Tooltip content="Сверху" position="top">\n    <Button variant={ButtonVariant.PRIMARY}>TOP</Button>\n  </Tooltip>\n  <Tooltip content="Снизу" position="bottom">\n    <Button variant={ButtonVariant.SECONDARY}>BOTTOM</Button>\n  </Tooltip>\n  <Tooltip content="Слева" position="left">\n    <Button variant={ButtonVariant.OUTLINE}>LEFT</Button>\n  </Tooltip>\n  <Tooltip content="Справа" position="right">\n    <Button variant={ButtonVariant.GHOST}>RIGHT</Button>\n  </Tooltip>\n</div>',
      render: () => (
        <div style={rowStyle}>
          <Tooltip content="Сверху" position={TooltipPosition.TOP}>
            <Button variant={ButtonVariant.PRIMARY}>TOP</Button>
          </Tooltip>
          <Tooltip content="Снизу" position={TooltipPosition.BOTTOM}>
            <Button variant={ButtonVariant.SECONDARY}>BOTTOM</Button>
          </Tooltip>
          <Tooltip content="Слева" position={TooltipPosition.LEFT}>
            <Button variant={ButtonVariant.OUTLINE}>LEFT</Button>
          </Tooltip>
          <Tooltip content="Справа" position={TooltipPosition.RIGHT}>
            <Button variant={ButtonVariant.GHOST}>RIGHT</Button>
          </Tooltip>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'sizes',
      title: 'Размеры',
      description: '`size` меняет масштаб текста и внутренние отступы подсказки.',
      code: '<div style={{ display: "flex", gap: 16 }}>\n  <Tooltip content="Маленькая подсказка" size={Size.SM}>\n    <Button variant={ButtonVariant.OUTLINE}>SM</Button>\n  </Tooltip>\n  <Tooltip content="Средняя подсказка" size={Size.MD}>\n    <Button variant={ButtonVariant.OUTLINE}>MD</Button>\n  </Tooltip>\n  <Tooltip content="Большая подсказка" size={Size.LG}>\n    <Button variant={ButtonVariant.OUTLINE}>LG</Button>\n  </Tooltip>\n</div>',
      render: () => (
        <div style={rowStyle}>
          <Tooltip content="Маленькая подсказка" size={Size.SM}>
            <Button variant={ButtonVariant.OUTLINE}>SM</Button>
          </Tooltip>
          <Tooltip content="Средняя подсказка" size={Size.MD}>
            <Button variant={ButtonVariant.OUTLINE}>MD</Button>
          </Tooltip>
          <Tooltip content="Большая подсказка" size={Size.LG}>
            <Button variant={ButtonVariant.OUTLINE}>LG</Button>
          </Tooltip>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'delay',
      title: 'Задержка',
      description:
        '`delay` — миллисекунды от наведения или фокуса до показа. `0` показывает сразу; уход курсора и потеря фокуса скрывают подсказку без задержки.',
      code: '<div style={{ display: "flex", gap: 16 }}>\n  <Tooltip content="Мгновенно" delay={0}>\n    <Button variant={ButtonVariant.SECONDARY}>0 мс</Button>\n  </Tooltip>\n  <Tooltip content="Задержка 500 мс" delay={500}>\n    <Button variant={ButtonVariant.SECONDARY}>500 мс</Button>\n  </Tooltip>\n  <Tooltip content="Задержка 1000 мс" delay={1000}>\n    <Button variant={ButtonVariant.SECONDARY}>1000 мс</Button>\n  </Tooltip>\n</div>',
      render: () => (
        <div style={rowStyle}>
          <Tooltip content="Мгновенно" delay={0}>
            <Button variant={ButtonVariant.SECONDARY}>0 мс</Button>
          </Tooltip>
          <Tooltip content="Задержка 500 мс" delay={500}>
            <Button variant={ButtonVariant.SECONDARY}>500 мс</Button>
          </Tooltip>
          <Tooltip content="Задержка 1000 мс" delay={1000}>
            <Button variant={ButtonVariant.SECONDARY}>1000 мс</Button>
          </Tooltip>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'rich-content',
      title: 'Разметка в контенте',
      description:
        '`content` принимает любой `ReactNode`: абзацы, выделение, ссылки. Держите текст коротким — подсказка не предназначена для длинных инструкций.',
      code: '<Tooltip\n  content={\n    <div>\n      <strong>Заголовок</strong>\n      <br />\n      <em>Уточнение курсивом</em>\n    </div>\n  }\n>\n  <Button variant={ButtonVariant.LINE}>Разметка</Button>\n</Tooltip>',
      render: () => (
        <Tooltip
          content={
            <div>
              <strong>Заголовок</strong>
              <br />
              <em>Уточнение курсивом</em>
            </div>
          }
        >
          <Button variant={ButtonVariant.LINE}>Разметка</Button>
        </Tooltip>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'icon-trigger',
      title: 'Триггер-иконка',
      description:
        'Частый сценарий — пояснить иконку без текста. Триггер получает `tabIndex`, поэтому подсказка доступна и с клавиатуры.',
      code: '<div style={{ display: "flex", gap: 16 }}>\n  <Tooltip content="Справка">\n    <Icon name="IconExInfoSquare" size="md" />\n  </Tooltip>\n  <Tooltip content="Настройки">\n    <Icon name="IconExSettings" size="md" />\n  </Tooltip>\n</div>',
      render: () => (
        <div style={rowStyle}>
          <Tooltip content="Справка">
            <Icon name="IconExInfoSquare" size={IconSize.MD} />
          </Tooltip>
          <Tooltip content="Настройки">
            <Icon name="IconExSettings" size={IconSize.MD} />
          </Tooltip>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'position',
      title: 'Позиция',
      description: 'Предпочтительное направление; у границы вьюпорта меняется на противоположное.',
      columns: 2,
      items: [
        {
          id: 'top',
          title: 'TOP',
          code: '<Tooltip content="Сверху" position="top">\n  <Button variant={ButtonVariant.OUTLINE}>TOP</Button>\n</Tooltip>',
          render: () => (
            <Tooltip content="Сверху" position={TooltipPosition.TOP}>
              <Button variant={ButtonVariant.OUTLINE}>TOP</Button>
            </Tooltip>
          ),
        },
        {
          id: 'bottom',
          title: 'BOTTOM',
          code: '<Tooltip content="Снизу" position="bottom">\n  <Button variant={ButtonVariant.OUTLINE}>BOTTOM</Button>\n</Tooltip>',
          render: () => (
            <Tooltip content="Снизу" position={TooltipPosition.BOTTOM}>
              <Button variant={ButtonVariant.OUTLINE}>BOTTOM</Button>
            </Tooltip>
          ),
        },
        {
          id: 'left',
          title: 'LEFT',
          code: '<Tooltip content="Слева" position="left">\n  <Button variant={ButtonVariant.OUTLINE}>LEFT</Button>\n</Tooltip>',
          render: () => (
            <Tooltip content="Слева" position={TooltipPosition.LEFT}>
              <Button variant={ButtonVariant.OUTLINE}>LEFT</Button>
            </Tooltip>
          ),
        },
        {
          id: 'right',
          title: 'RIGHT',
          code: '<Tooltip content="Справа" position="right">\n  <Button variant={ButtonVariant.OUTLINE}>RIGHT</Button>\n</Tooltip>',
          render: () => (
            <Tooltip content="Справа" position={TooltipPosition.RIGHT}>
              <Button variant={ButtonVariant.OUTLINE}>RIGHT</Button>
            </Tooltip>
          ),
        },
      ],
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    roles: ['tooltip'],
    requiredAttributes: ['role', 'aria-describedby'],
    keyboard: ['Tab'],
    notes: [
      'Контент получает `role="tooltip"` и `id`, триггер — `aria-describedby` на этот `id`: скринридер прочитает текст, когда подсказка появится.',
      'Триггер — `div` с `tabIndex={0}`, поэтому подсказка доступна и с клавиатуры: `focus` показывает её, `blur` скрывает. При `disabled` табиндекс снимается (`-1`).',
      'Если внутри триггера кнопка или ссылка, `div` создаёт вторую точку табуляции — клавиатурный пользователь проходит элемент дважды. По возможности не полагайтесь на `tabIndex` обёртки.',
      'Подсказка не заменяет подпись: на тач-устройствах hover недоступен, а фокус на неинтерактивном контенте не возникает. Значимую информацию дублируйте текстом.',
      '`delay` отсчитывается от наведения или фокуса; уход курсора и потеря фокуса скрывают подсказку немедленно, без задержки.',
      'Позиция пересчитывается при скролле и ресайзе, а при выходе за границу вьюпорта `top`/`bottom` и `left`/`right` меняются местами.',
      'Подсказка монтируется в `document.body` через портал: в DOM она не соседствует с триггером, поэтому селекторы вида `.parent .tooltip` не сработают, а внутри контейнера с `transform` координаты могут смещаться.',
    ],
  },
  related: [
    { name: 'Hint', href: '/components/hint' },
    { name: 'Button', href: '/components/button' },
    { name: 'Icon', href: '/components/icon' },
  ],
});
