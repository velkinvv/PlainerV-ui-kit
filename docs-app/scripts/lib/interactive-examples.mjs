/**
 * Автогенерация интерактивных примеров для документации компонентов.
 *
 * Модуль анализирует код примера (строку JSX/выражения из `*.docs.tsx`) и
 * превращает его в компонент с состоянием (`React.useState` в скоупе
 * `react-live`), чтобы пример реагировал на действия пользователя:
 * открывал оверлеи, переключал значения и enum-варианты, показывал реакцию
 * на события компонента.
 */

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Замена localeCompare: результат не должен зависеть от версии ICU и локали.
const compareText = (left, right) => {
  const leftKey = left.toLowerCase();
  const rightKey = right.toLowerCase();
  if (leftKey !== rightKey) return leftKey < rightKey ? -1 : 1;
  return left < right ? -1 : left > right ? 1 : 0;
};

const STACK_STYLE =
  "{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }";
const ROW_STYLE = "{ display: 'flex', gap: '8px', flexWrap: 'wrap' }";
const FEEDBACK_STYLE = "{ fontSize: '13px', color: '#5b6779' }";

/**
 * Разбирает корневой тег компонента: диапазон открывающего тега и атрибуты
 * с абсолютными смещениями в исходном коде.
 */
const parseRootElement = (code, componentName) => {
  const pattern = new RegExp(`<${escapeRegExp(componentName)}(?=[\\s/>])`);
  const match = pattern.exec(code);
  if (!match) return null;

  const tagStart = match.index;
  const nameEnd = tagStart + match[0].length;

  let index = nameEnd;
  let braceDepth = 0;
  let quote = null;
  let tagEnd = -1;

  while (index < code.length) {
    const char = code[index];
    if (quote) {
      if (char === '\\') {
        index += 2;
        continue;
      }
      if (char === quote) quote = null;
      index += 1;
      continue;
    }
    if (char === '"' || char === "'" || char === '`') {
      quote = char;
      index += 1;
      continue;
    }
    if (char === '{') braceDepth += 1;
    if (char === '}') braceDepth = Math.max(0, braceDepth - 1);
    if (char === '>' && braceDepth === 0) {
      tagEnd = index + 1;
      break;
    }
    index += 1;
  }

  if (tagEnd === -1) return null;

  const attributes = [];
  const limit = tagEnd - 1;
  let cursor = nameEnd;

  while (cursor < limit) {
    while (cursor < limit && /\s/.test(code[cursor])) cursor += 1;
    if (cursor >= limit) break;
    if (code[cursor] === '/') {
      cursor += 1;
      continue;
    }

    const attrStart = cursor;
    while (cursor < limit && !/[\s=/>]/.test(code[cursor])) cursor += 1;
    const name = code.slice(attrStart, cursor);
    if (!name) {
      cursor += 1;
      continue;
    }

    let probe = cursor;
    while (probe < limit && /\s/.test(code[probe])) probe += 1;

    let kind = 'none';
    let rawValue = null;
    let valueExpr = null;
    let attrEnd = cursor;

    if (code[probe] === '=') {
      probe += 1;
      while (probe < limit && /\s/.test(code[probe])) probe += 1;

      if (code[probe] === '"' || code[probe] === "'") {
        const valueQuote = code[probe];
        const valueStart = probe;
        probe += 1;
        while (probe < limit && code[probe] !== valueQuote) {
          if (code[probe] === '\\') probe += 2;
          else probe += 1;
        }
        probe += 1;
        kind = 'string';
        rawValue = code.slice(valueStart + 1, probe - 1);
        valueExpr = JSON.stringify(rawValue);
        attrEnd = probe;
      } else if (code[probe] === '{') {
        const valueStart = probe;
        let depth = 0;
        let innerQuote = null;
        while (probe < limit) {
          const char = code[probe];
          if (innerQuote) {
            if (char === '\\') {
              probe += 2;
              continue;
            }
            if (char === innerQuote) innerQuote = null;
            probe += 1;
            continue;
          }
          if (char === '"' || char === "'" || char === '`') {
            innerQuote = char;
            probe += 1;
            continue;
          }
          if (char === '{') depth += 1;
          else if (char === '}') {
            depth -= 1;
            if (depth === 0) {
              probe += 1;
              break;
            }
          }
          probe += 1;
        }
        kind = 'expr';
        valueExpr = code.slice(valueStart + 1, probe - 1);
        attrEnd = probe;
      } else {
        const tokenStart = probe;
        while (probe < limit && !/[\s/>]/.test(code[probe])) probe += 1;
        kind = 'bare';
        rawValue = code.slice(tokenStart, probe);
        valueExpr = rawValue;
        attrEnd = probe;
      }
    }

    attributes.push({ name, kind, rawValue, valueExpr, start: attrStart, end: attrEnd });
    cursor = attrEnd;
  }

  return { tagStart, nameEnd, tagEnd, attributes };
};

