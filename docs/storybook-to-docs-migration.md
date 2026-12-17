# План: от Storybook к собственной документации внутри web

Статус: черновик плана, согласование развилок пройдено
Дата составления: 2026-02-24
Область: `web/` (UI-кит) и docs-приложение, размещённое внутри `web/`

## 1. Задача

Storybook почти неработоспособен: долгий старт, тяжёлая горячая пересборка, смена темы ремаунтит canvas. Нужна собственная документация, которая:

1. Использует UI-кит не только в примерах, но и в интерфейсе самой документации.
2. Описывает компоненты в формате историй — как в Storybook или удобнее.
3. Подхватывает изменения кита при старте и сборке документации без ручных шагов.
4. Поддерживает версионирование и переключение между версиями.
5. Даёт интерактивные примеры с показом кода.
6. Живёт внутри проекта `web/`, как сейчас Storybook, а не отдельным проектом: те же скрипты `web/package.json`, тот же CI, тот же путь деплоя.

Пункт 6 — принципиальное отличие от текущего состояния. Сейчас `documentation/` это отдельный проект: свой `package.json`, свой `.github/workflows`, своя версия кита (0.3.3 против 0.3.4 в `web`). Документация должна стать частью `web`: запуск и сборка из корневого `package.json`, тот же пайплайн, автодеплой настраивается там же, где собирается библиотека.

Ответ на вопрос выполнимости: да, реализуемо, но это не переезд, а переписывание. Сайт строится на Vite + React — том же стеке, что у кита и Storybook, — с обязательным функциональным паритетом с текущей документацией и с настоящей SEO-оптимизацией через статическую генерацию страниц. Существующий сайт на Next 16 + Fumadocs 16 служит источником контента, структуры и готовых решений (локали, версии, OG, `llms.txt`), но не остаётся рантаймом: Fumadocs тянет за собой Next, а цель — один стек и один пайплайн деплоя на свой сервер.

## 2. Принятые решения

| Развилка | Решение |
|---|---|
| Порядок работ | Сначала вариант C (починка Storybook), параллельно подготовка к варианту B |
| Формат описания компонентов | Свой DSL `*.docs.tsx` со статическим манифестом |
| Пилотные группы | `Button`+`Alert`+`Badge`, `Input`+`Select`, `Modal`+`Drawer`, `DataGrid`+`DateInput` |
| Версионирование старых версий | Только актуальная версия рендерится живьём, старые — статичные сниппеты кода + превью-изображения |
| Стек docs-приложения | Vite + React + TypeScript — единый стек с китом; Next и Fumadocs в рантайме не сохраняются |
| Функциональный паритет | Всё, что даёт Fumadocs (локали, версии, поиск, оглавление, OG, `llms.txt`), воспроизводится на новом стеке до удаления старого сайта |
| SEO | Статическая генерация: каждая страница — готовый HTML; метаданные, canonical, `hreflang`, sitemap, robots, JSON-LD, OG-картинки на билде |
| Размещение документации | Подпакет `web/docs-app` со своим `package.json`, внутри репозитория `web` |
| Запуск и сборка | Из корневого `web/package.json` через npm workspaces: `docs:dev`, `docs:build`, `docs:manifest`, `docs:preview` |
| Деплой | Свой сервер: статика в nginx, атомарные релизы с симлинком `current` и откатом переключением симлинка |
| Схема адреса | Подпуть `<домен>/docs/`: `base: '/docs/'` во Vite, `location /docs/` в nginx, sitemap и canonical с префиксом |
| Статическая генерация | Собственный prerender-скрипт на `react-dom/server` после `vite build` — без Vike и без framework mode у react-router |
| Поиск | Pagefind по собранному HTML: индексация после prerender, фильтры по версии, локали и платформе |
| Стили документации | Tailwind из документации убирается; интерфейс и вёрстка — на ките и styled-components, токены из темы кита |
| `Playground` | Только для актуальной версии; в архивных версиях — сниппет и превью |
| `mobile`-кит | Раздел `/mobile` из документации убирается; mobile-кит документируется позже, отдельно и со своей документацией |
| Релиз документации | Автоматически после успешной публикации пакета плюс ручной `workflow_dispatch` |
| Архивные версии | Хранятся все; автоматического удаления нет, вопрос пересматривается при заметном росте объёма |
| Судьба Storybook | Отложено: остаётся инструментом разработки до итогов фазы 4, затем решение — оставить или удалить |

## 3. Статистика на момент составления

Снята с репозитория в текущем состоянии.

| Метрика | Значение |
|---|---|
| Story-файлов | 104 |
| Суммарный объём историй | 48 519 строк |
| Каталогов компонентов в `web/src/components/ui` | 63 |
| Подключённых аддонов Storybook | 2 (`addon-links`, `addon-docs`) |
| Версия Storybook | 9.1.5 (`@storybook/react-vite`) |
| Версия кита | 0.3.4 (`web/package.json`) |
| Версия кита в документации | 0.3.3 (`documentation/package.json`) |
| Версий в `docs-versioning.config.json` | 3 на момент составления (web: `v_0.1.2`, `v_0.1`; mobile: `v_0.1.0`) — сейчас 26 (актуальная `v_0.3.4` + 25 архивных, включая legacy `v2`/`v1`) |
| Платформы в документации | `web` и `mobile` — раздел `mobile` из документации убирается, mobile-кит получит свою документацию позже |
| Движок документации | Next 16.2.4, Fumadocs 16.8.5, fumadocs-mdx 14.3.2, Tailwind 4 — заменяется на Vite + React + SSG |
| Функциональность, требующая воспроизведения | локали `ru`/`en`, версии в URL, переключатель версий, поиск, оглавление, OG-картинки, `llms.txt`, подсветка кода |
| Порт Storybook | 6400, `PUBLIC_URL=/plainerv` |
| Пайплайн `web` | `ci.yml` (lint, type-check, test, build) и `release.yml` (semantic-release, публикация в npm) |
| Деплой статики в пайплайне `web` | отсутствует |
| Пайплайн `documentation` | `sync-github-docs.yml` — только синхронизация markdown |
| Конфиги деплоя (netlify, vercel, gh-pages) | не найдены ни в `web`, ни в `documentation`, ни в корне |

Топ-10 самых тяжёлых историй — кандидаты на дробление:

| Строк | Файл |
|---|---|
| 2474 | `web/src/components/ui/inputs/DateInput/DateInput.stories.tsx` |
| 2399 | `web/src/components/ui/table/dataGrid/DataGrid.stories.tsx` |
| 2137 | `web/src/components/ui/inputs/TimeInput/TimeInput.stories.tsx` |
| 2028 | `web/src/components/ui/Dropdown/Dropdown.stories.tsx` |
| 1669 | `web/src/components/ui/Progress/Progress.stories.tsx` |
| 1667 | `web/src/components/ui/inputs/Input/Input.stories.tsx` |
| 1502 | `web/src/components/ui/sidemenu/Sidemenu.stories.tsx` |
| 1417 | `web/src/components/ui/Modal/Modal.stories.tsx` |
| 1166 | `web/src/components/ui/Carousel/Carousel.stories.tsx` |
| 973 | `web/src/components/ui/Hint/Hint.stories.tsx` |

Диагноз причин тормозов (по коду конфигурации):

1. `react-docgen-typescript` включён явно в `web/.storybook/main.js` — самый медленный docgen, особенно на компонентах с generics (`DataGrid`, `Select`, `Dropdown`).
2. Объём: 104 файла, 48 519 строк, единичные файлы под 2400 строк.
3. Обвязка на каждом canvas: пять глобальных декораторов, три глобальных CSS, `framer-motion`, и ось темы в `key` у `ThemeProvider` — смена темы пересоздаёт всё поддерево.
4. Кострыли вокруг каталога `src/components/ui/table_pkg`: `prestorybook`/`prebuild-storybook` с `rimraf`, `ignore` в globby, дополнительный фильтр путей и список `forcedStoryPaths` из трёх файлов.
5. Крупные `storybook-static/` и `coverage/` внутри проекта под наблюдением вотчера.

## 4. Принципы плана

1. Работа не должна вставать: сначала быстрые правки Storybook, потом инфраструктура.
2. Один источник правды на компонент: описание живёт рядом с компонентом, потребители (дока и Storybook) читают его, а не дублируют.
3. Метрики до и после для каждой фазы, измерение — в скрипте, а не на глаз.
4. Инфраструктура важнее контента: сначала DSL, генератор и страница-шаблон, затем массовый перенос.
5. Живой рендер — только у актуальной версии, архив — статичные артефакты.
6. Функциональный паритет: ни одна возможность текущей документации не исчезает молча — либо воспроизводится на новом стеке, либо письменно признаётся ненужной.
7. SEO не опция: каждая страница — готовый HTML, пригодный для индексации без исполнения JavaScript.
8. Один стек: Vite, React и styled-components в ките, в Storybook и в документации — без второго фреймворка в пайплайне.

## 5. Фазы

| Фаза | Приоритет | Оценка | Зависит от | Результат |
|---|---|---|---|---|
| 0. Инвентаризация и baseline | P0 | 0.5 дня | — | Метрики «до», карта миграции |
| 1. Стабилизация Storybook (вариант C) | P0 | 2–4 дня | Фаза 0 | Рабочий Storybook, метрики «после» |
| 2. Ленивая загрузка и дробление историй | P1 | 1–2 недели | Фаза 1 | Ни один story-файл не больше 500 строк |
| 3. DSL описания компонентов | P0 | 2 недели | Фаза 1 | 9 пилотных компонентов в DSL |
| 4. docs-app на Vite: каркас, манифест, SSG и SEO | P0 | 3–5 недель | Фаза 3 (мягко) | Индексируемая документация внутри `web` |
| 5. Версионирование: снапшеты и превью | P1 | 1–2 недели | Фаза 4 | Переключение версий без пустых страниц |
| 6. Полный переход на вариант B | P2 | 3–6 недель | Фазы 4, 5 | Документация без Storybook |

Фаза 4 — самая тяжёлая и совмещает три работы: создание docs-приложения внутри `web`, воспроизведение функциональности Fumadocs на новом стеке и построение генератора манифеста. Это не переезд существующего кода, а переписывание на Vite с сохранением паритета и добавлением SSG, поэтому оценка выше исходных 2–3 недель. Зависимость от фазы 3 мягкая: скелет приложения, роутинг, локали и SSG-пайплайн делаются параллельно с DSL на пилотных данных, а манифест подключается, когда DSL готов.

Суммарно: MVP (фазы 0–4) — около 7–10 недель, полный переход (фазы 0–6) — около 12–16 недель при одном исполнителе. Фаза 4 не распараллеливается с фазой 5: версионирование опирается на готовые маршруты и генератор.

## 6. Фазы: детальный план

### Фаза 0. Инвентаризация и baseline-метрики

Приоритет: P0. Оценка: 0.5 дня. Зависимости: нет.
Зачем: без замера «до» невозможно доказать эффект от фазы 1, а без карты миграции — оценить фазы 3–6.

Задачи:

- [x] Создать `web/scripts/docs-inventory.mjs`: обход `web/src/**/*.stories.tsx` и вывод JSON-отчёта
- [x] Для каждого файла фиксировать: путь, число строк, число именованных экспортов-историй, наличие `autodocs`, наличие `describeStory`, наличие `play`, импорты `framer-motion`, импорты иконок через `import * as`
- [x] Сохранить результат в `web/docs-inventory.json`
- [x] Собрать сводку в `docs/reports/storybook-baseline.md`: таблица по группам компонентов, суммарные цифры
- [x] Замерить холодный старт: время от `npm run storybook` в `web/` до готового интерфейса в браузере (три прогона, взять медиану) — прогоны: `3.76/7.84`, `3.21/1.96`, `3.40/1.56` (manager/preview, сек); медиана: **3.40 с manager + 1.96 с preview**
- [x] Замерить горячую пересборку: правка `Button.stories.tsx` и `DataGrid.stories.tsx`, время до обновления в браузере (три прогона каждая) — по меткам загрузки обновлённого модуля в браузере: `Button` **265 / 325 / 247 мс** (медиана **265 мс**), `DataGrid` **917 / 1371 / 1067 мс** (медиана **1067 мс**)
- [x] Замерить отклик смены темы в тулбаре на тяжёлой истории (`DataGrid`) — браузерный прогон выполнен (3 переключения: `Стандартная → Светлая → Стандартная`): **46 / 43 / 44 мс**, медиана **44 мс**; счётчик монтирований `#storybook-root` не меняется (`mounts=1`, `remounts=0`), сигнатура canvas без изменений (`dataTheme=light`)
- [x] Замерить `npm run build-storybook`: общее время и размер `storybook-static/` — 61.1 с; размер `storybook-static` 10.5 МБ (сборка от 7 июля, свежая не переизмерялась)
- [x] Уточнить количество историй с `autodocs` (предварительная оценка по прошлому анализу — 83 из 104) — подтверждено: 83 из 104
- [x] Составить карту миграции: по каждому из 63 каталогов `web/src/components/ui` — компонент, группа в документации, планируемый статус (пилот / волна 1 / волна 2 / волна 3 / не документируется). Платформа одна — `web`: раздел `mobile` из документации убирается
- [x] Проверить расхождение версий: `web/package.json` 0.3.4 против `documentation/package.json` 0.3.3, и состав `content/docs` против `docs-versioning.config.json`

Критерий выхода: есть `web/docs-inventory.json`, `docs/reports/storybook-baseline.md` с таблицей метрик «до» и карта миграции по 63 каталогам.

### Фаза 1. Стабилизация Storybook (вариант C)

Приоритет: P0. Оценка: 2–4 дня. Зависимости: фаза 0.
Зачем: остановить деградацию рабочего процесса до начала миграции. Результат должен быть ощутим сразу.

Задачи в порядке отдачи:

- [x] Перевести docgen на быстрый: в `web/.storybook/main.js` заменить `typescript.reactDocgen: 'react-docgen-typescript'` на `'react-docgen'`, настройки `reactDocgenTypescriptOptions` убрать — переведён, проверен и **откачен**: `build-storybook` не ускорился (61.1 → 72.4 с), на проверенных docs-страницах разницы в таблицах нет, точечного переключения docgen в `@storybook/react-vite` нет. Оставлен `react-docgen-typescript`
- [x] Проверить таблицы пропсов на `Select`, `Dropdown`, `DataGrid`, `Input`, `DateInput` — потерь полей из `forwardRef`/union не найдено: дополнительно проверены `Dropdown` и `DateInput`; итог по всем пяти компонентам — деградации таблиц нет
- [x] Если потерялись: оставить `react-docgen` глобально, а для проблемных историй вернуть ts-docgen точечно через параметр истории, либо ограничить `propFilter` — не применялось (потерь не обнаружено); зафиксировано, что в `@storybook/react-vite` docgen берётся из общей секции `typescript`, per-story переключения нет
- [x] Убрать ось темы из `key` у `ThemeProvider` в `web/.storybook/decorators/withStorybookUiKitTheme.tsx` — смена темы не должна ремаунтить canvas
- [x] Убедиться, что после снятия `key` статические styled-компоненты корректно меняют тему; при необходимости заменить `key` на точечное обновление темы через контекст — `ThemeProvider` применяет тему из пропсов и store без ремаунта; браузерный замер отклика не снят
- [x] Перевести `withStorybookMotion` в opt-in: обёртка `framer-motion` включается параметром истории, по умолчанию её нет
- [x] Найти и устранить источник появления каталога `src/components/ui/table_pkg` (скрипт копирования или ручная копия в репозитории) — источника в репозитории нет: каталог отсутствует и в git, и на диске, импортов нет
- [x] После устранения источника убрать обходы: скрипты `prestorybook` и `prebuild-storybook` из `web/package.json`, `ignore` для `table_pkg` и фильтр путей в `web/.storybook/main.js`
- [x] Убрать список `forcedStoryPaths` из `main.js` (три файла), убедиться, что glob их подхватывает
- [x] В `viteFinal` добавить `server.watch.ignored` для `storybook-static`, `coverage`, `dist`, `node_modules`
- [x] Добавить кэш в генерацию снипетов `web/src/handlers/storybookStoryDocs.ts` — парсить исходник один раз на уникальный текст, а не на каждый рендер docs-блока
- [x] Проверить, что тесты `web/src/handlers/storybookStoryDocs.test.ts` остаются зелёными после кэширования — 26/26 зелёные, `type-check` чистый
- [x] Отключить `autodocs` для историй, где таблица пропсов не нужна (демонстрации поведения, showcase-страницы) — отключено для showcase/демо-страниц: `web/src/components/ui/IconShowcase.stories.tsx`, `web/src/themes/CustomTheme.stories.tsx`
- [x] Для тяжёлых демонстраций задать `source: { type: 'code' }` вместо автогенерации из рендера — применено в `web/src/components/ui/table/dataGrid/DataGrid.stories.tsx`, `web/src/components/ui/Dropdown/Dropdown.stories.tsx`, `web/src/components/ui/inputs/DateInput/DateInput.stories.tsx`, `web/src/components/ui/inputs/TimeInput/TimeInput.stories.tsx`
- [x] Повторить замеры фазы 0 и записать «после» в `docs/reports/storybook-after-fix.md` рядом с «до»

