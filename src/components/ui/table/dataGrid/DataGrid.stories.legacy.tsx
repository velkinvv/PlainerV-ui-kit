import React, { useCallback, useId, useMemo, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { IconSize, Size } from '../../../../types/sizes';
import {
  ButtonVariant,
  CardVariant,
  type DataGridColumn,
  type DataGridColumnFilterIconPosition,
  type DataGridExpandedRowChangeParams,
  type DataGridExpandedRowDataStatus,
  type DataGridPaginationModel,
  type DataGridSortModel,
  type DataGridRowWithColors,
  type TableRowColorMap,
  type TableColumnColorMap,
} from '../../../../types/ui';
import { Card } from '../../Card/Card';
import { Typography } from '../../Typography/Typography';
import { normalizeDataGridSortModel } from './dataGridSortModelHandlers';
import { DataGrid } from './DataGrid';
import { TABLE_STORY_DEMO_ROWS, type DataGridStoryDemoRow } from './dataGridStoryDemoData';
import { getDataGridStoryDemoColumns } from './dataGridStoryDemoColumns';
import { getDataGridCellValue, reorderByIndex } from './dataGridHandlers';
import {
  DataGridStoryBlock,
  DataGridStoryControlButton,
  DataGridStoryExpandedDetailLine,
  DataGridStoryFilterFieldLabel,
  DataGridStoryHint,
} from './DataGrid.stories.style';
import { ColumnFilterPanel } from '../columnFilter/ColumnFilterPanel';
import { IconButton } from '../../buttons';
import { Icon } from '../../Icon/Icon';
import { Input } from '../../inputs/Input/Input';
import { DATAGRID_DOC } from '../storyDocs/documentation';
import { DataGridWithTextFilterInHeader as tableColumnFilterDataGridStorySource } from '../basicTable/TableColumnFilters.stories';
import { lightTheme } from '../../../../themes/themes';
import { getDataGridStoryWideColumns } from './dataGridStoryWideColumns';
import { DataGridStoryHeaderToolbar } from './DataGridStoryHeaderToolbar';

/** Колонки под демо-строки из `TABLE_STORY_DEMO_ROWS` (как в сторис примитива Table). */
const demoColumns: DataGridColumn<DataGridStoryDemoRow>[] = getDataGridStoryDemoColumns();

/** Id строк с `disableRow` (как в демо-таблице). */
const demoDisabledRowIds: string[] = TABLE_STORY_DEMO_ROWS.filter((row) => row.disableRow).map(
  (row) => row.id,
);

const meta: Meta<typeof DataGrid> = {
  title: 'UI Kit/Data Display/DataGrid',
  component: DataGrid,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: DATAGRID_DOC,
      },
      source: {
        type: 'code',
      },
    },
  },
  argTypes: {
    tableId: {
      description: 'Уникальный `id` у `<table>` и `name` у радиогруппы при `multiselect={false}`.',
    },
    columns: {
      description: [
        'Массив **`DataGridColumn`**: `field`, `headerName`, `width`, `minWidth`, `align`, `sortable`, `valueGetter`, `render`, **`format`**, фильтры (`filterable`, …), `disableReorder`, `disableResize`, `headerMaxLines`.',
        '',
        '**Приоритет содержимого ячейки:** `columns[].render` → **`renderCell`** → **`columns[].format`** → строковое значение поля (`valueGetter` или значение по `field`).',
        '',
        '**`format` (`TableCellFormat`):** декларативное форматирование без своего `render`. Дискриминатор **`type`**: `text`, `number`, `currency`, `percent`, `date`, `datetime`, `time`, `mask`, `phone`, `bankAccount`, `bankCard`, `inn`, `snils`, `email`, `link`, `boolean`, `enum`, `custom` (поле **`renderCell`**). У типов `link` и `email` используется компонент **`Link`**.',
        '',
        'Локаль **`Intl`** по умолчанию **`ru-RU`**; для **`currency`** валюта по умолчанию **`RUB`**. Шаблон **`href`** у `link` поддерживает плейсхолдеры `{поле}` и `{вложенный.ключ}`.',
        '',
        'Хелпер **`formatTableCellValue`**, константы **`TABLE_CELL_MASK_*`** экспортируются из пакета (handlers). Пример таблицы: сторис **DataGrid › Column formats › Встроенные форматы колонок**; для **`Table`**: **Table › TableCellFormatted**.',
      ].join('\n'),
    },
    rows: {
      description:
        'Строки данных; у каждой должен быть стабильный идентификатор (или через `getRowId`).',
    },
    totalRows: { description: 'Всего записей для пагинации (на сервере — полный счётчик).' },
    getRowId: { description: '(row) => id если ключ не в `row.id`.' },
    displayRowSelectionColumn: { description: 'Показать колонку выбора (чекбокс или радио).' },
    multiselect: { description: '`true` — чекбоксы; `false` — одна радиокнопка на строку.' },
    selectedIds: { description: 'Контролируемые выбранные id (`Set` или массив).' },
    disabledIds: { description: 'Строки без возможности выбора.' },
    onRowSelectionChange: {
      description: '(nextIds, reason) — reason: `row` | `header` | `clear`.',
    },
    onRowClick: { description: '(row, event) — клик по строке.' },
    onRowDoubleClick: { description: '(row, event) — двойной клик.' },
    paginationModel: { description: '{ page, pageSize }; страница с нуля.' },
    onPaginationChange: {
      description: 'Обновление модели пагинации; без пары с model футер скрыт.',
    },
    paginationVariant: {
      control: 'select',
      options: ['default', 'compact'],
      description: 'Вид плашки номеров страниц в подвале.',
    },
    paginationToolbarAlign: {
      control: 'select',
      options: ['left', 'center', 'right'],
      description: 'Выравнивание строки футера пагинации.',
    },
    paginationToolbarReverse: { description: 'Обратный порядок блоков в строке футера.' },
    showRowsPerPageSelect: { description: 'Показывать селект «строк на странице».' },
    rowsPerPageSelectVariant: {
      control: 'select',
      options: ['default', 'compact'],
      description: 'Компактный вид селектора размера страницы.',
    },
    showPageJump: { description: 'Поле перехода к номеру страницы.' },
    labelPageJump: { description: 'Подпись у поля перехода к странице.' },
    rowsPerPageOptions: { description: 'Числовые опции размера страницы для селекта.' },
    sortModel: {
      description:
        'Одно поле `{ field, direction }`, массив критериев по приоритету или `null`. С `multiColumnSort` — массив.',
    },
    onSortChange: { description: 'Смена модели сортировки; сортировку данных делает родитель.' },
    multiColumnSort: {
      description:
        'Несколько полей: asc → desc → снять по каждой колонке; порядок в массиве — приоритет.',
    },
    paginationMode: {
      control: 'select',
      options: ['client', 'server'],
      description:
        '`client` — грид режет `rows` по странице; `server` — в `rows` уже текущая порция, `totalRows` с сервера.',
    },
    stickyHeader: {
      description:
        'Липкая шапка при вертикальном скролле (**по умолчанию `true`**). Отключите `stickyHeader={false}`. Для прокрутки задайте `scrollAreaMaxHeight` или внешний предок со скроллом.',
    },
    scrollAreaMaxHeight: {
      description:
        'Макс. высота зоны с вертикальным скроллом только у строк (`tbody`); шапка и пагинация вне скролла.',
    },
    horizontalScroll: {
      description:
        'Горизонтальный скролл при широкой сетке (по умолчанию `true`). `horizontalScroll={false}` — колонки по ширине карточки.',
    },
    tableHeaderVariant: {
      control: 'select',
      options: ['default', 'card'],
      description:
        'Фон шапки: `default` — серый (`theme.tables.header`); `card` — как фон карточки, обычно белый (`theme.tables.shell`).',
    },
    tableHeaderBackground: {
      description:
        'Кастомный фон шапки и панели `headerToolbar` (перекрывает `tableHeaderVariant`), например светлый оттенок из палитры темы или CSS-переменная.',
    },
    striped: {
      description:
        'Зебра строк в `tbody`. У `DataGrid` по умолчанию **включена**; передайте `false`, чтобы фон строк совпадал с карточкой (см. сторис **ClientPaginationPlainBody**).',
    },
    columnDividers: {
      description:
        'Вертикальные разделители между колонками (`Table.columnDividers`); по умолчанию `true`.',
    },
    size: { description: 'Плотность (`Size` дизайн-системы).' },
    elevated: { description: 'Тень карточки (`TableContainer`).' },
    shellVariant: {
      control: 'select',
      options: ['card', 'embedded'],
      description:
        '`embedded` — без внешнего бордера и скругления оболочки (вложение в Card, Panel и т.д.).',
    },
    surfaceBackgrounds: {
      description:
        'Прозрачные фоны по частям (`shell`, `header`, `bodyRow`, `pagination`, …) или shorthand `"transparent"`. См. сторис **EmbeddedShell** и **TransparentSurfaces**.',
    },
    shellInset: {
      description:
        'Внутренние отступы на белом фоне: внешний бордер карточки сохраняется, у блока сетки своей рамки нет.',
    },
    shellInsetPadding: {
      description: 'Отступ канавы (число — px); по умолчанию из темы / padding **Card** MD.',
    },
    hideFooter: { description: 'Скрыть блок пагинации под таблицей.' },
    tableAriaLabel: { description: '`aria-label` для `<table>`.' },
    headerToolbar: {
      description:
        'Дополнительная строка над заголовками колонок: контент в одной ячейке на всю ширину (`IconButton`, группы действий).',
    },
    headerToolbarAlign: {
      control: 'select',
      options: ['start', 'end', 'center', 'space-between'],
      description: 'Горизонтальное выравнивание содержимого `headerToolbar`.',
    },
    headerToolbarAriaLabel: {
      description: '`aria-label` для `role="toolbar"` у строки дополнительных действий.',
    },
    style: { description: 'Инлайн-стиль корневого контейнера грида.' },
    isLoading: { description: 'Глобальный оверлей загрузки над таблицей.' },
    rowBackgroundColorByStatus: { description: '(row) => CSS-цвет фона строки или undefined.' },
    rowColorMap: {
      description:
        'Карта `{ [ключ]: string | (colors) => string }`. В строках передаётся ключ (`rowColor` по умолчанию), не CSS-цвет.',
    },
    rowColorField: {
      description:
        'Имя поля строки с ключом цвета (по умолчанию `rowColor`). Используется с `rowColorMap`, если `rowBackgroundColorByStatus` не вернул цвет.',
    },
    columnColorMap: {
      description:
        'Карта `{ [ключ]: string | (colors) => string }`. В `columns[].columnColor` передаётся ключ, не CSS-цвет.',
    },
    expandedRowIds: { description: 'Контролируемые раскрытые id.' },
    onExpandedRowChange: {
      description:
        'Клик по кнопке раскрытия строки. Аргумент: `{ rowId, expanded, expandedIds }` — какая строка, стала ли развёрнутой, полный список id открытых строк после клика. Для контролируемого `expandedRowIds` обновляйте родитель из этого колбэка. Старое имя `onRowCollapseChange` удалено.',
    },
    getRowExpandable: { description: '(row) => boolean — можно ли развернуть строку.' },
    getExpandedRowDataStatus: {
      description: 'Статус данных подстроки: idle | loading | ready | error.',
    },
    getExpandedRowLoading: {
      description: 'Упрощённый флаг загрузки подстроки (если статус не задан).',
    },
    onExpandedRowOpen: { description: 'Вызов при развороте строки (ленивая загрузка).' },
    renderExpandedRow: { description: '(row, context) — контент под строкой.' },
    renderCell: {
      description:
        'Глобальный рендер ячейки. Приоритет: **`columns[].render`** выше, затем **`renderCell`**, затем **`columns[].format`**; если ни один не вернул узел для показа — строка из значения поля.',
    },
    renderRowWrapper: { description: 'Обёртка над строкой `tr`.' },
    enableColumnDrag: { description: 'Перетаскивание заголовков колонок (HTML5 DnD).' },
    onColumnDragStart: { description: 'Старт DnD колонки: `{ fromIndex, field }`.' },
    onColumnDragEnd: { description: '(fromIndex, toIndex) после успешного drop.' },
    onColumnOrderChange: {
      description:
        'Успешный reorder: `{ fromIndex, toIndex, field }` (дублирует смысл `onColumnDragEnd`).',
    },
    onColumnDragCancel: {
      description: 'DnD колонки без смены позиции (та же колонка или отпускание вне цели).',
    },
    enableColumnResize: {
      description: 'Ручка ширины на правом краю заголовка (вместе с `onColumnResize`).',
    },
    onColumnResizeStart: { description: 'Начало жеста ресайза: `{ field, width }` (px).' },
    onColumnResizeChange: { description: 'Движение ручки: предпросмотр `{ field, width }` (px).' },
    onColumnResize: {
      description: '({ field, width }) — фиксация после `pointerup`; обновите `columns[].width`.',
    },
    onColumnResizeEnd: { description: 'Конец жеста: `{ field, width, committed }`.' },
    columnResizeMaxWidthPx: {
      description: 'Верхний предел ширины при ресайзе (по умолчанию 2000).',
    },
    headerMaxLines: {
      description:
        'Максимум строк в заголовках колонок (`line-clamp`); у колонки можно своё `headerMaxLines`.',
    },
    enableRowDrag: { description: 'Перетаскивание строк за ручку.' },
    onRowDragStart: {
      description: 'Старт DnD строки: `{ fromIndex, rowId }` (индекс на текущей странице).',
    },
    onRowDragEnd: {
      description: '(orderedIds) — новый порядок идентификаторов строк на странице.',
    },
    onRowDragCancel: { description: 'DnD строки без перестановки.' },
    onColumnFilterClick: {
      description:
        'Клик по встроенной иконке фильтра (`columns[].filterable`). Расположение иконки — `columns[].filterIconPosition`: `leading` | `inlineTitle` | `trailing` (по умолчанию).',
    },
    excelExport: {
      description:
        'Выгрузка в Excel (`.xls`, SpreadsheetML): `dataFetcher(skip, take, signal?)`, модалка диапазона страниц, кнопка в `headerToolbar`. Опционально: `fileName`, `sheetName`, `columns`, `ignoreFields`, `pageSize`, `mapRowData`, `texts`, `onSuccess`, `onError`, `disabled`. Сторис **ExcelExport**.',
    },
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof DataGrid>;

function sortRows(
  rows: DataGridStoryDemoRow[],
  model: DataGridSortModel | null,
): DataGridStoryDemoRow[] {
  const criteria = normalizeDataGridSortModel(model ?? null);
  const copy = [...rows];
  if (criteria.length === 0) {
    return copy;
  }
  copy.sort((rowA, rowB) => {
    for (const criterion of criteria) {
      const valueA = getDataGridSortValue(rowA, criterion.field);
      const valueB = getDataGridSortValue(rowB, criterion.field);
      const comparison =
        typeof valueA === 'number' && typeof valueB === 'number'
          ? valueA - valueB
          : String(valueA ?? '').localeCompare(String(valueB ?? ''), 'ru');
      const signed = criterion.direction === 'asc' ? comparison : -comparison;
      if (signed !== 0) {
        return signed;
      }
    }
    return 0;
  });
  return copy;
}

function getDataGridSortValue(row: DataGridStoryDemoRow, field: string): string | number | null {
  const value = getDataGridCellValue(row, field);
  if (typeof value === 'string' || typeof value === 'number' || value == null) {
    return value as string | number | null;
  }
  return null;
}

/** Клиентская пагинация, сортировка и множественный выбор */
export const ClientPagination: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`paginationMode="client"` — передан полный массив `rows`, грид показывает срез по `paginationModel`. Сортировка и выбор строк управляются родителем.',
      },
    },
  },
  render: () => {
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [sortModel, setSortModel] = useState<DataGridSortModel | null>({
      field: 'user',
      direction: 'asc',
    });
    const [pagination, setPagination] = useState<DataGridPaginationModel>({ page: 0, pageSize: 3 });

    const sorted = useMemo(() => sortRows(TABLE_STORY_DEMO_ROWS, sortModel), [sortModel]);

    return (
      <DataGrid<DataGridStoryDemoRow>
        tableId="story-data-grid-1"
        columns={demoColumns}
        rows={sorted}
        totalRows={sorted.length}
        displayRowSelectionColumn
        multiselect
        selectedIds={selectedIds}
        disabledIds={demoDisabledRowIds}
        onRowSelectionChange={(ids) => {
          setSelectedIds(ids);
        }}
        sortModel={sortModel}
        onSortChange={setSortModel}
        paginationModel={pagination}
        onPaginationChange={setPagination}
        paginationMode="client"
        stickyHeader
        size={Size.MD}
      />
    );
  },
};