const applyEdits = (code, edits) => {
  const sorted = [...edits].sort((left, right) => right.start - left.start);
  let result = code;
  for (const edit of sorted) {
    result = `${result.slice(0, edit.start)}${edit.text}${result.slice(edit.end)}`;
  }
  return result;
};

const setAttrExprEdit = (attr, expression) => ({
  start: attr.start,
  end: attr.end,
  text: `${attr.name}={${expression}}`,
});

const addAttrExprEdit = (parse, attrName, expression) => ({
  start: parse.nameEnd,
  end: parse.nameEnd,
  text: ` ${attrName}={${expression}}`,
});

const removeAttrEdit = (code, attr) => {
  let start = attr.start;
  while (start > 0 && /\s/.test(code[start - 1])) start -= 1;
  return { start, end: attr.end, text: '' };
};

const getAttr = (parse, name) => parse.attributes.find((attr) => attr.name === name);

const getInitialValueExpr = (attr, fallback) => {
  if (!attr) return fallback;
  if (attr.kind === 'expr' || attr.kind === 'string') return attr.valueExpr;
  if (attr.kind === 'bare') return attr.rawValue;
  return 'true';
};

const capitalize = (value) => value.charAt(0).toUpperCase() + value.slice(1);

const setterName = (stateName) => `set${capitalize(stateName)}`;

const indent = (text, spaces) => {
  const pad = ' '.repeat(spaces);
  return text
    .split('\n')
    .map((line) => (line.trim() ? `${pad}${line}` : line))
    .join('\n');
};

/** JSX-выражение примера как дочерний элемент контейнера. */
const renderExampleChild = (code) => {
  const trimmed = code.trim();
  if (trimmed.startsWith('<')) {
    return indent(trimmed, 6);
  }
  return indent(`{${trimmed}}`, 6);
};

const wrapDemo = ({ declarations, children }) => {
  const declarationBlock = declarations.map((line) => `  ${line}`).join('\n');
  const childrenBlock = children.filter(Boolean).join('\n');
  return `() => {
${declarationBlock}
  return (
    <div style={${STACK_STYLE}}>
${childrenBlock}
    </div>
  );
}`;
};

const OPEN_PROP_NAMES = ['isOpen', 'open', 'isVisible', 'visible'];
const CLOSE_PROP_NAMES = ['onClose', 'onOpenChange', 'onVisibilityChange'];

/** Компонент-оверлей, который в примере показан открытым: делаем открытие по клику. */
const buildOpenDemo = ({ code, parse, propNames }) => {
  const openAttr = OPEN_PROP_NAMES.map((name) => getAttr(parse, name)).find(Boolean);
  if (!openAttr) return null;

  const showsOpen =
    openAttr.kind === 'none' ||
    openAttr.rawValue === 'true' ||
    (openAttr.kind === 'expr' && openAttr.valueExpr.trim() === 'true');
  if (!showsOpen) return null;

  const closeAttr = CLOSE_PROP_NAMES.map((name) => getAttr(parse, name)).find(Boolean);
  const closePropName = closeAttr?.name ?? CLOSE_PROP_NAMES.find((name) => propNames.has(name));
  if (!closePropName) return null;

  const stateName = openAttr.name;
  const setState = setterName(stateName);
  const closeHandler =
    closePropName === 'onClose'
      ? `() => ${setState}(false)`
      : `(next) => ${setState}(Boolean(next))`;

  const edits = [setAttrExprEdit(openAttr, stateName)];
  if (closeAttr) edits.push(setAttrExprEdit(closeAttr, closeHandler));
  else edits.push(addAttrExprEdit(parse, closePropName, closeHandler));

  const transformed = applyEdits(code, edits);
  const trigger = `      <Button variant={ButtonVariant.PRIMARY} onClick={() => ${setState}(true)}>Открыть</Button>`;

  return {
    code: wrapDemo({
      declarations: [`const [${stateName}, ${setState}] = React.useState(false);`],
      children: [trigger, renderExampleChild(transformed)],
    }),
    description: 'Нажмите «Открыть», компонент появится, а закрыть его можно обработчиком закрытия.',
  };
};