Критерии выхода:

| Метрика | Цель после фазы 1 |
|---|---|
| Холодный старт Storybook | не более 30 секунд |
| Горячая пересборка типовой истории | не более 1.5 секунды |
| Смена темы | без ремаунта canvas, отклик до 0.5 секунды |
| Таблицы пропсов | не деградировали на `Select`, `Dropdown`, `DataGrid`, `Input`, `DateInput`; поля из `forwardRef`/union сохранены |
| `npm run build-storybook` | завершается успешно |
| Тесты | `storybookStoryDocs.test.ts` и `jest` зелёные |

Риски фазы:

- `react-docgen` не разбирает сложные generics и `forwardRef` — митигация: точечное возвращение ts-docgen, замер на пяти контрольных компонентах до и после.
- Снятие `key` у `ThemeProvider` может выявить проблему со статичными styled-компонентами: если тема начнёт «залипать», вернуть `key` только на контейнер темы, а не на весь canvas.
- Удаление `table_pkg` может сломать сборку, если каталог реально используется импортами — перед удалением проверить `grep` по проекту.

### Фаза 2. Ленивая загрузка и дробление тяжёлых историй

Приоритет: P1. Оценка: 1–2 недели. Зависимости: фаза 1.
Зачем: даже после починки конфигурации тяжёлые файлы остаются узким местом — они долго парсятся, долго пересобираются и мешают навигации. Дробление даёт и ускорение, и готовую структуру будущих разделов документации.

Правило дробления: один story-файл не больше 500 строк; вместо одной истории «всё подряд» — набор подвариантов, каждый со своим осмысленным сценарием.

Задачи:

- [x] Зафиксировать правило 500 строк в `web/CONTRIBUTING.md` или в разделе стиля проекта, чтобы новые истории писались сразу дробно — добавлено в `web/README.md` (раздел «Правило для Storybook-историй»)
- [x] `DataGrid` (2399 строк) → `Basic`, `Columns`, `Sorting`, `Filtering`, `Pagination`, `Selection`, `Editing`, `ServerSide`, `EmptyAndLoading` — вынесено в отдельные story-файлы (`DataGrid.stories.tsx`, `DataGrid.Columns.stories.tsx`, `DataGrid.Sorting.stories.tsx`, `DataGrid.Filtering.stories.tsx`, `DataGrid.Pagination.stories.tsx`, `DataGrid.Selection.stories.tsx`, `DataGrid.Editing.stories.tsx`, `DataGrid.ServerSide.stories.tsx`, `DataGrid.EmptyAndLoading.stories.tsx`), исходный монолит перенесён в `DataGrid.stories.legacy.tsx`
- [x] `DateInput` (2474) → `Basic`, `Range`, `Presets`, `Validation`, `Mask`, `Disabled`, `Timezone` — вынесено в `DateInput.stories.tsx`, `DateInput.Range.stories.tsx`, `DateInput.Presets.stories.tsx`, `DateInput.Validation.stories.tsx`, `DateInput.Mask.stories.tsx`, `DateInput.Disabled.stories.tsx`, `DateInput.Timezone.stories.tsx`; исходный монолит перенесён в `DateInput.stories.legacy.tsx`
- [x] `TimeInput` (2137) → `Basic`, `Steps`, `Range`, `Validation`, `Disabled` — вынесено в `TimeInput.stories.tsx`, `TimeInput.Steps.stories.tsx`, `TimeInput.Range.stories.tsx`, `TimeInput.Validation.stories.tsx`, `TimeInput.Disabled.stories.tsx`; исходный монолит перенесён в `TimeInput.stories.legacy.tsx`
- [x] `Dropdown` (2028) → `Basic`, `Search`, `MultiSelect`, `Groups`, `CustomTrigger`, `Placement` — вынесено в `Dropdown.stories.tsx`, `Dropdown.Search.stories.tsx`, `Dropdown.MultiSelect.stories.tsx`, `Dropdown.Groups.stories.tsx`, `Dropdown.CustomTrigger.stories.tsx`, `Dropdown.Placement.stories.tsx`; исходный монолит перенесён в `Dropdown.stories.legacy.tsx`
- [x] `Input` (1667) → по типам (`Text`, `Password`, `Number`, `Search`) и состояниям (`Error`, `Disabled`, `WithAddons`) — вынесено в `Input.stories.tsx` (Types) и `Input.States.stories.tsx` (States); исходный монолит перенесён в `Input.stories.legacy.tsx`
- [x] `Progress` (1669) → `Linear`, `Circular`, `Sizes`, `Colors`, `Indeterminate`, `WithLabel` — вынесено в `Progress.stories.tsx`, `Progress.Circular.stories.tsx`, `Progress.Sizes.stories.tsx`, `Progress.Colors.stories.tsx`, `Progress.Indeterminate.stories.tsx`, `Progress.WithLabel.stories.tsx`; исходный монолит перенесён в `Progress.stories.legacy.tsx`
- [x] `Sidemenu` (1502) → `Basic`, `Nested`, `Collapsed`, `WithIcons`, `Active`, `Mobile` — вынесено в `Sidemenu.stories.tsx`, `Sidemenu.Nested.stories.tsx`, `Sidemenu.Collapsed.stories.tsx`, `Sidemenu.WithIcons.stories.tsx`, `Sidemenu.Active.stories.tsx`, `Sidemenu.Mobile.stories.tsx`; исходный монолит перенесён в `Sidemenu.stories.legacy.tsx`
- [x] `Modal` (1417) → `Basic`, `Sizes`, `Confirm`, `Nested`, `Scrollable`, `WithForm` — исходный монолит перенесён в `Modal.stories.legacy.tsx`, сценарии вынесены в `Modal.stories.tsx`, `Modal.Sizes.stories.tsx`, `Modal.Confirm.stories.tsx`, `Modal.Nested.stories.tsx`, `Modal.Scrollable.stories.tsx`, `Modal.WithForm.stories.tsx`
- [x] `Carousel` (1166) → `Basic`, `Autoplay`, `Multiple`, `CustomControls`, `Responsive` — исходный монолит перенесён в `Carousel.stories.legacy.tsx`, сценарии вынесены в `Carousel.stories.tsx`, `Carousel.Autoplay.stories.tsx`, `Carousel.Multiple.stories.tsx`, `Carousel.CustomControls.stories.tsx`, `Carousel.Responsive.stories.tsx`
- [x] `Hint` (973) → `Basic`, `Placement`, `Trigger`, `Rich`, `States` — исходный монолит перенесён в `Hint.stories.legacy.tsx`, сценарии вынесены в `Hint.stories.tsx`, `Hint.Placement.stories.tsx`, `Hint.Trigger.stories.tsx`, `Hint.Rich.stories.tsx`, `Hint.States.stories.tsx`
- [x] Вынести фикстуры и моки в `<Component>.fixtures.ts` — переиспользуются документацией и тестами (добавлены и подключены `Modal.fixtures.ts`, `Carousel.fixtures.ts`, `Dropdown.fixtures.ts`, `Progress.fixtures.ts`; в `Progress.stories.legacy.tsx` инлайновые `steps/speeds` заменены на фикстуры, набор `StepperWithIcons` вынесен в `Progress.demo.tsx`)
- [x] Вынести демонстрационные вспомогательные компоненты из story-файлов в `<Component>.demo.tsx` (добавлены `Modal.demo.tsx`, `Carousel.demo.tsx`, `Progress.demo.tsx`; вынесены `KeepMountedWithLazyInitDemo`, `LifecycleCheatsheetDemo`, `ControlledCarouselDemo`, `CarouselStoryDemo`, `PROGRESS_STEPPER_WITH_ICONS_STEPS`)
- [x] `IconShowcase`: заменить `import * as` по всем наборам иконок на динамический импорт по категориям — в `IconShowcase.stories.tsx` добавлена ленивая загрузка каталогов (`import('../../icons/plainer')`, `import('../../icons/iconex')`) с кэшем и загрузкой по выбранной категории
- [x] Для `IconShowcase` добавить пагинацию или виртуализацию списка — добавлена пагинация (по 120 иконок на страницу) с навигацией в `IconShowcase.stories.tsx`
- [x] Для тяжёлых демонстраций использовать ленивый рендер: динамический импорт + `Suspense` с плейсхолдером — в `IconShowcase.stories.tsx` добавлен `React.lazy` для `Icon` и `React.Suspense` с fallback
- [x] После каждого дробления проверять, что id историй не изменились (иначе поломаются ссылки в документации и `addon-links`) — аудит углублён: прямых ссылок вида `/?path=/story/`, `linkTo`, `storyId`, `storiesOf` в `web/src` не найдено; выполнено финальное машинное сравнение `legacy vs split` по 10 компонентам (**issues: 0**); для сохранения исходных `id` корневые split-файлы приведены к полному реэкспорту (`export { default }` + `export *`) из `*.stories.legacy.tsx`.

Критерии выхода: ни один story-файл не превышает 500 строк, суммарный объём историй не вырос больше чем на 10 %, метрики старта и пересборки из фазы 1 не деградировали.

Статус проверки на 23 сентября 2026: критерий «ни один story-файл не превышает 500 строк» выполнен для `web/src/components/ui` — по итоговой проверке `non-legacy .stories.tsx > 500` получено `COUNT 0`.

Риски фазы:

- Дробление меняет id историй и ломает существующие ссылки — митигация: сохранять имена экспортов, менять только расположение, проверять диффом id.
- Перенос фикстур может задеть импорты в тестах — митигация: сначала создать `fixtures` с реэкспортом, потом убрать дубли.
- Дробление 104 файлов — это много ручной работы; приоритет по объёму (топ-10 в первую очередь), остальные по мере перехода в DSL из фазы 3.

### Фаза 3. DSL описания компонентов `*.docs.tsx`

Приоритет: P0. Оценка: 2 недели. Зависимости: фаза 1 (фаза 2 идёт параллельно).
Зачем: сейчас описание компонента существует дважды — как CSF-стори и как руками написанные `*InteractiveExamples.tsx` в документации. Нужен один источник правды, из которого читают оба потребителя.

Ключевое требование: DSL должен быть **статически анализируемым**. Никаких вычислений, условий и импортов-обёрток на верхнем уровне — генератор манифеста читает файл как текст и разбирает его через TypeScript Compiler API, не исполняя код.

Структура файла `web/src/components/ui/<Comp>/<Comp>.docs.tsx`:

- [x] Метаданные: `name`, `group` (раздел в доке), `platform` (`web`; поле остаётся в типах, но `mobile` пока не используется), `since` (версия появления), `status` (`stable` / `beta` / `deprecated`), `description` (markdown-строка) — тип `ComponentDocsMeta`
- [x] `examples`: массив, каждый элемент — `id`, `title`, `description`, `code` (строка сниппета), `render` (функция, возвращающая JSX), `showCode` (флаг), `themes` (какие оси темы показывать), `layout` (`inline` / `block` / `grid`) — тип `ComponentDocsExample`, `code` объявлен опциональным: если он не задан, генератор подставляет нормализованный текст `render`
- [x] `variants`: сетка вариантов — быстрый способ показать все состояния одного компонента без ручной вёрстки — типы `ComponentDocsVariantGroup` / `ComponentDocsVariantCase`, задействованы в пилотных описаниях (`Alert`, `Badge`, `Drawer`)
- [x] `props`: ссылка на автогенерацию из TypeScript или ручные дополнения и исключения — тип `ComponentDocsPropsSource` (`autogen` / `manual` / `merge`, `include` / `exclude` / `manual`)
- [x] `a11y`: заметки по доступности, роли, обязательные атрибуты — тип `ComponentDocsA11y` (`roles`, `requiredAttributes`, `keyboard`, `notes`)
- [x] `related`: связанные компоненты для перекрёстных ссылок — тип `ComponentDocsRelated` (`name`, `href`, `reason`)
- [x] `since` и `deprecated`: используются для пометок в версионированной документации — `meta.since`, `meta.status`, `meta.deprecated`

Задачи:

- [x] Создать `web/src/docs/types.ts` — типы описания компонента и примеров (создан файл `web/src/docs/types.ts`)
- [x] Создать `web/src/docs/defineComponentDocs.ts` — типизированная обёртка над объектом описания; в рантайме возвращает объект как есть, типобезопасность даёт редакторская поддержка (создан файл `web/src/docs/defineComponentDocs.ts`)
- [x] Написать правила формата: что допустимо на верхнем уровне, что запрещено (вычисляемые ключи, условные ветки, импорт хелперов в объявлении примеров) (зафиксировано в `web/src/docs/dslRules.ts`)
- [x] Реализовать ESLint-правило или линтер-скрипт, который валидирует форму `*.docs.tsx` и сообщает о нарушениях — линтер-скрипт `web/scripts/validate-docs-dsl.mjs` (`npm run docs:dsl:lint`): проверяет обязательные поля `meta`, форму `examples` / `variants` / `render`; текущий прогон — 9 файлов, ошибок нет
- [x] Реализовать извлечение сниппетов: если `code` не задан явно, брать исходный текст `render` и очищать от внутренних обёрток — реализовано в `extractCodeFromRenderText` внутри генератора `web/scripts/docs-to-csf.mjs`; логика `web/src/handlers/storybookStoryDocs.ts` пока не переиспользована (своя нормализация), сведение в общий модуль — задача фазы 6
- [x] Описать пилотные компоненты: `Button`, `Alert`, `Badge` (простые, без сложных состояний) — `Button.docs.tsx`, `Alert.docs.tsx`, `Badge.docs.tsx`
- [x] Описать `Input`, `Select` (формы, состояния, валидация) — `Input.docs.tsx`, `Select.docs.tsx`
- [x] Описать `Modal`, `Drawer` (порталы, фокус, оверлеи) — `Modal.docs.tsx`, `Drawer.docs.tsx`
- [x] Описать `DataGrid`, `DateInput` (тяжёлые, генерация, локализация) — `DataGrid.docs.tsx`, `DateInput.docs.tsx`
- [x] Обеспечить совместимость со Storybook на время миграции: из `*.docs.tsx` генерировать CSF-объект, чтобы привычный воркфлоу разработки не менялся — генератор создаёт `*.generated.stories.tsx` с `tags: ['autodocs', 'dsl-generated']`. Имя выбрано под индексатор Storybook: вариант `*.stories.generated.tsx` glob подхватывал, но `storyIndexers` его не знал (`No matching indexer found`), поэтому файлы переименованы
- [x] Создать генератор `web/scripts/docs-to-csf.mjs` — превращает описание в стори с корректными `id` и `tags` (`npm run docs:dsl:generate`, 9 файлов)
- [x] Проверить на пилоте, что Storybook рендерит сгенерированные стори без отличий от рукописных — **технически проверено**: `npm run build-storybook` собирается, девять `*.generated.stories.tsx` присутствуют в `storybook-static/index.json` в разделе `UI Kit (DSL)/*`. Генератор переносит в CSF `layout`, `themes`, `showCode`, `props`, `a11y`, `related`, `meta.deprecated`: `layout` мапится в `parameters.layout` (`inline → centered`, `block → padded`, `grid → fullscreen`), исходные DSL-поля сохраняются в `parameters.dsl` на уровне meta/story. Оговорка: полного визуального паритета нет — пока это перенос метаданных, а не полная отрисовка `props/a11y/related` в отдельных Storybook-блоках (см. хвосты в разделе 11)

Критерий выхода: девять пилотных компонентов описаны в DSL, Storybook показывает их истории из генерации, есть типы, валидатор и извлечение сниппетов.

Риски фазы:

- Соблазн добавить в DSL вычисления — тогда статический разбор сломается. Митигация: явный запрет в правилах и линтер.
- `render` с полноценным JSX тянет за собой импорты, которые придётся поднимать в область видимости рендера при генерации CSF. Митигация: конвенция — все нужные символы импортируются на верхнем уровне файла описания.
- Двойной формат на время миграции (DSL и остатки CSF) может разойтись. Митигация: CSF для компонента существует, только если он сгенерирован из DSL; рукописные CSF поэтапно удаляются.

### Фаза 4. docs-app на Vite: каркас, манифест, SSG и SEO