/**
 * Без зебры и с липкой шапкой: `striped={false}` + `stickyHeader` + `scrollAreaMaxHeight` (как `Table › StickyHeader`).
 */
export const ClientPaginationPlainBody: Story = {
  name: 'Без зебры и липкая шапка',
  parameters: {
    docs: {
      description: {
        story:
          'Ровный фон строк (`striped={false}`) и липкая шапка (`stickyHeader` + `scrollAreaMaxHeight={320}`). На странице показаны все демо-строки (`pageSize` = числу строк), чтобы появилась прокрутка внутри трека.',
      },
    },
  },
  render: () => {
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [sortModel, setSortModel] = useState<DataGridSortModel | null>({
      field: 'user',
      direction: 'asc',
    });
    const fullPageSize = TABLE_STORY_DEMO_ROWS.length;
    const [pagination, setPagination] = useState<DataGridPaginationModel>({
      page: 0,
      pageSize: fullPageSize,
    });

    const sorted = useMemo(() => sortRows(TABLE_STORY_DEMO_ROWS, sortModel), [sortModel]);

    return (
      <DataGrid<DataGridStoryDemoRow>
        tableId="story-data-grid-plain-body"
        columns={demoColumns}
        rows={sorted}
        totalRows={sorted.length}
        displayRowSelectionColumn
        multiselect
        selectedIds={selectedIds}
        disabledIds={demoDisabledRowIds}
        onRowSelectionChange={(ids) => {
          setSelectedIds(ids);
        }}
        sortModel={sortModel}
        onSortChange={setSortModel}
        paginationModel={pagination}
        onPaginationChange={setPagination}
        paginationMode="client"
        stickyHeader
        scrollAreaMaxHeight={320}
        striped={false}
        size={Size.MD}
      />
    );
  },
};

/** Сравнение обычной карточки и режима `shellInset` */
export const ShellInset: Story = {
  name: 'Внутренние отступы (shellInset)',
  parameters: {
    docs: {
      description: {
        story:
          '`shellInset` — белая оболочка с внешним бордером карточки, внутренний отступ, у блока сетки без своей рамки. Отступ — `shellInsetPadding` или `theme.tables.shell.insetPadding`.',
      },
    },
  },
  render: () => {
    const [selectedIdsLeft, setSelectedIdsLeft] = useState<string[]>([]);
    const [selectedIdsRight, setSelectedIdsRight] = useState<string[]>([]);
    const [sortModelLeft, setSortModelLeft] = useState<DataGridSortModel | null>({
      field: 'user',
      direction: 'asc',
    });
    const [sortModelRight, setSortModelRight] = useState<DataGridSortModel | null>({
      field: 'user',
      direction: 'asc',
    });
    const [paginationLeft, setPaginationLeft] = useState<DataGridPaginationModel>({
      page: 0,
      pageSize: 5,
    });
    const [paginationRight, setPaginationRight] = useState<DataGridPaginationModel>({
      page: 0,
      pageSize: 5,
    });

    const sortedLeft = useMemo(
      () => sortRows(TABLE_STORY_DEMO_ROWS, sortModelLeft),
      [sortModelLeft],
    );
    const sortedRight = useMemo(
      () => sortRows(TABLE_STORY_DEMO_ROWS, sortModelRight),
      [sortModelRight],
    );

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>
          Слева — обычный грид; справа — с `shellInset`. Пагинация остаётся внутри белого блока.
        </DataGridStoryHint>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 16,
            alignItems: 'start',
          }}
        >
          <DataGrid<DataGridStoryDemoRow>
            tableId="story-data-grid-shell-inset-off"
            columns={demoColumns}
            rows={sortedLeft}
            totalRows={sortedLeft.length}
            displayRowSelectionColumn
            multiselect
            selectedIds={selectedIdsLeft}
            disabledIds={demoDisabledRowIds}
            onRowSelectionChange={setSelectedIdsLeft}
            sortModel={sortModelLeft}
            onSortChange={setSortModelLeft}
            paginationModel={paginationLeft}
            onPaginationChange={setPaginationLeft}
            paginationMode="client"
            size={Size.MD}
          />
          <DataGrid<DataGridStoryDemoRow>
            tableId="story-data-grid-shell-inset-on"
            columns={demoColumns}
            rows={sortedRight}
            totalRows={sortedRight.length}
            displayRowSelectionColumn
            multiselect
            selectedIds={selectedIdsRight}
            disabledIds={demoDisabledRowIds}
            onRowSelectionChange={setSelectedIdsRight}
            sortModel={sortModelRight}
            onSortChange={setSortModelRight}
            paginationModel={paginationRight}
            onPaginationChange={setPaginationRight}
            paginationMode="client"
            shellInset
            size={Size.MD}
          />
        </div>
      </DataGridStoryBlock>
    );
  },
};

