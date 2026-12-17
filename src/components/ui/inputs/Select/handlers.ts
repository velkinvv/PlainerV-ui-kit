import type { ReactNode } from 'react';
import type {
  DropdownMenuGroup,
  DropdownMenuItemProps,
  SearchFormat,
  SelectOption,
  SelectProps,
} from '../../../../types/ui';
import {
  defaultDropdownSearchMatches,
  getDropdownItemSearchHaystackParts,
} from '../../../../handlers/dropdownSearchMatchHandlers';
import { applyTreeMultiSelectionToValues } from '../../../../handlers/dropdownTreeSelectionHandlers';
import { getChevronIconSizeForField } from '../../../../handlers/iconHandlers';
import { Size, IconSize } from '../../../../types/sizes';

/**
 * Итоговый статус обводки селекта по приоритету: явный `status`, затем `error` / `success`.
 * @param status - Явный статус из пропсов.
 * @param error - Текст ошибки (включает визуальный error).
 * @param success - Флаг успеха.
 * @returns Статус для `InputWrapper` или `undefined`.
 */
export const getSelectStatus = (
  status: SelectProps['status'],
  error?: SelectProps['error'],
  success?: SelectProps['success'],
): SelectProps['status'] => status || (error ? 'error' : success ? 'success' : undefined);

/**
 * Значение `defaultValue` для неконтролируемого нативного `select`.
 * @param placeholder - Текст пустой опции (только single).
 * @param defaultValue - Явный `defaultValue` из пропсов.
 * @param multiple - Режим множественного выбора.
 * @returns Значение для `defaultValue` атрибута или `undefined`.
 */
export const getSelectUncontrolledDefaultValue = (
  placeholder: string | undefined,
  defaultValue: SelectProps['defaultValue'],
  multiple?: boolean,
): string | string[] | undefined => {
  if (defaultValue !== undefined) {
    if (multiple) {
      return Array.isArray(defaultValue) ? defaultValue : [String(defaultValue)];
    }
    return Array.isArray(defaultValue) ? (defaultValue[0] ?? '') : String(defaultValue);
  }
  if (multiple) {
    return [];
  }
  if (placeholder) {
    return '';
  }
  return undefined;
};

/**
 * Считывает выбранные значения с нативного `HTMLSelectElement` после `change`.
 * @param element - элемент из `event.currentTarget`.
 * @param multiple - признак `multiple` у селекта.
 * @returns одна строка `value` или массив `value` выбранных опций.
 */
export const getSelectNativeValueFromElement = (
  element: HTMLSelectElement,
  multiple: boolean,
): string | string[] => {
  if (multiple) {
    return Array.from(element.selectedOptions).map((option) => option.value);
  }
  return element.value;
};

/**
 * Преобразует опции селекта в элементы меню `Dropdown`.
 * @param options - Список опций компонента `Select`.
 * @returns Плоский список `DropdownMenuItemProps`.
 */
export const mapSelectOptionsToDropdownItems = (options: SelectOption[]): DropdownMenuItemProps[] =>
  options.map((opt) => ({
    label: opt.label,
    value: opt.value,
    disabled: opt.disabled,
    tooltip: opt.tooltip,
    tooltipType: opt.tooltipType,
    tooltipPosition: opt.tooltipPosition,
    ...(opt.id !== undefined && opt.id !== '' ? { id: opt.id } : {}),
    ...(opt.options?.length ? { nestedItems: mapSelectOptionsToDropdownItems(opt.options) } : {}),
  }));

/**
 * Есть ли у опций вложенные `options` (дерево).
 * @param options - Корневые опции селекта.
 */
export const hasNestedSelectOptions = (options: SelectOption[]): boolean =>
  options.some((option) => Boolean(option.options?.length));

/**
 * Плоский список опций для нативного `<option>` (родитель с детьми и листья).
 * @param options - Иерархия опций.
 */
export const flattenNativeSelectOptions = (options: SelectOption[]): SelectOption[] => {
  const result: SelectOption[] = [];
  const walk = (nodes: SelectOption[]) => {
    nodes.forEach((node) => {
      if (node.options?.length) {
        result.push(node);
        walk(node.options);
        return;
      }
      result.push(node);
    });
  };
  walk(options);
  return result;
};

/** Не меньше стольки символов в одну строку по ширине панели (цифры «100», «25» без переноса). */
const SELECT_PANEL_MENU_MIN_CHARACTER_SLOTS = 3;

/**
 * Нижняя граница ширины выпадающей панели по самой длинной подписи опции.
 * Нужна, когда триггер уже контента (пагинация и т.п.): иначе `menuWidth` совпадает с триггером и текст ломается посимвольно из‑за узкой колонки.
 * @param options - Иерархия опций селекта.
 * @returns Оценка в пикселях (целое число).
 */
