import { useState } from 'react';
import { Carousel } from './Carousel';
import { Size } from '../../../types/sizes';
import {
  CarouselAnimation,
  CarouselDotsPosition,
  CarouselNavigation,
  CarouselOrientation,
  CarouselProgressBarPosition,
} from '../../../types/ui';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

const demoSlides = [
  {
    id: 'mountains',
    label: 'Горы',
    caption: 'Горный пейзаж на рассвете',
    background: 'linear-gradient(135deg, #1e3a5f, #4a90d9)',
  },
  {
    id: 'forest',
    label: 'Лес',
    caption: 'Тропа в хвойном лесу',
    background: 'linear-gradient(135deg, #1b4332, #40916c)',
  },
  {
    id: 'coast',
    label: 'Берег',
    caption: 'Океанский берег с волнами',
    background: 'linear-gradient(135deg, #0077b6, #90e0ef)',
  },
  {
    id: 'aurora',
    label: 'Сияние',
    caption: 'Северное сияние над снегом',
    background: 'linear-gradient(135deg, #240046, #7b2cbf)',
  },
];

const slideLabelStyle = {
  display: 'flex',
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  color: '#ffffff',
  fontSize: 22,
  fontWeight: 600,
  letterSpacing: '0.02em',
} as const;

const demoSlideElements = demoSlides.map((slide) => (
  <Carousel.Slide key={slide.id} slideId={slide.id} slideLabel={slide.label}>
    <div style={{ ...slideLabelStyle, background: slide.background }}>{slide.label}</div>
    <Carousel.Caption>{slide.caption}</Carousel.Caption>
  </Carousel.Slide>
));