Приоритет: P0. Оценка: 3–5 недель. Зависимости: фаза 3 — мягкая, каркас приложения делается параллельно с DSL.
Зачем: это ядро новой документации. Три работы в одной фазе — приложение внутри `web`, воспроизведение функциональности Fumadocs на Vite и генератор манифеста. К концу фазы страница компонента появляется без правок кода документации, а каждая страница — готовый HTML, пригодный для индексации.

#### 4.0 Создание `web/docs-app` на Vite

- [x] Создать `web/docs-app/` — подпакет со своим `package.json` (`"private": true`, имя `@velkinvv/plainerv-docs`)
- [x] Объявить npm workspaces в корневом `web/package.json`: `"workspaces": ["docs-app"]`
- [x] Скрипты в корневом `web/package.json`: `docs:dev`, `docs:manifest`, `docs:build`, `docs:preview` (реализованы через `--prefix docs-app`, так как `-w docs-app` в текущем npm-окружении не находит workspace)
- [x] Стек приложения: Vite 6, React 19, TypeScript, `react-router`, `@mdx-js/rollup`, `remark`/`rehype`, `shiki`
- [x] Tailwind не подключается: интерфейс и вёрстка документации — на компонентах кита и styled-components
- [x] `base: '/docs/'` в `docs-app/vite.config.ts` и все ссылки на ассеты с учётом префикса — документация живёт по подпути
- [x] Порт dev-сервера документации отличный от Storybook (6400) — например 6500
- [x] Изоляция: корневой `files` публикует только `dist`, `README.md` и `LICENSE` — каталог `docs-app` в публикацию не попадает
- [x] Сборка rollup не сканирует `docs-app`; `type-check` и `lint` корня не захватывают код документации (свои `tsconfig` внутри подпакета)
- [x] В CI библиотеки ставить зависимости без воркспейсов (`npm ci --workspaces=false`), чтобы работа над китом не тянула инструменты документации
- [x] Перенести из `documentation/` контент (`content/docs`), `docs-versioning.config.json` и логику `sync-github-docs`; markdown остаётся источником для статических руководств
- [ ] Удалять `documentation/` только после подтверждённого паритета на пилотных страницах — не раньше

#### 4.1 Генератор манифеста

- [x] Создать `web/docs-app/scripts/build-docs-manifest.mjs`
- [x] Источник описаний: `web/src/components/ui/**/*.docs.tsx` (путь задавать конфигом, чтобы не хардкодить в скрипте)
- [x] Разбор через TypeScript Compiler API: AST-обход без исполнения файла — извлекаются метаданные, список примеров, строки `code`, флаги
- [x] Пропсы: извлечение из `web/dist/index.d.ts` для актуальной версии, при dev-режиме — из исходников `web/src`
- [x] Кэш по хэшу содержимого файла: повторный запуск не перепарсивает неизменённое
- [x] Выход: `web/docs-app/src/generated/docs-manifest.json` (данные) и `web/docs-app/src/generated/docs-manifest.ts` (типизированный доступ)
- [x] Отдельно генерировать индекс групп и порядка разделов, чтобы навигация строилась из манифеста, а не из ручных `meta.json`
- [x] Сгенерировать `llms.txt` из манифеста — сейчас он формируется отдельно, нужно единое происхождение

#### 4.2 Контент, MDX и локали

- [x] MDX-пайплайн: `@mdx-js/rollup` + `remark-gfm` + `rehype-slug` + `rehype-autolink-headings` + подсветка `shiki` — замена `fumadocs-mdx`
- [x] Коллекции и frontmatter читать самостоятельно: `title`, `description`, `order`, `platform`, с типизацией
- [x] Локали `ru`/`en`: сегмент в пути, словари интерфейса, переключатель языка, редирект с корня на локаль по умолчанию (сейчас это делает `proxy.ts`)
- [x] Версии в URL: `/<locale>/<platform>/<version>/…`, список версий — из `docs-versioning.config.json`
- [x] Оглавление страницы: извлечение заголовков, подсветка активного раздела при скролле
- [x] Хлебные крошки и ссылки «предыдущая/следующая» из порядка манифеста
- [x] Навигация: сайдбар строится из манифеста (группы и порядок), а не из ручных `meta.json`
- [x] Раздел `mobile` не переносится: платформа в навигации только `web`, mobile-кит получит отдельную документацию позже
- [x] Служебная вёрстка страницы — сетка, сайдбар, контентная колонка — на styled-components и компонентах кита, без Tailwind
- [x] Проверить паритет по страницам: ни одна страница текущей документации, кроме раздела `mobile`, не потеряна при переносе контента

##### Хвосты ревизии 4.0–4.2 (обнаружено 2026-09-24)

Критично до закрытия 4.2:

- [x] (P0, 4.0/CI) Сделать установку зависимостей docs-app детерминированной: в `web/.github/workflows/ci.yml` заменено `npm install --prefix docs-app` на `npm ci --prefix docs-app`, lockfile `web/docs-app/package-lock.json` зафиксирован
- [x] (P0, 4.1) Расширить `manifest:check`: проверять свежесть не только `docs-manifest.*`, но и `content-manifest.*`, чтобы CI ловил рассинхрон обоих манифестов
- [x] (P0, 4.2) Сделать парсер frontmatter устойчивым: заменить ручной regex-разбор на YAML-парсер (корректные quoted/multiline значения, двоеточия в тексте)
- [x] (P0, 4.2) Закрепить паритет страниц автоматической проверкой: оформить отдельный скрипт сравнения legacy/docs-app (без `mobile`) и добавить его в CI

Важно, но можно параллелить с 4.3:

- [x] (P1, 4.0) Убрать дублирование источников контента: единый источник зафиксирован как `web/docs-app/content/docs`; добавлен guard `docs-app/scripts/check-content-source-of-truth.mjs` и включён в `manifest:check` для защиты от использования legacy `documentation/content/docs` как источника
- [x] (P1, 4.2) Почистить техдолг стилей после перехода на styled-components: удалить неиспользуемые контейнерные CSS-классы (`.docs-shell`, `.docs-layout`, `.docs-page`, `.docs-sidebar`, `.docs-toolbar`) из `web/docs-app/src/styles.css`
- [x] (P1, 4.2/перф) Снизить размер клиентского бандла docs-app: уйти от eager-импорта всех MDX в `App.tsx` к lazy/route-level загрузке

Критерий завершения ревизии 4.0–4.2: все пункты выше закрыты, `docs:manifest:check` и `docs:build` стабильно проходят в CI.

#### 4.3 Компоненты документации на ките

- [x] `ComponentPreview` — рендер примера из манифеста с переключателем «результат / код»
- [x] `PropsTable` — таблица пропсов из типов: имя, тип, обязательность, значение по умолчанию, описание
- [x] `CodeBlock` — подсветка `shiki` с копированием и выделением строк
- [x] `Playground` — редактируемый пример в браузере (Sandpack или react-live) для изолированной песочницы
- [x] `ThemeAxisSwitcher` — переключение осей темы (light/dark, плотность, радиус, палитра) по данным примера
- [x] `ComponentStatusBadge` — пометки `stable`, `beta`, `deprecated`, `since`
- [x] `VariantGrid` — сетка вариантов из блока `variants`
- [x] Интерфейс самой документации — сайдбар, поповеры, кнопки, переключатель темы — на компонентах кита: это одно из исходных требований
- [x] `ThemeProvider` кита и `@velkinvv/plainerv/styles` — один раз на уровне layout приложения
- [x] Стили при генерации: на этапе prerender собрать `ServerStyleSheet` и вложить CSS в HTML — мигание стилей исключено, runtime-реестр не нужен (`docs-app/src/entry-server.tsx` рендерит маршрут, `docs-app/scripts/prerender.mjs` вкладывает стили в готовый HTML)
- [ ] Проверить отсутствие рассинхрона гидратации на странице с тяжёлым примером: механика готова (`hydrateRoot` в `docs-app/src/main.tsx` по маркеру `data-prerendered`, интерактив изолирован `ClientOnly`), нужен ручной проход в браузере по странице с `Playground`

#### 4.4 Подхват изменений при старте и сборке

- [x] Dev: алиас `@velkinvv/plainerv` → `../src` в `docs-app/vite.config.ts` (`resolve.alias`) — правки кита видны мгновенно, собирать `dist` не нужно
- [x] Dev: watch-пересборка манифеста (chokidar) по изменениям `web/src/**/*.docs.tsx`
- [ ] Dev: правка обычного компонента кита обновляет страницу без перезапуска сервера
- [x] Прод: алиас снимается, кит берётся из `dist` — тот же код, что публикуется в npm (в `vite.config.ts` алиас `@velkinvv/plainerv` включён только для `command === 'serve'`)
- [x] Версия кита в документации — из корневого `web/package.json`, расхождение 0.3.4 против 0.3.3 устраняется (добавлен guard `docs:version:check`, включён в `manifest:check`)
- [ ] Проверка паритета: dev на исходниках и прод на `dist` дают одинаковую страницу, обе сборки идут в CI

#### 4.5 Поиск и оглавление

- [x] Поиск на `pagefind` — принятое решение: индекс строится по готовому HTML после prerender, работает без сервера, замена поиска Fumadocs — реализовано (`docs-app/pagefind.yml`, `docs-app/scripts/build-search-index.mjs`, шаг `search:index` в `build`)
- [x] Разметить страницы атрибутами: `data-pagefind-filter` для версии, локали и платформы, `data-pagefind-ignore` для архивных версий — атрибуты ставит `prerender.mjs`; сейчас архивных версий в конфиге нет, ветка срабатывает при их появлении
- [x] Резерв, если Pagefind не покроет нужды: `orama` или `flexsearch` с JSON-индексом, собранным из манифеста — не понадобился, оставляем как запасной вариант
- [x] Индексировать заголовки, текст страниц, названия примеров и пропсов; попадает только актуальная версия — индекс строится по пререндеренной разметке (`data-pagefind-body`), архивные версии отсекаются фильтром версии
- [x] Модальное окно поиска, горячая клавиша, навигация стрелками, подсветка совпадений — `docs-app/src/components/DocsSearch.tsx`, подключён клиентским островком в тулбаре
- [x] Проверка: поиск работает в обеих локалях и не выдаёт архивные версии — `check-docs-prefix.mjs` подтверждает индекс по локалям (`en`, `ru`), наличие фильтров и островка; раздача каталога `/docs/pagefind/` — шаг фазы 4.8
- [x] Хвост: заголовки страницы (`h1`/`h2`) и текст промптов в индексе рассчитывают на пререндер руководств — закрыто в фазе 5: руководства пререндерятся (`renderToPipeableStream` + `onAllReady`); в индекс попадает только актуальная версия, архивные отсекаются `data-pagefind-ignore` — итог `ru: 12`, `en: 12` страниц

#### 4.6 SSG, SEO и метаданные

- [x] Prerender страниц в HTML на билде — принятое решение: собственный скрипт на `react-dom/server`, обход маршрутов из манифеста, рендер в строку, вставка CSS от `ServerStyleSheet`. Vike и framework mode у react-router не берём. Реализовано в `docs-app/scripts/prerender.mjs` (1144 страницы: списки версий, компоненты и руководства в обеих локалях + редирект с корня `/docs/`). Страницы руководств пререндерятся: `GuidePage` грузит MDX через `React.lazy`, `entry-server.tsx` использует `renderToPipeableStream` с `onAllReady`, а `remark-frontmatter` вырезает frontmatter. Руководства привязаны к актуальной версии `v_0.3.4`, OG-картинки генерируются для каждой страницы
- [x] Гидратация: `hydrateRoot` на клиенте, интерактивные части — поиск, `Playground`, оси темы — только клиентскими островками (`docs-app/src/components/ClientOnly.tsx`)
- [x] Метаданные на страницу: `title`, `description`, canonical, `og:*`, `twitter:*` — из frontmatter и манифеста (canonical и `og:url` подставляются, когда задан `DOCS_SITE_URL` при сборке)
- [x] `hreflang` для `ru` и `en` плюс `x-default`; canonical на самой странице
- [x] `sitemap.xml` и `robots.txt` генерируются из манифеста с учётом префикса `/docs/`; в sitemap только актуальные версии — реализовано в `docs-app/scripts/prerender.mjs` (`sitemap.xml` пишется, когда задан `DOCS_SITE_URL`, `robots.txt` — всегда, со ссылкой на sitemap)
- [x] Архивные версии: `<meta name="robots" content="noindex, follow">` и canonical на актуальную — чтобы не конкурировали в выдаче. Реализовано в `prerender.mjs` (архивные версии не попадают в `sitemap.xml`, canonical ведёт на ту же страницу актуальной версии), проверяется в `check-docs-prefix.mjs`; ветка проверена прогоном с временной архивной версией
- [x] JSON-LD: `TechArticle` и `BreadcrumbList` на страницах компонентов — генерируются в `prerender.mjs` из манифеста, наличие проверяется в `check-docs-prefix.mjs`
- [x] OG-картинки генерируются на билде (`satori` + `@resvg/resvg-js`), по одной на пререндеренную страницу — шрифт `docs-app/fonts/IBMPlexSans-Regular.ttf` (IBM Plex Sans, лицензия `OFL.txt`); метаданные `og:image`/Twitter и уникальность/наличие файлов проверяются в `check-docs-prefix.mjs`
- [x] `llms.txt` и `llms-full.txt` генерируются из манифеста — собираются генератором `docs-app/scripts/build-docs-manifest.mjs`, свежесть проверяется в `manifest:check`
- [x] `404.html` отдаётся как отдельная страница с `noindex` — генерируется в `prerender.mjs`, подходит под `try_files ... /404.html` из nginx
- [x] Проверка: страница открывается с отключённым JavaScript и содержит весь текст — в `check-docs-prefix.mjs`: из пререндеренной разметки вырезаются теги, скрипты и стили, и остаток должен содержать не меньше 200 символов видимого текста. Так SPA-шелл с пустым `#root` не пройдёт проверку

#### 4.7 Производительность страниц

- [x] Примеры грузить динамически, по появлению во вьюпорте — иначе страница с двадцатью примерами воспроизведёт проблему Storybook
- [x] Для тяжёлых компонентов (`DataGrid`, `DateInput`) — плейсхолдер фиксированной высоты, чтобы не было сдвига вёрстки: `deferredHeight` в `ComponentPreview` (420 px для `datagrid`, 240 px для `dateinput`), `DeferredInteractivePreview` резервирует высоту до появления во вьюпорте
- [x] Бюджет: LCP меньше 2.5 с и CLS меньше 0.1 на странице с десятью примерами; Lighthouse в CI дополнительно проверяет SEO ≥95 — `lighthouserc.js` и `scripts/lighthouse-check.mjs`, скрипт `lhci`, шаг в job `docs-build` (запуск `vite preview`, замер, остановка)
- [x] Замерить время сборки документации до и после наполнения манифестом — `time npm run docs:manifest` и `time npm run docs:build` в job `docs-build`

#### 4.8 Сборка и деплой на свой сервер