/** Контролируемый `checked`: чекбокс переключается, радиокнопка выбирается. */
const buildCheckedDemo = ({ code, parse, componentName, propNames }) => {
  const checkedAttr = getAttr(parse, 'checked');
  if (!checkedAttr) return null;

  const onChangeAttr = getAttr(parse, 'onChange');
  const hasOnChangeProp = onChangeAttr || propNames.has('onChange');

  if (componentName === 'RadioButton') {
    const edits = [setAttrExprEdit(checkedAttr, 'checked')];
    edits.push(
      onChangeAttr
        ? setAttrExprEdit(onChangeAttr, '() => setChecked(true)')
        : addAttrExprEdit(parse, 'onChange', '() => setChecked(true)'),
    );

    const transformed = applyEdits(code, edits);
    return {
      code: wrapDemo({
        declarations: ['const [checked, setChecked] = React.useState(false);'],
        children: [
          renderExampleChild(transformed),
          `      <span style={${FEEDBACK_STYLE}}>Выбрано: {checked ? 'да' : 'нет'}</span>`,
          `      <Button variant={ButtonVariant.OUTLINE} size={Size.SM} onClick={() => setChecked(false)}>Сбросить</Button>`,
        ],
      }),
      description: 'Нажмите на радиокнопку, чтобы выбрать значение, и сбросьте выбор кнопкой.',
    };
  }

  if (!hasOnChangeProp) return null;

  const initial = getInitialValueExpr(checkedAttr, 'true');
  const edits = [
    setAttrExprEdit(checkedAttr, 'checked'),
    onChangeAttr
      ? setAttrExprEdit(
          onChangeAttr,
          '(event) => setChecked(Boolean(event && event.target ? event.target.checked : !checked))',
        )
      : addAttrExprEdit(
          parse,
          'onChange',
          '(event) => setChecked(Boolean(event && event.target ? event.target.checked : !checked))',
        ),
  ];

  const transformed = applyEdits(code, edits);
  return {
    code: wrapDemo({
      declarations: [`const [checked, setChecked] = React.useState(${initial});`],
      children: [
        renderExampleChild(transformed),
        `      <span style={${FEEDBACK_STYLE}}>Состояние: {checked ? 'включено' : 'выключено'}</span>`,
      ],
    }),
    description: 'Отметьте флажок: состояние контролируется через `checked` и `onChange`.',
  };
};

const VALUE_EVENT_NAMES = ['onChange', 'onValueChange', 'onValuesChange'];

/** Контролируемый `value`: значение хранится в состоянии примера. */
const buildControlledValueDemo = ({ code, parse, componentName, propNames }) => {
  if (componentName === 'RadioButton') return null;

  const valueAttr = getAttr(parse, 'value');
  if (!valueAttr) return null;
  if (getAttr(parse, 'readOnly') || getAttr(parse, 'disabled')) return null;

  const eventAttr = VALUE_EVENT_NAMES.map((name) => getAttr(parse, name)).find(Boolean);
  const eventPropName = eventAttr?.name ?? VALUE_EVENT_NAMES.find((name) => propNames.has(name));
  if (!eventPropName) return null;

  const initial = valueAttr.kind === 'none' ? 'undefined' : valueAttr.valueExpr;
  const handler =
    '(next) => { setChanges((count) => count + 1); setValue(next && next.target ? next.target.value : next); }';

  const edits = [setAttrExprEdit(valueAttr, 'value')];
  if (eventAttr) edits.push(setAttrExprEdit(eventAttr, handler));
  else edits.push(addAttrExprEdit(parse, eventPropName, handler));

  const transformed = applyEdits(code, edits);
  return {
    code: wrapDemo({
      declarations: [
        `const [value, setValue] = React.useState(${initial});`,
        'const [changes, setChanges] = React.useState(0);',
      ],
      children: [
        renderExampleChild(transformed),
        `      <span style={${FEEDBACK_STYLE}}>Изменений: {changes}</span>`,
      ],
    }),
    description: 'Измените значение компонента — оно хранится в состоянии примера.',
  };
};

const CONTROL_PROP_PRIORITY = [
  'variant',
  'appearance',
  'severity',
  'status',
  'shape',
  'selectionMode',
  'textVariant',
  'colorVariant',
  'size',
  'orientation',
];