export default defineComponentDocs({
  meta: {
    name: 'Carousel',
    group: 'Data Display',
    platform: 'web',
    since: '0.2.4',
    status: 'stable',
    description:
      'Карусель изображений и произвольного контента: слайды `Carousel.Slide` с изображением, подписью, оверлеями или своей вёрсткой. Поддерживает семь анимаций смены (slide, fade, scale, coverflow, flip, stack, parallax), стрелки, точки, миниатюры, полосу прогресса, автопрокрутку с паузой по наведению, свайп, полноэкранный просмотр, зацикливание и случайный порядок. Слайды можно задавать детьми или массивом `items`.',
  },
  examples: [
    {
      id: 'base',
      title: 'Базовая карусель',
      description:
        'Стрелки и точки включены по умолчанию (`navigation="both"`), `loop` зацикливает переходы. Область слайдов по умолчанию имеет соотношение `16 / 9`.',
      code: `<Carousel aria-label="Галерея" loop>
  <Carousel.Slide slideLabel="Горы">
    <div
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        fontSize: 22,
        background: "linear-gradient(135deg, #1e3a5f, #4a90d9)",
      }}
    >
      Горы
    </div>
    <Carousel.Caption>Горный пейзаж на рассвете</Carousel.Caption>
  </Carousel.Slide>
  <Carousel.Slide slideLabel="Лес">
    <div
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        fontSize: 22,
        background: "linear-gradient(135deg, #1b4332, #40916c)",
      }}
    >
      Лес
    </div>
    <Carousel.Caption>Тропа в хвойном лесу</Carousel.Caption>
  </Carousel.Slide>
</Carousel>`,
      render: () => (
        <Carousel aria-label="Галерея" loop>
          {demoSlideElements}
        </Carousel>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'controls',
      title: 'Расположение контролов',
      description:
        '`dotsPosition="outer"` выносит точки под область слайдов, `navigation="arrows"` оставляет только стрелки, `navigation="none"` убирает видимые контролы, сохраняя клавиатуру и свайп.',
      code: `<Carousel
  aria-label="Галерея с внешними точками"
  navigation="both"
  dotsPosition="outer"
  loop
>
  <Carousel.Slide slideLabel="Первый">
    <div style={{ flex: 1, background: "#1e3a5f" }} />
  </Carousel.Slide>
  <Carousel.Slide slideLabel="Второй">
    <div style={{ flex: 1, background: "#1b4332" }} />
  </Carousel.Slide>
</Carousel>`,
      render: () => (
        <Carousel
          aria-label="Галерея с внешними точками"
          navigation={CarouselNavigation.BOTH}
          dotsPosition={CarouselDotsPosition.OUTER}
          loop
        >
          {demoSlideElements}
        </Carousel>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'animations',
      title: 'Анимация смены',
      description:
        '`animation` задаёт эффект перехода: горизонтальный сдвиг, затухание, масштаб, 3D coverflow, flip, stack или slide с parallax-слоями. `animationDuration` управляет длительностью, при `prefers-reduced-motion` переход отключается.',
      code: `<Carousel aria-label="Карусель с затуханием" animation="fade" loop>
  <Carousel.Slide slideLabel="Первый">
    <div style={{ flex: 1, background: "#1e3a5f" }}>Первый</div>
  </Carousel.Slide>
  <Carousel.Slide slideLabel="Второй">
    <div style={{ flex: 1, background: "#1b4332" }}>Второй</div>
  </Carousel.Slide>
</Carousel>`,
      render: () => (
        <Carousel aria-label="Карусель с затуханием" animation={CarouselAnimation.FADE} loop>
          {demoSlideElements}
        </Carousel>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'autoplay',
      title: 'Автопрокрутка',
      description:
        '`autoplay` и `autoplayInterval` включают автоматическую смену. `pauseOnHover` и `pauseOnFocus` останавливают её при наведении и фокусе, а `showAutoplayProgress` показывает линейный прогресс до следующего слайда и кнопку паузы.',
      code: `<Carousel
  aria-label="Автоматическая галерея"
  autoplay
  autoplayInterval={3000}
  pauseOnHover
  pauseOnFocus
  showAutoplayProgress
  loop
>
  <Carousel.Slide slideLabel="Первый">
    <div style={{ flex: 1, background: "#1e3a5f" }}>Первый</div>
  </Carousel.Slide>
  <Carousel.Slide slideLabel="Второй">
    <div style={{ flex: 1, background: "#1b4332" }}>Второй</div>
  </Carousel.Slide>
</Carousel>`,
      render: () => (
        <Carousel
          aria-label="Автоматическая галерея"
          autoplay
          autoplayInterval={3000}
          pauseOnHover
          pauseOnFocus
          showAutoplayProgress
          loop
        >
          {demoSlideElements}
        </Carousel>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'progress',
      title: 'Полоса прогресса',
      description:
        '`showProgressBar` рисует сегментированную полосу по числу слайдов; `progressBarPosition` выбирает положение поверх слайдов или под ними. Полоса декоративная, а текущий слайд объявляется через `aria-label` группы.',
      code: `<Carousel
  aria-label="Галерея с полосой прогресса"
  showProgressBar
  progressBarPosition="outer"
  loop
>
  <Carousel.Slide slideLabel="Первый">
    <div style={{ flex: 1, background: "#1e3a5f" }}>Первый</div>
  </Carousel.Slide>
  <Carousel.Slide slideLabel="Второй">
    <div style={{ flex: 1, background: "#1b4332" }}>Второй</div>
  </Carousel.Slide>
</Carousel>`,
      render: () => (
        <Carousel
          aria-label="Галерея с полосой прогресса"
          showProgressBar
          progressBarPosition={CarouselProgressBarPosition.OUTER}
          loop
        >
          {demoSlideElements}
        </Carousel>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'captions',
      title: 'Подписи слайдов',
      description:
        '`Carousel.Caption` показывает подпись под содержимым слайда. `showCaption={false}` скрывает все подписи, не удаляя их из разметки слайда — так подпись перестаёт занимать место, но остаётся в данных для колбэков.',
      code: `<Carousel aria-label="Галерея без подписей" showCaption={false} loop>
  <Carousel.Slide slideLabel="Первый">
    <div style={{ flex: 1, background: "#1e3a5f" }} />
    <Carousel.Caption>Скрытая подпись</Carousel.Caption>
  </Carousel.Slide>
  <Carousel.Slide slideLabel="Второй">
    <div style={{ flex: 1, background: "#1b4332" }} />
    <Carousel.Caption>Скрытая подпись</Carousel.Caption>
  </Carousel.Slide>
</Carousel>`,
      render: () => (
        <Carousel aria-label="Галерея без подписей" showCaption={false} loop>
          {demoSlideElements}
        </Carousel>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'vertical',
      title: 'Вертикальная карусель',
      description:
        '`orientation="vertical"` меняет направление прокрутки и стрелок на вертикальное. Без `aspectRatio` задайте `height`, иначе область схлопнется по содержимому. Клавиши `↑`/`↓` и `←`/`→` работают в обеих ориентациях.',
      code: `<div style={{ maxWidth: 480 }}>
  <Carousel aria-label="Вертикальная галерея" orientation="vertical" height={360}>
    <Carousel.Slide slideLabel="Первый">
      <div style={{ flex: 1, background: "#1e3a5f" }}>Первый</div>
    </Carousel.Slide>
    <Carousel.Slide slideLabel="Второй">
      <div style={{ flex: 1, background: "#1b4332" }}>Второй</div>
    </Carousel.Slide>
  </Carousel>
</div>`,
      render: () => (
        <div style={{ maxWidth: 480 }}>
          <Carousel
            aria-label="Вертикальная галерея"
            orientation={CarouselOrientation.VERTICAL}
            height={360}
          >
            {demoSlideElements}
          </Carousel>
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'controlled',
      title: 'Управляемый активный слайд',
      description:
        '`activeIndex` и `onActiveIndexChange` переводят карусель в управляемый режим: активный слайд задаётся снаружи. Альтернатива — `activeSlideId` / `defaultSlideId`, когда нужен стабильный идентификатор `<Carousel.Slide slideId>`, а не позиция.',
      code: `<Carousel aria-label="Управляемая галерея" activeIndex={1} loop>
  <Carousel.Slide slideLabel="Первый">
    <div style={{ flex: 1, background: "#1e3a5f" }}>Первый</div>
  </Carousel.Slide>
  <Carousel.Slide slideLabel="Второй">
    <div style={{ flex: 1, background: "#1b4332" }}>Второй</div>
  </Carousel.Slide>
</Carousel>`,
      render: () => {
        const [activeIndex, setActiveIndex] = useState(0);
        return (
          <div style={{ display: 'grid', gap: 12 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {demoSlides.map((slide, index) => (
                <button key={slide.id} type="button" onClick={() => setActiveIndex(index)}>
                  {slide.label}
                </button>
              ))}
            </div>
            <Carousel
              aria-label="Управляемая галерея"
              activeIndex={activeIndex}
              onActiveIndexChange={setActiveIndex}
            >
              {demoSlideElements}
            </Carousel>
          </div>
        );
      },
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'fullscreen',
      title: 'Полноэкранный просмотр',
      description:
        '`fullscreen` добавляет кнопку разворота активного слайда. Оверлей с `role="dialog"` закрывается по `Escape`, кнопке закрытия и клику по затемнению, навигация стрелками и `loop` внутри него сохраняются.',
      code: `<Carousel aria-label="Галерея с полноэкранным просмотром" fullscreen loop>
  <Carousel.Slide slideLabel="Первый">
    <div style={{ flex: 1, background: "#1e3a5f" }}>Первый</div>
  </Carousel.Slide>
  <Carousel.Slide slideLabel="Второй">
    <div style={{ flex: 1, background: "#1b4332" }}>Второй</div>
  </Carousel.Slide>
</Carousel>`,
      render: () => (
        <Carousel aria-label="Галерея с полноэкранным просмотром" fullscreen loop>
          {demoSlideElements}
        </Carousel>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'random',
      title: 'Случайный порядок',
      description:
        '`random` перемешивает слайды при монтировании и при смене набора, `randomSeed` делает перемешивание воспроизводимым. Перемешивается только порядок отображения — индексы в `onActiveIndexChange` идут по исходному массиву.',
      code: `<Carousel aria-label="Карусель со случайным порядком" random randomSeed={7} loop>
  <Carousel.Slide slideLabel="Первый">
    <div style={{ flex: 1, background: "#1e3a5f" }}>Первый</div>
  </Carousel.Slide>
  <Carousel.Slide slideLabel="Второй">
    <div style={{ flex: 1, background: "#1b4332" }}>Второй</div>
  </Carousel.Slide>
  <Carousel.Slide slideLabel="Третий">
    <div style={{ flex: 1, background: "#0077b6" }}>Третий</div>
  </Carousel.Slide>
</Carousel>`,
      render: () => (
        <Carousel aria-label="Карусель со случайным порядком" random randomSeed={7} loop>
          {demoSlideElements}
        </Carousel>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'animation',
      title: 'Анимация',
      columns: 2,
      items: [
        {
          id: 'slide',
          title: 'Slide',
          code: '<Carousel aria-label="Slide" animation="slide" />',
          render: () => (
            <Carousel aria-label="Slide" animation={CarouselAnimation.SLIDE}>
              {demoSlideElements}
            </Carousel>
          ),
        },
        {
          id: 'fade',
          title: 'Fade',
          code: '<Carousel aria-label="Fade" animation="fade" />',
          render: () => (
            <Carousel aria-label="Fade" animation={CarouselAnimation.FADE}>
              {demoSlideElements}
            </Carousel>
          ),
        },
        {
          id: 'scale',
          title: 'Scale',
          code: '<Carousel aria-label="Scale" animation="scale" />',
          render: () => (
            <Carousel aria-label="Scale" animation={CarouselAnimation.SCALE}>
              {demoSlideElements}
            </Carousel>
          ),
        },
        {
          id: 'coverflow',
          title: 'Coverflow',
          code: '<Carousel aria-label="Coverflow" animation="coverflow" />',
          render: () => (
            <Carousel aria-label="Coverflow" animation={CarouselAnimation.COVERFLOW}>
              {demoSlideElements}
            </Carousel>
          ),
        },
        {
          id: 'flip',
          title: 'Flip',
          code: '<Carousel aria-label="Flip" animation="flip" />',
          render: () => (
            <Carousel aria-label="Flip" animation={CarouselAnimation.FLIP}>
              {demoSlideElements}
            </Carousel>
          ),
        },
        {
          id: 'stack',
          title: 'Stack',
          code: '<Carousel aria-label="Stack" animation="stack" />',
          render: () => (
            <Carousel aria-label="Stack" animation={CarouselAnimation.STACK}>
              {demoSlideElements}
            </Carousel>
          ),
        },
        {
          id: 'parallax',
          title: 'Parallax',
          code: '<Carousel aria-label="Parallax" animation="parallax" />',
          render: () => (
            <Carousel aria-label="Parallax" animation={CarouselAnimation.PARALLAX}>
              {demoSlideElements}
            </Carousel>
          ),
        },
      ],
    },
    {
      id: 'navigation',
      title: 'Навигация',
      columns: 2,
      items: [
        {
          id: 'both',
          title: 'Стрелки и точки',
          code: '<Carousel aria-label="Стрелки и точки" navigation="both" />',
          render: () => (
            <Carousel aria-label="Стрелки и точки" navigation={CarouselNavigation.BOTH}>
              {demoSlideElements}
            </Carousel>
          ),
        },
        {
          id: 'arrows',
          title: 'Только стрелки',
          code: '<Carousel aria-label="Только стрелки" navigation="arrows" />',
          render: () => (
            <Carousel aria-label="Только стрелки" navigation={CarouselNavigation.ARROWS}>
              {demoSlideElements}
            </Carousel>
          ),
        },
        {
          id: 'dots',
          title: 'Только точки',
          code: '<Carousel aria-label="Только точки" navigation="dots" />',
          render: () => (
            <Carousel aria-label="Только точки" navigation={CarouselNavigation.DOTS}>
              {demoSlideElements}
            </Carousel>
          ),
        },
        {
          id: 'none',
          title: 'Без контролов',
          code: '<Carousel aria-label="Без контролов" navigation="none" />',
          render: () => (
            <Carousel aria-label="Без контролов" navigation={CarouselNavigation.NONE}>
              {demoSlideElements}
            </Carousel>
          ),
        },
      ],
    },
    {
      id: 'dots-position',
      title: 'Положение точек',
      columns: 2,
      items: [
        {
          id: 'inner',
          title: 'Поверх слайда',
          code: '<Carousel aria-label="Точки поверх" dotsPosition="inner" />',
          render: () => (
            <Carousel aria-label="Точки поверх" dotsPosition={CarouselDotsPosition.INNER}>
              {demoSlideElements}
            </Carousel>
          ),
        },
        {
          id: 'outer',
          title: 'Под слайдом',
          code: '<Carousel aria-label="Точки под слайдом" dotsPosition="outer" />',
          render: () => (
            <Carousel aria-label="Точки под слайдом" dotsPosition={CarouselDotsPosition.OUTER}>
              {demoSlideElements}
            </Carousel>
          ),
        },
      ],
    },
    {
      id: 'size',
      title: 'Размер контролов',
      columns: 2,
      items: [
        {
          id: 'sm',
          title: 'SM',
          code: '<Carousel aria-label="SM" size="SM" />',
          render: () => (
            <Carousel aria-label="SM" size={Size.SM}>
              {demoSlideElements}
            </Carousel>
          ),
        },
        {
          id: 'md',
          title: 'MD (по умолчанию)',
          code: '<Carousel aria-label="MD" size="MD" />',
          render: () => (
            <Carousel aria-label="MD" size={Size.MD}>
              {demoSlideElements}
            </Carousel>
          ),
        },
        {
          id: 'lg',
          title: 'LG',
          code: '<Carousel aria-label="LG" size="LG" />',
          render: () => (
            <Carousel aria-label="LG" size={Size.LG}>
              {demoSlideElements}
            </Carousel>
          ),
        },
      ],
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    roles: ['region', 'group', 'dialog'],
    requiredAttributes: ['aria-label'],
    keyboard: [
      'Root получает `tabIndex=0` при `keyboardEnabled` (по умолчанию). `←`/`→` и `↑`/`↓` — предыдущий и следующий слайд.',
      '`Home` и `End` переводят на первый и последний слайд, с учётом `loop`.',
      '`Escape` закрывает полноэкранный оверлей; фокус удерживается внутри диалога и возвращается на кнопку открытия.',
    ],
    notes: [
      '`aria-label` обязателен: корень объявлен как `role="region"` с `aria-roledescription="carousel"`, и без подписи скринридер не объяснит, что это за область.',
      'Каждый слайд — `role="group"` с `aria-roledescription="slide"`; неактивные слайды помечены `aria-hidden` и уходят из дерева доступности, поэтому важный текст не должен жить только на скрытом слайде.',
      'Подпись слайда берётся из `slideLabel`, иначе генерируется «Слайд N из M». Для содержательных слайдов задавайте `slideLabel`, чтобы переход объявлялся осмысленно.',
      'Пока идёт автопрокрутка, корень имеет `aria-live="off"` иначе смена слайдов перебивала бы работу скринридера; при паузе — `polite`. Кнопка паузы/запуска имеет собственную подпись.',
      'Точки — кнопки с `aria-label` «Слайд N» и `aria-current="true"` у активной. Для составных подписей переопределяйте `slideDotAriaLabel` и `dotsListAriaLabel`.',
      'Полноэкранный просмотр — `role="dialog"` с ловушкой фокуса: модальность блокирует остальную страницу, поэтому `fullscreen` стоит включать только там, где просмотр действительно нужен.',
      'Свайп работает через pointer-события и не заменяет клавиатуру: при `swipeEnabled={false}` управление стрелками и контролами остаётся.',
      'При `random` меняется только порядок отображения; `onActiveIndexChange` сообщает индекс в исходном массиве, а `slides` в событиях `onSlideChange` содержат `slideId` для стабильной идентификации.',
      'При `prefers-reduced-motion` переходы отключаются, автопрокрутка не должна считаться заменой ручной навигации — оставляйте видимые контролы.',
    ],
  },
  related: [
    { name: 'Card', href: '/components/card', reason: 'Контент слайда часто собирают из карточек' },
    { name: 'Grid', href: '/components/grid', reason: 'Сетка для раскладки нескольких каруселей' },
  ],
});