/** Ровный фон строк и внутренние отступы оболочки */
export const ShellInsetPlainBody: Story = {
  name: 'Без зебры и внутренние отступы (shellInset)',
  parameters: {
    docs: {
      description: {
        story:
          '`striped={false}` + `shellInset`: ровный белый фон строк, сетка с отступом от рамки карточки (внешний бордер карточки, без рамки у сетки).',
      },
    },
  },
  render: () => {
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [sortModel, setSortModel] = useState<DataGridSortModel | null>({
      field: 'user',
      direction: 'asc',
    });
    const fullPageSize = TABLE_STORY_DEMO_ROWS.length;
    const [pagination, setPagination] = useState<DataGridPaginationModel>({
      page: 0,
      pageSize: fullPageSize,
    });

    const sorted = useMemo(() => sortRows(TABLE_STORY_DEMO_ROWS, sortModel), [sortModel]);

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>
          Как **Без зебры и липкая шапка**, но с `shellInset` — отступ сетки от края карточки.
        </DataGridStoryHint>
        <DataGrid<DataGridStoryDemoRow>
          tableId="story-data-grid-shell-inset-plain-body"
          columns={demoColumns}
          rows={sorted}
          totalRows={sorted.length}
          displayRowSelectionColumn
          multiselect
          selectedIds={selectedIds}
          disabledIds={demoDisabledRowIds}
          onRowSelectionChange={(ids) => {
            setSelectedIds(ids);
          }}
          sortModel={sortModel}
          onSortChange={setSortModel}
          paginationModel={pagination}
          onPaginationChange={setPagination}
          paginationMode="client"
          scrollAreaMaxHeight={320}
          striped={false}
          shellInset
          size={Size.MD}
        />
      </DataGridStoryBlock>
    );
  },
};

/** DataGrid внутри `Card`: без собственного бордера и фона оболочки */
export const EmbeddedShell: Story = {
  name: 'Встроенная оболочка (embedded)',
  parameters: {
    docs: {
      description: {
        story:
          'Типичный сценарий: `Card` с отступами + `DataGrid` с `shellVariant="embedded"` и `elevated={false}`. У грида нет своей рамки и белой «второй карточки» — только сетка и пагинация внутри `Card`.',
      },
    },
  },
  render: () => {
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [sortModel, setSortModel] = useState<DataGridSortModel | null>(null);
    const [pagination, setPagination] = useState<DataGridPaginationModel>({
      page: 0,
      pageSize: 5,
    });

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>
          Отступы и обводка — у `Card`. У `DataGrid` только `shellVariant=&apos;embedded&apos;` (без
          бордера и фона оболочки).
        </DataGridStoryHint>
        <Card fullWidth variant={CardVariant.OUTLINED} padding={Size.MD}>
          <Typography variant="h3" style={{ margin: '0 0 12px' }}>
            Пользователи
          </Typography>
          <DataGrid<DataGridStoryDemoRow>
            tableId="story-data-grid-embedded-shell"
            columns={demoColumns}
            rows={TABLE_STORY_DEMO_ROWS}
            totalRows={TABLE_STORY_DEMO_ROWS.length}
            displayRowSelectionColumn
            multiselect
            selectedIds={selectedIds}
            onRowSelectionChange={setSelectedIds}
            sortModel={sortModel}
            onSortChange={setSortModel}
            paginationModel={pagination}
            onPaginationChange={setPagination}
            paginationMode="client"
            shellVariant="embedded"
            elevated={false}
            size={Size.MD}
          />
        </Card>
      </DataGridStoryBlock>
    );
  },
};

/** Прозрачные фоны — таблица принимает фон родителя */
export const TransparentSurfaces: Story = {
  name: 'Прозрачные фоны (surfaceBackgrounds)',
  parameters: {
    docs: {
      description: {
        story:
          '`surfaceBackgrounds="transparent"` или объект по ключам (`header`, `bodyRow`, `pagination`, …). Зебра и hover отключаются соответствующими флагами.',
      },
    },
  },
  render: () => {
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [sortModel, setSortModel] = useState<DataGridSortModel | null>(null);
    const [pagination, setPagination] = useState<DataGridPaginationModel>({
      page: 0,
      pageSize: 5,
    });

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>
          Градиентный фон родителя виден сквозь шапку, строки и пагинацию.
        </DataGridStoryHint>
        <div
          style={{
            borderRadius: 16,
            background: 'linear-gradient(135deg, #e0f2fe 0%, #fce7f3 100%)',
            overflow: 'hidden',
          }}
        >
          <DataGrid<DataGridStoryDemoRow>
            tableId="story-data-grid-transparent-surfaces"
            columns={demoColumns}
            rows={TABLE_STORY_DEMO_ROWS}
            totalRows={TABLE_STORY_DEMO_ROWS.length}
            displayRowSelectionColumn
            multiselect
            selectedIds={selectedIds}
            onRowSelectionChange={setSelectedIds}
            sortModel={sortModel}
            onSortChange={setSortModel}
            paginationModel={pagination}
            onPaginationChange={setPagination}
            paginationMode="client"
            shellVariant="embedded"
            elevated={false}
            surfaceBackgrounds="transparent"
            striped={false}
            size={Size.MD}
          />
        </div>
      </DataGridStoryBlock>
    );
  },
};

/** Только отключение зебры: `striped={false}`, липкая шапка выключена (как у `Table` по умолчанию). */
export const PlainBodyNoStickyHeader: Story = {
  name: 'Без зебры (без липкой шапки)',
  parameters: {
    docs: {
      description: {
        story:
          '`striped={false}` + `stickyHeader={false}` — ровный фон строк без липкой шапки. Пагинация по 3 строки, как в **ClientPagination**.',
      },
    },
  },
  render: () => {
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [sortModel, setSortModel] = useState<DataGridSortModel | null>({
      field: 'user',
      direction: 'asc',
    });
    const [pagination, setPagination] = useState<DataGridPaginationModel>({ page: 0, pageSize: 3 });

    const sorted = useMemo(() => sortRows(TABLE_STORY_DEMO_ROWS, sortModel), [sortModel]);

    return (
      <DataGrid<DataGridStoryDemoRow>
        tableId="story-data-grid-plain-no-sticky"
        columns={demoColumns}
        rows={sorted}
        totalRows={sorted.length}
        displayRowSelectionColumn
        multiselect
        selectedIds={selectedIds}
        disabledIds={demoDisabledRowIds}
        onRowSelectionChange={(ids) => {
          setSelectedIds(ids);
        }}
        sortModel={sortModel}
        onSortChange={setSortModel}
        paginationModel={pagination}
        onPaginationChange={setPagination}
        paginationMode="client"
        striped={false}
        stickyHeader={false}
        size={Size.MD}
      />
    );
  },
};

/** Много колонок: горизонтальный скролл включён по умолчанию */
export const ManyColumnsHorizontalScroll: Story = {
  name: 'Много колонок (горизонтальный скролл)',
  parameters: {
    docs: {
      description: {
        story:
          'По умолчанию `horizontalScroll={true}`: при суммарной ширине колонок больше карточки появляется горизонтальная полоса прокрутки. `scrollAreaMaxHeight` — только для строк.',
      },
    },
  },
  render: () => {
    const wideColumns = useMemo(() => getDataGridStoryWideColumns(), []);

    const fullPageSize = TABLE_STORY_DEMO_ROWS.length;
    const [pagination, setPagination] = useState<DataGridPaginationModel>({
      page: 0,
      pageSize: fullPageSize,
    });

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>
          Прокрутите по горизонтали — шапка следует за телом; вертикальная полоса всегда справа
          карточки, не уезжает при горизонтальной прокрутке.
        </DataGridStoryHint>
        <DataGrid<DataGridStoryDemoRow>
          tableId="story-data-grid-many-columns-scroll"
          columns={wideColumns}
          rows={TABLE_STORY_DEMO_ROWS}
          totalRows={TABLE_STORY_DEMO_ROWS.length}
          paginationModel={pagination}
          onPaginationChange={setPagination}
          paginationMode="client"
          scrollAreaMaxHeight={320}
          size={Size.MD}
        />
      </DataGridStoryBlock>
    );
  },
};

/** Много колонок с панелью иконок над шапкой (история, экспорт и др.) */
export const ManyColumnsHorizontalScrollHeaderToolbar: Story = {
  name: 'Много колонок + панель иконок',
  parameters: {
    docs: {
      description: {
        story:
          'Сочетание `ManyColumnsHorizontalScroll` и `headerToolbar`: панель иконок фиксирована по ширине карточки; при горизонтальной прокрутке синхронно сдвигаются только заголовки колонок (split-layout при `scrollAreaMaxHeight`).',
      },
    },
  },
  render: () => {
    const wideColumns = useMemo(() => getDataGridStoryWideColumns(), []);
    const fullPageSize = TABLE_STORY_DEMO_ROWS.length;
    const [pagination, setPagination] = useState<DataGridPaginationModel>({
      page: 0,
      pageSize: fullPageSize,
    });

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>
          Панель иконок (в т.ч. история) не уезжает при горизонтальной прокрутке; заголовки колонок
          синхронны с телом таблицы.
        </DataGridStoryHint>
        <DataGrid<DataGridStoryDemoRow>
          tableId="story-data-grid-many-columns-header-toolbar"
          columns={wideColumns}
          rows={TABLE_STORY_DEMO_ROWS}
          totalRows={TABLE_STORY_DEMO_ROWS.length}
          paginationModel={pagination}
          onPaginationChange={setPagination}
          paginationMode="client"
          scrollAreaMaxHeight={320}
          size={Size.MD}
          headerToolbarAriaLabel="Панель действий над таблицей"
          headerToolbar={<DataGridStoryHeaderToolbar />}
        />
      </DataGridStoryBlock>
    );
  },
};

/** Много колонок с внутренними отступами оболочки (`shellInset`) */
export const ManyColumnsHorizontalScrollShellInset: Story = {
  name: 'Много колонок + внутренние отступы',
  parameters: {
    docs: {
      description: {
        story:
          'Широкая сетка с `horizontalScroll` и `shellInset`: белый внутренний блок с отступом от рамки карточки; горизонтальная прокрутка внутри inset-области.',
      },
    },
  },
  render: () => {
    const wideColumns = useMemo(() => getDataGridStoryWideColumns(), []);
    const fullPageSize = TABLE_STORY_DEMO_ROWS.length;
    const [pagination, setPagination] = useState<DataGridPaginationModel>({
      page: 0,
      pageSize: fullPageSize,
    });

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>
          Те же дополнительные колонки и горизонтальный скролл, но сетка с отступом от внешней рамки
          карточки (`shellInset`).
        </DataGridStoryHint>
        <DataGrid<DataGridStoryDemoRow>
          tableId="story-data-grid-many-columns-shell-inset"
          columns={wideColumns}
          rows={TABLE_STORY_DEMO_ROWS}
          totalRows={TABLE_STORY_DEMO_ROWS.length}
          paginationModel={pagination}
          onPaginationChange={setPagination}
          paginationMode="client"
          scrollAreaMaxHeight={320}
          shellInset
          size={Size.MD}
        />
      </DataGridStoryBlock>
    );
  },
};

/** Колонки по ширине карточки без горизонтального скролла */
export const FitColumnsNoHorizontalScroll: Story = {
  name: 'Колонки по ширине (без гориз. скролла)',
  parameters: {
    docs: {
      description: {
        story:
          '`horizontalScroll={false}` — прежнее поведение: колонки сжимаются, горизонтальной прокрутки нет.',
      },
    },
  },
  render: () => {
    const wideColumns = useMemo(
      () =>
        getDataGridStoryWideColumns(10, {
          useShortHeaderNames: true,
          extraColumnValueField: 'dateLabel',
        }),
      [],
    );

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>
          Те же колонки, но `horizontalScroll={false}` — всё влезает в ширину за счёт сжатия.
        </DataGridStoryHint>
        <DataGrid<DataGridStoryDemoRow>
          tableId="story-data-grid-fit-columns"
          columns={wideColumns}
          rows={TABLE_STORY_DEMO_ROWS}
          totalRows={TABLE_STORY_DEMO_ROWS.length}
          horizontalScroll={false}
          hideFooter
          size={Size.MD}
        />
      </DataGridStoryBlock>
    );
  },
};

