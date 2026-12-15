import { Rating } from './Rating';
import { RatingVariant } from '../../../types/ui';
import { Size } from '../../../types/sizes';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Rating',
    group: 'Data Display',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Оценка по шкале в четырёх визуальных вариантах: `icons` (звёзды с частичной заливкой), `bar` (полоса), `faces` (лица настроения) и `dots` (точки). Работает контролируемо через `value` и неконтролируемо через `defaultValue`, поддерживает дробный шаг `precision`, произвольный верх шкалы `max`, режимы `readOnly` и `disabled`, а также сброс значения повторным кликом при `clearable`.',
  },
  examples: [
    {
      id: 'base',
      title: 'Базовый рейтинг',
      description:
        'По умолчанию это `icons` с пятью звёздами и шагом 1. Без `value` компонент неконтролируемый: `defaultValue` задаёт стартовую оценку, а клик и стрелки клавиатуры меняют её самостоятельно.',
      code: '<Rating defaultValue={3} />',
      render: () => <Rating defaultValue={3} />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'variants',
      title: 'Четыре визуальных варианта',
      description:
        '`variant` переключает представление: `icons` — звёзды с частичной заливкой, `bar` — полоса, `faces` — лица настроения, `dots` — сегменты. Логика значения, клавиатура и `onChange` у всех вариантов общие.',
      code: '<div style={{ display: "flex", flexDirection: "column", gap: 16 }}>\n  <Rating variant={RatingVariant.BAR} defaultValue={3} />\n  <Rating variant={RatingVariant.FACES} defaultValue={3} />\n  <Rating variant={RatingVariant.DOTS} defaultValue={3} />\n  <Rating variant={RatingVariant.ICONS} defaultValue={3} />\n</div>',
      render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Rating variant={RatingVariant.BAR} defaultValue={3} />
          <Rating variant={RatingVariant.FACES} defaultValue={3} />
          <Rating variant={RatingVariant.DOTS} defaultValue={3} />
          <Rating variant={RatingVariant.ICONS} defaultValue={3} />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'precision',
      title: 'Дробный шаг',
      description:
        '`precision={0.5}` делит каждую звезду на две зоны и разрешает оценки вида 2.5. Значение округляется к ближайшему шагу, а `showValueLabel` выводит число рядом со шкалой.',
      code: '<Rating precision={0.5} defaultValue={2.5} showValueLabel />',
      render: () => <Rating precision={0.5} defaultValue={2.5} showValueLabel />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'max',
      title: 'Своя шкала',
      description:
        '`max` задаёт верх шкалы: здесь десять звёзд и оценка 7 из 10. Для варианта `faces` набор из пяти лиц равномерно пересобирается под нужное количество.',
      code: '<Rating max={10} defaultValue={7} showValueLabel />',
      render: () => <Rating max={10} defaultValue={7} showValueLabel />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'colors',
      title: 'Цветовые шкалы',
      description:
        '`colorScale` управляет заливкой. `default` — обычный акцентный цвет темы, `traffic` — интерполяция по шкале «плохо → хорошо», массив цветов задаёт собственные опорные точки. У варианта `bar` шкала `traffic` включена по умолчанию.',
      code: '<div style={{ display: "flex", flexDirection: "column", gap: 16 }}>\n  <Rating variant="bar" colorScale="default" defaultValue={3} />\n  <Rating variant="bar" colorScale="traffic" defaultValue={3} />\n  <Rating variant="dots" colorScale={["#d92d20", "#f79009", "#12b76a"]} defaultValue={4} />\n</div>',
      render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Rating variant={RatingVariant.BAR} colorScale="default" defaultValue={3} />
          <Rating variant={RatingVariant.BAR} colorScale="traffic" defaultValue={3} />
          <Rating
            variant={RatingVariant.DOTS}
            colorScale={['#d92d20', '#f79009', '#12b76a']}
            defaultValue={4}
          />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'readonly-disabled',
      title: 'Только чтение и блокировка',
      description:
        '`readOnly` убирает взаимодействие, но оставляет семантику значения: корень получает `role="img"` и подпись «Оценка N из M». `disabled` дополнительно гасит цвета, но роли и подписи не оставляет — для отображения готовой оценки используйте `readOnly`.',
      code: '<div style={{ display: "flex", gap: 32, alignItems: "center" }}>\n  <Rating value={4} readOnly />\n  <Rating defaultValue={4} disabled />\n</div>',
      render: () => (
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
          <Rating value={4} readOnly />
          <Rating defaultValue={4} disabled />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'faces-range',
      title: 'Диапазон у лиц',
      description:
        'У варианта `faces` включён `highlightSelectedOnly`: подсвечивается только точно выбранное лицо. С `highlightSelectedOnly={false}` подсвечивается весь диапазон до выбранной оценки, а остальные лица приглушаются.',
      code: '<Rating variant="faces" defaultValue={5} highlightSelectedOnly={false} />',
      render: () => (
        <Rating variant={RatingVariant.FACES} defaultValue={5} highlightSelectedOnly={false} />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'clearable',
      title: 'Сброс значения',
      description:
        'С `clearable` повторный клик (или `Enter` на выбранной радиокнопке) по текущей оценке сбрасывает её в `null`. В подписи значения появляется «—», а `onChange` получает `null`.',
      code: '<Rating defaultValue={4} clearable showValueLabel />',
      render: () => <Rating defaultValue={4} clearable showValueLabel />,
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'variants',
      title: 'Вариант',
      items: [
        {
          id: 'icons',
          title: 'icons (по умолчанию)',
          code: '<Rating variant="icons" defaultValue={3} />',
          render: () => <Rating variant={RatingVariant.ICONS} defaultValue={3} />,
        },
        {
          id: 'bar',
          title: 'bar',
          code: '<Rating variant="bar" defaultValue={3} />',
          render: () => <Rating variant={RatingVariant.BAR} defaultValue={3} />,
        },
        {
          id: 'faces',
          title: 'faces',
          code: '<Rating variant="faces" defaultValue={3} />',
          render: () => <Rating variant={RatingVariant.FACES} defaultValue={3} />,
        },
        {
          id: 'dots',
          title: 'dots',
          code: '<Rating variant="dots" defaultValue={3} />',
          render: () => <Rating variant={RatingVariant.DOTS} defaultValue={3} />,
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
          code: '<Rating size="SM" defaultValue={3} />',
          render: () => <Rating size={Size.SM} defaultValue={3} />,
        },
        {
          id: 'md',
          title: 'MD (по умолчанию)',
          code: '<Rating size="MD" defaultValue={3} />',
          render: () => <Rating size={Size.MD} defaultValue={3} />,
        },
        {
          id: 'lg',
          title: 'LG',
          code: '<Rating size="LG" defaultValue={3} />',
          render: () => <Rating size={Size.LG} defaultValue={3} />,
        },
      ],
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    notes: [
      'В вариантах `icons`, `faces` и `dots` интерактивный рейтинг — это `radiogroup` с `aria-label="Рейтинг"`: каждый шаг представлен скрытым `input[type="radio"]`, подпись берётся из `getLabelText` (по умолчанию «3 балла»). Внутри группы работают стандартные клавиши radio: стрелки переводят выбор, `Tab` уходит из группы.',
      'Вариант `bar` использует `role="slider"` с `aria-valuemin`, `aria-valuemax`, `aria-valuenow` и подписью из `getLabelText`. Клавиши: `ArrowRight`/`ArrowUp` — плюс шаг, `ArrowLeft`/`ArrowDown` — минус шаг, `Home` — ноль (или `null` при `clearable`), `End` — максимум.',
      'При `readOnly` корень получает `role="img"` и подпись «Оценка 4 из 5» (или «Без оценки»). У варианта `bar` подпись с значением висит на самом треке.',
      'При `disabled` без `readOnly` интерактивные роли и скрытые радиокнопки не рендерятся, а своей подписи у корня нет — значение не объявляется скринридером. Для отображения уже выставленной оценки используйте `readOnly`, а `disabled` оставляйте для элементов, которые станут доступны позже.',
      '`precision` влияет на `icons` (каждая звезда делится на зоны) и на `bar` (шаг клавиш и клика). Варианты `faces` и `dots` всегда работают с шагом 1.',
      '`onHoverChange` даёт предварительное значение при наведении — визуальный отклик, который не озвучивается и не должен нести единственный смысл.',
      'SVG-лица в варианте `faces` помечены `aria-hidden`, поэтому смысл передачи оценки полностью лежит на `aria-label` радиокнопки из `getLabelText`. Подпись по умолчанию склоняется по числу и форматирует дробные с запятой («1 балл», «2 балла», «5 баллов», «2,5 балла»). Если оценка значима, задайте осмысленные подписи через `getLabelText`, а не оставляйте «1 балл…5 баллов».',
    ],
  },
  related: [
    { name: 'Avatar', href: '/components/avatar' },
    { name: 'Badge', href: '/components/badge' },
    { name: 'Progress', href: '/components/progress' },
  ],
});