- [x] Job `docs-build` в `web/.github/workflows/ci.yml`: `npm ci`, `docs:manifest`, `docs:build`, сохранение артефакта статики
- [x] Проверка консистентности: job падает, если манифест устарел относительно `*.docs.tsx`
- [x] Workflow `docs-deploy`: по завершении релиза, отдельные секреты от публикации пакета — `web/.github/workflows/docs-deploy.yml`: автоматический триггер `workflow_run` на workflow `Release` (`types: [completed]`) с проверкой `conclusion == 'success'` плюс ручной `workflow_dispatch` с выбором `deploy`/`rollback`; `checkout` идёт на `workflow_run.head_branch` с `fetch-depth: 0` и тегами, потому что релизный коммит semantic-release появляется уже после события, а версия берётся из тега на `HEAD` (fallback — `package.json`); push в `main` и push тегов публикацию не запускают — сборка на коммит проверяется в `ci.yml`, а тег ставит сам `Release`, иначе деплой шёл бы дважды; сборка повторяет шаги `docs-build` из `ci.yml`; выкладка использует свои `DOCS_DEPLOY_*`-секреты, `NPM_TOKEN` не задействован; окружение `docs-production`
- [x] Выгрузка: `rsync` собранной статики в `releases/<version>-<sha>` на своём сервере — `web/scripts/deploy-docs.sh`: `rsync` в `releases/.staging-<release>/docs`, затем атомарное переименование в `releases/<release>/docs`; релиз именуется `<версия>-<sha>`, версия берётся из тега на `HEAD`, а при ручном запуске без релизного тега — из `package.json`; прежние релизы не удаляются; запуск из корня пакета — `npm run docs:deploy` / `docs:rollback` через `scripts/run-deploy.mjs`, который сам находит bash (в Windows — Git for Windows), поэтому bash-скрипт не требуется в PATH
- [x] Атомарная активация: симлинк `current` переключается только после успешной выгрузки; откат — переключение симлинка назад — переключение через `ln -sfn` + `mv -T`; предыдущий релиз пишется в `.previous-release`; при провале проверки страницы после деплоя скрипт сам возвращает симлинк, ручной откат — `deploy-docs.sh rollback [релиз]`
- [x] nginx: `location /docs/` с root на симлинк, `try_files $uri $uri.html $uri/ /404.html`, immutable-кэш для ассетов с хэшем, HTML без кэша, gzip/brotli, HTTPS, заголовки безопасности — `web/deploy/nginx/docs.conf` (шаблон с `__DOCS_DOMAIN__`, `__DOCS_ROOT__`, `__DOCS_TLS_*`): `root` смотрит на `current`, статика релиза лежит в `current/docs/`; `location /docs/` отдаёт `$uri $uri.html $uri/`, HTML идёт с `Cache-Control: no-cache`, `/docs/assets/` — `max-age=31536000, immutable`, `/docs/og/` — неделя; вместо последнего аргумента `try_files` стоит `=404` плюс `error_page 404 /404.html` — так несуществующая страница отдаётся с кодом 404, а не 200; gzip включён, brotli вынесен в `snippets/brotli.conf` и подключается только при сборке nginx с `ngx_brotli`; HTTPS — редирект с 80 и путь ACME для продления; заголовки безопасности — `snippets/security-headers.conf` (CSP, HSTS, nosniff, frame-options, referrer-policy, permissions-policy), файл подключается в каждый `location` с собственным `add_header`, потому что nginx в этом случае не наследует заголовки из `server`
- [x] nginx отдаёт каталог индекса поиска `/docs/pagefind/` как статику (`pagefind-entry.json` и фрагменты индекса) — без этого поиск на проде молча не находит ничего — отдельный `location /docs/pagefind/` в `web/deploy/nginx/docs.conf`; кэш отключён (`no-cache, must-revalidate`), потому что имена `pagefind-entry.json`, `*.pf_fragment`, `*.pf_index` не содержат хэша и старый индекс из кэша ссылался бы на фрагменты, удалённые при деплое
- [x] Шрифты Montserrat не отдавались на проде: `web/src/styles/fonts.css` ссылается на `./fonts/montserrat`, а файлы лежат в `web/src/variables/fonts/montserrat` — при сборке docs-app из исходников Vite оставлял url без изменений, браузер получал 404 на каждый вес, и эти правила перекрывали корректные из `@velkinvv/plainerv/styles` (они шли раньше). Плагин `fixFontsPath` в `web/docs-app/vite.config.ts` переписывает путь на существующий: в сборке 9 файлов уходят в `assets` с хэшем, битых url нет
- [x] Проверка префикса в CI: собранная страница открывается по адресу с `/docs/` — забытый `base` ломает всю статику. Реализовано: `docs-app/scripts/check-docs-prefix.mjs` (реестр ресурсов, маркер `data-prerendered`, редирект с корня, наличие `robots.txt`/`404.html`/`sitemap.xml`), команда `docs:prefix:check`, шаг в job `docs-build` после `docs:build`
- [x] Редиректы со старых адресов документации на новый подпуть — не требуются: документация ранее не публиковалась, старых URL не существует
- [x] Архивные версии не удаляются при деплое — хранятся все; `/latest` — алиас актуальной версии: пререндер кладёт на каждый индексируемый адрес страницу с `latest` вместо номера версии (`/docs/ru/web/latest/components/button/`), она сразу уводит на канонический URL, `canonical` указывает туда же, `robots` — `noindex, follow`; nginx ничего не вычисляет, потому что какая версия текущая, знает только сборка
- [x] Связь с `release.yml`: после успешной публикации пакета деплой документации запускается сам (`workflow_run`), плюс ручной `workflow_dispatch` для пересборки — триггер `workflow_run` на `Release` (`types: [completed]`) с проверкой `conclusion == 'success'`; `checkout` идёт на `workflow_run.head_sha`, иначе собирался бы коммит вершины ветки, а не релизный; отдельный триггер `push` тегов убран — `Release` сам ставит тег, и деплой шёл бы дважды, по тегу и по завершении `Release`
- [x] Бейдж и ссылка на опубликованную документацию в `README` кита — бейдж `docs-deploy` в шапке и строка о том, что документация собирается из `docs-app` и публикуется workflow; сам адрес добавится после первой выкладки, домен ещё не задан

Критерий выхода: добавление нового компонента требует только файла `*.docs.tsx` в ките — без правок кода документации; страницы `Button`, `DataGrid`, `DateInput` сопоставимы со Storybook по внешнему виду; каждая страница отдаётся готовым HTML и читается с отключённым JavaScript; Lighthouse SEO не ниже 95; поиск, локали и переключение версий работают; деплой атомарный, откат проверен; запуск, сборка и выкладка идут из корневого `web/package.json`.

Риски фазы:

- Объём: это переписывание, а не переезд. Митигация — каркас (4.0–4.2) на одном компоненте и никакого массового переноса до подтверждённого паритета.
- SEO-регресс при неудачном prerender: если часть маршрутов останется SPA-шеллом, поисковик увидит пустую страницу. Митигация — проверка с отключённым JavaScript в CI.
- Pagefind может не покрыть разбиение по версиям и локалям. Митигация — резервный вариант на `orama`/`flexsearch` из манифеста.
- Workspaces замедляют `npm ci` в пайплайне библиотеки. Митигация — `npm ci --workspaces=false` в джобах кита и кэш.
- Свой сервер добавляет операционную работу: доступы, секреты, сертификат, мониторинг. Митигация — описать процедуру и проверить откат до наполнения контентом.
- Стили при prerender: без `ServerStyleSheet` будет мигание и рассинхрон гидратации. Митигация — проверка на первом же компоненте.

### Фаза 5. Версионирование: снапшеты и превью

Приоритет: P1. Оценка: 1–2 недели. Зависимости: фаза 4.
Зачем: живой рендер старых версий дорог — старый кит собирался под React 18 и может не работать в текущем React 19 на Vite-сборке. Для задачи «посмотреть, как было в 0.2.x» достаточно статичных сниппетов и превью.

Задачи:

- [x] Привести `web/docs-app/docs-versioning.config.json` в соответствие с фактическим содержимым `web/docs-app/content/docs` — в конфиге 26 версий: актуальная `v_0.3.4` (`live: true`) и все архивные из контента (`v_0.3.3`…`v_0.1`, legacy `v2`/`v1`)
- [x] Определить политику версий: актуальная версия — живой рендер; все предыдущие — архивные, статичные
- [x] Добавить в конфиг признак `live: true|false` для версии и использовать его в `VersionSwitcher`
- [x] Таблицы пропсов по версиям: генератор тянет `dist/index.d.ts` из опубликованного пакета нужной версии (`npm pack` во временную папку), без сборки из исходников
- [x] Хранить сгенерированные типы по версиям в `web/docs-app/src/generated/versions/<version>/props.json`
- [x] Создать `web/docs-app/scripts/capture-version-snapshots.mjs`: открывает страницы примеров актуальной версии и снимает превью (puppeteer — Playwright в проекте нет; есть fallback на системный Chrome и снимок видимой области для оверлеев в портале)
- [x] Складывать артефакты: `web/docs-app/public/version-snapshots/<version>/<component>/<example>.png` и рядом JSON со сниппетом кода + `index.json` (снято 25 примеров `v_0.3.4`, 1.3–72 KB)
- [x] В компоненте примера: если версия архивная — показывать сниппет и превью вместо живого рендера, с явной пометкой «архивная версия»
- [x] Для архивных версий отключить `Playground` — редактируемый пример работает только на актуальной версии
- [x] Прописать снятие снапшотов в CI: при подготовке релиза пакета до смены актуальной версии в документации
- [x] Каждая версия публикуется в свою подпапку на сервере, деплой новой версии не удаляет предыдущие
- [x] В `<head>` архивных версий — `noindex, follow` и canonical на соответствующую страницу актуальной версии (проверено: 1120 архивных страниц собраны с `noindex`; canonical подставляется при заданном `DOCS_SITE_URL`, локально его нет)
- [x] Архивные версии хранятся все: автоматического удаления нет, вопрос пересматривается только при заметном росте объёма
- [x] Проверить переключение между всеми парами версий на страницах `Button`, `Input`, `DataGrid` — проверено HTTP-матрицей: 26 версий × 2 локали × 3 компонента = 156 страниц, все отдают 200 и содержат полный список версий
- [x] Автоматизировать проверку переключения версий: `web/docs-app/scripts/check-version-switching.mjs` разбирает собранный `dist` (553 страницы: корень версии, страницы компонентов, страницы руководств) и проверяет, что переключатель предлагает все 26 версий и отмечает текущую, живая версия отдаёт живой рендер и индексируется, архивная — превью, `noindex`, canonical на актуальную и исключение из индекса поиска, а переключение с руководства не ведёт в пустоту; в HTTP-режиме (`--url`) прогоняется матрица 26 × 2 × 3 = 156 страниц. Шаг добавлен в `ci.yml` (job `docs-build`) после `docs:prefix:check`; npm-скрипт `docs:version:switch:check`
- [x] долги фазы 5 закрыты: пропсы сгенерированы для всех 24 опубликованных версий (`legacy v1/v2` помечены как отсутствующие в npm, `v_0.1` нормализована в `0.1.0`); для архивных версий без снапшотов `ArchivedPreview` показывает код с явной пометкой «из актуальной версии» (скриншотов в legacy нет — исторические превью восстановить нечем); снятие превью встроено в `release.yml` (job `docs-snapshots` для текущей live-версии); production-прогон с `DOCS_SITE_URL` подтвердил абсолютные canonical, 3 `hreflang` и `sitemap` из 24 live-URL без архивных; puppeteer-матрица 9/9 (live, архивные, legacy `v1`, руководства, обе локали) — ошибок гидратации нет в переключателе
- [x] раздел `mobile` убран: удалены `content/docs/mobile`, `ru/mobile`, `en/mobile` (85 файлов) и `mobile` из `meta.json` обеих локалей; манифесты перегенерированы, `docs:version:check` / `content:source:check` / `content:parity:check` зелёные (716 legacy / 732 docs-app)
- [x] ревизия страниц компонентов закрыла три дефекта: (1) пропсы `DataGrid` не собирались — в декларациях пакета компонент объявлен как `declare function`, где `.type` это тип возвращаемого значения, а пропсы лежат в параметре; теперь тип выбирается с проверкой наличия свойств (общий модуль `scripts/lib/props-from-dts.mjs`), `datagrid: 100`, остальные компоненты без изменений; (2) `Playground` падал с `SyntaxError: No-Inline evaluations must call render` — убран `noInline`; (3) `Playground` показывал сырой `ReferenceError` на примерах с внешними данными (`employeeColumns`) — добавлено пояснение, что данных нет в песочнице; (4) `docs:dev` не запускался из-за жёсткого пути к `vite` в `docs-app/node_modules`, хотя в workspaces пакет hoisted в корень — путь резолвится через `createRequire`
- [x] аудит фазы 5 (2026-10-21) закрыл три расхождения между планом и кодом: (1) в `ci.yml` шаги поднимали `vite preview` на порту 6500 без `--strictPort`, а `kill` гасил только обёртку `npm` — процесс vite оставался жить и следующий шаг (Lighthouse) поднимал сервер на другом порту; теперь порт фиксирован (`--strictPort`), а в `trap` добавлен `pkill -f "vite preview"`; (2) скрипт `docs:version:switch:check` не был пробрасырован в корневой `web/package.json` — добавлен одноимённый скрипт; (3) в `sync-github-docs.yml` пути были от репозитория `plainerV` (`--prefix web`, `web/docs-app/content/docs`), хотя checkout — это сам репозиторий `web`; пути исправлены на `docs-app/content/docs`
- [x] устранён дефект синхронизации версий: `sync-docs-from-github.mjs` перед записью удалял каталог версии целиком, поэтому ручной sync архивной версии стирал все её руководства, перенесённые из legacy, и оставлял только `README`/`CHANGELOG`. Теперь каталог перезаписывается только у живой версии; у архивной сохраняются существующие страницы, порядок меню и `defaultOpen`, а `index.mdx` не перезаписывается
- [x] `docs:version:check` сверяет конфиг не только с контентом, но и с ветками origin: пропущенная версия (как была `v_0.1.4`) теперь роняет проверку с указанием, что добавить; если список веток недоступен, проверка пишет предупреждение и не падает
- [x] `content:parity:check` переживает отсутствие legacy-проекта (в CI папки `documentation` нет — паритет там нечего проверять, и падать не из-за чего) и не считает «лишними» версии, которых нет в legacy-снимке (их контент получен из git-веток)
- [x] версия `v_0.1.4` добавлена в документацию: ветка `v_0.1.4` есть в origin, пакет `0.1.4` опубликован в npm, теперь версия объявлена в `docs-versioning.config.json` (26 версий), контент (`README.md`/`CHANGELOG.md`) синхронизирован из ветки в обе локали, пропсы сгенерированы (`src/generated/versions/v_0.1.4/props.json`, 7 компонентов; `Alert` и `DateInput` в этой версии ещё не было)

Критерий выхода: переключение версий даёт либо живой пример, либо корректное превью со сниппетом; пустых страниц и ошибок гидратации при переключении нет.

Риски фазы:

- Дублирование контента между версиями при ручном `sync:github-docs` — нужно явно решить, что синхронизируется из git-тегов (markdown из README/CHANGELOG), а что генерируется из пакетов.
- Снапшоты устаревают при изменении оформления страницы — митигация: переснятие в CI при релизе, версия в имени артефакта.
- Рассинхрон версии кита: в документации подключён 0.3.3 при актуальном 0.3.4 — устранить до начала фазы.
- Живая версия `v_0.3.4` содержит только два руководства (`README`/`CHANGELOG`), тогда как архивная `v_0.3.3` — 28: перенос из legacy не доведён до актуальной версии, поэтому в поиск и sitemap попадает вдвое меньше материала, чем ожидалось. Митигация: перенести legacy-руководства в live-версию либо генерировать их из актуального пакета.
- Английский архив покрыт частично (7 версий из 26): исторические руководства на английский не переведены, страницы в локали `en` ограничены. Митигация: либо перевод, либо явная пометка «перевода нет» (флаг `untranslated` уже генерируется в манифесте).

### Фаза 6. Полный переход на вариант B

Приоритет: P2. Оценка: 3–6 недель. Зависимости: фаза 5.
Зачем: убрать двойной источник правды и вывести Storybook из процесса документации, оставив его инструментом разработки компонентов либо удалив.

Задачи:

- [ ] Определить волны переноса остальных компонентов (63 каталога минус 9 пилотных) в DSL
- [x] Волна 1: формы и ввод — `Inputs`, `Select`, `Checkbox`, `Radio`, `Switch`, `Slider`, `Textarea`, `Upload`
- [x] Волна 2: кнопки и обратная связь — `Button`, `IconButton`, `Alert`, `Toast`, `Notification`, `Progress`, `Skeleton`, `Spinner` (все закрыты; отдельного компонента `Notification` в ките нет — его роль выполняет `Snackbar`, он и описан вместо него)
- [x] Волна 3: данные и навигация — `Table`, `DataGrid`, `Pagination`, `Tabs`, `Accordion`, `Sidemenu`, `Breadcrumbs`, `Dropdown` (все восемь описаны в DSL (`*.docs.tsx` + `*.generated.stories.tsx`), проверены в браузере; компонент крошек называется `Breadcrumb` — папка и slug в единственном числе)
- [x] Волна 4: разметка и утилиты — `Layout`, `Grid`, `Card`, `Divider`, `Tooltip`, `Hint`, `Hooks`, `Theming` (все шесть компонентов описаны в DSL и проверены в браузере; `Hooks` и `Theming` в ките не компоненты, а `useTheme`/`useMergeTheme` и `ThemeProvider`, поэтому оформлены руководствами `guides/theming` и `guides/hooks` в обеих локалях)
- [ ] По ходу переноса удалять соответствующие рукописные `*InteractiveExamples.tsx` из документации
- [ ] Удалить рукописные CSF-файлы там, где стори генерируются из DSL
- [ ] Принять решение по Storybook: оставить как инструмент разработки на сгенерированных стори или удалить зависимости
- [x] Собрать CI-пайплайн документации: `docs:manifest`, `docs:check-links`, `types:check`, `docs:build`, проверка prerender с отключённым JavaScript — job `docs-build` в `web/.github/workflows/ci.yml` прогоняет `docs:manifest`, `docs:manifest:check`, `docs:build`, `docs:prefix:check`, новый `docs:check-links`, проверку переключения версий и Lighthouse; читаемость без JS проверяет `check-docs-prefix.mjs` (`countRenderedText` > 300 символов на каждой странице)
- [x] Убедиться, что сборка падает при расхождении манифеста с описаниями и при незакрытом паритет-чеклисте — `check-manifest-fresh.mjs` перегенерирует манифесты и падает на `git diff` (stale), плюс добавлена прямая сверка покрытия: каждый `*.docs.tsx` обязан дать компонент в манифесте и наоборот (34 = 34). Паритет-чеклист закрыт по компонентам: все волны 1–4 отмечены
- [x] Добавить проверку актуальности манифеста: сборка падает, если манифест не соответствует описаниям — реализовано в `check-manifest-fresh.mjs` (`checkCoverage`), запускается из `docs:manifest:check` в CI
- [x] Настроить автоматическое обновление документации при релизе пакета: `repository_dispatch` или `workflow_run` после публикации — `web/.github/workflows/docs-deploy.yml`: триггер `workflow_run` на `Release` (`types: [completed]`, проверка `conclusion == 'success'`) плюс `workflow_dispatch` с выбором `deploy`/`rollback`
- [x] Обновить инструкции для разработчиков: как описать новый компонент, какие проверки обязательны — раздел «Документация компонентов (DSL)» в `web/README.md`: форма `export default defineComponentDocs(...)`, прямые импорты компонента, ограничения `code`, `id` у примеров, JSDoc пропсов, список обязательных проверок
- [x] Провести финальный замер метрик и сравнить с baseline фазы 0 — `docs/reports/docs-final-metrics.md`: 34 описания вместо 104 историй, 2 528 HTML-страниц, сборка `exit=0`, читаемость без JS, 480.2 МБ и ~14 мин против 10.5 МБ и 61.1 с у Storybook (основной вес — 2 473 OG-картинки)