/** Липкая шапка при зебре по умолчанию: вертикальный скролл и все строки на одной странице. */
export const StickyHeaderWithScroll: Story = {
  name: 'Липкая шапка (зебра, прокрутка)',
  parameters: {
    docs: {
      description: {
        story:
          '`scrollAreaMaxHeight={320}` при зебре и липкой шапке по умолчанию. `pageSize` равен числу демо-строк — прокрутка по телу таблицы внутри трека, шапка остаётся видимой.',
      },
    },
  },
  render: () => {
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [sortModel, setSortModel] = useState<DataGridSortModel | null>({
      field: 'user',
      direction: 'asc',
    });
    const fullPageSize = TABLE_STORY_DEMO_ROWS.length;
    const [pagination, setPagination] = useState<DataGridPaginationModel>({
      page: 0,
      pageSize: fullPageSize,
    });

    const sorted = useMemo(() => sortRows(TABLE_STORY_DEMO_ROWS, sortModel), [sortModel]);

    return (
      <DataGrid<DataGridStoryDemoRow>
        tableId="story-data-grid-sticky-zebra-scroll"
        columns={demoColumns}
        rows={sorted}
        totalRows={sorted.length}
        displayRowSelectionColumn
        multiselect
        selectedIds={selectedIds}
        disabledIds={demoDisabledRowIds}
        onRowSelectionChange={(ids) => {
          setSelectedIds(ids);
        }}
        sortModel={sortModel}
        onSortChange={setSortModel}
        paginationModel={pagination}
        onPaginationChange={setPagination}
        paginationMode="client"
        stickyHeader
        scrollAreaMaxHeight={320}
        size={Size.MD}
      />
    );
  },
};

/** Сортировка по нескольким колонкам: `multiColumnSort` + массив в `sortModel` */
export const MultiColumnSort: Story = {
  name: 'Сортировка по нескольким полям',
  parameters: {
    docs: {
      description: {
        story:
          'Включён `multiColumnSort`: в `sortModel` передаётся массив критериев (порядок — приоритет сортировки). По колонке: добавить asc → desc → исключить. Рядом с шевронами — номер 1, 2, … Данные в сторис сортируются по цепочке критериев.',
      },
    },
  },
  render: () => {
    const [sortModel, setSortModel] = useState<DataGridSortModel | null>([
      { field: 'user', direction: 'asc' },
    ]);
    const [pagination, setPagination] = useState<DataGridPaginationModel>({
      page: 0,
      pageSize: 10,
    });
    const sorted = useMemo(() => sortRows(TABLE_STORY_DEMO_ROWS, sortModel), [sortModel]);

    return (
      <DataGrid<DataGridStoryDemoRow>
        tableId="story-data-grid-multi-sort"
        columns={demoColumns}
        rows={sorted}
        totalRows={sorted.length}
        sortModel={sortModel}
        onSortChange={setSortModel}
        multiColumnSort
        paginationModel={pagination}
        onPaginationChange={setPagination}
        paginationMode="client"
        stickyHeader
        size={Size.MD}
      />
    );
  },
};

/** Сокращённая плашка страниц и скрытый выбор размера страницы */
export const CompactPaginationHideRowsSelect: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`paginationVariant="compact"` — только стрелки и текущая страница. `showRowsPerPageSelect={false}` скрывает блок размера страницы (опции всё равно можно передать для будущего включения).',
      },
    },
  },
  render: () => {
    const [pagination, setPagination] = useState<DataGridPaginationModel>({ page: 0, pageSize: 5 });
    const [sortModel, setSortModel] = useState<DataGridSortModel | null>({
      field: 'user',
      direction: 'asc',
    });
    const sorted = useMemo(() => sortRows(TABLE_STORY_DEMO_ROWS, sortModel), [sortModel]);

    return (
      <DataGrid<DataGridStoryDemoRow>
        tableId="story-data-grid-compact-footer"
        columns={demoColumns}
        rows={sorted}
        totalRows={sorted.length}
        sortModel={sortModel}
        onSortChange={setSortModel}
        paginationModel={pagination}
        onPaginationChange={setPagination}
        paginationMode="client"
        paginationVariant="compact"
        showRowsPerPageSelect={false}
        rowsPerPageOptions={[5, 10, 25]}
        stickyHeader
        size={Size.SM}
      />
    );
  },
};

/** Выравнивание футера по центру (`paginationToolbarAlign`) */
export const PaginationToolbarCentered: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`paginationToolbarAlign="center"` — строка «строк на странице», поле перехода и плашка страниц выровнены по центру футера.',
      },
    },
  },
  render: () => {
    const [pagination, setPagination] = useState<DataGridPaginationModel>({ page: 0, pageSize: 3 });
    const sorted = useMemo(() => sortRows(TABLE_STORY_DEMO_ROWS, null), []);

    return (
      <DataGrid<DataGridStoryDemoRow>
        tableId="story-data-grid-toolbar-center"
        columns={demoColumns}
        rows={sorted}
        totalRows={sorted.length}
        paginationModel={pagination}
        onPaginationChange={setPagination}
        paginationMode="client"
        paginationToolbarAlign="center"
        rowsPerPageOptions={[2, 3, 5]}
        stickyHeader
        size={Size.MD}
      />
    );
  },
};

/** Реверсивный порядок блоков в строке футера (`paginationToolbarReverse`) */
export const PaginationToolbarReversed: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`paginationToolbarReverse` — меняет порядок блоков в строке футера (`flex-direction: row-reverse`), выравнивание по краю сохраняется за счёт логики в стилях.',
      },
    },
  },
  render: () => {
    const [pagination, setPagination] = useState<DataGridPaginationModel>({ page: 0, pageSize: 3 });
    const sorted = useMemo(() => sortRows(TABLE_STORY_DEMO_ROWS, null), []);

    return (
      <DataGrid<DataGridStoryDemoRow>
        tableId="story-data-grid-toolbar-reverse"
        columns={demoColumns}
        rows={sorted}
        totalRows={sorted.length}
        paginationModel={pagination}
        onPaginationChange={setPagination}
        paginationMode="client"
        paginationToolbarReverse
        rowsPerPageOptions={[2, 3, 5]}
        stickyHeader
        size={Size.MD}
      />
    );
  },
};

/** Полная плашка страниц + компактный селект «строк на странице» */
export const CompactRowsPerPageSelect: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`paginationVariant="default"` (полная плашка номеров) в сочетании с `rowsPerPageSelectVariant="compact"` — короткая подпись «На стр.:» и компактный селект.',
      },
    },
  },
  render: () => {
    const [pagination, setPagination] = useState<DataGridPaginationModel>({ page: 0, pageSize: 3 });
    const sorted = useMemo(() => sortRows(TABLE_STORY_DEMO_ROWS, null), []);

    return (
      <DataGrid<DataGridStoryDemoRow>
        tableId="story-data-grid-compact-rows-select"
        columns={demoColumns}
        rows={sorted}
        totalRows={sorted.length}
        paginationModel={pagination}
        onPaginationChange={setPagination}
        paginationMode="client"
        paginationVariant="default"
        rowsPerPageSelectVariant="compact"
        rowsPerPageOptions={[2, 3, 5]}
        stickyHeader
        size={Size.MD}
      />
    );
  },
};

/** Одиночный выбор (радиокнопки) */
export const SingleSelect: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`displayRowSelectionColumn` + `multiselect={false}` — колонка радиокнопок; у группы одинаковый `name`, привязанный к `tableId`. `selectedIds` — массив из нуля или одного id.',
      },
    },
  },
  render: () => {
    const [selectedIds, setSelectedIds] = useState<string[]>(['2']);
    return (
      <DataGrid<DataGridStoryDemoRow>
        tableId="story-data-grid-radio"
        columns={demoColumns}
        rows={TABLE_STORY_DEMO_ROWS}
        totalRows={TABLE_STORY_DEMO_ROWS.length}
        displayRowSelectionColumn
        multiselect={false}
        selectedIds={selectedIds}
        disabledIds={demoDisabledRowIds}
        onRowSelectionChange={(ids) => {
          setSelectedIds(ids);
        }}
        size={Size.SM}
      />
    );
  },
};

/** Раскрытие строки + загрузка */
export const ExpandAndLoading: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`expandedRowIds` + `onExpandedRowChange` + `getRowExpandable` + `renderExpandedRow`. Кнопка переключает **`isLoading`** — полупрозрачный оверлей на всей таблице (не путать со спиннером только в подстроке в **ExpandLazyRowData**).',
      },
    },
  },
  render: () => {
    const [expanded, setExpanded] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    const handleExpandedRowChange = useCallback((params: DataGridExpandedRowChangeParams) => {
      setExpanded([...params.expandedIds]);
    }, []);

    return (
      <DataGridStoryBlock>
        <DataGridStoryControlButton
          type="button"
          variant={ButtonVariant.SECONDARY}
          size={Size.SM}
          onClick={() => {
            setLoading((loadingFlag) => !loadingFlag);
          }}
        >
          Переключить загрузку
        </DataGridStoryControlButton>
        <DataGrid<DataGridStoryDemoRow>
          tableId="story-data-grid-expand"
          columns={demoColumns.slice(0, 3)}
          rows={TABLE_STORY_DEMO_ROWS}
          totalRows={TABLE_STORY_DEMO_ROWS.length}
          expandedRowIds={expanded}
          onExpandedRowChange={handleExpandedRowChange}
          getRowExpandable={(row) => row.id === '1' || row.id === '2'}
          renderExpandedRow={(row) => <p>Детали по строке {row.user}</p>}
          isLoading={loading}
        />
      </DataGridStoryBlock>
    );
  },
};