const EVENT_PRIORITY = [
  'onClick',
  'onChange',
  'onValueChange',
  'onValuesChange',
  'onCheckedChange',
  'onActiveIndexChange',
  'onActiveChange',
  'onSelect',
  'onSelectItem',
  'onSelectDate',
  'onPageChange',
  'onSortChange',
  'onRowSelectionChange',
  'onExpandedChange',
  'onMainButtonClick',
  'onActionClick',
  'onSubmit',
  'onBack',
  'onClose',
  'onOpenChange',
  'onVisibilityChange',
  'onRetry',
  'onSlideChange',
  'onItemClick',
  'onItemSelect',
];

const SKIPPED_EVENT_NAMES = new Set([
  'onClearIconClick',
  'onTrackLeftIconClick',
  'onTrackRightIconClick',
  'onLeftIconClick',
  'onRightIconClick',
  'onHoverChange',
  'onDayMouseEnter',
  'onDayMouseLeave',
  'onFocus',
  'onBlur',
  'onKeyDown',
  'onSliderFocus',
  'onSliderBlur',
  'onMenuScroll',
  'onMenuLoadMore',
  'onMenuOpened',
  'onMenuClosed',
  'onInputChange',
  'onLeftSearchChange',
  'onRightSearchChange',
  'onDragEnter',
  'onDragLeave',
  'onDragOver',
  'onDrop',
  'onClickOutside',
  'onSearch',
  'onVisibleMonthChange',
  'onExpand',
  'onCollapse',
  'onOffScreenRevealedChange',
  'onOffScreenShow',
  'onPauseTimer',
  'onResumeTimer',
  'onPause',
  'onHover',
  'onMouseEnter',
  'onMouseLeave',
]);

const NATIVE_EVENT_COMPONENTS = new Set([
  'Button',
  'IconButton',
  'FloatButton',
  'Card',
  'Badge',
  'Tag',
  'Chip',
  'Typography',
  'Avatar',
]);

const selectControlProp = (optionsByProp, parse) => {
  const entries = [];
  for (const [propName, options] of optionsByProp.entries()) {
    if (!Array.isArray(options) || options.length < 2 || options.length > 12) continue;
    if (propName === 'value' || propName === 'checked') continue;
    entries.push({ propName, options });
  }
  if (entries.length === 0) return null;

  const rank = (propName) => {
    const index = CONTROL_PROP_PRIORITY.indexOf(propName);
    return index === -1 ? CONTROL_PROP_PRIORITY.length : index;
  };

  entries.sort((left, right) => {
    const rankDiff = rank(left.propName) - rank(right.propName);
    if (rankDiff !== 0) return rankDiff;
    const leftBound = getAttr(parse, left.propName) ? 0 : 1;
    const rightBound = getAttr(parse, right.propName) ? 0 : 1;
    if (leftBound !== rightBound) return leftBound - rightBound;
    return compareText(left.propName, right.propName);
  });

  return entries[0];
};

const isNoopHandler = (attr) => /^\(\s*\)\s*=>\s*undefined$/.test((attr?.valueExpr ?? '').trim());

const selectEventProp = (parse, componentName, propNames) => {
  const noopAttr = parse.attributes.find(
    (attr) => /^on[A-Z]/.test(attr.name) && isNoopHandler(attr),
  );
  if (noopAttr) return { name: noopAttr.name, attr: noopAttr };

  const propEvents = [...propNames].filter(
    (name) => /^on[A-Z]/.test(name) && !SKIPPED_EVENT_NAMES.has(name),
  );
  const ranked = EVENT_PRIORITY.filter((name) => propEvents.includes(name));
  if (ranked.length > 0) {
    const name = ranked[0];
    return { name, attr: getAttr(parse, name) ?? null };
  }
  if (propEvents.length > 0) {
    const name = propEvents[0];
    return { name, attr: getAttr(parse, name) ?? null };
  }

  if (NATIVE_EVENT_COMPONENTS.has(componentName)) {
    return { name: 'onClick', attr: getAttr(parse, 'onClick') ?? null };
  }

  return null;
};