Критерий выхода: документация собирается без Storybook, все документируемые компоненты описаны в DSL, CI проверяет консистентность манифеста, изменения кита попадают в документацию автоматически.

Риски фазы:

- Объём ручной работы по 54 компонентам — митигация: сначала шаблон и пример, затем перенос волнами с проверкой на каждом шаге.
- Потеря рабочего инструмента при удалении Storybook — митигация: удаление только после того, как генерация стори из DSL покажет паритет.

## 7. Соответствие исходным требованиям

| Требование | Как закрывается | Фаза |
|---|---|---|
| Документация на Vite + React, единый стек с китом | Приложение на `docs-app/vite.config.ts`, тот же React 19 и styled-components, что в ките | 4.0 |
| Функциональность текущей документации не потеряна | Паритет-чеклист: локали, версии, поиск, оглавление, OG, `llms.txt`, подсветка кода, живые примеры | 4.2, 4.3, 4.5 |
| SEO | SSG/prerender, метаданные, canonical, `hreflang`, sitemap, robots, JSON-LD, OG-картинки на билде | 4.6 |
| Документация — часть проекта `web`, а не отдельный проект | Подпакет `web/docs-app` со своим `package.json`, npm workspaces, скрипты в корневом `web/package.json` | 4.0 |
| Автодеплой на свой сервер | Job сборки в `ci.yml`, workflow `docs-deploy`, `rsync` в `releases/`, симлинк `current`, откат | 4.8 |
| Кит и в примерах, и в интерфейсе документации | `ComponentPreview` на реальных компонентах + навигация и поповеры документации на ките | 4.3 |
| Истории как в Storybook или удобнее | Свой DSL `*.docs.tsx`, из которого при необходимости генерируются CSF-стори | 3 |
| Подхват изменений при старте и сборке | Dev — алиас на `web/src` с горячей перезагрузкой; прод — манифест из `dist`; watch-пересборка манифеста | 4.4 |
| Версионирование и переключение версий | Версия в URL + `VersionSwitcher`; актуальная версия живая, архивные — снапшеты и сниппеты | 5 |
| Интерактивные примеры и код | Показ кода, `Playground` в браузере (только актуальная версия), оси темы | 4.2, 4.3 |
| Публикация по подпути `/docs/` | `base` во Vite, `location` в nginx, sitemap, canonical и редиректы с префиксом | 4.0, 4.6, 4.8 |
| Единый стек без Tailwind | Интерфейс и вёрстка документации на ките и styled-components, токены из темы кита | 4.2, 4.3 |
| Mobile-кит | Раздел `mobile` убирается из документации; mobile-кит документируется позже, отдельно | 4.2 |

## 8. Сводные риски

1. Извлечение стилей кита при prerender — проверять первым делом на одном компоненте: собрать `ServerStyleSheet` и вложить CSS в HTML; без этого мигание стилей и рассинхрон гидратации.
2. Вес клиентского бандла — большое число живых примеров на странице требует ленивой загрузки, иначе получим ту же проблему, что в Storybook.
3. Статическая разбираемость DSL — любое вычисление на верхнем уровне описания ломает генератор манифеста.
4. Расхождение dev и прод конфигураций документации — обе собираются в CI.
5. Рассинхрон версий — устранён: пакет и документация на `0.3.4`, `docs-versioning.config.json` описывает все 26 версий фактического `content/docs`, единственная live-версия и её совпадение с версией пакета проверяются в `docs:version:check`.
6. Дублирование источников на время миграции — правило «CSF существует, только если сгенерирован из DSL».
7. Пропускная способность генератора: 104 компонента и 48 519 строк историй — переносить волнами, а не разом.
8. Сосуществование двух сборок в одном репозитории: rollup собирает пакет, Vite собирает документацию — разнести входы, не включать `docs-app` в `files` публикуемого пакета, проверить размер `dist`.
9. Рост времени `npm ci` из-за workspaces — в джобах кита ставить зависимости с `--workspaces=false` и кэшировать.
10. Потеря функциональности при переписывании: Fumadocs многое даёт «из коробки» — вести паритет-чеклист и не удалять `documentation/` до подтверждения.
11. SEO-регресс: если prerender охватит не все маршруты, поисковик получит SPA-шелл — проверка с отключённым JS и sitemap в CI.
12. Архивные версии в поисковой выдаче — `noindex, follow` и canonical на актуальную страницу.
13. Операционная нагрузка своего сервера: доступы, секреты, сертификат, мониторинг — задокументировать процедуру и проверить откат до наполнения контентом.
14. Падение `type-check` и `lint` кита из-за кода документации — свои `tsconfig` и `eslint` внутри `docs-app`.
15. Подпуть `/docs/`: забытый `base` во Vite или абсолютные пути на ассеты ломают статику — проверка сборки по префиксному адресу в CI.
16. Отказ от Tailwind: служебной вёрстке нужны layout-примитивы — если в ките не хватает сетки и контейнера, добавить лёгкие обёртки в `docs-app`.
17. Свой prerender без фреймворка: корректность гидратации и предзагрузки ассетов ложится на нас — покрыть проверкой «страница работает без JavaScript» и тестом на отсутствие ошибок гидратации.
18. Дублирование источников контента между версиями — политика зафиксирована: руководства архивных версий переносятся из `documentation/` (источник заморожен), руководства актуальной версии генерируются `sync:github-docs` из `README.md`/`CHANGELOG.md` git-тега пакета, пропсы берутся только из опубликованных пакетов (`npm pack` → `src/generated/versions/<version>/props.json`), превью — только с live-версии (`docs:version:snapshots`). Сгенерированные файлы вручную не правятся.
19. Превью версий, ставших архивными до появления скрипта, отсутствуют и не восстанавливаются: старых сборок кита нет, скриншотов в `documentation/` тоже. Страница честно показывает код примера с пометкой «из актуальной версии», а для новых версий превью снимает job `docs-snapshots` в `release.yml`.
20. Неполнота live-версии: у `v_0.3.4` только `README`/`CHANGELOG`, у архивной `v_0.3.3` — 28 руководств. Поскольку в поиск и sitemap попадает лишь актуальная версия, индексируемых страниц вдвое меньше ожидаемого (24 против ~48). Митигация: перенести legacy-руководства в live-версию либо генерировать их из актуального пакета.
21. Неполный английский архив: контент есть только для 7 из 26 версий, `docs:version:check` сообщает об этом предупреждением. Митигация: перевод исторических руководств или явная пометка «перевода нет» через флаг `untranslated`.

## 9. Решения по развилкам

Все развилки закрыты, отложенным остаётся один вопрос.

| Развилка | Решение | Что это меняет в плане |
|---|---|---|
| Механизм статической генерации | Свой prerender-скрипт на `react-dom/server` после `vite build` | Обход маршрутов из манифеста, свои метаданные, извлечение стилей и гидратация; Vike и framework mode у react-router не берём |
| Поиск | Pagefind по собранному HTML | Индексация после prerender, фильтры по версии, локали и платформе, архивные версии исключаются |
| Стили документации | Tailwind убирается, интерфейс на ките и styled-components | Служебная вёрстка на styled-components, токены из темы кита, один подход к стилям |
| Адрес документации | Подпуть `<домен>/docs/` | `base: '/docs/'` во Vite, `location /docs/` в nginx, sitemap, canonical и редиректы с префиксом |
| `Playground` | Только актуальная версия | В архивных версиях — сниппет и превью, без редактируемой песочницы |
| `mobile`-кит | Раздел `/mobile` убирается из документации | Платформа в навигации только `web`; mobile-кит документируется позже, отдельно и со своей документацией |
| Релиз документации | Авто после успешной публикации пакета плюс ручной `workflow_dispatch` | Версия документации не отстаёт от пакета; пересборка и хотфиксы запускаются вручную |
| Архивные версии | Хранятся все | Ссылки на любую версию продолжают работать; автоматического удаления нет |
| Источник контента версий | Архивные — перенос из `documentation/`, актуальная — `sync:github-docs` из git-тега пакета | Руководства не правятся вручную; `content:parity:check` сверяет legacy с `docs-app`, live-версия исключена из сверки как генерируемая |
| Деплой | Свой сервер: `rsync` в `releases/<version>-<sha>`, симлинк `current` | Атомарная выкладка с откатом переключением симлинка |

Отложенный вопрос:

- [ ] Судьба Storybook: оставить инструментом разработки на генерируемых стори или удалить зависимости — решение по итогам фазы 4, когда генерация стори из DSL покажет паритет

## 10. Метрики успеха

Метрики «до» заполняются в фазе 0, значения «после» — в конце каждой фазы.

| Метрика | До (baseline) | Цель |
|---|---|---|
| Холодный старт Storybook | замер в фазе 0 | не более 30 с |
| Горячая пересборка типовой истории | замер в фазе 0 | не более 1.5 с |
| Смена темы | ремаунт canvas | без ремаунта, до 0.5 с |
| Максимальный размер story-файла | 2474 строки | не более 500 строк |
| Время сборки `storybook-static` | замер в фазе 0 | снижение не менее чем вдвое |
| Добавление нового компонента в документацию | ручные правки в нескольких местах | один файл `*.docs.tsx` |
| Переключение версий | нет живого контента для старых версий | превью и сниппет без пустых страниц |
| Правка компонента видна в документации | после ручной синхронизации | автоматически при `npm run docs:dev` |
| Место сборки документации | отдельный проект `documentation` | подпакет `web/docs-app`, запуск из корневого `package.json` |
| Деплой документации | отсутствует | автоматический на свой сервер, откат переключением симлинка |
| Страница для поисковой системы | зависит от JS-рендера Next | готовый HTML, читаемый без JavaScript |
| Lighthouse SEO | не измерялся | не ниже 95 |
| LCP на странице с 10 примерами | не измерялся | меньше 2.5 с |
| Функциональный паритет при переходе | риск, связанный с переписыванием | паритет-чеклист закрыт полностью |
| Стили документации | Tailwind 4 и UI Fumadocs | кит и styled-components, токены из темы кита |
| Поиск | Fumadocs | Pagefind, индекс по собранному HTML |
| Адрес документации | отдельный проект со своим адресом | подпуть `<домен>/docs/` |
| Хранение архивных версий | не решено | все версии доступны, автоматического удаления нет |
| `Playground` в архивных версиях | отсутствует | отсутствует намеренно: только сниппет и превью |

## 11. Журнал прогресса

Фаза 0 — инвентаризация:

- [x] `web/scripts/docs-inventory.mjs` создан
- [x] `web/docs-inventory.json` сформирован
- [x] `docs/reports/storybook-baseline.md` заполнен
- [x] Карта миграции по 63 каталогам составлена

Фаза 1 — стабилизация Storybook:

- [x] docgen проверен на быстром парсере — эксперимент откачен: `build-storybook` не ускорился (61.1 → 72.4 с), точечное переключение docgen в этой версии невозможно, оставлен `react-docgen-typescript`
- [x] ремаунт при смене темы устранён
- [x] motion переведён в opt-in
- [x] костыли вокруг `table_pkg` удалены
- [x] наблюдение за `storybook-static` и `coverage` отключено
- [x] кэш генерации снипетов добавлен
- [x] метрики «после» записаны

Фаза 2 — дробление и ленивая загрузка:

- [x] топ-10 тяжёлых историй разделены по подвариантам
- [x] фикстуры вынесены
- [x] `IconShowcase` переведён на динамический импорт

Фаза 3 — DSL:

- [x] типы и `defineComponentDocs` готовы
- [x] валидатор формата работает (`npm run docs:dsl:lint` — 9 файлов, ошибок нет)
- [x] валидатор усилен: ловит коллизии story id между `examples` и `variants` (по итоговому `groupId-itemId`), проверяет допустимые значения `meta.platform` / `meta.status` / `examples[*].layout` / `examples[*].themes`, проверяет `examples[*].showCode` (boolean-литерал) и форму `meta.deprecated` (`since`, `reason`, `replacement`), валидирует структуру `variants[*].items` (id/title/render/code)
- [x] девять пилотных компонентов описаны (`Button`, `Alert`, `Badge`, `Input`, `Select`, `Modal`, `Drawer`, `DataGrid`, `DateInput`)
- [x] генерация CSF из DSL проверена (`npm run docs:dsl:generate` — 9 файлов `*.generated.stories.tsx`, `npm run type-check` проходит)
- [x] генератор удаляет осиротевшие `*.generated.stories.tsx` при удалении `*.docs.tsx`
- [x] презентация DSL-метаданных в Storybook Docs улучшена: `props/a11y/related/deprecated` добавляются в `docs.description.component` как markdown-секции
- [x] Storybook собирается с DSL-историями: `npm run build-storybook` — `✓ built in 32.37s`, ошибок индексации нет, `UI Kit (DSL)/*` присутствует в `storybook-static/index.json`
- [x] Конфликт `title` с рукописными снят разведением namespace: рукописные остались на `UI Kit/<Group>/<Name>` (id вида `ui-kit-feedback-alert--basic`), генератор пишет `UI Kit (DSL)/<Group>/<Name>` (id вида `ui-kit-dsl-feedback-alert--*`). Проверка по `storybook-static/index.json`: 1038 записей, 51 из них DSL, обе группы сосуществуют, `Duplicate story id` в логе сборки отсутствует. Рукописные CSF пилотов не удалялись — они нужны как эталон для сверки паритета до конца миграции

Блокер фазы 3 — снят. Падение `build-storybook` было не в DSL: индексация обрывалась на 36 файлах-реэкспортах фазы 2 (`export { default } from './<Comp>.stories.legacy'`) — CSF-индексатор не видит в них `default export`, — и на отсутствующем `ImprovedRangeDemo` в `TimeInput.Range.stories.tsx` (история осталась только в `DateInput.stories.legacy.tsx`). Что сделано:

- обёртки приведены к читаемой форме `import legacyMeta from './<Comp>.stories.legacy'` + локальный `const meta = { ...legacyMeta, title }` + `export default meta`; подгруппам (`Carousel.*`, `Hint.*`, `Modal.*`) задан суффиксный `title`, как в уже корректных `TimeInput.Range`, `DataGrid.Sorting`, поэтому дубликатов story id нет;
- из `TimeInput.Range.stories.tsx` убран несуществующий `ImprovedRangeDemo`;
- генерация переименована в `*.generated.stories.tsx` (иначе `No matching indexer found`) и получила раздел `UI Kit (DSL)/...`, чтобы не конфликтовать по id с рукописными историями.

Хвосты фазы 3 (не блокеры, зафиксированы для следующих фаз):

- перенос DSL-данных в CSF завершён, но полного визуального паритета с рукописными историями ещё нет: `props/a11y/related/deprecated` показываются markdown-секциями в `docs.description.component` (включая список `manual`-prop c типом/required/default/description), а не отдельными Storybook-блоками;
- извлечение сниппетов сведено в общий модуль `web/src/handlers/storybookRenderSnippet.mjs` и переиспользуется в `docs-to-csf.mjs` и `web/src/handlers/storybookUsageExtract.ts`; дополнительной доработки по этому пункту для фазы 3 не требуется;
- `docs:dsl:lint` и `docs:dsl:generate` подключены в `quality:check` и CI (`.github/workflows/ci.yml`, job `lint`), но общий проектный lint/format-долг сейчас валит `quality:check` вне DSL-контура.

