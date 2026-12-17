import type { Meta, StoryObj } from '@storybook/react';
import { Carousel } from './Carousel';
import docs from './Carousel.docs';

const buildDslDocsDescription = () => {
  const sections: string[] = [];

  if (docs.meta.description?.trim()) {
    sections.push(docs.meta.description.trim());
  }

  if (docs.meta.deprecated?.since) {
    const replacement = docs.meta.deprecated.replacement
      ? ` Замена: ${docs.meta.deprecated.replacement}.`
      : '';
    const reason = docs.meta.deprecated.reason ? ` Причина: ${docs.meta.deprecated.reason}.` : '';
    sections.push(`**Deprecated since ${docs.meta.deprecated.since}.**${reason}${replacement}`);
  }

  if (docs.a11y) {
    const a11yLines: string[] = [];
    if (docs.a11y.roles?.length) a11yLines.push(`- Roles: ${docs.a11y.roles.join(', ')}`);
    if (docs.a11y.requiredAttributes?.length) {
      a11yLines.push(`- Required attributes: ${docs.a11y.requiredAttributes.join(', ')}`);
    }
    if (docs.a11y.keyboard?.length) a11yLines.push(`- Keyboard: ${docs.a11y.keyboard.join('; ')}`);
    if (docs.a11y.notes?.length) a11yLines.push(`- Notes: ${docs.a11y.notes.join('; ')}`);
    if (a11yLines.length > 0) {
      sections.push(`### Accessibility\n${a11yLines.join('\n')}`);
    }
  }

  if (docs.related?.length) {
    const relatedLines = docs.related.map(
      (item) => `- [${item.name}](${item.href})${item.reason ? ` — ${item.reason}` : ''}`,
    );
    sections.push(`### Related\n${relatedLines.join('\n')}`);
  }

  if (docs.props) {
    const modeLine = `Mode: ${docs.props.mode}`;
    const includeLine = docs.props.include?.length
      ? `Included: ${docs.props.include.join(', ')}`
      : null;
    const excludeLine = docs.props.exclude?.length
      ? `Excluded: ${docs.props.exclude.join(', ')}`
      : null;
    const manualLine = docs.props.manual?.length
      ? `Manual props: ${docs.props.manual.length}`
      : null;
    const manualItems = docs.props.manual?.length
      ? docs.props.manual.map((prop) => {
          const required = prop.required ? ' required' : '';
          const deprecated = prop.deprecated ? ' deprecated' : '';
          const defaultValue = prop.defaultValue ? ` (default: ${prop.defaultValue})` : '';
          const description = prop.description ? ` — ${prop.description}` : '';
          return `- \`${prop.name}\` (${prop.type})${required}${deprecated}${defaultValue}${description}`;
        })
      : [];
    const propsLines = [modeLine, includeLine, excludeLine, manualLine, ...manualItems].filter(
      Boolean,
    );
    sections.push(`### Props source\n${propsLines.join('\n')}`);
  }

  return sections.join('\n\n');
};