/** Ленивая подгрузка: `onExpandedRowOpen` + `getExpandedRowDataStatus` (спиннер только в области раскрытия, не `isLoading` таблицы) */
export const ExpandLazyRowData: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'При открытии строки вызывается `onExpandedRowOpen`; статус данных — `getExpandedRowDataStatus`. Пока `loading`, в подстроке показывается встроенный спиннер; глобальный `isLoading` грида не используется.',
      },
    },
  },
  render: () => {
    const [expanded, setExpanded] = useState<string[]>([]);
    const [detailStatusByRowId, setDetailStatusByRowId] = useState<
      Record<string, DataGridExpandedRowDataStatus>
    >({});

    const handleExpandedRowChange = useCallback((params: DataGridExpandedRowChangeParams) => {
      setExpanded([...params.expandedIds]);
      if (!params.expanded) {
        setDetailStatusByRowId((previous) => {
          const next = { ...previous };
          delete next[params.rowId];
          return next;
        });
      }
    }, []);

    const handleExpandedRowOpen = useCallback((row: DataGridStoryDemoRow) => {
      setDetailStatusByRowId((previous) => ({ ...previous, [row.id]: 'loading' }));
      window.setTimeout(() => {
        setDetailStatusByRowId((previous) => ({ ...previous, [row.id]: 'ready' }));
      }, 900);
    }, []);

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>
          Разверните строку 1 или 2: сначала спиннер в подстроке, затем текст деталей. Глобальный
          оверлей таблицы не используется.
        </DataGridStoryHint>
        <DataGrid<DataGridStoryDemoRow>
          tableId="story-data-grid-expand-lazy"
          columns={demoColumns.slice(0, 3)}
          rows={TABLE_STORY_DEMO_ROWS}
          totalRows={TABLE_STORY_DEMO_ROWS.length}
          expandedRowIds={expanded}
          onExpandedRowChange={handleExpandedRowChange}
          getRowExpandable={(demoRow) => demoRow.id === '1' || demoRow.id === '2'}
          getExpandedRowDataStatus={(demoRow) => detailStatusByRowId[demoRow.id] ?? 'idle'}
          onExpandedRowOpen={handleExpandedRowOpen}
          renderExpandedRow={(demoRow, expandedContext) =>
            expandedContext.dataStatus === 'ready' ? (
              <DataGridStoryExpandedDetailLine>
                Детали по строке {demoRow.user}
              </DataGridStoryExpandedDetailLine>
            ) : null
          }
        />
      </DataGridStoryBlock>
    );
  },
};

/**
 * Перетаскивание заголовков колонок: `enableColumnDrag` + `onColumnDragEnd` (HTML5 DnD, удобно на десктопе).
 */
export const ColumnReorder: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`enableColumnDrag`: перетаскивание заголовков. Колонки с `disableReorder` фиксированы. Успешный drop: **`onColumnDragEnd(fromIndex, toIndex)`** и **`onColumnOrderChange({ fromIndex, toIndex, field })`** (дублируют смысл; подключайте то, что удобнее API). Дополнительно: **`onColumnDragStart`**, **`onColumnDragCancel`** (та же колонка или отпускание вне цели). События дублируются в **Actions** через `fn()`.',
      },
    },
  },
  render: function ColumnReorderStory() {
    const [cols, setCols] = useState<DataGridColumn<DataGridStoryDemoRow>[]>(() => [
      ...demoColumns,
    ]);
    const onColumnDragStart = useMemo(() => fn(), []);
    const onColumnOrderChange = useMemo(() => fn(), []);
    const onColumnDragCancel = useMemo(() => fn(), []);

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>
          Перетащите заголовок колонки на другой заголовок, чтобы поменять порядок. Отпустите на той
          же колонке или вне таблицы — сработает отмена (см. Actions).
        </DataGridStoryHint>
        <DataGrid<DataGridStoryDemoRow>
          tableId="story-data-grid-col-dnd"
          columns={cols}
          rows={TABLE_STORY_DEMO_ROWS}
          totalRows={TABLE_STORY_DEMO_ROWS.length}
          enableColumnDrag
          onColumnDragStart={onColumnDragStart}
          onColumnDragEnd={(fromIndex, toIndex) => {
            setCols((previous) => reorderByIndex(previous, fromIndex, toIndex));
          }}
          onColumnOrderChange={onColumnOrderChange}
          onColumnDragCancel={onColumnDragCancel}
          size={Size.MD}
        />
      </DataGridStoryBlock>
    );
  },
};

/**
 * Изменение ширины колонок: `enableColumnResize` + `onColumnResize`; числовые `width` в state колонок.
 */
export const ColumnResize: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Потяните за правый край заголовка. **`onColumnResize({ field, width })`** — фиксация после `pointerup`. Жизненный цикл: **`onColumnResizeStart`**, **`onColumnResizeChange`** (движение), **`onColumnResizeEnd`** (`committed` / отмена). События в **Actions** через `fn()`. У колонки действий включён `disableResize`.',
      },
    },
  },
  render: function ColumnResizeStory() {
    const [columnsState, setColumnsState] = useState<DataGridColumn<DataGridStoryDemoRow>[]>(() =>
      demoColumns.map((column) =>
        String(column.field) === 'actions' ? { ...column, disableResize: true } : { ...column },
      ),
    );
    const onColumnResizeStart = useMemo(() => fn(), []);
    const onColumnResizeChange = useMemo(() => fn(), []);
    const onColumnResizeEnd = useMemo(() => fn(), []);

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>
          Потяните за правый край заголовка колонки. Колонка действий без ручки ресайза
          (`disableResize`). Панель Actions — все колбэки ресайза.
        </DataGridStoryHint>
        <DataGrid<DataGridStoryDemoRow>
          tableId="story-data-grid-col-resize"
          columns={columnsState}
          rows={TABLE_STORY_DEMO_ROWS}
          totalRows={TABLE_STORY_DEMO_ROWS.length}
          enableColumnResize
          onColumnResizeStart={onColumnResizeStart}
          onColumnResizeChange={onColumnResizeChange}
          onColumnResize={({ field, width }) => {
            setColumnsState((previous) =>
              previous.map((column) =>
                String(column.field) === field ? { ...column, width } : column,
              ),
            );
          }}
          onColumnResizeEnd={onColumnResizeEnd}
          size={Size.MD}
        />
      </DataGridStoryBlock>
    );
  },
};

/**
 * Ограничение числа строк в заголовках: `headerMaxLines` у грида и опционально у колонки.
 */
export const HeaderMaxLines: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`headerMaxLines={2}`: сортируемые колонки получают `TableSortLabel` с `maxLines`; несортируемая длинная подпись — `TableCellHeadLineClamp`. У третьей колонки `headerMaxLines: 1` перекрывает значение грида.',
      },
    },
  },
  render: () => {
    const [sortModel, setSortModel] = useState<DataGridSortModel | null>({
      field: 'user',
      direction: 'asc',
    });
    const [columnsForClamp] = useState<DataGridColumn<DataGridStoryDemoRow>[]>(() => [
      {
        ...demoColumns[0],
        headerName:
          'Пользователь: очень длинный заголовок колонки, который визуально ограничен двумя строками с многоточием',
      },
      {
        ...demoColumns[1],
        sortable: false,
        headerName:
          'Статус без сортировки: тот же лимит двух строк через обёртку `TableCellHeadLineClamp` внутри грида',
      },
      {
        ...demoColumns[2],
        headerName:
          'Канал: этот заголовок принудительно в одну строку за счёт `headerMaxLines: 1` у колонки при общих двух у грида',
        headerMaxLines: 1,
      },
    ]);

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>
          Грид с `headerMaxLines={2}`; третья колонка переопределена на одну строку.
        </DataGridStoryHint>
        <DataGrid<DataGridStoryDemoRow>
          tableId="story-data-grid-header-clamp"
          columns={columnsForClamp}
          rows={TABLE_STORY_DEMO_ROWS}
          totalRows={TABLE_STORY_DEMO_ROWS.length}
          headerMaxLines={2}
          sortModel={sortModel}
          onSortChange={setSortModel}
          size={Size.MD}
        />
      </DataGridStoryBlock>
    );
  },
};

/**
 * Дополнительная строка над названиями колонок: слот `headerToolbar` для иконок (история, документация и др.).
 */
export const HeaderToolbar: Story = {
  name: 'Панель иконок над шапкой',
  parameters: {
    docs: {
      description: {
        story:
          '`headerToolbar`: строка над заголовками колонок (`thead`), фон панели совпадает с фоном шапки (`tableHeaderVariant` / `tableHeaderBackground`). По умолчанию серый тон шапки. Пример: настройки, экспорт, **история** (`IconExTimeCircle`), **документация** (`IconExBook`). Обработчики — в Actions.',
      },
    },
  },
  render: () => {
    const [sortModel, setSortModel] = useState<DataGridSortModel | null>({
      field: 'user',
      direction: 'asc',
    });

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>
          Первая строка шапки — слот для действий; ниже — обычные заголовки колонок с сортировкой и
          фильтром при необходимости.
        </DataGridStoryHint>
        <DataGrid<DataGridStoryDemoRow>
          tableId="story-data-grid-header-toolbar"
          columns={demoColumns}
          rows={TABLE_STORY_DEMO_ROWS}
          totalRows={TABLE_STORY_DEMO_ROWS.length}
          sortModel={sortModel}
          onSortChange={setSortModel}
          size={Size.MD}
          headerToolbarAriaLabel="Панель действий над таблицей"
          headerToolbar={<DataGridStoryHeaderToolbar />}
        />
      </DataGridStoryBlock>
    );
  },
};

/**
 * Встроенные кнопки панели: `refetch`, `onResetFilters` + `hasActiveFilters` (без ручного `headerToolbar`).
 */
export const HeaderToolbarBuiltinActions: Story = {
  name: 'Панель: обновление и сброс фильтров',
  parameters: {
    docs: {
      description: {
        story:
          'Пропсы **`refetch`** (кнопка обновления), **`onResetFilters`** и **`hasActiveFilters`** (кнопка сброса с подсветкой при активных фильтрах; перед сбросом — модалка подтверждения). Слот **`headerToolbar`** можно комбинировать — встроенные кнопки рендерятся первыми.',
      },
    },
  },
  render: function HeaderToolbarBuiltinActionsStory() {
    const [sortModel, setSortModel] = useState<DataGridSortModel | null>({
      field: 'user',
      direction: 'asc',
    });
    const [appliedUserSubstring, setAppliedUserSubstring] = useState('');
    const [isRefetching, setIsRefetching] = useState(false);

    const filteredRows = useMemo(
      () =>
        TABLE_STORY_DEMO_ROWS.filter((row) => {
          if (!appliedUserSubstring.trim()) {
            return true;
          }
          return row.user
            .toLocaleLowerCase('ru-RU')
            .includes(appliedUserSubstring.toLocaleLowerCase('ru-RU'));
        }),
      [appliedUserSubstring],
    );

    const columnsWithFilter = useMemo(
      () =>
        demoColumns.map((column) =>
          column.field === 'user'
            ? {
                ...column,
                filterable: true,
                filterApplied: Boolean(appliedUserSubstring.trim()),
              }
            : column,
        ),
      [appliedUserSubstring],
    );

    const handleRefetch = useCallback(() => {
      setIsRefetching(true);
      window.setTimeout(() => {
        setIsRefetching(false);
      }, 800);
    }, []);

    const handleResetFilters = useCallback(() => {
      setAppliedUserSubstring('');
    }, []);

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>
          «Обновить» — `refetch` / `isRefetching`. «Сброс фильтров» — `onResetFilters` (сначала
          модалка подтверждения); активна при `hasActiveFilters`. Фильтр по колонке «Пользователь» —
          через `ColumnFilterPanel` ниже (в приложении — Dropdown у иконки в шапке).
        </DataGridStoryHint>
        <DataGrid<DataGridStoryDemoRow>
          tableId="story-data-grid-header-toolbar-builtin"
          columns={columnsWithFilter}
          rows={filteredRows}
          totalRows={filteredRows.length}
          sortModel={sortModel}
          onSortChange={setSortModel}
          size={Size.MD}
          refetch={handleRefetch}
          isRefetching={isRefetching}
          hasActiveFilters={Boolean(appliedUserSubstring.trim())}
          onResetFilters={handleResetFilters}
          onColumnFilterClick={({ field }) => {
            if (field === 'user') {
              const nextValue = window.prompt(
                'Подстрока в имени пользователя',
                appliedUserSubstring,
              );
              if (nextValue != null) {
                setAppliedUserSubstring(nextValue);
              }
            }
          }}
          headerToolbar={
            <IconButton
              variant={ButtonVariant.GHOST}
              size={Size.SM}
              aria-label="Экспорт"
              showTooltip
              tooltipText="Экспорт"
              icon={<Icon name="IconExDocument2" size={IconSize.SM} color="currentColor" />}
              onClick={fn()}
            />
          }
        />
      </DataGridStoryBlock>
    );
  },
};