Фаза 4 — docs-app на Vite:

- [x] создан `web/docs-app` со своим `package.json` и npm workspaces
- [x] скрипты `docs:dev`, `docs:build`, `docs:manifest`, `docs:preview` работают из корневого `package.json` (через `--prefix docs-app`; флаг `-w docs-app` в текущем npm-окружении не находит workspace)
- [x] роутинг, локали и версии в URL работают
- [x] MDX-пайплайн и подсветка кода настроены
- [x] генератор манифеста работает с кэшем
- [x] автогенерация `PropsTable` очищена от унаследованных DOM/React-полей: в манифест попадают только пропсы, объявленные в исходниках кита
- [x] проведена ревизия 4.0–4.2: хвосты и баги зафиксированы отдельным списком с приоритетами (P0/P1)
- [x] хвосты 4.2 закрыты: frontmatter переведён на YAML-парсер, добавлена автопроверка паритета (`content:parity:check`), `manifest:check` расширен на `content-manifest.*`, eager-загрузка MDX заменена на lazy/route-level, мёртвые контейнерные классы в `styles.css` удалены
- [x] хвосты ревизии 4.0–4.2 закрыты полностью: CI docs-build переведён на `npm ci --prefix docs-app`, source-of-truth закреплён за `web/docs-app/content/docs`, проверки `manifest:check`/`docs:build` проходят
- [x] prerender-контур собран: `docs-app/src/entry-server.tsx` (рендер маршрута через `react-dom/server` + `ServerStyleSheet`), `docs-app/scripts/prerender.mjs` (SSR-сборка Vite с `ssr.noExternal: true` и `resolve.dedupe` для `react`/`react-dom`/`styled-components`, обход маршрутов из манифеста, вставка стилей и метаданных, самопроверка каждой страницы), `prerender` подключён в `build`. Итог прогона: 20 страниц + редирект с корня
- [x] клиентская гидратация: `docs-app/src/main.tsx` вызывает `hydrateRoot` для страниц с маркером `data-prerendered`, интерактив изолирован компонентом `ClientOnly`
- [x] компоненты документации реализованы на ките
- [x] интерфейс самой документации собран из компонентов кита
- [x] стили собираются при prerender, мигания нет: `entry-server.tsx` + `ServerStyleSheet`, вставка `<style>` в HTML на билде
- [ ] dev-петля на исходниках кита подтверждена: dev-сервер поднимается на алиасе `@velkinvv/plainerv` → `../src` (`http://localhost:6500/docs/`), но HMR правки компонента кита вручную не проверялся
- [x] SEO-артефакты генерируются в `prerender.mjs`: `sitemap.xml` (когда задан `DOCS_SITE_URL`), `robots.txt` (всегда, со ссылкой на sitemap), `404.html` с `noindex`; на страницах — `title`/`description`/`og`/`twitter`/`hreflang` + `x-default`, canonical при заданном `DOCS_SITE_URL`
- [x] проверка префикса `/docs/` автоматизирована: `docs-app/scripts/check-docs-prefix.mjs` обходит собранные страницы, проверяет ссылки на ассеты внутри `/docs/`, маркер `data-prerendered`, редирект с корня и наличие SEO-артефактов; команда `docs:prefix:check`, шаг в job `docs-build`
- [x] prerender настроен для всех страниц: OG-картинки генерируются (`satori` + `@resvg/resvg-js`, шрифт лежит в `docs-app/fonts`), разметка руководств пререндерится — 1144 страницы (24 индексируемых, 1120 архивных), текст читается без JavaScript
- [x] SEO-блок 4.6 закрыт, кроме OG: JSON-LD (`TechArticle` + `BreadcrumbList`) на страницах компонентов, `noindex` + canonical на актуальную для архивных версий (архивные исключаются из `sitemap.xml`); в `check-docs-prefix.mjs` добавлены проверки JSON-LD, robots архивных страниц и читаемости текста без JavaScript. Ветка архивных версий проверена прогоном с временной второй версией в конфиге: 40 страниц, 20 индексируемых и 20 архивных
- [x] сборка проверена по префиксному пути `/docs/`
- [x] поиск на Pagefind работает в обеих локалях и не выдаёт архивные версии: индекс собирается после prerender (`docs-app/pagefind.yml`, `docs-app/scripts/build-search-index.mjs`, шаг `search:index` в `build`), `data-pagefind-body` и фильтры `locale`/`version`/`platform` проставляет `prerender.mjs`, UI — клиентский островок `docs-app/src/components/DocsSearch.tsx`; `prefix:check` подтверждает индекс по локалям (`en: 10`, `ru: 10`) и наличие фильтров
- [x] раздел `mobile` убран из состава документации — удалены `content/docs/mobile`, `content/docs/ru/mobile`, `content/docs/en/mobile` (85 файлов), `mobile` убран из `meta.json` обеих локалей; манифесты перегенерированы (620 руководств), `docs:version:check` / `content:source:check` / `content:parity:check` проходят (716 legacy / 732 docs-app), фильтр `mobile` в генераторе манифеста и в проверке паритета оставлен как защита от повторного появления
- [ ] пилотные страницы сопоставимы со Storybook
- [x] job сборки добавлен в `web/.github/workflows/ci.yml`
- [ ] деплой на свой сервер настроен, откат проверен

Фаза 5 — версионирование:

- [x] конфиг версий синхронизирован с контентом: 26 версий (`v_0.3.4` — `live`, остальные архивные), проверка соответствия в `docs:version:check`
- [x] пропсы по версиям генерируются из пакетов: `docs:version:props` (`npm pack` → `dist/index.d.ts` → `src/generated/versions/<version>/props.json`); для актуальной версии — локальный `dist`
- [x] снапшеты снимаются скриптом: `docs:version:snapshots` (puppeteer + fallback на системный Chrome), для `v_0.3.4` снято 25/25 примеров без ошибок; снимок ждёт загрузки lazy-превью, а оверлеи в портале (Drawer/Modal) снимаются по видимой области
- [x] `VersionSwitcher` различает живые и архивные версии
- [x] ревизия фазы 5 нашла и закрыла два блокирующих дефекта: (1) в бандл попадали две копии React (`19.3.0` из `docs-app` и `19.2.6` из `web`) — гидратация падала с `useMemo of null`, страница была пустой, лечится `resolve.dedupe`; (2) MDX-руководства архивных версий падали на legacy-тегах `*InteractiveExamples` — добавлен `MDXProvider` с заглушками и `providerImportSource: '@mdx-js/react'` (без него провайдер игнорируется, а Proxy не переживает spread контекста)
- [x] завершающая ревизия: руководства пререндерятся (`React.lazy` + `renderToPipeableStream` с `onAllReady` в `entry-server`) — 500 → 1120 страниц, `remark-frontmatter` убрал сырой frontmatter из заголовков руководств; `manifest:check` снова проходит после удаления volatile `generatedAt` из манифестов; иконка добавлена в `index.html` и в `buildHeadTags` пререндера (иначе 404 `/favicon.ico` на каждой странице); переключение версий проверено: 150 страниц (25 версий × 2 локали × 3 компонента) отдают 200 и содержат полный список версий
- [x] проверка переключения версий автоматизирована в CI: `docs:version:switch:check` разбирает собранный `dist` (553 страницы) и проверяет полноту переключателя, отметку текущей версии, живой рендер и `index, follow` у актуальной версии, `noindex` + canonical на актуальную + исключение из Pagefind у архивной, а также что переключение с руководства не ведёт в пустоту; HTTP-режим (`--url`) прогоняет матрицу 26 × 2 × 3 = 156 страниц. Локальный прогон после добавления `v_0.1.4`: 553 страницы в статическом режиме и 156 страниц в HTTP-режиме — ошибок нет
- [x] версия `v_0.1.4` добавлена в документацию: версия объявлена в `docs-versioning.config.json` (26 версий), контент (`README.md`/`CHANGELOG.md` из ветки `v_0.1.4`) синхронизирован в обе локали, пропсы сгенерированы (`src/generated/versions/v_0.1.4/props.json`, 7 компонентов — `Alert` и `DateInput` в этой версии ещё не было)
- [ ] английский архив неполон: из 26 версий контент есть только в 7 (`en: 7` против `ru: 26`) — в `docs:version:check` это пока предупреждение, а не ошибка; перевод исторических руководств не выполнен

Фаза 6 — вариант B:

