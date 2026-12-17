import { Grid } from './Grid';
import { GridItem } from './GridItem';
import { GridMode } from '../../../types/ui';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Grid',
    group: 'Layout',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Двумерная сетка на CSS Grid: фиксированные или адаптивные колонки и строки через `GridBreakpoint`, отступы по осям, выравнивание, режимы `autoFit`/`autoFill` и ограничение ширины колонки. `GridItem` задаёт позицию и растяжение отдельной ячейки.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовая сетка',
      description:
        '`columns` задаёт число колонок, `gap` — общий отступ между ячейками. Дети раскладываются по сетке в порядке разметки.',
      code: '<Grid columns={3} gap={16}>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>1</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>2</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>3</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>4</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>5</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>6</div>\n</Grid>',
      render: () => (
        <Grid columns={3} gap={16}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              style={{
                padding: 16,
                borderRadius: 8,
                background: 'rgba(104,213,248,0.18)',
                textAlign: 'center',
              }}
            >
              {n}
            </div>
          ))}
        </Grid>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'responsive',
      title: 'Адаптивные колонки',
      description:
        'Объект `GridBreakpoint` (`xs`/`sm`/`md`/`lg`/`xl`) задаёт значение для каждой точки останова. Так же работают `rows` и все три вида `gap`.',
      code: '<Grid columns={{ xs: 1, sm: 2, md: 3, lg: 4 }} gap={{ xs: 8, sm: 12, md: 16, lg: 20 }}>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>1</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>2</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>3</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>4</div>\n</Grid>',
      render: () => (
        <Grid columns={{ xs: 1, sm: 2, md: 3, lg: 4 }} gap={{ xs: 8, sm: 12, md: 16, lg: 20 }}>
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              style={{
                padding: 16,
                borderRadius: 8,
                background: 'rgba(104,213,248,0.18)',
                textAlign: 'center',
              }}
            >
              {n}
            </div>
          ))}
        </Grid>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'auto-fit',
      title: 'Auto-fit и Auto-fill',
      description:
        '`autoFit` подгоняет число колонок под ширину контейнера, `autoFill` сохраняет пустые треки. `minColumnWidth` задаёт минимум для колонки, `maxColumnWidth` ограничивает её сверху.',
      code: '<Grid autoFit minColumnWidth="160px" gap={16}>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>Auto-fit 1</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>Auto-fit 2</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>Auto-fit 3</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>Auto-fit 4</div>\n</Grid>',
      render: () => (
        <Grid autoFit minColumnWidth="160px" gap={16}>
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              style={{
                padding: 16,
                borderRadius: 8,
                background: 'rgba(104,213,248,0.18)',
                textAlign: 'center',
              }}
            >
              Auto-fit {n}
            </div>
          ))}
        </Grid>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'span',
      title: 'Растяжение ячеек',
      description:
        '`GridItem` управляет позицией внутри сетки: `columnSpan` и `rowSpan` растягивают ячейку, `column` и `row` ставят её в конкретную линию, `justifySelf` и `alignSelf` выравнивают содержимое.',
      code: '<Grid columns={3} rows={2} gap={16} height={320}>\n  <GridItem columnSpan={2}>\n    <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.28)", textAlign: "center", height: "100%" }}>На 2 колонки</div>\n  </GridItem>\n  <GridItem rowSpan={2}>\n    <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center", height: "100%" }}>На 2 строки</div>\n  </GridItem>\n  <GridItem>\n    <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center", height: "100%" }}>Обычная</div>\n  </GridItem>\n  <GridItem>\n    <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center", height: "100%" }}>Обычная</div>\n  </GridItem>\n</Grid>',
      render: () => (
        <Grid columns={3} rows={2} gap={16} height={320}>
          <GridItem columnSpan={2}>
            <div
              style={{
                padding: 16,
                borderRadius: 8,
                background: 'rgba(104,213,248,0.28)',
                textAlign: 'center',
                height: '100%',
              }}
            >
              На 2 колонки
            </div>
          </GridItem>
          <GridItem rowSpan={2}>
            <div
              style={{
                padding: 16,
                borderRadius: 8,
                background: 'rgba(104,213,248,0.18)',
                textAlign: 'center',
                height: '100%',
              }}
            >
              На 2 строки
            </div>
          </GridItem>
          <GridItem>
            <div
              style={{
                padding: 16,
                borderRadius: 8,
                background: 'rgba(104,213,248,0.18)',
                textAlign: 'center',
                height: '100%',
              }}
            >
              Обычная
            </div>
          </GridItem>
          <GridItem>
            <div
              style={{
                padding: 16,
                borderRadius: 8,
                background: 'rgba(104,213,248,0.18)',
                textAlign: 'center',
                height: '100%',
              }}
            >
              Обычная
            </div>
          </GridItem>
        </Grid>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'alignment',
      title: 'Выравнивание',
      description:
        '`justifyContent` распределяет колонки по горизонтали, `alignItems` — по вертикали. Чтобы выравнивание было заметно, сетке нужна высота.',
      code: '<Grid columns={3} gap={16} height={240} justifyContent="space-between" alignItems="center">\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>start</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>center</div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>end</div>\n</Grid>',
      render: () => (
        <Grid columns={3} gap={16} height={240} justifyContent="space-between" alignItems="center">
          <div
            style={{
              padding: 16,
              borderRadius: 8,
              background: 'rgba(104,213,248,0.18)',
              textAlign: 'center',
            }}
          >
            start
          </div>
          <div
            style={{
              padding: 16,
              borderRadius: 8,
              background: 'rgba(104,213,248,0.18)',
              textAlign: 'center',
            }}
          >
            center
          </div>
          <div
            style={{
              padding: 16,
              borderRadius: 8,
              background: 'rgba(104,213,248,0.18)',
              textAlign: 'center',
            }}
          >
            end
          </div>
        </Grid>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'nested',
      title: 'Вложенная сетка',
      description:
        '`Grid` можно вкладывать: внутренняя сетка живёт в границах своей ячейки и не влияет на внешнюю. Это основной способ собирать составные макеты.',
      code: '<Grid columns={2} gap={20}>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(104,213,248,0.12)" }}>\n    <Grid columns={2} gap={8}>\n      <div style={{ padding: 12, borderRadius: 6, background: "rgba(104,213,248,0.28)", textAlign: "center" }}>1</div>\n      <div style={{ padding: 12, borderRadius: 6, background: "rgba(104,213,248,0.28)", textAlign: "center" }}>2</div>\n    </Grid>\n  </div>\n  <div style={{ padding: 16, borderRadius: 8, background: "rgba(16,214,146,0.12)" }}>\n    <Grid columns={1} gap={8}>\n      <div style={{ padding: 12, borderRadius: 6, background: "rgba(16,214,146,0.28)", textAlign: "center" }}>3</div>\n      <div style={{ padding: 12, borderRadius: 6, background: "rgba(16,214,146,0.28)", textAlign: "center" }}>4</div>\n    </Grid>\n  </div>\n</Grid>',
      render: () => (
        <Grid columns={2} gap={20}>
          <div style={{ padding: 16, borderRadius: 8, background: 'rgba(104,213,248,0.12)' }}>
            <Grid columns={2} gap={8}>
              {[1, 2].map((n) => (
                <div
                  key={n}
                  style={{
                    padding: 12,
                    borderRadius: 6,
                    background: 'rgba(104,213,248,0.28)',
                    textAlign: 'center',
                  }}
                >
                  {n}
                </div>
              ))}
            </Grid>
          </div>
          <div style={{ padding: 16, borderRadius: 8, background: 'rgba(16,214,146,0.12)' }}>
            <Grid columns={1} gap={8}>
              {[3, 4].map((n) => (
                <div
                  key={n}
                  style={{
                    padding: 12,
                    borderRadius: 6,
                    background: 'rgba(16,214,146,0.28)',
                    textAlign: 'center',
                  }}
                >
                  {n}
                </div>
              ))}
            </Grid>
          </div>
        </Grid>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'gap',
      title: 'Отступы',
      description: '`gap` принимает значение из `Size`, число в px или CSS-строку.',
      columns: 3,
      items: [
        {
          id: 'sm',
          title: 'SM',
          code: '<Grid columns={2} gap="8px">\n  <div style={{ padding: 12, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>1</div>\n  <div style={{ padding: 12, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>2</div>\n</Grid>',
          render: () => (
            <Grid columns={2} gap="8px">
              <div
                style={{
                  padding: 12,
                  borderRadius: 8,
                  background: 'rgba(104,213,248,0.18)',
                  textAlign: 'center',
                }}
              >
                1
              </div>
              <div
                style={{
                  padding: 12,
                  borderRadius: 8,
                  background: 'rgba(104,213,248,0.18)',
                  textAlign: 'center',
                }}
              >
                2
              </div>
            </Grid>
          ),
        },
        {
          id: 'md',
          title: 'MD',
          code: '<Grid columns={2} gap="16px">\n  <div style={{ padding: 12, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>1</div>\n  <div style={{ padding: 12, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>2</div>\n</Grid>',
          render: () => (
            <Grid columns={2} gap="16px">
              <div
                style={{
                  padding: 12,
                  borderRadius: 8,
                  background: 'rgba(104,213,248,0.18)',
                  textAlign: 'center',
                }}
              >
                1
              </div>
              <div
                style={{
                  padding: 12,
                  borderRadius: 8,
                  background: 'rgba(104,213,248,0.18)',
                  textAlign: 'center',
                }}
              >
                2
              </div>
            </Grid>
          ),
        },
        {
          id: 'lg',
          title: 'LG',
          code: '<Grid columns={2} gap="32px">\n  <div style={{ padding: 12, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>1</div>\n  <div style={{ padding: 12, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>2</div>\n</Grid>',
          render: () => (
            <Grid columns={2} gap="32px">
              <div
                style={{
                  padding: 12,
                  borderRadius: 8,
                  background: 'rgba(104,213,248,0.18)',
                  textAlign: 'center',
                }}
              >
                1
              </div>
              <div
                style={{
                  padding: 12,
                  borderRadius: 8,
                  background: 'rgba(104,213,248,0.18)',
                  textAlign: 'center',
                }}
              >
                2
              </div>
            </Grid>
          ),
        },
      ],
    },
    {
      id: 'mode',
      title: 'Режим',
      description:
        '`GridMode.CONTAINER` ограничивает ширину контейнером, `GridMode.FULLSCREEN` — на всю ширину.',
      columns: 2,
      items: [
        {
          id: 'container',
          title: 'CONTAINER',
          code: '<Grid mode={GridMode.CONTAINER} columns={2} gap={16}>\n  <div style={{ padding: 12, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>1</div>\n  <div style={{ padding: 12, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>2</div>\n</Grid>',
          render: () => (
            <Grid mode={GridMode.CONTAINER} columns={2} gap={16}>
              <div
                style={{
                  padding: 12,
                  borderRadius: 8,
                  background: 'rgba(104,213,248,0.18)',
                  textAlign: 'center',
                }}
              >
                1
              </div>
              <div
                style={{
                  padding: 12,
                  borderRadius: 8,
                  background: 'rgba(104,213,248,0.18)',
                  textAlign: 'center',
                }}
              >
                2
              </div>
            </Grid>
          ),
        },
        {
          id: 'fullscreen',
          title: 'FULLSCREEN',
          code: '<Grid mode={GridMode.FULLSCREEN} columns={2} gap={16}>\n  <div style={{ padding: 12, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>1</div>\n  <div style={{ padding: 12, borderRadius: 8, background: "rgba(104,213,248,0.18)", textAlign: "center" }}>2</div>\n</Grid>',
          render: () => (
            <Grid mode={GridMode.FULLSCREEN} columns={2} gap={16}>
              <div
                style={{
                  padding: 12,
                  borderRadius: 8,
                  background: 'rgba(104,213,248,0.18)',
                  textAlign: 'center',
                }}
              >
                1
              </div>
              <div
                style={{
                  padding: 12,
                  borderRadius: 8,
                  background: 'rgba(104,213,248,0.18)',
                  textAlign: 'center',
                }}
              >
                2
              </div>
            </Grid>
          ),
        },
      ],
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    notes: [
      '`Grid` и `GridItem` рендерят обычные `div` без ARIA-ролей: сетка не объявляется скринридером как таблица или список.',
      'Порядок чтения совпадает с порядком в разметке, а не с визуальным положением: если пункт сдвинут через `column`/`row`, меняйте и порядок в DOM.',
      'Для смысловых групп задавайте семантику вручную (`role="list"`/`role="listitem"`, `nav`, `region`) или используйте списки внутри ячеек.',
      'Раскладка управляется только CSS Grid, поэтому при отключённых стилях содержимое остаётся в обычном потоке — не полагайтесь на сетку для смыслового порядка.',
    ],
  },
  related: [
    { name: 'Card', href: '/components/card' },
    { name: 'Divider', href: '/components/divider' },
  ],
});