/** Пустой `rows` или отсутствие данных: шапка колонок на месте, в теле — иконка лупы и текст. */
export const EmptyState: Story = {
  name: 'Пустое состояние',
  parameters: {
    docs: {
      description: {
        story:
          'Если `rows` не передан или пустой массив, в `tbody` показывается встроенное пустое состояние (`IconExSearch`, тексты по умолчанию). Заголовки и `headerToolbar` остаются. При `isLoading` — оверлей загрузки поверх.',
      },
    },
  },
  render: () => {
    const [sortModel, setSortModel] = useState<DataGridSortModel | null>({
      field: 'user',
      direction: 'asc',
    });

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>
          Пример с фильтром без совпадений: колонки и сортировка работают, строк данных нет.
        </DataGridStoryHint>
        <DataGrid<DataGridStoryDemoRow>
          tableId="story-data-grid-empty-state"
          columns={demoColumns}
          rows={[]}
          totalRows={0}
          sortModel={sortModel}
          onSortChange={setSortModel}
          size={Size.MD}
          hasActiveFilters
          onResetFilters={fn()}
          refetch={fn()}
        />
      </DataGridStoryBlock>
    );
  },
};

/**
 * Та же панель иконок, но фон шапки «как у карточки» (белый): `tableHeaderVariant="card"`.
 */
export const HeaderToolbarCardSurface: Story = {
  name: 'Панель иконок: шапка как у карточки (белая)',
  parameters: {
    docs: {
      description: {
        story:
          '`tableHeaderVariant="card"` — `theme.tables.shell.background` для шапки и панели `headerToolbar` (в светлой теме обычно совпадает с телом таблицы).',
      },
    },
  },
  render: () => {
    const [sortModel, setSortModel] = useState<DataGridSortModel | null>({
      field: 'user',
      direction: 'asc',
    });

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>
          Сравните с **Панель иконок над шапкой** (`tableHeaderVariant` по умолчанию — серый тон
          шапки).
        </DataGridStoryHint>
        <DataGrid<DataGridStoryDemoRow>
          tableId="story-data-grid-header-toolbar-card"
          columns={demoColumns}
          rows={TABLE_STORY_DEMO_ROWS}
          totalRows={TABLE_STORY_DEMO_ROWS.length}
          sortModel={sortModel}
          onSortChange={setSortModel}
          size={Size.MD}
          tableHeaderVariant="card"
          headerToolbarAriaLabel="Панель действий над таблицей"
          headerToolbar={
            <>
              <IconButton
                variant={ButtonVariant.GHOST}
                size={Size.SM}
                aria-label="Настройки таблицы"
                showTooltip
                tooltipText="Настройки таблицы"
                icon={<Icon name="IconExSettings" size={IconSize.SM} color="currentColor" />}
                onClick={fn()}
              />
              <IconButton
                variant={ButtonVariant.GHOST}
                size={Size.SM}
                aria-label="Экспорт в файл"
                showTooltip
                tooltipText="Экспорт в файл"
                icon={<Icon name="IconExDocument2" size={IconSize.SM} color="currentColor" />}
                onClick={fn()}
              />
            </>
          }
        />
      </DataGridStoryBlock>
    );
  },
};

/**
 * Липкая шапка + card + sm: разделитель шапка → первая строка и линии между строками без внутреннего скролла.
 */
export const StickyCardHeaderSm: Story = {
  name: 'Sticky + card + sm',
  parameters: {
    docs: {
      description: {
        story:
          '`stickyHeader` (дефолт), `tableHeaderVariant="card"`, `size="sm"`, несколько строк без `scrollAreaMaxHeight`. Между шапкой и первой записью — та же явная линия, что между строками тела (`border-bottom` на ячейках, не на `tr`).',
      },
    },
  },
  render: () => (
    <DataGridStoryBlock>
      <DataGridStoryHint>
        Без внутреннего скролла: шапка не должна «съедать» первую строку, линия под заголовками
        колонок читается на белом фоне `card`.
      </DataGridStoryHint>
      <DataGrid<DataGridStoryDemoRow>
        tableId="story-data-grid-sticky-card-sm"
        columns={demoColumns}
        rows={TABLE_STORY_DEMO_ROWS.slice(0, 6)}
        totalRows={6}
        stickyHeader
        tableHeaderVariant="card"
        size={Size.SM}
        striped={false}
      />
    </DataGridStoryBlock>
  ),
};

/**
 * Тот же сценарий Klassar: card + sm + встроенный toolbar (refetch / сброс фильтров).
 */
export const StickyCardHeaderSmToolbar: Story = {
  name: 'Sticky + card + sm + toolbar',
  parameters: {
    docs: {
      description: {
        story:
          'Как списки в Klassar: `stickyHeader` + `tableHeaderVariant="card"` + `size="sm"` + `refetch` / `onResetFilters`. Вторая sticky-строка `thead` смещается на **измеренную** высоту toolbar, не на жёсткие 48px.',
      },
    },
  },
  render: () => (
    <DataGridStoryBlock>
      <DataGridStoryHint>
        Панель `headerToolbar` и заголовки колонок липнут отдельно; первая запись остаётся под
        шапкой с видимым разделителем.
      </DataGridStoryHint>
      <DataGrid<DataGridStoryDemoRow>
        tableId="story-data-grid-sticky-card-sm-toolbar"
        columns={demoColumns}
        rows={TABLE_STORY_DEMO_ROWS.slice(0, 8)}
        totalRows={8}
        stickyHeader
        tableHeaderVariant="card"
        size={Size.SM}
        striped={false}
        hasActiveFilters
        onResetFilters={fn()}
        refetch={fn()}
      />
    </DataGridStoryBlock>
  ),
};

/**
 * Фильтр в шапке колонки: тот же сценарий, что **Table › Column filters › DataGridWithTextFilterInHeader** (точка входа из корня DataGrid).
 */
export const ColumnFilterInHeader: Story = {
  name: 'Фильтр в шапке колонки',
  render: tableColumnFilterDataGridStorySource.render!,
  parameters: {
    docs: {
      description: {
        story:
          'Идентично **Table › Column filters › DataGridWithTextFilterInHeader**: `headerName` как ReactNode с `Dropdown` + `ColumnFilterPanel` + `Input`; в `rows` передаётся отфильтрованный срез. Для встроенной иконки без кастомного `headerName` см. сторис **Встроенная иконка фильтра** (`filterable` + `onColumnFilterClick`).',
      },
    },
  },
};

/**
 * Встроенная иконка фильтра: `filterable` у колонки и `onColumnFilterClick` у грида (без дублирования иконки в `headerName`).
 */
export const BuiltinColumnFilterIcon: Story = {
  name: 'Встроенная иконка фильтра',
  parameters: {
    docs: {
      description: {
        story:
          'Колонка **Пользователь** с `filterable: true`. После «Применить» у колонки выставляется `filterApplied: true` — залитая воронка `theme.colors.info`. Клик по иконке вызывает `onColumnFilterClick({ field, nativeEvent })`; здесь под таблицей показывается `ColumnFilterPanel` (в приложении чаще — `Dropdown` с порталом у курсора).',
      },
    },
  },
  render: function BuiltinColumnFilterIconStory() {
    const filterFieldReactId = useId();
    const filterInputDomId = `story-builtin-filter-${filterFieldReactId.replace(/:/g, '')}`;
    const [appliedUserSubstring, setAppliedUserSubstring] = useState('');
    const [draftUserSubstring, setDraftUserSubstring] = useState('');
    const [filterPanelOpen, setFilterPanelOpen] = useState(false);

    const filteredRows = useMemo(
      () =>
        TABLE_STORY_DEMO_ROWS.slice(0, 8).filter((row) => {
          if (!appliedUserSubstring) {
            return true;
          }
          return row.user
            .toLocaleLowerCase('ru-RU')
            .includes(appliedUserSubstring.toLocaleLowerCase('ru-RU'));
        }),
      [appliedUserSubstring],
    );

    const columnsWithFilter = useMemo(
      () =>
        demoColumns.slice(0, 3).map((column, columnIndex) =>
          columnIndex === 0
            ? {
                ...column,
                filterable: true,
                filterApplied: Boolean(appliedUserSubstring?.trim()),
              }
            : column,
        ),
      [appliedUserSubstring],
    );

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>
          Нажмите иконку воронки в заголовке «Пользователь». Панель под таблицей — упрощённый
          пример; вариант с `Dropdown` см. **Фильтр в шапке колонки**.
        </DataGridStoryHint>
        <DataGrid<DataGridStoryDemoRow>
          tableId="story-data-grid-builtin-filter-icon"
          columns={columnsWithFilter}
          rows={filteredRows}
          totalRows={filteredRows.length}
          onColumnFilterClick={({ field }) => {
            if (field === 'user') {
              setFilterPanelOpen(true);
              setDraftUserSubstring(appliedUserSubstring);
            }
          }}
          size={Size.MD}
        />
        {filterPanelOpen ? (
          <ColumnFilterPanel
            size={Size.MD}
            onApply={() => {
              setAppliedUserSubstring(draftUserSubstring.trim());
              setFilterPanelOpen(false);
            }}
            onClear={() => {
              setAppliedUserSubstring('');
              setDraftUserSubstring('');
              setFilterPanelOpen(false);
            }}
          >
            <DataGridStoryFilterFieldLabel htmlFor={filterInputDomId}>
              Подстрока в «Пользователь»:
            </DataGridStoryFilterFieldLabel>
            <Input
              id={filterInputDomId}
              value={draftUserSubstring}
              onChange={(event) => {
                setDraftUserSubstring(event.target.value);
              }}
              placeholder="Например, ann"
            />
          </ColumnFilterPanel>
        ) : null}
      </DataGridStoryBlock>
    );
  },
};

/**
 * Три колонки с разным `filterIconPosition`: у левого края, компактно у заголовка, у правого края (по умолчанию).
 */