export function getSelectPanelMinMenuWidthPx(options: SelectOption[]): number {
  const flat = flattenNativeSelectOptions(options);
  if (flat.length === 0) {
    return 0;
  }
  let maxCharacters = 1;
  for (const option of flat) {
    const labelContent = option.label;
    const plainText =
      typeof labelContent === 'string' || typeof labelContent === 'number'
        ? String(labelContent)
        : String(option.value ?? '');
    maxCharacters = Math.max(maxCharacters, plainText.length);
  }
  const characterSlotsForWidth = Math.max(maxCharacters, SELECT_PANEL_MENU_MIN_CHARACTER_SLOTS);
  /*
   * Горизонтальные отступы панели dropdown (16px × 2 из темы) и пункта списка
   * (ещё 16px × 2) съедают 64px, плюс небольшой запас на округление — иначе
   * короткие подписи вроде «Sm» переносятся на две строки.
   */
  const approximateCharacterWidthPx = 12;
  const horizontalPaddingAndChromePx = 72;
  return Math.ceil(
    characterSlotsForWidth * approximateCharacterWidthPx + horizontalPaddingAndChromePx,
  );
}

/**
 * Плоский список всех опций (родители и дети) для подписей чипов.
 * @param options - Иерархия опций.
 */
export const flattenSelectOptionsForLabelLookup = (options: SelectOption[]): SelectOption[] => {
  const result: SelectOption[] = [];
  const walk = (nodes: SelectOption[]) => {
    nodes.forEach((node) => {
      result.push(node);
      if (node.options?.length) {
        walk(node.options);
      }
    });
  };
  walk(options);
  return result;
};

/**
 * Все выбираемые `value` в дереве (узел-ветка и листья), без отключённых поддеревьев.
 * @param options - Иерархия опций.
 */
export const collectSelectableOptionValuesRecursive = (options: SelectOption[]): string[] => {
  const values: string[] = [];
  const walk = (nodes: SelectOption[]) => {
    nodes.forEach((node) => {
      if (node.disabled) {
        return;
      }
      if (node.options?.length) {
        values.push(node.value);
        walk(node.options);
        return;
      }
      values.push(node.value);
    });
  };
  walk(options);
  return values;
};

const isSelectDropdownMenuGroup = (
  entry: DropdownMenuItemProps | DropdownMenuGroup,
): entry is DropdownMenuGroup => {
  return Array.isArray((entry as DropdownMenuGroup)?.items);
};

/**
 * Фильтрует пункты меню селекта по строке запроса (логика как у `Dropdown` при `searchable`).
 * @param query - Строка поиска (как в поле ввода).
 * @param items - Плоский список или группы (группы сужаются по вложенным пунктам).
 * @param searchFilter - Необязательный кастомный фильтр `(query, item)`.
 * @param searchFormat - Режим встроенного поиска при отсутствии `searchFilter` (`wholly` | `word`).
 * @returns Отфильтрованный список; при пустом `query` возвращает исходный `items`.
 */
export const filterSelectItemsByQuery = (
  query: string,
  items: (DropdownMenuItemProps | DropdownMenuGroup)[],
  searchFilter?: (query: string, item: DropdownMenuItemProps) => boolean,
  searchFormat?: SearchFormat,
): (DropdownMenuItemProps | DropdownMenuGroup)[] => {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return items;
  }

  const matchItem = (item: DropdownMenuItemProps): boolean => {
    if (searchFilter) {
      return searchFilter(query, item);
    }
    const parts = getDropdownItemSearchHaystackParts(item);
    return defaultDropdownSearchMatches(query, searchFormat, parts);
  };

  const filterMenuItemSubtree = (item: DropdownMenuItemProps): DropdownMenuItemProps | null => {
    if (!item.nestedItems?.length) {
      return matchItem(item) ? item : null;
    }
    const filteredNested = item.nestedItems
      .map((childItem) => filterMenuItemSubtree(childItem))
      .filter((entry): entry is DropdownMenuItemProps => Boolean(entry));
    if (filteredNested.length > 0) {
      return { ...item, nestedItems: filteredNested };
    }
    if (matchItem(item)) {
      return { ...item, nestedItems: item.nestedItems };
    }
    return null;
  };

  const next: (DropdownMenuItemProps | DropdownMenuGroup)[] = [];
  items.forEach((definition) => {
    if (isSelectDropdownMenuGroup(definition)) {
      const matchedItems = definition.items
        .map((item) => filterMenuItemSubtree(item))
        .filter((entry): entry is DropdownMenuItemProps => Boolean(entry));
      if (matchedItems.length > 0) {
        next.push({ ...definition, items: matchedItems });
      }
    } else {
      const filteredItem = filterMenuItemSubtree(definition);
      if (filteredItem) {
        next.push(filteredItem);
      }
    }
  });
  return next;
};