const buildEventsAndControlsDemo = ({
  code,
  parse,
  componentName,
  propNames,
  optionsByProp,
}) => {
  const control = selectControlProp(optionsByProp, parse);
  const event = selectEventProp(parse, componentName, propNames);
  if (!control && !event) return null;

  const edits = [];
  const declarations = [];
  let controlsBlock = null;
  let feedbackBlock = null;

  if (control) {
    const { propName, options } = control;
    const attr = getAttr(parse, propName);
    const initial = getInitialValueExpr(attr, options[0].literal);
    const setter = setterName(propName);

    declarations.push(`const [${propName}, ${setter}] = React.useState(${initial});`);
    edits.push(
      attr ? setAttrExprEdit(attr, propName) : addAttrExprEdit(parse, propName, propName),
    );

    const optionEntries = options
      .slice(0, 8)
      .map(
        (option) =>
          `{ label: ${JSON.stringify(option.title ?? option.value)}, value: ${option.literal} }`,
      )
      .join(',\n          ');

    controlsBlock = `      <div style={${ROW_STYLE}}>
        {[
          ${optionEntries},
        ].map((option) => (
          <Button
            key={option.label}
            size={Size.SM}
            variant={${propName} === option.value ? ButtonVariant.PRIMARY : ButtonVariant.OUTLINE}
            onClick={() => ${setter}(option.value)}
          >
            {option.label}
          </Button>
        ))}
      </div>`;
  }

  if (event) {
    declarations.push('const [events, setEvents] = React.useState(0);');
    const handler =
      event.name === 'onSubmit'
        ? '(event) => { if (event && event.preventDefault) event.preventDefault(); setEvents((count) => count + 1); }'
        : '() => setEvents((count) => count + 1)';
    edits.push(
      event.attr
        ? setAttrExprEdit(event.attr, handler)
        : addAttrExprEdit(parse, event.name, handler),
    );
    feedbackBlock = `      <span style={${FEEDBACK_STYLE}}>Событий: {events}</span>`;
  }

  const transformed = applyEdits(code, edits);
  return {
    code: wrapDemo({
      declarations,
      children: [renderExampleChild(transformed), feedbackBlock, controlsBlock],
    }),
    description:
      'Пример с состоянием: взаимодействуйте с компонентом и переключайте его параметры.',
  };
};

const BOOLEAN_PROP_PRIORITY = [
  'active',
  'open',
  'visible',
  'loading',
  'rounded',
  'fullWidth',
  'inline',
  'dense',
  'elevated',
  'clickable',
  'hoverable',
  'disabled',
];

const buildBooleanToggleDemo = ({ code, parse, propsItems }) => {
  const booleanProps = propsItems.filter(
    (item) => item.type === 'boolean' || item.type === 'boolean | undefined',
  );
  if (booleanProps.length === 0) return null;

  const ranked = BOOLEAN_PROP_PRIORITY.map((name) =>
    booleanProps.find((item) => item.name === name),
  ).filter(Boolean);
  const selected = ranked[0] ?? booleanProps[0];
  const attr = getAttr(parse, selected.name);
  const initial = getInitialValueExpr(attr, 'false');
  const setter = setterName(selected.name);

  const edits = [
    attr ? setAttrExprEdit(attr, selected.name) : addAttrExprEdit(parse, selected.name, selected.name),
  ];
  const transformed = applyEdits(code, edits);

  return {
    code: wrapDemo({
      declarations: [`const [${selected.name}, ${setter}] = React.useState(${initial});`],
      children: [
        renderExampleChild(transformed),
        `      <Button variant={ButtonVariant.OUTLINE} size={Size.SM} onClick={() => ${setter}((value) => !value)}>Переключить: {${selected.name} ? 'включено' : 'выключено'}</Button>`,
      ],
    }),
    description: 'Переключайте булев проп компонента, чтобы увидеть его состояния.',
  };
};

/**
 * Универсальный fallback: ловим всплывающие события контейнера и показываем
 * счётчик взаимодействий. Подходит компонентам без собственных пропсов
 * состояния (например, переключателям темы).
 */
const buildContainerEventsDemo = ({ code }) => ({
  code: `() => {
  const [actions, setActions] = React.useState(0);
  return (
    <div
      style={${STACK_STYLE}}
      onClick={() => setActions((count) => count + 1)}
      onChange={() => setActions((count) => count + 1)}
    >
${renderExampleChild(code)}
      <span style={${FEEDBACK_STYLE}}>Взаимодействий: {actions}</span>
    </div>
  );
}`,
  description: 'Нажмите на компонент или измените его значение, чтобы увидеть реакцию.',
});

const ENUM_CONTROL_PRIORITY = [
  'variant',
  'appearance',
  'colorVariant',
  'color',
  'severity',
  'status',
  'size',
  'shape',
  'selectionMode',
  'orientation',
  'placement',
  'position',
  'textVariant',
  'modalVariant',
  'tone',
  'type',
  'mode',
  'direction',
  'align',
  'density',
];