export const FilterIconPositions: Story = {
  name: 'Иконка фильтра: позиция в заголовке',
  parameters: {
    docs: {
      description: {
        story:
          'У колонок **Пользователь** / **Статус** / **Дата** заданы `filterIconPosition`: `leading`, `inlineTitle`, `trailing`. Ширина колонок увеличена, чтобы визуально сравнить режимы. Клик по иконке — в Actions (без панели фильтра).',
      },
    },
  },
  render: function FilterIconPositionsStory() {
    const columns: DataGridColumn<DataGridStoryDemoRow>[] = useMemo(() => {
      const userColumn = demoColumns.find((column) => column.field === 'user');
      const stateColumn = demoColumns.find((column) => column.field === 'tag.color');
      const dateColumn = demoColumns.find((column) => column.field === 'dateLabel');
      if (!userColumn || !stateColumn || !dateColumn) {
        return demoColumns.slice(0, 3).map((column, columnIndex) => ({
          ...column,
          filterable: true,
          filterIconPosition: (['leading', 'inlineTitle', 'trailing'] as const)[columnIndex],
          minWidth: 200,
          sortable: false,
        }));
      }
      return [
        {
          ...userColumn,
          headerName: 'Пользователь (leading)',
          filterable: true,
          filterIconPosition: 'leading' satisfies DataGridColumnFilterIconPosition,
          minWidth: 200,
          sortable: false,
        },
        {
          ...stateColumn,
          headerName: 'Статус (inlineTitle)',
          filterable: true,
          filterIconPosition: 'inlineTitle' satisfies DataGridColumnFilterIconPosition,
          minWidth: 200,
          sortable: false,
        },
        {
          ...dateColumn,
          headerName: 'Дата (trailing)',
          filterable: true,
          filterIconPosition: 'trailing' satisfies DataGridColumnFilterIconPosition,
          minWidth: 200,
          sortable: false,
        },
      ];
    }, []);

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>
          Свойство <code>columns[].filterIconPosition</code>: иконка слева от текста, сразу после
          текста без растягивания заголовка, или справа в ячейке (как раньше по умолчанию).
        </DataGridStoryHint>
        <DataGrid<DataGridStoryDemoRow>
          tableId="story-data-grid-filter-icon-position"
          columns={columns}
          rows={TABLE_STORY_DEMO_ROWS.slice(0, 6)}
          totalRows={6}
          onColumnFilterClick={fn()}
          size={Size.MD}
        />
      </DataGridStoryBlock>
    );
  },
};

/**
 * Кастомная иконка и цвета фильтра: `filterIconProps` и при активном фильтре `filterIconPropsApplied`.
 */
export const FilterIconCustomization: Story = {
  name: 'Иконка фильтра: кастомизация',
  parameters: {
    docs: {
      description: {
        story:
          'Колонка **Пользователь** с `filterIconProps` (`IconExFilter2`, `currentColor`) и `filterIconPropsApplied` (цвет `info` после «Применить»). Альтернатива: полностью свой узел в `filterIcon`.',
      },
    },
  },
  render: function FilterIconCustomizationStory() {
    const filterFieldReactId = useId();
    const filterInputDomId = `story-filter-icon-custom-${filterFieldReactId.replace(/:/g, '')}`;
    const [appliedUserSubstring, setAppliedUserSubstring] = useState('');
    const [draftUserSubstring, setDraftUserSubstring] = useState('');
    const [filterPanelOpen, setFilterPanelOpen] = useState(false);

    const filteredRows = useMemo(
      () =>
        TABLE_STORY_DEMO_ROWS.slice(0, 8).filter((row) => {
          if (!appliedUserSubstring) {
            return true;
          }
          return row.user
            .toLocaleLowerCase('ru-RU')
            .includes(appliedUserSubstring.toLocaleLowerCase('ru-RU'));
        }),
      [appliedUserSubstring],
    );

    const columnsWithFilter = useMemo(
      () =>
        demoColumns.slice(0, 3).map((column, columnIndex) =>
          columnIndex === 0
            ? {
                ...column,
                filterable: true,
                filterApplied: Boolean(appliedUserSubstring?.trim()),
                filterIconProps: { name: 'IconExFilter2' as const },
                filterIconPropsApplied: { color: lightTheme.colors.info },
              }
            : column,
        ),
      [appliedUserSubstring],
    );

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>
          Иконка по умолчанию другая; после применения фильтра — синий цвет `info`. Можно задать{' '}
          <code>filterIcon</code> с любым <code>ReactNode</code> (например <code>Icon</code>{' '}
          вручную).
        </DataGridStoryHint>
        <DataGrid<DataGridStoryDemoRow>
          tableId="story-data-grid-filter-icon-custom"
          columns={columnsWithFilter}
          rows={filteredRows}
          totalRows={filteredRows.length}
          onColumnFilterClick={({ field }) => {
            if (field === 'user') {
              setFilterPanelOpen(true);
              setDraftUserSubstring(appliedUserSubstring);
            }
          }}
          size={Size.MD}
        />
        {filterPanelOpen ? (
          <ColumnFilterPanel
            size={Size.MD}
            onApply={() => {
              setAppliedUserSubstring(draftUserSubstring.trim());
              setFilterPanelOpen(false);
            }}
            onClear={() => {
              setAppliedUserSubstring('');
              setDraftUserSubstring('');
              setFilterPanelOpen(false);
            }}
          >
            <DataGridStoryFilterFieldLabel htmlFor={filterInputDomId}>
              Подстрока в «Пользователь»:
            </DataGridStoryFilterFieldLabel>
            <Input
              id={filterInputDomId}
              value={draftUserSubstring}
              onChange={(event) => {
                setDraftUserSubstring(event.target.value);
              }}
              placeholder="Например, ann"
            />
          </ColumnFilterPanel>
        ) : null}
      </DataGridStoryBlock>
    );
  },
};

/**
 * Полностью свой узел в `filterIcon` (приоритет над `filterIconProps`).
 */
export const FilterIconCustomNode: Story = {
  name: 'Иконка фильтра: свой ReactNode',
  parameters: {
    docs: {
      description: {
        story:
          'Колонка **Пользователь** с `filterIcon`: произвольный `ReactNode` внутри кнопки (здесь `Icon` с `IconExSettings`).',
      },
    },
  },
  render: function FilterIconCustomNodeStory() {
    const filterFieldReactId = useId();
    const filterInputDomId = `story-filter-icon-node-${filterFieldReactId.replace(/:/g, '')}`;
    const [appliedUserSubstring, setAppliedUserSubstring] = useState('');
    const [draftUserSubstring, setDraftUserSubstring] = useState('');
    const [filterPanelOpen, setFilterPanelOpen] = useState(false);

    const filteredRows = useMemo(
      () =>
        TABLE_STORY_DEMO_ROWS.slice(0, 8).filter((row) => {
          if (!appliedUserSubstring) {
            return true;
          }
          return row.user
            .toLocaleLowerCase('ru-RU')
            .includes(appliedUserSubstring.toLocaleLowerCase('ru-RU'));
        }),
      [appliedUserSubstring],
    );

    const columnsWithFilter = useMemo(
      () =>
        demoColumns.slice(0, 3).map((column, columnIndex) =>
          columnIndex === 0
            ? {
                ...column,
                filterable: true,
                filterApplied: Boolean(appliedUserSubstring?.trim()),
                filterIconProps: { name: 'IconExFilter2' as const },
                filterIcon: <Icon name="IconExSettings" size={IconSize.XS} color="currentColor" />,
              }
            : column,
        ),
      [appliedUserSubstring],
    );

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>
          <code>filterIconProps</code> здесь игнорируется: задан <code>filterIcon</code>.
        </DataGridStoryHint>
        <DataGrid<DataGridStoryDemoRow>
          tableId="story-data-grid-filter-icon-node"
          columns={columnsWithFilter}
          rows={filteredRows}
          totalRows={filteredRows.length}
          onColumnFilterClick={({ field }) => {
            if (field === 'user') {
              setFilterPanelOpen(true);
              setDraftUserSubstring(appliedUserSubstring);
            }
          }}
          size={Size.MD}
        />
        {filterPanelOpen ? (
          <ColumnFilterPanel
            size={Size.MD}
            onApply={() => {
              setAppliedUserSubstring(draftUserSubstring.trim());
              setFilterPanelOpen(false);
            }}
            onClear={() => {
              setAppliedUserSubstring('');
              setDraftUserSubstring('');
              setFilterPanelOpen(false);
            }}
          >
            <DataGridStoryFilterFieldLabel htmlFor={filterInputDomId}>
              Подстрока в «Пользователь»:
            </DataGridStoryFilterFieldLabel>
            <Input
              id={filterInputDomId}
              value={draftUserSubstring}
              onChange={(event) => {
                setDraftUserSubstring(event.target.value);
              }}
              placeholder="Например, ann"
            />
          </ColumnFilterPanel>
        ) : null}
      </DataGridStoryBlock>
    );
  },
};

/**
 * Перетаскивание строк за ручку: `enableRowDrag` + `onRowDragEnd` (порядок строк хранится в стейте сторис).
 */
export const RowReorder: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`enableRowDrag` добавляет колонку-ручку. Успешный drop: **`onRowDragEnd(orderedIds)`** — полный порядок id на странице. Дополнительно **`onRowDragStart`**, **`onRowDragCancel`** (та же строка или отпускание вне цели). События в **Actions** через `fn()`.',
      },
    },
  },
  render: function RowReorderStory() {
    const [rowsState, setRowsState] = useState<DataGridStoryDemoRow[]>(() => [
      ...TABLE_STORY_DEMO_ROWS,
    ]);
    const onRowDragStart = useMemo(() => fn(), []);
    const onRowDragCancel = useMemo(() => fn(), []);

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>
          Тяните иконку слева от строки и отпустите на другой ряд, чтобы изменить порядок. Actions —
          старт и отмена DnD.
        </DataGridStoryHint>
        <DataGrid<DataGridStoryDemoRow>
          tableId="story-data-grid-row-dnd"
          columns={demoColumns.slice(0, 3)}
          rows={rowsState}
          totalRows={rowsState.length}
          enableRowDrag
          onRowDragStart={onRowDragStart}
          onRowDragEnd={(orderedIds) => {
            const byId = new Map(rowsState.map((row) => [row.id, row]));
            const next = orderedIds
              .map((id) => byId.get(id))
              .filter((row): row is DataGridStoryDemoRow => row != null);
            if (next.length === rowsState.length) {
              setRowsState(next);
            }
          }}
          onRowDragCancel={onRowDragCancel}
          size={Size.MD}
        />
      </DataGridStoryBlock>
    );
  },
};

/** Серверная пагинация: в `rows` только текущая страница, `totalRows` — полный объём (имитация ответа API). */
export const ServerPaginationMode: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`paginationMode="server"`: родитель отдаёт уже нарезанный массив `rows` для активной страницы; `totalRows` задаёт длину общего списка на сервере. Смена страницы в стейте подставляет другой срез из того же демо-массива.',
      },
    },
  },
  render: () => {
    const [paginationModel, setPaginationModel] = useState<DataGridPaginationModel>({
      page: 0,
      pageSize: 3,
    });

    const visibleRows = useMemo(() => {
      const startIndex = paginationModel.page * paginationModel.pageSize;
      return TABLE_STORY_DEMO_ROWS.slice(startIndex, startIndex + paginationModel.pageSize);
    }, [paginationModel.page, paginationModel.pageSize]);

    return (
      <DataGrid<DataGridStoryDemoRow>
        tableId="story-data-grid-server-page"
        columns={demoColumns}
        rows={visibleRows}
        totalRows={TABLE_STORY_DEMO_ROWS.length}
        paginationModel={paginationModel}
        onPaginationChange={setPaginationModel}
        paginationMode="server"
        rowsPerPageOptions={[2, 3, 5]}
        stickyHeader
        size={Size.MD}
      />
    );
  },
};

