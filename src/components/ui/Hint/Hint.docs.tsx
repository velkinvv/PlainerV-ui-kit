import { Hint } from './Hint';
import { Button } from '../buttons/Button/Button';
import { Icon } from '../Icon/Icon';
import { Size, IconSize } from '../../../types/sizes';
import { ButtonVariant, HintPosition, HintVariant, HintVisibilityTrigger } from '../../../types/ui';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

const rowStyle = { display: 'flex', gap: 16, flexWrap: 'wrap' } as const;

export default defineComponentDocs({
  meta: {
    name: 'Hint',
    group: 'Feedback',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Расширенная подсказка: восемь позиций с автопереворотом, тональности `default`/`info`/`success`/`warning`/`error`, показ по наведению или клику, задержка, анимации, иконка, действия, футер и режим обучающего тура. Рендерится в портал `document.body`.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовая подсказка',
      description:
        'Оберните элемент и передайте `content`. По умолчанию подсказка появляется по наведению с задержкой 500 мс, а по фокусу — сразу.',
      code: '<Hint content="Подсказка с подробностями">\n  <Button variant={ButtonVariant.PRIMARY}>Наведите</Button>\n</Hint>',
      render: () => (
        <Hint content="Подсказка с подробностями">
          <Button variant={ButtonVariant.PRIMARY}>Наведите</Button>
        </Hint>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'triggers',
      title: 'Наведение и клик',
      description:
        '`visibilityTrigger="click"` переключает подсказку по клику и делает триггер фокусируемым (`tabIndex={0}`). В режиме `hover` триггер фокусируется только если внутри есть интерактивный элемент.',
      code: '<div style={{ display: "flex", gap: 16 }}>\n  <Hint content="Появляется по наведению" visibilityTrigger="hover">\n    <Button variant={ButtonVariant.PRIMARY}>HOVER</Button>\n  </Hint>\n  <Hint content="Появляется по клику" visibilityTrigger="click">\n    <Button variant={ButtonVariant.SECONDARY}>CLICK</Button>\n  </Hint>\n</div>',
      render: () => (
        <div style={rowStyle}>
          <Hint content="Появляется по наведению" visibilityTrigger={HintVisibilityTrigger.HOVER}>
            <Button variant={ButtonVariant.PRIMARY}>HOVER</Button>
          </Hint>
          <Hint content="Появляется по клику" visibilityTrigger={HintVisibilityTrigger.CLICK}>
            <Button variant={ButtonVariant.SECONDARY}>CLICK</Button>
          </Hint>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'variants',
      title: 'Тональности',
      description:
        '`variant` меняет цветовую схему подсказки: нейтральная, информационная, успех, предупреждение и ошибка.',
      code: '<div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>\n  <Hint content="Обычная подсказка" variant={HintVariant.DEFAULT}>\n    <Button variant={ButtonVariant.OUTLINE}>DEFAULT</Button>\n  </Hint>\n  <Hint content="Информация" variant={HintVariant.INFO}>\n    <Button variant={ButtonVariant.OUTLINE}>INFO</Button>\n  </Hint>\n  <Hint content="Успех" variant={HintVariant.SUCCESS}>\n    <Button variant={ButtonVariant.OUTLINE}>SUCCESS</Button>\n  </Hint>\n  <Hint content="Предупреждение" variant={HintVariant.WARNING}>\n    <Button variant={ButtonVariant.OUTLINE}>WARNING</Button>\n  </Hint>\n  <Hint content="Ошибка" variant={HintVariant.ERROR}>\n    <Button variant={ButtonVariant.OUTLINE}>ERROR</Button>\n  </Hint>\n</div>',
      render: () => (
        <div style={rowStyle}>
          <Hint content="Обычная подсказка" variant={HintVariant.DEFAULT}>
            <Button variant={ButtonVariant.OUTLINE}>DEFAULT</Button>
          </Hint>
          <Hint content="Информация" variant={HintVariant.INFO}>
            <Button variant={ButtonVariant.OUTLINE}>INFO</Button>
          </Hint>
          <Hint content="Успех" variant={HintVariant.SUCCESS}>
            <Button variant={ButtonVariant.OUTLINE}>SUCCESS</Button>
          </Hint>
          <Hint content="Предупреждение" variant={HintVariant.WARNING}>
            <Button variant={ButtonVariant.OUTLINE}>WARNING</Button>
          </Hint>
          <Hint content="Ошибка" variant={HintVariant.ERROR}>
            <Button variant={ButtonVariant.OUTLINE}>ERROR</Button>
          </Hint>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'placements',
      title: 'Позиции',
      description:
        '`placement` задаёт предпочтительное направление. При `positioningMode="autoFlip"` (по умолчанию) у границы вьюпорта направление меняется на противоположное.',
      code: '<div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>\n  <Hint content="Сверху" placement="top">\n    <Button variant={ButtonVariant.OUTLINE}>TOP</Button>\n  </Hint>\n  <Hint content="Снизу" placement="bottom">\n    <Button variant={ButtonVariant.OUTLINE}>BOTTOM</Button>\n  </Hint>\n  <Hint content="Слева" placement="left">\n    <Button variant={ButtonVariant.OUTLINE}>LEFT</Button>\n  </Hint>\n  <Hint content="Справа" placement="right">\n    <Button variant={ButtonVariant.OUTLINE}>RIGHT</Button>\n  </Hint>\n</div>',
      render: () => (
        <div style={rowStyle}>
          <Hint content="Сверху" placement={HintPosition.TOP}>
            <Button variant={ButtonVariant.OUTLINE}>TOP</Button>
          </Hint>
          <Hint content="Снизу" placement={HintPosition.BOTTOM}>
            <Button variant={ButtonVariant.OUTLINE}>BOTTOM</Button>
          </Hint>
          <Hint content="Слева" placement={HintPosition.LEFT}>
            <Button variant={ButtonVariant.OUTLINE}>LEFT</Button>
          </Hint>
          <Hint content="Справа" placement={HintPosition.RIGHT}>
            <Button variant={ButtonVariant.OUTLINE}>RIGHT</Button>
          </Hint>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'rich',
      title: 'Иконка, стрелка и футер',
      description:
        '`icon`, `footer` и `showArrow` превращают подсказку в полноценную карточку. `maxWidth` ограничивает ширину, `size` масштабирует текст.',
      code: '<Hint\n  content="Здесь хранятся черновики: их видно только вам."\n  icon={<Icon name="IconExInfoSquare" size="md" />}\n  footer={<span style={{ opacity: 0.7 }}>Подробнее в документации</span>}\n  showArrow\n  maxWidth={280}\n  size={Size.SM}\n>\n  <Button variant={ButtonVariant.LINE}>С иконкой</Button>\n</Hint>',
      render: () => (
        <Hint
          content="Здесь хранятся черновики: их видно только вам."
          icon={<Icon name="IconExInfoSquare" size={IconSize.MD} />}
          footer={<span style={{ opacity: 0.7 }}>Подробнее в документации</span>}
          showArrow
          maxWidth={280}
          size={Size.SM}
        >
          <Button variant={ButtonVariant.LINE}>С иконкой</Button>
        </Hint>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'tour',
      title: 'Шаг обучающего тура',
      description:
        '`tourStep` и `tourTotalSteps` добавляют счётчик, `showTourControls` — кнопки перехода. Триггер подсвечивается рамкой, поэтому шаг заметен без наведения.',
      code: '<Hint\n  content="Первый шаг знакомства: здесь настраивается профиль."\n  tourStep={1}\n  tourTotalSteps={3}\n  showTourControls\n  visibilityTrigger="click"\n  onTourNext={() => undefined}\n  onTourPrev={() => undefined}\n>\n  <Button variant={ButtonVariant.SECONDARY}>Тур</Button>\n</Hint>',
      render: () => (
        <Hint
          content="Первый шаг знакомства: здесь настраивается профиль."
          tourStep={1}
          tourTotalSteps={3}
          showTourControls
          visibilityTrigger={HintVisibilityTrigger.CLICK}
          onTourNext={() => undefined}
          onTourPrev={() => undefined}
        >
          <Button variant={ButtonVariant.SECONDARY}>Тур</Button>
        </Hint>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'variant',
      title: 'Тональность',
      description: 'Цветовая схема подсказки: нейтральная и четыре смысловых состояния.',
      columns: 3,
      items: [
        {
          id: 'default',
          title: 'DEFAULT',
          code: '<Hint content="Обычная подсказка" variant={HintVariant.DEFAULT}>\n  <Button variant={ButtonVariant.OUTLINE}>DEFAULT</Button>\n</Hint>',
          render: () => (
            <Hint content="Обычная подсказка" variant={HintVariant.DEFAULT}>
              <Button variant={ButtonVariant.OUTLINE}>DEFAULT</Button>
            </Hint>
          ),
        },
        {
          id: 'info',
          title: 'INFO',
          code: '<Hint content="Информация" variant={HintVariant.INFO}>\n  <Button variant={ButtonVariant.OUTLINE}>INFO</Button>\n</Hint>',
          render: () => (
            <Hint content="Информация" variant={HintVariant.INFO}>
              <Button variant={ButtonVariant.OUTLINE}>INFO</Button>
            </Hint>
          ),
        },
        {
          id: 'success',
          title: 'SUCCESS',
          code: '<Hint content="Успех" variant={HintVariant.SUCCESS}>\n  <Button variant={ButtonVariant.OUTLINE}>SUCCESS</Button>\n</Hint>',
          render: () => (
            <Hint content="Успех" variant={HintVariant.SUCCESS}>
              <Button variant={ButtonVariant.OUTLINE}>SUCCESS</Button>
            </Hint>
          ),
        },
        {
          id: 'warning',
          title: 'WARNING',
          code: '<Hint content="Предупреждение" variant={HintVariant.WARNING}>\n  <Button variant={ButtonVariant.OUTLINE}>WARNING</Button>\n</Hint>',
          render: () => (
            <Hint content="Предупреждение" variant={HintVariant.WARNING}>
              <Button variant={ButtonVariant.OUTLINE}>WARNING</Button>
            </Hint>
          ),
        },
        {
          id: 'error',
          title: 'ERROR',
          code: '<Hint content="Ошибка" variant={HintVariant.ERROR}>\n  <Button variant={ButtonVariant.OUTLINE}>ERROR</Button>\n</Hint>',
          render: () => (
            <Hint content="Ошибка" variant={HintVariant.ERROR}>
              <Button variant={ButtonVariant.OUTLINE}>ERROR</Button>
            </Hint>
          ),
        },
      ],
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    roles: ['tooltip'],
    requiredAttributes: ['role', 'id', 'aria-describedby'],
    keyboard: ['Tab', 'Enter', 'Space', 'Escape'],
    notes: [
      'Контент рендерится с `role="tooltip"`, `id` и `aria-live="polite"`, а в скрытом состоянии получает `aria-hidden`. Триггер связан с ним через `aria-describedby`.',
      'В режиме `visibilityTrigger="click"` триггер получает `tabIndex={0}`. В режиме `hover` он сам не фокусируется — подсказка показывается по `focus`/`blur` дочернего интерактивного элемента.',
      '`Escape` закрывает открытую подсказку; в click-режиме `Enter` и `Space` переключают её, а клик вне подсказки закрывает.',
      'Подсказка монтируется в `document.body` через портал: селекторы предка не работают, а внутри контейнера с `transform` координаты могут смещаться.',
      '`hintGroup` закрывает другие подсказки той же группы при открытии — удобно для ряда однотипных иконок в таблице.',
      '`loading` подменяет контент заглушкой, но состояние загрузки для скринридера отдельно не объявляется: если ожидание долгое, добавьте текст в `footer` или используйте `renderLoading` с `role="status"`.',
    ],
  },
  related: [
    { name: 'Tooltip', href: '/components/tooltip' },
    { name: 'Button', href: '/components/button' },
    { name: 'Icon', href: '/components/icon' },
  ],
});