const BOOLEAN_CONTROL_PRIORITY = [
  'isOpen',
  'open',
  'checked',
  'active',
  'loading',
  'isLoading',
  'disabled',
  'readOnly',
  'required',
  'fullWidth',
  'rounded',
  'dense',
  'elevated',
  'clickable',
  'hoverable',
  'inline',
  'compact',
  'clearable',
  'searchable',
  'visible',
  'selected',
  'multiple',
  'error',
];

const CONTROL_LABELS = {
  variant: 'Вариант',
  appearance: 'Оформление',
  colorVariant: 'Цветовой вариант',
  color: 'Цвет',
  severity: 'Важность',
  status: 'Статус',
  size: 'Размер',
  shape: 'Форма',
  selectionMode: 'Режим выбора',
  orientation: 'Ориентация',
  placement: 'Расположение',
  position: 'Позиция',
  textVariant: 'Вариант текста',
  modalVariant: 'Вариант окна',
  tone: 'Тон',
  type: 'Тип',
  mode: 'Режим',
  direction: 'Направление',
  align: 'Выравнивание',
  density: 'Плотность',
  loading: 'Загрузка',
  isLoading: 'Загрузка',
  isOpen: 'Открыто',
  open: 'Открыто',
  checked: 'Отмечено',
  active: 'Активно',
  disabled: 'Отключено',
  readOnly: 'Только чтение',
  required: 'Обязательное',
  fullWidth: 'На всю ширину',
  rounded: 'Скругления',
  dense: 'Компактно',
  elevated: 'Тень',
  clickable: 'Кликабельно',
  hoverable: 'Hover-эффект',
  inline: 'Встроенно',
  compact: 'Компактно',
  clearable: 'Очищаемое',
  searchable: 'Поиск',
  visible: 'Видимо',
  selected: 'Выбрано',
  multiple: 'Множественный выбор',
  error: 'Ошибка',
  success: 'Успешно',
  skeleton: 'Скелетон',
  animationPreset: 'Анимация',
  overlayVariant: 'Оверлей',
  dropdownVariant: 'Выпадающий список',
  dataStatus: 'Статус данных',
  headerToolbarAlign: 'Выравнивание панели',
  loadingDisplay: 'Отображение загрузки',
  closeOnOverlayClick: 'Закрытие по клику вне',
  closeOnEscape: 'Закрытие по Escape',
  closeOnEscapeKeyDown: 'Закрытие по Escape (keydown)',
  mobile: 'Мобильная версия',
  showTooltip: 'Подсказка',
  backTop: 'Наверх',
  inGroup: 'В группе',
  showProgress: 'Прогресс',
  tooltipWhenTruncated: 'Подсказка при обрезке',
  hideBorder: 'Скрыть рамку',
  formRequired: 'Обязательное в форме',
  draggable: 'Перетаскивание',
  range: 'Диапазон',
  as: 'Элемент',
  expanded: 'Развёрнуто',
  selectable: 'Выбор',
  indeterminate: 'Неопределённое',
  striped: 'Полосы',
  responsive: 'Адаптивность',
  multiselect: 'Множественный выбор',
  scrollable: 'Прокрутка',
  centered: 'По центру',
  uppercase: 'Верхний регистр',
  lowercase: 'Нижний регистр',
  capitalize: 'С заглавной',
  thumbnails: 'Миниатюры',
  fullscreen: 'Полный экран',
  loop: 'Цикл',
  random: 'Случайно',
  embedded: 'Встроенно',
  collapsed: 'Свёрнуто',
  checkable: 'С выбором',
};

const humanizeControlLabel = (name) => {
  const spaced = String(name)
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .trim()
    .toLowerCase();
  if (!spaced) return String(name);
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
};

const humanizeOptionLabel = (value) => {
  const text = String(value).replace(/[-_]+/g, ' ').trim();
  if (!text) return String(value);
  return text.charAt(0).toUpperCase() + text.slice(1);
};

const controlOptionLabel = (option) => {
  const raw = String(option.title ?? option.value);
  if (/^[A-Z0-9_]+$/.test(raw)) {
    const lowered = raw.toLowerCase().replace(/_/g, ' ');
    return lowered.charAt(0).toUpperCase() + lowered.slice(1);
  }
  return humanizeOptionLabel(raw);
};

const normalizeValueExpr = (value) => String(value ?? '').replace(/\s+/g, '').trim();