const meta: Meta<typeof Carousel> = {
  title: 'UI Kit (DSL)/Data Display/Carousel',
  component: Carousel,
  tags: ['autodocs', 'dsl-generated'],
  parameters: {
    docs: { description: { component: buildDslDocsDescription() } },
    dsl: {
      platform: docs.meta.platform,
      since: docs.meta.since,
      status: docs.meta.status,
      deprecated: docs.meta.deprecated ?? null,
      props: docs.props ?? null,
      a11y: docs.a11y ?? null,
      related: docs.related ?? null,
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  name: 'Базовая карусель',
  render: docs.examples[0].render,
  parameters: {
    layout: 'padded',
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: 'block',
      themes: ['theme', 'colorMode'],
      showCode: true,
    },
    docs: {
      description: {
        story:
          'Стрелки и точки включены по умолчанию (`navigation="both"`), `loop` зацикливает переходы. Область слайдов по умолчанию имеет соотношение `16 / 9`.',
      },
      source: {
        type: 'code',
        code: '<Carousel aria-label="Галерея" loop>\n  <Carousel.Slide slideLabel="Горы">\n    <div\n      style={{\n        flex: 1,\n        display: "flex",\n        alignItems: "center",\n        justifyContent: "center",\n        color: "#fff",\n        fontSize: 22,\n        background: "linear-gradient(135deg, #1e3a5f, #4a90d9)",\n      }}\n    >\n      Горы\n    </div>\n    <Carousel.Caption>Горный пейзаж на рассвете</Carousel.Caption>\n  </Carousel.Slide>\n  <Carousel.Slide slideLabel="Лес">\n    <div\n      style={{\n        flex: 1,\n        display: "flex",\n        alignItems: "center",\n        justifyContent: "center",\n        color: "#fff",\n        fontSize: 22,\n        background: "linear-gradient(135deg, #1b4332, #40916c)",\n      }}\n    >\n      Лес\n    </div>\n    <Carousel.Caption>Тропа в хвойном лесу</Carousel.Caption>\n  </Carousel.Slide>\n</Carousel>',
        language: 'tsx',
      },
    },
  },
};

export const Controls: Story = {
  name: 'Расположение контролов',
  render: docs.examples[1].render,
  parameters: {
    layout: 'padded',
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: 'block',
      themes: ['theme', 'colorMode'],
      showCode: true,
    },
    docs: {
      description: {
        story:
          '`dotsPosition="outer"` выносит точки под область слайдов, `navigation="arrows"` оставляет только стрелки, `navigation="none"` убирает видимые контролы, сохраняя клавиатуру и свайп.',
      },
      source: {
        type: 'code',
        code: '<Carousel\n  aria-label="Галерея с внешними точками"\n  navigation="both"\n  dotsPosition="outer"\n  loop\n>\n  <Carousel.Slide slideLabel="Первый">\n    <div style={{ flex: 1, background: "#1e3a5f" }} />\n  </Carousel.Slide>\n  <Carousel.Slide slideLabel="Второй">\n    <div style={{ flex: 1, background: "#1b4332" }} />\n  </Carousel.Slide>\n</Carousel>',
        language: 'tsx',
      },
    },
  },
};

export const Animations: Story = {
  name: 'Анимация смены',
  render: docs.examples[2].render,
  parameters: {
    layout: 'padded',
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: 'block',
      themes: ['theme', 'colorMode'],
      showCode: true,
    },
    docs: {
      description: {
        story:
          '`animation` задаёт эффект перехода: горизонтальный сдвиг, затухание, масштаб, 3D coverflow, flip, stack или slide с parallax-слоями. `animationDuration` управляет длительностью, при `prefers-reduced-motion` переход отключается.',
      },
      source: {
        type: 'code',
        code: '<Carousel aria-label="Карусель с затуханием" animation="fade" loop>\n  <Carousel.Slide slideLabel="Первый">\n    <div style={{ flex: 1, background: "#1e3a5f" }}>Первый</div>\n  </Carousel.Slide>\n  <Carousel.Slide slideLabel="Второй">\n    <div style={{ flex: 1, background: "#1b4332" }}>Второй</div>\n  </Carousel.Slide>\n</Carousel>',
        language: 'tsx',
      },
    },
  },
};