/**
 * Строковое представление `label` опции для отображения в триггере.
 * @param label - `ReactNode` подписи опции.
 * @param value - Строковое значение опции (fallback).
 * @returns Текст для триггера.
 */
export const formatSelectOptionLabel = (label: ReactNode | undefined, value: string): string => {
  if (typeof label === 'string' || typeof label === 'number') {
    return String(label);
  }
  return value;
};

/**
 * Текст на триггере панельного селекта.
 * @param options - Опции.
 * @param value - Текущее значение (строка или массив при `multiple`).
 * @param multiple - Мультиселект.
 * @param placeholder - Текст при пустом выборе.
 * @returns Строка для кнопки-триггера; при `multiple` и ненулевом выборе — «Выбрано: N» (для вспомогательной логики; в панели триггер с чипами не использует эту строку).
 */
export const getSelectPanelTriggerText = (
  options: SelectOption[],
  value: string | string[] | undefined,
  multiple: boolean,
  placeholder?: string,
): string => {
  if (multiple) {
    const arr = Array.isArray(value) ? value : value ? [String(value)] : [];
    if (arr.length === 0) {
      return placeholder ?? '';
    }
    return `Выбрано: ${arr.length}`;
  }
  const v = value === undefined || value === null ? '' : Array.isArray(value) ? '' : String(value);
  if (v === '') {
    return placeholder ?? '';
  }
  const opt = options.find((o) => o.value === v);
  return opt ? formatSelectOptionLabel(opt.label, opt.value) : v;
};

/**
 * Показывается ли на триггере плейсхолдер (для стиля `textTertiary`, как в макете).
 * @param value - Текущее значение.
 * @param multiple - Мультиселект.
 * @param placeholder - Текст плейсхолдера; без него всегда `false`.
 * @returns `true`, если выбор пустой и задан непустой плейсхолдер.
 */
export const getSelectTriggerShowsPlaceholder = (
  value: string | string[] | undefined,
  multiple: boolean,
  placeholder?: string,
): boolean => {
  if (!placeholder) {
    return false;
  }
  if (multiple) {
    const arr = Array.isArray(value) ? value : value ? [String(value)] : [];
    return arr.length === 0;
  }
  const v = value === undefined || value === null ? '' : Array.isArray(value) ? '' : String(value);
  return v === '';
};

/**
 * Количество выбранных значений для мультиселекта (длина массива или 0 / 1 для одиночной строки).
 * @param value - Текущее значение поля (`string[]` или при ошибочной передаче строка).
 * @returns Число выбранных пунктов.
 */
export const getSelectMultiSelectedCount = (value: string | string[] | undefined): number => {
  const arr = Array.isArray(value) ? value : value ? [String(value)] : [];
  return arr.length;
};

/**
 * Размер иконки-шеврона в зависимости от размера поля (согласовано с DateInput / TimeInput).
 * @param size - Размер из `SelectProps.size`.
 * @returns Значение `IconSize` для `Icon`.
 */
/** @see getChevronIconSizeForField — единая шкала шеврона для селекта */
export const getSelectChevronIconSize = (size: Size | undefined): IconSize =>
  getChevronIconSizeForField(size);

/**
 * Размер иконки «очистить весь мультивыбор» в строке с чипами: компактно, без роста высоты поля
 * (в отличие от `getClearIconSizeForInputField`, рассчитанного на полноразмерный clear у инпута).
 * @param fieldSize - проп `Select.size`
 */
export const getSelectMultiClearAllIconSize = (fieldSize: Size | undefined): IconSize => {
  if (fieldSize === Size.LG || fieldSize === Size.XL) {
    return IconSize.SM;
  }
  return IconSize.XS;
};

/**
 * Начальное значение неконтролируемого панельного селекта.
 * @param options - Опции (если нет placeholder и single — берётся первая опция).
 * @param defaultValue - Проп `defaultValue`.
 * @param multiple - Мультиселект.
 * @param placeholder - Плейсхолдер.
 * @returns Начальное значение состояния.
 */
export const getSelectPanelInitialValue = (
  options: SelectOption[],
  defaultValue: SelectProps['defaultValue'],
  multiple: boolean,
  placeholder?: string,
): string | string[] => {
  if (defaultValue !== undefined) {
    if (multiple) {
      return Array.isArray(defaultValue) ? defaultValue : [String(defaultValue)];
    }
    return Array.isArray(defaultValue) ? (defaultValue[0] ?? '') : String(defaultValue);
  }
  if (multiple) {
    return placeholder ? [] : [];
  }
  if (placeholder) {
    return '';
  }
  return options[0]?.value ?? '';
};