const matchesOption = (expression, option) => {
  const normalized = normalizeValueExpr(expression);
  if (!normalized) return false;
  return (
    normalized === normalizeValueExpr(option.literal) ||
    normalized === normalizeValueExpr(option.value) ||
    normalized === normalizeValueExpr(JSON.stringify(option.value)) ||
    normalized.replace(/^['"]|['"]$/g, '') === option.value
  );
};

const getAttrValueCandidates = (attr) => {
  if (!attr) return [];
  if (attr.kind === 'expr') return [attr.valueExpr];
  if (attr.kind === 'string') return [attr.rawValue, JSON.stringify(attr.rawValue)];
  if (attr.kind === 'bare') return [attr.rawValue];
  return [];
};

const DEFAULT_ENUM_VALUE = '__default__';

const buildEnumControl = (propName, options, parse, propItem) => {
  const attr = getAttr(parse, propName);
  const candidates = [
    ...getAttrValueCandidates(attr),
    ...(propItem?.defaultValue ? [propItem.defaultValue] : []),
  ];

  let initial = options[0].literal;
  let matched = false;
  for (const candidate of candidates) {
    const option = options.find((item) => matchesOption(candidate, item));
    if (option) {
      initial = option.literal;
      matched = true;
      break;
    }
  }

  const optionItems = options.map((option) => ({
    label: controlOptionLabel(option),
    value: option.literal,
  }));

  // У пропса нет ни значения в примере, ни документированного дефолта:
  // не навязываем первый вариант типа (иначе, например, статус таблицы
  // станет `error`), а добавляем явный пункт «По умолчанию».
  if (!matched && !attr) {
    initial = DEFAULT_ENUM_VALUE;
    optionItems.unshift({ label: 'По умолчанию', value: DEFAULT_ENUM_VALUE });
  }

  return {
    prop: propName,
    kind: 'enum',
    label: CONTROL_LABELS[propName] ?? humanizeControlLabel(propName),
    initial,
    options: optionItems,
  };
};

const isBooleanPropType = (type) =>
  /^(boolean)(\s*\|\s*undefined)?$/.test(String(type ?? '').trim());

const buildBooleanControl = (propItem, parse) => {
  const attr = getAttr(parse, propItem.name);
  let initial = false;

  if (attr) {
    if (attr.kind === 'expr') {
      initial = attr.valueExpr.trim() !== 'false';
    } else if (attr.kind === 'string') {
      initial = attr.rawValue !== 'false';
    } else {
      initial = true;
    }
  } else {
    initial = propItem.defaultValue === 'true';
  }

  return {
    prop: propItem.name,
    kind: 'boolean',
    label: CONTROL_LABELS[propItem.name] ?? humanizeControlLabel(propItem.name),
    initial,
  };
};

/**
 * Собирает описание контролов для интерактивного примера: enum-пропсы
 * (варианты, цвета, размеры) и булевы пропсы (состояния и возможности).
 */
const buildInteractiveControls = ({ parse, propsItems, optionsByProp, excludedProps }) => {
  const propByName = new Map(propsItems.map((item) => [item.name, item]));
  const isExcluded = (propName) => Boolean(excludedProps && excludedProps.has(propName));
  const pushUnique = (list, control) => {
    if (list.some((item) => item.prop === control.prop)) return;
    list.push(control);
  };

  const enumRank = (propName) => {
    const index = ENUM_CONTROL_PRIORITY.indexOf(propName);
    return index === -1 ? ENUM_CONTROL_PRIORITY.length : index;
  };
  const boundRank = (propName) => (getAttr(parse, propName) ? 0 : 1);

  const enumEntries = [...optionsByProp.entries()].filter(
    ([propName, options]) =>
      propName !== 'value' &&
      propName !== 'checked' &&
      !isExcluded(propName) &&
      Array.isArray(options) &&
      options.length >= 2 &&
      options.length <= 12,
  );

  enumEntries.sort(
    (left, right) =>
      enumRank(left[0]) - enumRank(right[0]) ||
      boundRank(left[0]) - boundRank(right[0]) ||
      compareText(left[0], right[0]),
  );

  const controls = [];
  for (const [propName, options] of enumEntries.slice(0, 4)) {
    pushUnique(controls, buildEnumControl(propName, options, parse, propByName.get(propName)));
  }

  const booleanProps = propsItems.filter(
    (item) => isBooleanPropType(item.type) && !isExcluded(item.name),
  );
  const booleanRank = (propName) => {
    const index = BOOLEAN_CONTROL_PRIORITY.indexOf(propName);
    return index === -1 ? BOOLEAN_CONTROL_PRIORITY.length : index;
  };
  const orderIndex = new Map(booleanProps.map((item, index) => [item.name, index]));

  const sortedBoolean = [...booleanProps].sort(
    (left, right) =>
      booleanRank(left.name) - booleanRank(right.name) ||
      boundRank(left.name) - boundRank(right.name) ||
      (orderIndex.get(left.name) ?? 0) - (orderIndex.get(right.name) ?? 0),
  );

  for (const item of sortedBoolean.slice(0, 5)) {
    pushUnique(controls, buildBooleanControl(item, parse));
  }

  return controls;
};

export const buildInteractiveExample = ({
  componentName,
  examples,
  propsItems,
  optionsByProp,
}) => {
  const parseCandidate = (example) =>
    example.code ? parseRootElement(example.code, componentName) : null;
  const sourceExample = examples.find((example) => parseCandidate(example));
  if (!sourceExample) return null;

  const code = sourceExample.code;
  const parse = parseRootElement(code, componentName);
  const propNames = new Set(propsItems.map((item) => item.name));
  const context = { componentName, code, parse, propNames, propsItems, optionsByProp };

  // Оверлей, показанный в примере открытым, превращаем в демо с кнопкой «Открыть»
  // и состоянием: иначе он открывается сразу при загрузке страницы и не закрывается
  // по клику на оверлей или крестик, так как onClose в примере — заглушка.
  const overlayDemo = buildOpenDemo(context);
  const excludedProps = overlayDemo
    ? new Set([...OPEN_PROP_NAMES, ...CLOSE_PROP_NAMES])
    : undefined;
  const controls = buildInteractiveControls({
    parse,
    propsItems,
    optionsByProp,
    excludedProps,
  });

  if (controls.length > 0) {
    const interactiveCode = overlayDemo ? overlayDemo.code : code;
    return {
      id: 'interactive',
      title: 'Интерактивный пример',
      description: overlayDemo
        ? overlayDemo.description
        : 'Настройте параметры компонента — превью и пример кода обновятся под выбранный вариант.',
      code: interactiveCode,
      showCode: true,
      themes: Array.isArray(sourceExample.themes) ? sourceExample.themes : [],
      layout: 'block',
      interactive: {
        baseCode: interactiveCode,
        componentName,
        controls,
      },
    };
  }

  const demo =
    overlayDemo ||
    buildCheckedDemo(context) ||
    buildControlledValueDemo(context) ||
    buildEventsAndControlsDemo(context) ||
    buildBooleanToggleDemo(context) ||
    buildContainerEventsDemo(context);

  if (!demo) return null;

  return {
    id: 'interactive',
    title: 'Интерактивный пример',
    description: demo.description,
    code: demo.code,
    showCode: true,
    themes: [],
    layout: 'block',
  };
};

/**
 * Делает существующие примеры с заглушками интерактивными: оверлеи получают
 * кнопку открытия и состояние, контролируемые `checked`/`value` — `useState`.
 */
export const makeExamplesInteractive = ({
  componentName,
  examples,
  propsItems,
  optionsByProp,
}) => {
  const propNames = new Set(propsItems.map((item) => item.name));

  return examples.map((example) => {
    if (!example.code) return example;
    const parse = parseRootElement(example.code, componentName);
    if (!parse) return example;

    const context = { componentName, code: example.code, parse, propNames, propsItems, optionsByProp };

    const openAttr = OPEN_PROP_NAMES.map((name) => getAttr(parse, name)).find(Boolean);
    const closeAttr = getAttr(parse, 'onClose') ?? getAttr(parse, 'onOpenChange');
    if (openAttr && isNoopHandler(closeAttr)) {
      const demo = buildOpenDemo(context);
      if (demo) return { ...example, code: demo.code };
    }

    const checkedAttr = getAttr(parse, 'checked');
    if (checkedAttr && isNoopHandler(getAttr(parse, 'onChange'))) {
      const demo = buildCheckedDemo(context);
      if (demo) return { ...example, code: demo.code };
    }

    if (getAttr(parse, 'value')) {
      const valueEventAttr = VALUE_EVENT_NAMES.map((name) => getAttr(parse, name)).find(
        (attr) => attr && isNoopHandler(attr),
      );
      if (valueEventAttr) {
        const demo = buildControlledValueDemo(context);
        if (demo) return { ...example, code: demo.code };
      }
    }

    return example;
  });
};