export const Autoplay: Story = {
  name: 'Автопрокрутка',
  render: docs.examples[3].render,
  parameters: {
    layout: 'padded',
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: 'block',
      themes: ['theme', 'colorMode'],
      showCode: true,
    },
    docs: {
      description: {
        story:
          '`autoplay` и `autoplayInterval` включают автоматическую смену. `pauseOnHover` и `pauseOnFocus` останавливают её при наведении и фокусе, а `showAutoplayProgress` показывает линейный прогресс до следующего слайда и кнопку паузы.',
      },
      source: {
        type: 'code',
        code: '<Carousel\n  aria-label="Автоматическая галерея"\n  autoplay\n  autoplayInterval={3000}\n  pauseOnHover\n  pauseOnFocus\n  showAutoplayProgress\n  loop\n>\n  <Carousel.Slide slideLabel="Первый">\n    <div style={{ flex: 1, background: "#1e3a5f" }}>Первый</div>\n  </Carousel.Slide>\n  <Carousel.Slide slideLabel="Второй">\n    <div style={{ flex: 1, background: "#1b4332" }}>Второй</div>\n  </Carousel.Slide>\n</Carousel>',
        language: 'tsx',
      },
    },
  },
};

export const Progress: Story = {
  name: 'Полоса прогресса',
  render: docs.examples[4].render,
  parameters: {
    layout: 'padded',
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: 'block',
      themes: ['theme', 'colorMode'],
      showCode: true,
    },
    docs: {
      description: {
        story:
          '`showProgressBar` рисует сегментированную полосу по числу слайдов; `progressBarPosition` выбирает положение поверх слайдов или под ними. Полоса декоративная, а текущий слайд объявляется через `aria-label` группы.',
      },
      source: {
        type: 'code',
        code: '<Carousel\n  aria-label="Галерея с полосой прогресса"\n  showProgressBar\n  progressBarPosition="outer"\n  loop\n>\n  <Carousel.Slide slideLabel="Первый">\n    <div style={{ flex: 1, background: "#1e3a5f" }}>Первый</div>\n  </Carousel.Slide>\n  <Carousel.Slide slideLabel="Второй">\n    <div style={{ flex: 1, background: "#1b4332" }}>Второй</div>\n  </Carousel.Slide>\n</Carousel>',
        language: 'tsx',
      },
    },
  },
};

export const Captions: Story = {
  name: 'Подписи слайдов',
  render: docs.examples[5].render,
  parameters: {
    layout: 'padded',
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: 'block',
      themes: ['theme', 'colorMode'],
      showCode: true,
    },
    docs: {
      description: {
        story:
          '`Carousel.Caption` показывает подпись под содержимым слайда. `showCaption={false}` скрывает все подписи, не удаляя их из разметки слайда — так подпись перестаёт занимать место, но остаётся в данных для колбэков.',
      },
      source: {
        type: 'code',
        code: '<Carousel aria-label="Галерея без подписей" showCaption={false} loop>\n  <Carousel.Slide slideLabel="Первый">\n    <div style={{ flex: 1, background: "#1e3a5f" }} />\n    <Carousel.Caption>Скрытая подпись</Carousel.Caption>\n  </Carousel.Slide>\n  <Carousel.Slide slideLabel="Второй">\n    <div style={{ flex: 1, background: "#1b4332" }} />\n    <Carousel.Caption>Скрытая подпись</Carousel.Caption>\n  </Carousel.Slide>\n</Carousel>',
        language: 'tsx',
      },
    },
  },
};

export const Vertical: Story = {
  name: 'Вертикальная карусель',
  render: docs.examples[6].render,
  parameters: {
    layout: 'padded',
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: 'block',
      themes: ['theme', 'colorMode'],
      showCode: true,
    },
    docs: {
      description: {
        story:
          '`orientation="vertical"` меняет направление прокрутки и стрелок на вертикальное. Без `aspectRatio` задайте `height`, иначе область схлопнется по содержимому. Клавиши `↑`/`↓` и `←`/`→` работают в обеих ориентациях.',
      },
      source: {
        type: 'code',
        code: '<div style={{ maxWidth: 480 }}>\n  <Carousel aria-label="Вертикальная галерея" orientation="vertical" height={360}>\n    <Carousel.Slide slideLabel="Первый">\n      <div style={{ flex: 1, background: "#1e3a5f" }}>Первый</div>\n    </Carousel.Slide>\n    <Carousel.Slide slideLabel="Второй">\n      <div style={{ flex: 1, background: "#1b4332" }}>Второй</div>\n    </Carousel.Slide>\n  </Carousel>\n</div>',
        language: 'tsx',
      },
    },
  },
};