/**
 * Следующее значение после выбора пункта в панели.
 * @param current - Текущее значение.
 * @param selectedValue - `value` выбранного пункта меню.
 * @param multiple - Режим мультивыбора (toggle по клику).
 * @returns Новое значение поля.
 */
export const applySelectPanelSelection = (
  current: string | string[] | undefined,
  selectedValue: string | undefined,
  multiple: boolean,
): string | string[] => {
  const key = selectedValue ?? '';
  if (!multiple) {
    return key;
  }
  const arr = Array.isArray(current) ? [...current] : current ? [String(current)] : [];
  const idx = arr.indexOf(key);
  if (idx >= 0) {
    arr.splice(idx, 1);
    return arr;
  }
  arr.push(key);
  return arr;
};

/**
 * Мультивыбор по дереву опций (`nestedItems` в меню / `options` у `SelectOption`).
 * @param current - Текущий массив выбранных значений.
 * @param toggledValue - `value` узла, по которому кликнули.
 * @param menuDefinitions - Текущее дерево пунктов панели (после фильтра поиска).
 * @param checkedFromCheckbox - Если пришло из чекбокса: целевое `checked` (indeterminate даёт `false` — снять поддерево).
 * @param fullMenuDefinitions - Полное дерево без фильтра поиска: нужно, чтобы каскад по родителю видел всех потомков, даже если в панели у родителя урезан `nestedItems`.
 */
export const applySelectPanelTreeSelection = (
  current: string | string[] | undefined,
  toggledValue: string | undefined,
  menuDefinitions: DropdownMenuItemProps[],
  checkedFromCheckbox?: boolean,
  fullMenuDefinitions?: DropdownMenuItemProps[],
): string[] => {
  const selectedArray = Array.isArray(current) ? [...current] : current ? [String(current)] : [];
  if (toggledValue === undefined || toggledValue === null) {
    return selectedArray;
  }
  return applyTreeMultiSelectionToValues(
    selectedArray,
    toggledValue,
    menuDefinitions,
    checkedFromCheckbox,
    fullMenuDefinitions?.length ? fullMenuDefinitions : null,
  );
};

/** Одна «капсула» в триггере мультиселекта: значение и подпись для отображения. */
export type MultiSelectChipEntry = { value: string; label: string };

/**
 * Подписи выбранных значений в порядке массива `value` (для чипов в триггере).
 * @param options - Опции селекта.
 * @param selectedOrder - Порядок выбранных `value` (как в состоянии поля).
 * @returns Массив пар `value` / `label` для рендера чипов.
 */
export const getMultiSelectChipEntries = (
  options: SelectOption[],
  selectedOrder: string[],
): MultiSelectChipEntry[] => {
  const labelByValue = new Map<string, string>();
  flattenSelectOptionsForLabelLookup(options).forEach((optionEntry) => {
    labelByValue.set(
      optionEntry.value,
      formatSelectOptionLabel(optionEntry.label, optionEntry.value),
    );
  });
  return selectedOrder.map((v) => ({
    value: v,
    label: labelByValue.get(v) ?? v,
  }));
};

/**
 * Значения опций без `disabled` (для «Выбрать все» и проверки «все выбраны»).
 * @param options - Опции селекта.
 * @returns Массив `value` доступных к выбору пунктов.
 */
export const getSelectableEnabledOptionValues = (options: SelectOption[]): string[] =>
  collectSelectableOptionValuesRecursive(options);

/**
 * Сортирует пункты меню: сначала выбранные (в порядке `selectedOrder`), затем остальные в исходном порядке.
 * @param items - Плоский список пунктов `Dropdown`.
 * @param selectedOrder - Порядок выбранных значений.
 * @returns Новый массив пунктов.
 */
export const reorderSelectDropdownItemsSelectedFirst = (
  items: DropdownMenuItemProps[],
  selectedOrder: string[],
): DropdownMenuItemProps[] => {
  if (items.some((item) => item.nestedItems?.length)) {
    return items;
  }
  const orderIndex = new Map<string, number>();
  selectedOrder.forEach((v, i) => {
    orderIndex.set(v, i);
  });
  const selected: DropdownMenuItemProps[] = [];
  const rest: DropdownMenuItemProps[] = [];
  items.forEach((it) => {
    const key = String(it.value ?? '');
    if (orderIndex.has(key)) {
      selected.push(it);
    } else {
      rest.push(it);
    }
  });
  selected.sort(
    (a, b) => (orderIndex.get(String(a.value)) ?? 0) - (orderIndex.get(String(b.value)) ?? 0),
  );
  return [...selected, ...rest];
};