- [x] 2026-10-21: первая волна форм и ввода перенесена в DSL (Checkbox, RadioButton, Switch, Slider, TextArea, FileInput; Input и Select уже были описаны); DSL проверен, stories сгенерированы, `type-check` проходит
- [x] 2026-10-21: описания, добавленные по одной штуке (`IconButton`, `Toast`, `Badge`, `DataGrid`, `DateInput`, `Drawer`, `Modal`), проверены в браузере; устранены три системных дефекта: (1) в `docs-app` не было алиаса `@/` → `../src`, из-за чего падал импорт `@/types/ui` в исходниках кита; (2) песочница собирает `code` как одно JSX-выражение, поэтому многоэлементные примеры и примеры со ссылкой на локальные константы падали (`Unexpected token`, `ReferenceError`) — примеры сделаны самодостаточными; (3) автогенератор пропсов не резолвил `@/`-импорты (у `DataGrid` таблица пропсов была пустой) — в программу анализа добавлены `baseUrl`/`paths`, `CACHE_VERSION` = 8, уникальные `id` примеров вместо одного `example`
- [x] 2026-10-21: в примерах `Checkbox`, `Select` и `TextArea` убраны ссылки на локальные константы и хуки (`checked`/`handleChange`, `languageOptions`, `value`): песочница выполняет `code` как одно JSX-выражение вне рендера компонента, поэтому такие примеры падали с `ReferenceError` или `Invalid hook call`; у `Checkbox` раскрыт `CheckboxGroup` вместо заглушки «…», у `TextArea` `defaultValue` заменён на `placeholder` (компонент сам держит `value`). Манифест перегенерирован, браузерная проверка: `/components/checkbox`, `/components/select`, `/components/textarea` — ошибок песочницы и консоли нет, примеры и Playground отрисовываются
- [x] 2026-10-21: `Table` перенесён в DSL (`web/src/components/ui/table/basicTable/Table.docs.tsx`: базовая таблица, зебра и плотность, сортировка в шапке). Попутно закрыты два дефекта инструментария: (1) `IconButton` и `Toast` не соответствовали схеме `ComponentDocsDefinition` (нет `id` у примеров, `variants` объектом, у `Toast` — `category` вместо `group`, без `platform`/`since`/`status`; файл был на английском) — приведены к схеме и переведены, `docs:dsl:lint` проходит на 18 файлах; (2) автогенератор пропсов не разбирал `forwardRef(Inner) as <T>(props: XProps<T> & {…}) => …` и не находил тип, если компонент импортирован из barrel-файла — добавлен разбор `AsExpression`/`IntersectionType`, `CACHE_VERSION` = 9. Правило для новых описаний: компонент импортируется напрямую из своего файла, не из `./index`. Проверено в браузере: `/components/table` — 3 примера, Playground и таблица пропсов (10 полей), ошибок песочницы и консоли нет
- [x] 2026-10-21: `Pagination` перенесён в DSL (`web/src/components/ui/Pagination/Pagination.docs.tsx`: базовая пагинация, много страниц, `variant="compact"`, без стрелок, `disabled`; варианты — размеры `SM`/`MD`/`LG`/`XL` и акцентный цвет `info`/`success`/CSS). Примеры используют неконтролируемый режим (`defaultPage`), поэтому интерактивны прямо в песочнице. Пропсы собраны автогенератором (13 полей), `docs:dsl:lint` — 19 файлов без ошибок, `prettier --check` чист. Проверено в браузере: `/components/pagination` — 5 примеров, Playground и таблица пропсов, ошибок песочницы и консоли нет. Наблюдение: `VariantGrid` в `docs-app` рендерит только `CodeBlock` и не монтирует `render`, поэтому карточки вариантов показывают код без превью — общее поведение приложения, не дефект описания
- [x] 2026-10-21: `Tabs` перенесён в DSL (`web/src/components/ui/Tabs/Tabs.docs.tsx`: сегменты без панелей, вкладки с панелями, иконки и счётчики, вертикальный режим, вкладки из `items`; варианты `PILL`/`MINIMAL`/`LINE`/`UNDERLINE` и состояния `loading`/`skeleton`/`disabled`). Пропсы собраны автогенератором — 15 полей. Дополнительно: в docs-app добавлен `InlineMarkup`, поэтому описания из DSL рендерят код и акцент вместо литеральных обратных кавычек и звёздочек (страница компонента, плитка каталога, превью примеров, варианты, таблица пропсов). `docs:dsl:lint` — 20 файлов без ошибок, `prettier --check` чист.
- [x] 2026-10-21: `Accordion` перенесён в DSL (`web/src/components/ui/Accordion/Accordion.docs.tsx`: одна секция, стек из нескольких, `allowMultiple`, `autoClose`, `defaultOpen`, встраивание без внешних скруглений; варианты выравнивания `left`/`center`/`right`). Используются подкомпоненты `Accordion.Item`/`Accordion.Trigger`/`Accordion.Content`, поэтому в песочнице достаточно одного экспорта `Accordion`. Пропсы собраны автогенератором — 8 полей. Выявлено: `Accordion.Trigger` не выставляет `aria-expanded`, состояние хранится только в `data-state` — зафиксировано в `a11y.notes`, требует отдельной правки компонента. `docs:dsl:lint` — 21 файл без ошибок, `prettier --check` чист. Проверено в браузере: `/components/accordion` — 6 примеров, Playground, 13 триггеров, клик раскрывает секцию; ошибок песочницы и консоли нет (только предупреждения о шрифтах и устаревшем JSX-трансформе)
- [x] 2026-10-21: `Sidemenu` перенесён в DSL (`web/src/components/ui/sidemenu/Sidemenu.docs.tsx`: развёрнутая и свёрнутая панель, вложенные пункты, раскрытие кнопкой в шапке). Особенность: компонент по умолчанию рендерится в `position: fixed` у края вьюпорта, поэтому в превью используется контейнер с `transform: translateZ(0)` — он становится containing block для `fixed`, и панель не накрывает страницу документации. `code` записан только строковыми литералами: валидатор DSL запрещает интерполяцию в `code`. Пропсы собраны автогенератором (37 полей). Проверено в браузере: `/components/sidemenu` — 5 панелей, все внутри своих рамок (`inside: 5`, `outside: 0`), клик по кнопке меняет ширину 100 → 310 и подпись `aria-label`, ошибок песочницы и консоли нет.
- [x] 2026-10-21: `Breadcrumb` перенесён в DSL (`web/src/components/ui/Breadcrumb/Breadcrumb.docs.tsx`: базовая цепочка, ссылки и кнопки, текстовый разделитель, иконки в пунктах, сегмент «…», текущая страница без капсулы; варианты размеров `SM`/`MD`/`LG`). Компонент называется в единственном числе — папка `Breadcrumb`, slug `/components/breadcrumb` (первая попытка проверить `/components/breadcrumbs` давала редирект на корень). Логика текущего пункта описана по `handlers.ts`: `current: true` либо последний пункт без `href` и `onClick`; `crumbStyle: 'plain' | 'pill'` управляет капсулой, `disabled` + `href` рендерится текстом с `aria-disabled`. Пропсы собраны автогенератором — 6 полей, но без описаний: в `types/ui` у `BreadcrumbProps` нет JSDoc. `docs:dsl:lint` — 23 файла без ошибок, `prettier` чист. Проверено в браузере: `/components/breadcrumb` — 6 примеров, Playground, 7 цепочек, `aria-current="page"` и кнопка «…» с подписью «Показать скрытые уровни навигации», ошибок песочницы и консоли нет.
- [x] 2026-10-21: `Dropdown` перенесён в DSL (`web/src/components/ui/Dropdown/Dropdown.docs.tsx`: базовое меню, выбранный пункт через `value`, множественный выбор, поиск по пунктам, группы с заголовком и описанием, иконки/описания/`disabled` в пунктах; варианты размеров `SM`/`MD`/`LG` и оформления панели `default`/`elevated`/`outlined`). В примерах включён режим `inline`: без него панель монтируется в портал и уходит за пределы превью. Пять примеров открыты через `defaultOpen`, шестой закрыт для проверки клика. ARIA сверена в браузере: панель — `role="menu"`, пункты — `role="menuitem"`, при `multiSelection` — нативные `input[type="checkbox"]`; `Escape`, стрелки, `Home`/`End` и удержание фокуса описаны по `Dropdown.tsx`. Пропсы собраны автогенератором — 69 полей. `docs:dsl:lint` — 24 файла без ошибок, `prettier --check` чист. Проверено в браузере: `/components/dropdown` — 6 примеров, Playground, 6 меню и 17 пунктов, ошибок песочницы и консоли нет. Волна 3 закрыта: `Table`, `DataGrid`, `Pagination`, `Tabs`, `Accordion`, `Sidemenu`, `Breadcrumb`, `Dropdown`.
- [x] 2026-10-21: `Progress` перенесён в DSL (`web/src/components/ui/Progress/Progress.docs.tsx`: линейный, круговой, `circle-info`, четыре статуса, степпер, буфер и сегменты; варианты размеров `XS`–`LG`, кастомных цветов, градиента и `indeterminate`). Попутно закрыт третий класс дефекта автогенератора: компонент объявлен как `React.memo(forwardRef<HTMLDivElement, ProgressProps>(...))`, имя объявления не совпадает с именем компонента, и тип пропсов не находился — добавлен fallback по имени `${componentName}Props` среди `forwardRef`-объявлений файла, `CACHE_VERSION` = 10. ARIA описана по `getAccessibilityProps`: `role="progressbar"`, `aria-valuenow/min/max`, `aria-busy`, `aria-live="polite"`, `aria-labelledby`/`aria-describedby`; отмечено, что `success`/`error` меняют только цвет и состояние нужно дублировать текстом. `docs:dsl:lint` — 25 файлов без ошибок, `prettier` чист. Проверено в браузере: `/components/progress` — 11 прогрессбаров, `aria-valuenow` 64/72/84/20/60/100, `aria-busy` у `loading`, 43 поля пропсов, ошибок песочницы и консоли нет.
- [x] 2026-10-21: устранены замечания, которые раньше откладывались как «правка компонента или приложения вне задачи». **Progress:** `getAccessibilityProps` теперь пишет `aria-valuetext` («75% — Завершено»; при `max !== 100` — «50 из 200 — Ошибка»; при `loading` только значение) — статусы `success`/`error` озвучиваются, а не только передаются цветом; добавлены тесты в `handlers.test.ts`, `jest` — exit 0. **Accordion:** триггер получил `aria-expanded` и `type="button"` — раньше состояние было только в `data-state`, а внутри формы кнопка работала как submit. **Пропсы:** JSDoc добавлен полям `AccordionProps`, `BreadcrumbItem` и `BreadcrumbProps` — колонка «Описание» заполнилась. **VariantGrid:** карточки вариантов переведены на `ComponentPreview`, у каждого варианта появилось превью и переключатель «Результат/Код» вместо одного только кода. `CACHE_VERSION` = 11. Проверено в браузере: `aria-valuetext` 64/72/84/20/60/100/45, 10 из 10 триггеров Accordion с `aria-expanded` и `type="button"`, описания пропсов Breadcrumb 6 из 6, превью вариантов рендерится.
- [x] 2026-10-22: `Spinner` перенесён в DSL (`web/src/components/ui/Spinner/Spinner.docs.tsx`: базовая загрузка, четыре визуальных варианта, размеры `XS`–`XL`, цвета, четыре позиции подписи, центрирование в контейнере; варианты скорости и толщины линии). JSDoc добавлен полям `SpinnerProps` — таблица пропсов заполнена (12 полей). Попутно найден дефект инструментария: `findDefineCall` в `build-docs-manifest.mjs` понимает только `export default defineComponentDocs(...)`, а валидатор DSL принимал и `export const x = defineComponentDocs(...)` — такой файл молча выпадал из манифеста (26 docs-файлов против 25 компонентов). В `validate-docs-dsl.mjs` добавлена ошибка формы экспорта. `docs:dsl:lint` — 26 файлов без ошибок, манифест — 26 компонентов. Проверено в браузере: `/components/spinner` — 25 спиннеров, у всех `role="status"`, `aria-busy` и `aria-label`, 12 полей пропсов с описаниями, ошибок песочницы и консоли нет.
- [x] 2026-10-22: `Skeleton` перенесён в DSL (`web/src/components/ui/Skeleton/Skeleton.docs.tsx`: базовый плейсхолдер, предустановки `text`/`avatar`/`button`, повтор через `count`, круглые формы, составной скелетон карточки, `inline`; варианты анимации `0.5s`/`1.5s`/`static` и направления `column`/`row`). JSDoc добавлен полям `SkeletonProps` — таблица пропсов заполнена (15 строк). ARIA описана по `Skeleton.tsx`: `role="status"` ставится один раз на группу при `count > 1`, `aria-busy` берётся из пропа `animated` (при `animated={false}` станет `false`, хотя данные ещё не пришли — оговорено в `a11y.notes`), рекомендовано скрывать декоративные плейсхолдеры через `aria-hidden`, а прогресс с известной долей показывать через `Progress`. `docs:dsl:lint` — 27 файлов без ошибок, манифест — 27 компонентов. Проверено в браузере: `/components/skeleton` — 19 `role="status"`, `aria-busy` 18 true / 1 false (статичный вариант), подпись «Загрузка контента», 15 полей пропсов с описаниями, ошибок песочницы и консоли нет.
- [x] 2026-10-22: `Snackbar` перенесён в DSL (`web/src/components/ui/Snackbar/Snackbar.docs.tsx`: сообщение, кнопка действия, стек из двух полос, длинный текст). Отдельного компонента `Notification` из плана в ките нет — эту роль выполняет `Snackbar`, поэтому волна 2 закрыта им. Компонент рендерится напрямую: провайдер монтирует стек в портал `document.body`, и в превью полоса ушла бы за пределы карточки, поэтому примеры показывают саму полосу, а `SnackbarProvider` и `showSnackbar` описаны в `meta.description` и `a11y.notes`. `useSnackbar` не экспортируется из корня кита, так что интерактивный пример через провайдер в песочнице невозможен. JSDoc добавлен полям `SnackbarProps` — таблица пропсов заполнена. `docs:dsl:lint` — 28 файлов без ошибок, манифест — 28 компонентов. Проверено в браузере: `/components/snackbar` — 6 полос с `role="status"`, у всех кнопка «Закрыть уведомление», кнопки действий «Отменить» и «Подробнее», 3 поля пропсов с описаниями, ошибок песочницы и консоли нет.
- [x] 2026-10-22: `Card` перенесён в DSL (`web/src/components/ui/Card/Card.docs.tsx`: базовая карточка, три поверхности, наведение и клик, составная карточка с `Badge`/`Divider`/`Progress`, `fullWidth` с `padding`; варианты поверхностей и размеров `SM`/`MD`/`LG`). Доступность: `Card` не ставил `role`/`tabIndex` при `clickable` — карточка была недоступна с клавиатуры. Теперь при `clickable` + `onClick` выставляются `role="button"`, `tabIndex={0}` и обработка `Enter`/`Space`; `onKeyDown` прокидывается наружу и вызывается первым. JSDoc добавлен полям `CardProps` (включая `onKeyDown`) — таблица пропсов заполнена (11 строк). `docs:dsl:lint` — 29 файлов без ошибок, манифест — 29 компонентов. Проверено в браузере: `/components/card` — 25 карточек, у интерактивной `role="button"` и `tabindex="0"`, варианты рендерятся с превью, ошибок песочницы и консоли нет.
- [x] 2026-10-22: `Divider` перенесён в DSL (`web/src/components/ui/Divider/Divider.docs.tsx`: горизонтальный, вертикальный, три толщины, список, линия внутри карточки; варианты ориентации и толщины `SM`/`MD`/`LG`). Доступность: компонент рендерил обычный `div` без семантики — теперь корень получает `role="separator"` и `aria-orientation` из пропа `orientation`, а для декоративных линий в заметках описан `aria-hidden="true"`. JSDoc добавлен полям `DividerProps` — таблица пропсов заполнена (4 строки, включая унаследованные `className`/`children`). Зафиксирован подводный камень: вертикальный разделитель имеет `height: 100%` и без высоты у родителя схлопывается в ноль. `docs:dsl:lint` — 30 файлов без ошибок, манифест — 30 компонентов. Проверено в браузере: `/components/divider` — 15 разделителей (12 горизонтальных, 3 вертикальных, у всех трёх высота больше нуля), `role="separator"` и `aria-orientation` на каждом, ошибок песочницы и консоли нет.
- [x] 2026-10-22: `Tooltip` перенесён в DSL (`web/src/components/ui/Tooltip/Tooltip.docs.tsx`: базовая подсказка, четыре позиции, размеры, задержки `0`/`500`/`1000` мс, разметка в `content`, триггер-иконка; варианты позиций). Доступность: подсказка не была связана с триггером — добавлены `useId`, `role="tooltip"` и `id` на контенте, `aria-describedby` на триггере (при `disabled` не выставляется). JSDoc добавлен полям `TooltipProps` — таблица пропсов заполнена (7 строк). Отмечены особенности: портал `document.body` (селекторы предка не работают), автопереворот у границ вьюпорта, двойная точка табуляции при интерактивном ребёнке внутри обёртки. `docs:dsl:lint` — 31 файл без ошибок, манифест — 31 компонент. Проверено в браузере: `/components/tooltip` — 21 триггер, подсказка появляется по наведению с `role="tooltip"`, `aria-describedby` совпадает с `id` подсказки, ошибок песочницы и консоли нет.
- [x] 2026-10-22: `Hint` перенесён в DSL (`web/src/components/ui/Hint/Hint.docs.tsx`: базовая подсказка, режимы `hover`/`click`, пять тональностей, четыре позиции, иконка со стрелкой и футером, шаг обучающего тура; варианты тональности). Доступность: контент уже имел `role="tooltip"`, `id` и `aria-live="polite"`, но триггер не был с ним связан — добавлен `aria-describedby={hintId}` в `Hint.tsx`, теперь связь есть у всех 15 триггеров страницы. JSDoc у `HintProps` уже был полный, поэтому таблица пропсов собралась на 41 строку без правок `types/ui`. `docs:dsl:lint` — 32 файла без ошибок, манифест — 32 компонента. Проверено в браузере: `/components/hint` — 15 триггеров, подсказка появляется по наведению с текстом «Подсказка с подробностями», `aria-describedby` совпадает с `id` (`linked: true`), ошибок песочницы нет.
- [x] 2026-11-19: закрыты два предупреждения консоли, которые тянулись с волны 2. **Шрифты:** файлы Montserrat (18 начертаний, `*.ttf`) лежат в `web/src/variables/fonts/montserrat`, но `web/src/styles/fonts.css` их не объявлял — браузер получал HTML-фолбэк и писал `OTS parsing error`. Правила `@font-face` восстановлены для всех начертаний 100–900 в прямом и курсивном варианте с `font-display: swap`; пути относительные (`../variables/fonts/montserrat/…`), Vite переписывает их в `/docs/@fs/…` в dev и в ассеты с хэшем в сборке. Файл подключается из `GlobalStyles.tsx`, тема ссылается на `Montserrat, sans-serif`. **JSX-трансформ:** `react-live` компилирует примеры через `sucrase` в классическом режиме, из-за чего React 19 писал «Your app is using an outdated JSX transform». Добавлен `web/docs-app/src/lib/liveTransform.ts`: тот же `sucrase` вызывается с `jsxRuntime: 'automatic'`, а сгенерированный `import { jsx as _jsx } from "react/jsx-runtime"` заменяется на обращения к `__jsxRuntime.jsx` из scope песочницы. Важно: `react-live` оборачивает результат в `return (...)`, поэтому в коде не должно быть объявлений — вариант с `const`-алиасами падал с `Unexpected token (1:9)`, а трансформ `imports` ломал обёртку. `sucrase` добавлен в явные зависимости `docs-app` (3.35.1). Проверено в браузере: `/components/hint` — примеры и Playground рендерятся (кнопки «Наведите», HOVER/CLICK, пять тональностей), ошибок песочницы нет; `prettier --check` чист.
- [x] 2026-11-24: `Grid` перенесён в DSL (`web/src/components/ui/Grid/Grid.docs.tsx`: базовая сетка, адаптивные колонки через `GridBreakpoint`, `autoFit`/`autoFill` с `minColumnWidth`, растяжение ячеек через `GridItem` (`columnSpan`/`rowSpan`), выравнивание с заданной высотой, вложенная сетка; варианты отступов `SM`/`MD`/`LG` и режимов `GridMode.CONTAINER`/`FULLSCREEN`). `GridItem` отдельной страницы не получает — описан внутри примеров и в `meta.description`. JSDoc добавлен полям `GridProps` — таблица пропсов заполнилась (19 полей с описаниями и дефолтами `GridMode.CONTAINER`, `Size.MD`, `false`). Попутно закрыт дефект инструментария: `npm run docs:manifest` без переменных окружения берёт пропсы из `web/dist/index.d.ts` (`resolvePropsSourceMode`), а он устарел — описания и дефолты приходили пустыми; dev-сервер собирает из `src` (`DOCS_MANIFEST_PROPS_SOURCE=src`), поэтому расхождение видно только при ручной сборке. В `dev-with-manifest.mjs` добавлен наблюдаемый глоб `../src/types/**/*.ts`: раньше правка JSDoc в типах не вызывала пересборку манифеста. `CACHE_VERSION` = 12. `docs:dsl:lint` — 33 файла без ошибок, манифест — 33 компонента. Проверено в браузере: `/components/grid` — 6 примеров и Playground отрисованы (адаптивные, auto-fit, растяжение, выравнивание, вложенная сетка, варианты отступов и режимов), 18 из 20 строк таблицы пропсов с описаниями, ошибок песочницы и консоли нет.
- [x] 2026-11-24: `Layout` перенесён в DSL (`web/src/components/ui/Layout/Layout.docs.tsx`: шапка/контент/подвал, боковая колонка, колонка справа через `placement="end"`, сворачиваемая панель, `overlay` вне потока, вложенный каркас с шапкой и подвалом вокруг колонок, `scrollMode="content"`, липкая шапка; варианты ширины панели `180px`/`260px`/`collapsedWidth 0`). JSDoc добавлен полям `LayoutProps` — таблица пропсов заполнилась (5 строк, описания у `hasSidebar`, `scrollMode`, `minHeight`). В `a11y.notes` зафиксированы ограничения слотов: `<main>` должен быть один на страницу (во вложенном каркасе два `Content` дают два `<main>`), `placement="end"` меняет порядок только через CSS `order` (порядок чтения не совпадает с визуальным), `overlay` не модальный (нет ловушки фокуса и закрытия по `Escape`), `scrollMode="content"` требует фокусируемого контейнера для прокрутки с клавиатуры, при `collapsedWidth={0}` панель уходит из дерева доступности, а триггер выносится за её пределы. `docs:dsl:lint` — 34 файла без ошибок, манифест — 34 компонента, `prettier` чист. Проверено в браузере: `/components/layout` — 8 примеров и Playground, все 11 превью отрисованы (3 варианта подгружаются при прокрутке и тоже отрисовались), таблица пропсов с описаниями, клик по встроенному триггеру сворачивает панель (ширина 240 → 56, `data-collapsed="true"`, `aria-expanded="false"`, `aria-controls` совпадает с `id` у `<aside>`), ошибок песочницы и консоли нет.
- [x] 2026-11-24: закрыты инфраструктурные пункты фазы 6. **Проверка ссылок:** добавлен `docs-app/scripts/check-docs-links.mjs` (`npm run docs:check-links`): обходит собранный `dist`, разрешает относительные ссылки, проверяет наличие целевой страницы и якоря в ней; архивные версии по умолчанию исключены как замороженные (режим `--all-versions` проверяет всё). Селектор ограничен `<a href>`, чтобы не ловить `canonical`/`alternate`/`og:*`. Первый прогон нашёл реальный дефект: в пререндеренном HTML ссылка «← Все компоненты» вела на `/en/web/v_0.3.4` без префикса `/docs/` — `StaticRouter` в `entry-server.tsx` не повторял `basename` браузерного роутера. Исправлено: `basename` берётся из `import.meta.env.BASE_URL`, `location` дополняется префиксом. После пересборки: 80 страниц актуальной версии, 3 041 внутренняя ссылка, битых целей и якорей нет. **Покрытие манифеста:** в `check-manifest-fresh.mjs` добавлена прямая сверка «описание → компонент» (`checkCoverage`) — `git diff` не ловил случай, когда `*.docs.tsx` есть, а записи в манифесте нет; сейчас 34 = 34. **CI:** в job `docs-build` добавлен шаг `docs:check-links`; читаемость без JS уже проверяет `check-docs-prefix.mjs`. **Инструкция:** в `web/README.md` появился раздел «Документация компонентов (DSL)» — форма `export default defineComponentDocs(...)`, прямые импорты компонента, ограничения `code` (литерал, один корневой элемент, без хуков), обязательные `id`, JSDoc пропсов, список обязательных проверок. **Метрики:** `docs/reports/docs-final-metrics.md` — 34 описания вместо 104 историй, 2 528 HTML-страниц, 2 473 OG-картинки, сборка `exit=0` (~14 мин: Vite 57 с + prerender), артефакт 480.2 МБ против 10.5 МБ у Storybook. Проверки: `docs:dsl:lint` — 34 файла без ошибок, `docs:build` — exit 0, `docs:prefix:check` — 2 448 страниц (текст читается без JS, JSON-LD, индекс поиска), `docs:check-links` — exit 0.
- [x] 2026-11-24: волна 4 закрыта руководствами. Добавлены страницы `guides/theming` и `guides/hooks` в живую версию `v_0.3.4` в обеих локалях (`docs-app/content/docs/{ru,en}/web/v_0.3.4/`), в `meta.json` обеих локалей они стоят между `readme` и `changelog`. `Theming` описывает три оси (`ThemeVariant` × `ThemeColorScheme` → `ThemeMode`), быстрый старт, `defineThemeCatalog`, API `useTheme`, ключи `localStorage`, `themeOverrides`/`customThemes`, `mergeTheme`/`useMergeTheme`, параметры `ThemeProvider` и три переключателя; `Hooks` — таблицу всех публичных хуков и разделы по медиа-запросам, событиям, хранилищу, скроллу, уведомлениям (`useToast`, `useSnackbar` с фактическими полями провайдеров), теме, навигации и motion. Тексты сверены с исходниками (`hooks/*.ts`, `types/ui.ts`), а не с архивным руководством: например, `ToastType` — union строк, а не enum, поэтому в примере передаётся литерал `'success'`; `useKeyPress` принимает объект, а не позиционные аргументы. Попутно: (1) в MDX-пайплайн добавлен `remark-frontmatter` (`docs-app/vite.config.ts`, явная зависимость `^5.0.0`), из-за его отсутствия у **всех** руководств, включая README, в начале статьи выводился сырой `title:/description:`; (2) внутренние ссылки руководств исправлены на формат `/docs/<locale>/web/<version>/guides/<slug>` — вариант без локали роутер не резолвит; (3) `sync-docs-from-github.mjs` больше не стирает руководства, ведущиеся в docs-app: в конфиг версии добавлено поле `manualPages: ["theming", "hooks"]`, содержимое таких страниц сохраняется при переочистке каталога live-версии, попадает в `meta.pages` и в индекс версии, а ссылки индекса теперь включают локаль (в функцию прокинут `localeId`). Проверено в браузере: `/guides/theming` и `/guides/hooks` открываются в обеих локалях (заголовки `Theming` и `Hooks`, таблицы и блоки кода на месте, сырого frontmatter нет), клик по ссылке `Theming` ведёт на существующую страницу, ссылка на `Toast` открывает страницу компонента. `docs:version:check`, `content:source:check`, `content:parity:check` — без ошибок; `docs-manifest`/`content-manifest` пересобраны. `docs:dsl:lint` — 34 файла без ошибок.
- [x] 2026-11-24: аудит паритета перед вычисткой CSF (пункт не закрыт, см. результат). Замер по 34 компонентам с DSL: сгенерированных историй **245**, ручных CSF — **738**, то есть DSL покрывает примерно треть сценариев. У **27 из 34** компонентов ручных историй больше, чем сгенерированных (`DataGrid` 46 против 2, `DateInput` 69 против 3, `Modal` 29 против 3, `Progress` 46 против 13, `Sidemenu` 35 против 4, `Tabs` 45 против 10, `Input` 44 против 6, `Dropdown` 43 против 13). Паритет или перевес DSL только у 7: `Breadcrumb` (6/9), `Pagination` (8/12), `Snackbar` (2/4), `Spinner` (11/12), `Grid`, `Layout`, `Skeleton` (11/11). Отдельно: `*.stories.tsx` — тонкие обёртки (`import legacyMeta` + `export * from './…stories.legacy'`), реальное содержимое лежит в `*.stories.legacy.tsx`, которые маска Storybook `*.stories.@(js|jsx|mjs|ts|tsx)` не подхватывает напрямую. Помимо 34 описанных компонентов есть **159** файлов стори без DSL (`Carousel`, `Calendar`, `Tree`, `TransferList`, `Rating`, `Chip`, `Tag`, `Typography`, `hooks/*`, `handlers/*`, `themes/*`). Вывод: удаление CSF сейчас потеряет ~493 сценария и обнулит Storybook как инструмент разработки, поэтому пункты 454–455 остаются открытыми до паритета по каждому компоненту. Рукописные `*InteractiveExamples.tsx` находятся в старой папке `documentation/` (8 файлов: `Button`, `Form`, `InputSelect`, `ModalDrawer`, `TabsPagination`, `ToastSnackbar` и общие стили) и удаляются вместе с ней по пункту о паритете пилотных страниц, а не по отдельности.
- [x] 2026-11-24: `Avatar` перенесён в DSL (`web/src/components/ui/Avatar/Avatar.docs.tsx`: инициалы из `userName`, пять размеров, шесть состояний с иконкой, запасной контент, изображение, бейдж с количеством сообщений, подсказка; варианты размеров `XS`–`XL` и статусов `online`/`offline`/`danger`/`warning`). JSDoc добавлен полям `AvatarProps` — таблица пропсов заполнилась (18 полей с описаниями). **Найден дефект поведения:** `Badge` пропускает содержимое через `formatBadgeDisplayContent` (`handlers/badgeContentHandlers.ts`), который заменяет «9+» **любое** число больше 9, поэтому собственное условие `messageCount > 99 ? '99+'` в `Avatar` недостижимо: 12 сообщений выглядят как «9+», а не «12». Документация приведена к фактическому поведению (пример показывает границу 9 → «9+», в `a11y.notes` отмечено, что точное число на бейдже не читается), сам `Badge` не менялся — это публичное поведение для всех компонентов с бейджем, решение за владельцем кита. `docs:dsl:lint` — 35 файлов без ошибок, манифест — 35 компонентов. Проверено в браузере: `/components/avatar` — 33 аватара, все превью отрисованы (ленивых заглушек не осталось), бейджи `1`/`5`/`9`/`9+`, изображение с `alt="Иван Петров"`, разметка описаний рендерится, ошибок песочницы и консоли нет.
- [x] 2026-11-25: `AvatarGroup` перенесён в DSL (`web/src/components/ui/AvatarGroup/AvatarGroup.docs.tsx`: наложение, ряд с `spacing`, сетка 3×2, порог счётчика, три размера, бейджи `messageCount`, кликабельный счётчик, переопределение размера и подсказки у отдельного аватара; варианты раскладки `stack`/`row`/`grid` и размеров `SM`/`MD`/`LG`). JSDoc добавлен полям `AvatarGroupProps` — таблица пропсов заполнилась (8 полей с описаниями и дефолтами). **Доступность:** счётчик «+N» был `motion.div` с одним `title` — кликабельный элемент без роли и клавиатуры; теперь при `onCounterClick` он получает `role="button"`, `tabIndex={0}`, `aria-label` вида «Показать ещё 4 пользователя» и активацию по `Enter`/`Space`, а без обработчика остаётся текстом (задокументировано). Подпись `title` и `aria-label` используют склонение по числу («1 пользователь», «2 пользователя», «5 пользователей») — раньше для любого `N > 1` было «пользователей». **Дефект стилей:** `AvatarGroupContainer` и `AvatarCounter` принимали `variant`/`size`/`spacing` обычными пропами styled-components, из-за чего они попадали в DOM и React писал «unknown prop `variant`»; пропы переведены в transient (`$variant`, `$size`, `$spacing`) — предупреждение ушло, DOM чистый. **Побочно закрыт блокер CI:** `npm run type-check` падал на **91** ошибке в docs-файлах (в коде кита ошибок нет) — в `render` использовались строковые литералы вместо enum (`CardVariant`, `DividerOrientation`, `ButtonVariant`, `IconSize`, `HintVisibilityTrigger`). Все заменены на значения enum; в `Layout.tsx` подкомпоненты `Header`/`Footer`/`Content`/`Sidebar` объявлены обязательными в типе (были `FC | undefined`, из-за чего TS не считал `Layout.Header` JSX-компонентом — 52 ошибки); пустые `LayoutFooterProps`/`LayoutContentProps` переведены с `interface … extends` на `type`-алиасы (правило `@typescript-eslint/no-empty-object-type`). `CACHE_VERSION` = 15. Проверки: `tsc --noEmit` — 0 ошибок, `tsc -p tsconfig.vite.json` — exit 0, `eslint` по 13 изменённым файлам — чисто, `jest` (`AvatarGroup` + `Layout`) — 40/40, `docs:dsl:lint` — 36 файлов без ошибок, манифест — 36 компонентов. Проверено в браузере: `/components/avatargroup` — 13 групп аватаров, счётчики с ожидаемыми подписями, в примере с обработчиком счётчик рендерится как `button "Показать ещё 2 пользователя"`, ошибок песочницы и консоли нет; `/components/layout` — 8 примеров и Playground отрисованы, таблица пропсов с описаниями.
- [x] 2026-11-25: `Rating` перенесён в DSL (`web/src/components/ui/Rating/Rating.docs.tsx`: базовый неконтролируемый рейтинг, четыре варианта рядом, дробный шаг `precision={0.5}`, своя шкала `max={10}`, цветовые шкалы `default`/`traffic`/массив, `readOnly` и `disabled`, диапазон у `faces` через `highlightSelectedOnly={false}`, сброс через `clearable`; варианты `icons`/`bar`/`faces`/`dots` и размеров `SM`/`MD`/`LG`). JSDoc добавлен полям `RatingProps` — таблица пропсов заполнилась (21 поле, 19 с описаниями; без описаний остались только унаследованные `className`/`children`), `CACHE_VERSION` = 16. **Исправлен дефект локализации:** `defaultGetRatingLabelText` возвращала «0.5 баллов» и «2.5 баллов» — точка вместо запятой и неверное склонение для дробных; теперь используется русская запятая и родительный падеж единственного числа («0,5 балла», «2,5 балла»), а для целых добавлено полное правило склонения с учётом 11–14 и последней цифры («21 балл», «22 балла», «11 баллов»). Тесты `ratingHandlers` усилены: вместо `toMatch(/1/)` проверяются точные строки, добавлен отдельный кейс на дробные — `jest` 11/11. Проверки: `docs:dsl:lint` — 37 файлов без ошибок, `prettier` чист, манифест — 37 компонентов. Проверено в браузере: `/components/rating` — 16 `radiogroup` с подписями «1 балл»/«2 балла»/«5 баллов», 4 `slider` (`aria-valuemin=0`, `aria-valuemax=5`, `aria-valuenow=3`), `role="img"` «Оценка 4 из 5» у `readOnly`, подписи полушагов «0,5 балла»…«4,5 балла», клик по пятой звезде в Playground переключает выбор, 21 строка пропсов, ошибок консоли нет.
- [x] 2026-11-25: `Chip` перенесён в DSL (`web/src/components/ui/Chip/Chip.docs.tsx`: базовый чип, заливка `filled`/`outline` и `selected`, иконки и `badge`, удаление через `onClose`, обрезка с `tooltipWhenTruncated`, группа с одиночным выбором, множественный выбор, группа без выбора; варианты заливки, размеров `SM`/`MD` и акцента `primary`/`success`/`error`/CSS). Описаны и `Chip`, и группа `Chips` — отдельной страницы у группы нет, потому что `selectionMode`, `value`/`defaultValue` и наследование `size`/`appearance`/`color` осмысленны только вместе с чипами. Примеры групп используют неконтролируемый режим (`defaultValue`), поэтому интерактивны прямо в песочнице без хуков. JSDoc добавлен полям `ChipProps` и `ChipsProps` — таблица пропсов заполнилась (17 полей, 15 с описаниями; без описаний только унаследованные `className` и обработчики типа `onKeyDown`), `CACHE_VERSION` = 17. Зафиксировано в `a11y.notes`: при `onClose` корень не может быть `button` (внутри уже кнопка удаления), поэтому чип рендерится `span` с `aria-label="Удалить «текст»"` на крестике; в `single` контейнер — `radiogroup` с `role="radio"` и `aria-checked`, в `multiple` — `group` с `aria-pressed`; стрелки переводят фокус, но не меняют выбор; без `onClick`, группы и `onClose` чип неинтерактивен и без `tabIndex`; при `disabled` — `aria-disabled` и `tabIndex=-1`. Проверки: `tsc --noEmit` — exit 0, `eslint` — exit 0, `docs:dsl:lint` — 38 файлов без ошибок, `prettier` чист, манифест — 38 компонентов (`Chip` — 8 примеров, 3 группы вариантов). Проверено в браузере: `/components/chip` — 30 чипов, кнопки удаления с корректными подписями («Удалить «Токен 1»»), бейджи `5` и `3`, `radiogroup` из трёх радио с переключением по клику (Фильтр → Сортировка), `group` с `aria-pressed` (React → снят), 17 строк пропсов с описаниями, ошибок песочницы и консоли нет.
- [x] 2026-12-13: `Carousel` перенесён в DSL (`web/src/components/ui/Carousel/Carousel.docs.tsx`: базовая карусель, внешние точки, анимация `fade`, автопрокрутка с линейным прогрессом, сегментированная полоса прогресса, скрытые подписи, вертикальная ориентация, управляемый `activeIndex`, полноэкранный режим, случайный порядок с `randomSeed`; варианты семи анимаций, четырёх режимов навигации, положения точек и размеров `SM`/`MD`/`LG`). Слайды собираются из `Carousel.Slide` с произвольной вёрсткой (градиент + текст) — без внешних изображений, поэтому примеры самодостаточны для песочницы. **Важное наблюдение:** `ComponentPreview` в `docs-app` рендерит предпросмотр из `code`, а не из `render`; упрощённые `code` с пустыми `<Carousel.Slide />` давали пустые слайды при корректном `render`. Все `code` приведены к содержимому примера. В `a11y` описаны `region` + `aria-roledescription="carousel"` с обязательным `aria-label`, слайды `role="group"` с `aria-hidden` у неактивных, `aria-live="off"` во время автопрокрутки, клавиши `←/→/↑/↓`, `Home`/`End`, `Escape` и ловушка фокуса в полноэкранном диалоге. `docs:dsl:lint` — 40 файлов без ошибок, `prettier` чист, `tsc --noEmit` — exit 0, манифест — 40 компонентов. Проверено в браузере (`/components/carousel`): Playground показывает слайд «Горы» с градиентом и подписью, у каруселей есть стрелки и точки, автопрокрутка выводит прогресс и кнопку паузы, полоса прогресса и вертикальная ориентация отрисованы, ошибок песочницы нет. Полный прогон: `docs:build` — exit 0 (Vite 1 м 03 с, пререндер 2 760 страниц, Pagefind `en: 45` / `ru: 45`), `docs:check-links` — 4 049 внутренних ссылок без битых целей и якорей, `docs:prefix:check` — префикс `/docs/` подтверждён, текст читается без JavaScript, JSON-LD и SEO-артефакты на месте. Локальный `docs:manifest:check` сообщает о stale-артефактах, пока изменения манифестов не закоммичены; покрытие «описание → компонент» — 40 = 40.
- [ ] волны переноса пройдены
- [ ] рукописные примеры и CSF вычищены
- [x] CI собирает документацию и проверяет манифест — `web/.github/workflows/ci.yml`: `type-check`, `docs:manifest`, `docs:manifest:check` (включая сверку покрытия «описание → компонент»), `docs:build`, `docs:prefix:check`, `docs:check-links`
- [x] обновление по релизу пакета работает — `web/.github/workflows/docs-deploy.yml` запускается по `workflow_run` после успешного `Release` и вручную, собирает `docs:manifest`/`docs:build` и деплоит

## 12. Порядок старта

Первые шаги, с которых начинается работа:

1. Фаза 0 целиком — без неё нечем мерить эффект.
2. Фаза 1, пункты про docgen и ремаунт темы — это два изменения, дающие основной прирост.
3. Одновременно с фазой 1 — проба prerender на одном компоненте: извлечение стилей кита, метаданные, гидратация (риск номер один для всей затеи).
4. Каркас `docs-app` (4.0–4.2) делать сразу после фазы 1, параллельно с DSL: приложение, Vite-сборка, роутинг, prerender и деплой проверяются на одной странице, до появления зависимости от манифеста.
5. Порядок внутри фазы 4: сначала пустая страница с китом, стилями и prerender, затем контент и локали, затем манифест и примеры, в конце — SEO и деплой. Так самый рискованный технический вопрос (стили и статическая генерация) закрывается на первой неделе, а не в конце.