export const Controlled: Story = {
  name: 'Управляемый активный слайд',
  render: docs.examples[7].render,
  parameters: {
    layout: 'padded',
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: 'block',
      themes: ['theme', 'colorMode'],
      showCode: true,
    },
    docs: {
      description: {
        story:
          '`activeIndex` и `onActiveIndexChange` переводят карусель в управляемый режим: активный слайд задаётся снаружи. Альтернатива — `activeSlideId` / `defaultSlideId`, когда нужен стабильный идентификатор `<Carousel.Slide slideId>`, а не позиция.',
      },
      source: {
        type: 'code',
        code: '<Carousel aria-label="Управляемая галерея" activeIndex={1} loop>\n  <Carousel.Slide slideLabel="Первый">\n    <div style={{ flex: 1, background: "#1e3a5f" }}>Первый</div>\n  </Carousel.Slide>\n  <Carousel.Slide slideLabel="Второй">\n    <div style={{ flex: 1, background: "#1b4332" }}>Второй</div>\n  </Carousel.Slide>\n</Carousel>',
        language: 'tsx',
      },
    },
  },
};

export const Fullscreen: Story = {
  name: 'Полноэкранный просмотр',
  render: docs.examples[8].render,
  parameters: {
    layout: 'padded',
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: 'block',
      themes: ['theme', 'colorMode'],
      showCode: true,
    },
    docs: {
      description: {
        story:
          '`fullscreen` добавляет кнопку разворота активного слайда. Оверлей с `role="dialog"` закрывается по `Escape`, кнопке закрытия и клику по затемнению, навигация стрелками и `loop` внутри него сохраняются.',
      },
      source: {
        type: 'code',
        code: '<Carousel aria-label="Галерея с полноэкранным просмотром" fullscreen loop>\n  <Carousel.Slide slideLabel="Первый">\n    <div style={{ flex: 1, background: "#1e3a5f" }}>Первый</div>\n  </Carousel.Slide>\n  <Carousel.Slide slideLabel="Второй">\n    <div style={{ flex: 1, background: "#1b4332" }}>Второй</div>\n  </Carousel.Slide>\n</Carousel>',
        language: 'tsx',
      },
    },
  },
};

export const Random: Story = {
  name: 'Случайный порядок',
  render: docs.examples[9].render,
  parameters: {
    layout: 'padded',
    /** Способ подачи примера и оси темы, объявленные в DSL */
    dsl: {
      layout: 'block',
      themes: ['theme', 'colorMode'],
      showCode: true,
    },
    docs: {
      description: {
        story:
          '`random` перемешивает слайды при монтировании и при смене набора, `randomSeed` делает перемешивание воспроизводимым. Перемешивается только порядок отображения — индексы в `onActiveIndexChange` идут по исходному массиву.',
      },
      source: {
        type: 'code',
        code: '<Carousel aria-label="Карусель со случайным порядком" random randomSeed={7} loop>\n  <Carousel.Slide slideLabel="Первый">\n    <div style={{ flex: 1, background: "#1e3a5f" }}>Первый</div>\n  </Carousel.Slide>\n  <Carousel.Slide slideLabel="Второй">\n    <div style={{ flex: 1, background: "#1b4332" }}>Второй</div>\n  </Carousel.Slide>\n  <Carousel.Slide slideLabel="Третий">\n    <div style={{ flex: 1, background: "#0077b6" }}>Третий</div>\n  </Carousel.Slide>\n</Carousel>',
        language: 'tsx',
      },
    },
  },
};