/** Клики по строке: `onRowClick` и `onRowDoubleClick` (+ подсказка с последним событием). */
export const RowClickHandlers: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Обработчики получают объект строки и нативное событие мыши. Используйте для навигации, контекстного меню или модалки по двойному клику.',
      },
    },
  },
  render: () => {
    const [lastEventLabel, setLastEventLabel] = useState<string>('—');

    return (
      <DataGridStoryBlock>
        <DataGridStoryHint>Последнее событие: {lastEventLabel}</DataGridStoryHint>
        <DataGrid<DataGridStoryDemoRow>
          tableId="story-data-grid-row-click"
          columns={demoColumns.slice(0, 4)}
          rows={TABLE_STORY_DEMO_ROWS}
          totalRows={TABLE_STORY_DEMO_ROWS.length}
          onRowClick={(rowData, mouseEvent) => {
            setLastEventLabel(`click: ${rowData.user} (${mouseEvent.detail})`);
          }}
          onRowDoubleClick={(rowData) => {
            setLastEventLabel(`dblclick: ${rowData.user}`);
          }}
          size={Size.MD}
        />
      </DataGridStoryBlock>
    );
  },
};

/** Фон строки по данным: `rowBackgroundColorByStatus` (например подсветка по тегу). */
export const RowBackgroundByStatus: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Функция возвращает CSS-цвет фона строки или `undefined`, чтобы оставить фон по умолчанию (зебра/карточка). Не дублирует `disabledIds` — только визуальный акцент.',
      },
    },
  },
  render: () => (
    <DataGrid<DataGridStoryDemoRow>
      tableId="story-data-grid-row-bg"
      columns={demoColumns.slice(0, 4)}
      rows={TABLE_STORY_DEMO_ROWS.slice(0, 8)}
      totalRows={8}
      rowBackgroundColorByStatus={(demoRow) =>
        demoRow.tag?.color === 'danger'
          ? `color-mix(in srgb, ${lightTheme.colors.danger} 14%, ${lightTheme.colors.backgroundSecondary})`
          : undefined
      }
      size={Size.MD}
    />
  ),
};

/** Фон строки: ключ `rowColor` в данных + карта `rowColorMap` в пропсах таблицы. */
export const RowBackgroundByRowColor: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'В каждой строке передайте ключ в `rowColor` (например `"danger"`). CSS-цвет задаётся в `rowColorMap`: строкой или `(colors) => …` с палитрой UI-kit. Колонку `rowColor` можно скрыть через `hide: true`.',
      },
    },
  },
  render: () => {
    type StoryRowColorKey = 'danger' | 'success';
    type StoryRow = DataGridRowWithColors<DataGridStoryDemoRow, StoryRowColorKey>;

    const rowColorMap: TableRowColorMap<StoryRowColorKey> = {
      danger: (colors) => `color-mix(in srgb, ${colors.danger} 14%, ${colors.backgroundSecondary})`,
      success: (colors) =>
        `color-mix(in srgb, ${colors.success} 14%, ${colors.backgroundSecondary})`,
    };

    const rowsWithColorKeys: StoryRow[] = TABLE_STORY_DEMO_ROWS.slice(0, 8).map(
      (demoRow, rowIndex) => ({
        ...demoRow,
        rowColor:
          rowIndex % 3 === 0
            ? ('danger' as const)
            : rowIndex % 3 === 1
              ? ('success' as const)
              : undefined,
      }),
    );

    return (
      <DataGrid<StoryRow, StoryRowColorKey>
        tableId="story-data-grid-row-color"
        columns={[
          ...demoColumns.slice(0, 4),
          { field: 'rowColor', headerName: 'rowColor', hide: true },
        ]}
        rows={rowsWithColorKeys}
        totalRows={rowsWithColorKeys.length}
        rowColorMap={rowColorMap}
        size={Size.MD}
      />
    );
  },
};

/** Фон колонки: ключ `columnColor` в описании колонки + `columnColorMap` в пропсах. */
export const ColumnBackgroundByColumnColor: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'В `columns[].columnColor` передайте ключ (например `"info"`). CSS-цвет задаётся в `columnColorMap`: строкой или `(colors) => …`. Подсветка применяется к шапке и всем ячейкам колонки.',
      },
    },
  },
  render: () => {
    type StoryColumnColorKey = 'info' | 'warning';

    const columnColorMap: TableColumnColorMap<StoryColumnColorKey> = {
      info: (colors) => `color-mix(in srgb, ${colors.info} 12%, ${colors.backgroundSecondary})`,
      warning: (colors) =>
        `color-mix(in srgb, ${colors.warning} 12%, ${colors.backgroundSecondary})`,
    };

    const columnsWithColor: DataGridColumn<DataGridStoryDemoRow, StoryColumnColorKey>[] = [
      { field: 'user', headerName: 'Пользователь' },
      { field: 'dateLabel', headerName: 'Дата', columnColor: 'info' },
      { field: 'login', headerName: 'Логин', columnColor: 'warning' },
    ];

    return (
      <DataGrid<DataGridStoryDemoRow, string, StoryColumnColorKey>
        tableId="story-data-grid-column-color"
        columns={columnsWithColor}
        rows={TABLE_STORY_DEMO_ROWS.slice(0, 8)}
        totalRows={8}
        columnColorMap={columnColorMap}
        size={Size.MD}
      />
    );
  },
};

/** Обёртка над строкой `tr`: `renderRowWrapper` (например `data-*` или провайдер контекста). */
export const RenderRowWrapper: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`children` — уже собранный элемент строки; клонируйте его и добавьте атрибуты на `tr` или оберните в провайдер. Корень по-прежнему один `tr`.',
      },
    },
  },
  render: () => (
    <DataGrid<DataGridStoryDemoRow>
      tableId="story-data-grid-row-wrapper"
      columns={demoColumns.slice(0, 3)}
      rows={TABLE_STORY_DEMO_ROWS.slice(0, 5)}
      totalRows={5}
      renderRowWrapper={({ row, children }) =>
        React.cloneElement(children, {
          'data-demo-user': row.user,
        } as React.HTMLAttributes<HTMLTableRowElement>)
      }
      size={Size.MD}
    />
  ),
};

/**
 * Стабильный id строки через `getRowId`: `selectedIds` и колбэки должны использовать те же значения.
 */
export const CustomRowIdentifier: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Если доменный ключ не совпадает с полем `id`, верните его из `getRowId`. Здесь префикс `row_` для наглядности; в `selectedIds` используются те же строки.',
      },
    },
  },
  render: () => {
    const [selectedPrefixedIds, setSelectedPrefixedIds] = useState<string[]>(['row_2']);

    return (
      <DataGrid<DataGridStoryDemoRow>
        tableId="story-data-grid-custom-id"
        columns={demoColumns.slice(0, 3)}
        rows={TABLE_STORY_DEMO_ROWS.slice(0, 6)}
        totalRows={6}
        displayRowSelectionColumn
        multiselect
        getRowId={(demoRow) => `row_${demoRow.id}`}
        selectedIds={selectedPrefixedIds}
        onRowSelectionChange={(nextIds) => {
          setSelectedPrefixedIds(nextIds);
        }}
        size={Size.SM}
      />
    );
  },
};

/** Глобальный рендер ячейки, если у колонки нет своего `render`. */
export const GlobalRenderCell: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`renderCell` вызывается для ячеек без колоночного `render`. Удобно для форматирования по типу поля или заполнения вычисляемых колонок.',
      },
    },
  },
  render: () => {
    const columnsWithPlainField: DataGridColumn<DataGridStoryDemoRow>[] = [
      { field: 'user', headerName: 'Пользователь', sortable: true },
      {
        field: 'comment',
        headerName: 'Комментарий',
        sortable: false,
      },
    ];

    return (
      <DataGrid<DataGridStoryDemoRow>
        tableId="story-data-grid-global-render-cell"
        columns={columnsWithPlainField}
        rows={TABLE_STORY_DEMO_ROWS.slice(0, 5)}
        totalRows={5}
        renderCell={(renderParams) => {
          if (renderParams.field === 'comment') {
            return <em>Нет данных (из renderCell)</em>;
          }
          if (renderParams.value == null || renderParams.value === '') {
            return '—';
          }
          return String(renderParams.value);
        }}
        size={Size.MD}
      />
    );
  },
};

/** Выгрузка в Excel (.xls) через `excelExport` — кнопка в `headerToolbar` и модалка диапазона страниц. */
export const ExcelExport: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Передайте `excelExport.dataFetcher(skip, take)` для постраничной загрузки и скачивания SpreadsheetML без внешних библиотек. Колонки и ширины берутся из `columns[].width` (или `excelExport.columns` с `widthPx` / `ignoreFields`).',
      },
    },
  },
  render: () => {
    const allRows = TABLE_STORY_DEMO_ROWS;
    const [paginationModel, setPaginationModel] = useState<DataGridPaginationModel>({
      page: 0,
      pageSize: 5,
    });

    const exportDemoColumns: DataGridColumn<DataGridStoryDemoRow>[] = demoColumns
      .slice(0, 4)
      .map((column, index) => ({
        ...column,
        width: [120, 220, 96, 180][index] ?? column.width,
      }));

    return (
      <DataGrid<DataGridStoryDemoRow>
        tableId="story-data-grid-excel-export"
        columns={exportDemoColumns}
        rows={allRows.slice(
          paginationModel.page * paginationModel.pageSize,
          paginationModel.page * paginationModel.pageSize + paginationModel.pageSize,
        )}
        totalRows={allRows.length}
        paginationModel={paginationModel}
        onPaginationChange={setPaginationModel}
        paginationMode="server"
        excelExport={{
          dataFetcher: async (skip, take) => {
            await new Promise((resolve) => {
              setTimeout(resolve, 200);
            });
            return allRows.slice(skip, skip + take);
          },
          fileName: 'demo-выгрузка.xls',
          sheetName: 'Демо',
        }}
        size={Size.MD}
      />
    );
  },
};

/** Скрытый футер пагинации и плоская карточка без тени. */
export const HideFooterFlatCard: Story = {
  parameters: {
    docs: {
      description: {
        story:
          '`hideFooter` полностью скрывает подвал с пагинацией. `elevated={false}` убирает тень у `TableContainer` (бордер и фон карточки сохраняются). `tableAriaLabel` задаёт доступное имя таблицы.',
      },
    },
  },
  render: () => (
    <DataGrid<DataGridStoryDemoRow>
      tableId="story-data-grid-hide-footer"
      columns={demoColumns.slice(0, 3)}
      rows={TABLE_STORY_DEMO_ROWS.slice(0, 6)}
      totalRows={6}
      hideFooter
      elevated={false}
      tableAriaLabel="Таблица без подвала пагинации"
      size={Size.MD}
    />
  ),
};