export const AnimationSlide: Story = {
  name: 'Анимация: Slide',
  render: docs.variants?.[0]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Carousel aria-label="Slide" animation="slide" />',
        language: 'tsx',
      },
    },
  },
};

export const AnimationFade: Story = {
  name: 'Анимация: Fade',
  render: docs.variants?.[0]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Carousel aria-label="Fade" animation="fade" />',
        language: 'tsx',
      },
    },
  },
};

export const AnimationScale: Story = {
  name: 'Анимация: Scale',
  render: docs.variants?.[0]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Carousel aria-label="Scale" animation="scale" />',
        language: 'tsx',
      },
    },
  },
};

export const AnimationCoverflow: Story = {
  name: 'Анимация: Coverflow',
  render: docs.variants?.[0]?.items?.[3]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Carousel aria-label="Coverflow" animation="coverflow" />',
        language: 'tsx',
      },
    },
  },
};

export const AnimationFlip: Story = {
  name: 'Анимация: Flip',
  render: docs.variants?.[0]?.items?.[4]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Carousel aria-label="Flip" animation="flip" />',
        language: 'tsx',
      },
    },
  },
};

export const AnimationStack: Story = {
  name: 'Анимация: Stack',
  render: docs.variants?.[0]?.items?.[5]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Carousel aria-label="Stack" animation="stack" />',
        language: 'tsx',
      },
    },
  },
};

export const AnimationParallax: Story = {
  name: 'Анимация: Parallax',
  render: docs.variants?.[0]?.items?.[6]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Carousel aria-label="Parallax" animation="parallax" />',
        language: 'tsx',
      },
    },
  },
};

export const NavigationBoth: Story = {
  name: 'Навигация: Стрелки и точки',
  render: docs.variants?.[1]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Carousel aria-label="Стрелки и точки" navigation="both" />',
        language: 'tsx',
      },
    },
  },
};

export const NavigationArrows: Story = {
  name: 'Навигация: Только стрелки',
  render: docs.variants?.[1]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Carousel aria-label="Только стрелки" navigation="arrows" />',
        language: 'tsx',
      },
    },
  },
};

export const NavigationDots: Story = {
  name: 'Навигация: Только точки',
  render: docs.variants?.[1]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Carousel aria-label="Только точки" navigation="dots" />',
        language: 'tsx',
      },
    },
  },
};

export const NavigationNone: Story = {
  name: 'Навигация: Без контролов',
  render: docs.variants?.[1]?.items?.[3]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Carousel aria-label="Без контролов" navigation="none" />',
        language: 'tsx',
      },
    },
  },
};

export const DotsPositionInner: Story = {
  name: 'Положение точек: Поверх слайда',
  render: docs.variants?.[2]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Carousel aria-label="Точки поверх" dotsPosition="inner" />',
        language: 'tsx',
      },
    },
  },
};

export const DotsPositionOuter: Story = {
  name: 'Положение точек: Под слайдом',
  render: docs.variants?.[2]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Carousel aria-label="Точки под слайдом" dotsPosition="outer" />',
        language: 'tsx',
      },
    },
  },
};

export const SizeSm: Story = {
  name: 'Размер контролов: SM',
  render: docs.variants?.[3]?.items?.[0]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Carousel aria-label="SM" size="SM" />',
        language: 'tsx',
      },
    },
  },
};

export const SizeMd: Story = {
  name: 'Размер контролов: MD (по умолчанию)',
  render: docs.variants?.[3]?.items?.[1]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Carousel aria-label="MD" size="MD" />',
        language: 'tsx',
      },
    },
  },
};

export const SizeLg: Story = {
  name: 'Размер контролов: LG',
  render: docs.variants?.[3]?.items?.[2]?.render ?? (() => null),
  parameters: {
    docs: {
      description: { story: '' },
      source: {
        type: 'code',
        code: '<Carousel aria-label="LG" size="LG" />',
        language: 'tsx',
      },
    },
  },
};
