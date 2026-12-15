export const docsManifest = {
  "version": "0.3.4",
  "groups": [
    {
      "id": "buttons",
      "title": "Buttons",
      "items": [
        "button",
        "iconbutton"
      ]
    },
    {
      "id": "data-display",
      "title": "Data Display",
      "items": [
        "accordion",
        "avatar",
        "avatargroup",
        "badge",
        "carousel",
        "chip",
        "datagrid",
        "progress",
        "rating",
        "table",
        "tag"
      ]
    },
    {
      "id": "feedback",
      "title": "Feedback",
      "items": [
        "alert",
        "hint",
        "skeleton",
        "snackbar",
        "spinner",
        "toast",
        "tooltip"
      ]
    },
    {
      "id": "forms",
      "title": "Forms",
      "items": [
        "checkbox",
        "radiobutton",
        "switch"
      ]
    },
    {
      "id": "inputs",
      "title": "Inputs",
      "items": [
        "dateinput",
        "fileinput",
        "input",
        "select",
        "slider",
        "textarea"
      ]
    },
    {
      "id": "layout",
      "title": "Layout",
      "items": [
        "grid",
        "layout"
      ]
    },
    {
      "id": "navigation",
      "title": "Navigation",
      "items": [
        "breadcrumb",
        "dropdown",
        "pagination",
        "sidemenu",
        "tabs"
      ]
    },
    {
      "id": "surfaces",
      "title": "Surfaces",
      "items": [
        "card",
        "divider",
        "drawer",
        "modal"
      ]
    }
  ],
  "components": [
    {
      "slug": "button",
      "name": "Button",
      "group": "Buttons",
      "status": "stable",
      "since": "0.3.4",
      "description": "Базовая кнопка UI Kit: варианты оформления, размеры, иконки и состояния загрузки/disabled.",
      "examples": [
        {
          "id": "primary",
          "title": "Primary",
          "description": "Базовый сценарий подтверждающего действия.",
          "code": "<Button variant={ButtonVariant.PRIMARY}>Сохранить</Button>",
          "layout": "inline",
          "themes": [
            "theme",
            "colorMode",
            "motion"
          ],
          "showCode": true
        },
        {
          "id": "with-icons",
          "title": "С иконками",
          "description": "Кнопка с иконкой в начале и конце текста.",
          "code": "<Button iconStart={<Icon name=\"IconExHome\" size={IconSize.MD} />} iconEnd={<Icon name=\"IconPlainerArrowRight\" size={IconSize.MD} />}>Открыть</Button>",
          "layout": "inline",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "loading",
          "title": "Состояние загрузки",
          "description": "Кнопка в loading-состоянии блокирует повторный клик.",
          "code": "<Button loading size={Size.MD}>Сохранить</Button>",
          "layout": "inline",
          "themes": [
            "theme",
            "motion"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "variant-matrix",
          "title": "Варианты кнопки",
          "columns": 3,
          "items": [
            {
              "id": "primary",
              "title": "Primary",
              "code": "<Button variant={ButtonVariant.PRIMARY}>Primary</Button>",
              "description": ""
            },
            {
              "id": "secondary",
              "title": "Secondary",
              "code": "<Button variant={ButtonVariant.SECONDARY}>Secondary</Button>",
              "description": ""
            },
            {
              "id": "outline",
              "title": "Outline",
              "code": "<Button variant={ButtonVariant.OUTLINE}>Outline</Button>",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "variant",
            "type": "ButtonVariant",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "iconStart",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "iconEnd",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "showTooltip",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "tooltipText",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "href",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "target",
            "type": "HTMLAttributeAnchorTarget",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "rel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "download",
            "type": "string | boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "loading",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "fullWidth",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "rounded",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "iconbutton",
      "name": "IconButton",
      "group": "Buttons",
      "status": "stable",
      "since": "0.3.4",
      "description": "Кнопка для действия, обозначенного одной иконкой. Используйте её в компактных панелях и рядом с контентом, где текстовая подпись не помещается.",
      "examples": [
        {
          "id": "default-action",
          "title": "Основное действие",
          "description": "Укажите доступное имя через aria-label: сама иконка обычно не передаёт назначение кнопки скринридеру.",
          "code": "<IconButton aria-label=\"Настройки\" icon={<Icon name=\"IconExSettings\" size={IconSize.MD} />} />",
          "layout": "",
          "themes": [],
          "showCode": true
        },
        {
          "id": "sizes-and-disabled",
          "title": "Размеры и отключённое состояние",
          "description": "Размер выбирайте по плотности интерфейса. Отключённая кнопка остаётся видимой, но не выполняет действие.",
          "code": "<>\n  <IconButton aria-label=\"Добавить\" size={Size.SM} icon={<Icon name=\"IconExCheck\" size={IconSize.SM} />} />\n  <IconButton aria-label=\"Удалить\" size={Size.MD} disabled icon={<Icon name=\"IconExTrash\" size={IconSize.MD} />} />\n</>",
          "layout": "",
          "themes": [],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "variants",
          "title": "Варианты",
          "columns": 2,
          "items": [
            {
              "id": "primary",
              "title": "PRIMARY",
              "code": "<IconButton aria-label=\"Избранное\" variant={ButtonVariant.PRIMARY} icon={<Icon name=\"IconExHeart\" size={IconSize.MD} />} />",
              "description": ""
            },
            {
              "id": "ghost",
              "title": "GHOST",
              "code": "<IconButton aria-label=\"Избранное\" variant={ButtonVariant.GHOST} icon={<Icon name=\"IconExHeart\" size={IconSize.MD} />} />",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "variant",
            "type": "ButtonVariant",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "icon",
            "type": "ReactNode",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "loading",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "fullWidth",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "rounded",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "showTooltip",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "tooltipText",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "accordion",
      "name": "Accordion",
      "group": "Data Display",
      "status": "stable",
      "since": "0.3.4",
      "description": "Раскрывающиеся секции: Accordion.Item, Accordion.Trigger и Accordion.Content. Управляет открытием через defaultOpen, allowMultiple и autoClose, поддерживает заголовок с подзаголовком, выравнивание содержимого и отключение внешних скруглений для встраивания в карточку.",
      "examples": [
        {
          "id": "single-item",
          "title": "Одна секция",
          "description": "Минимальный аккордеон: `Accordion.Item` с `position=\"start\"` замыкает скругления, `Accordion.Trigger` задаёт заголовок и подзаголовок.",
          "code": "<Accordion>\n  <Accordion.Item value=\"shipping\" position=\"start\">\n    <Accordion.Trigger title=\"Доставка\" subtitle=\"Сроки и стоимость\" />\n    <Accordion.Content>\n      По Москве — 1–2 дня, по России — 3–5 рабочих дней.\n    </Accordion.Content>\n  </Accordion.Item>\n</Accordion>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "multiple-items",
          "title": "Несколько секций",
          "description": "Позиции `start`, `center` и `last` отвечают за скругления по краям стека. По умолчанию открывать можно только одну секцию.",
          "code": "<Accordion>\n  <Accordion.Item value=\"basics\" position=\"start\">\n    <Accordion.Trigger title=\"Начало работы\" subtitle=\"Установка и настройка\" />\n    <Accordion.Content>Установите пакет и подключите провайдер темы.</Accordion.Content>\n  </Accordion.Item>\n  <Accordion.Item value=\"usage\" position=\"center\">\n    <Accordion.Trigger title=\"Использование\" subtitle=\"Базовые сценарии\" />\n    <Accordion.Content>Импортируйте компонент и передайте дочерние секции.</Accordion.Content>\n  </Accordion.Item>\n  <Accordion.Item value=\"deploy\" position=\"last\">\n    <Accordion.Trigger title=\"Публикация\" subtitle=\"Продакшен\" />\n    <Accordion.Content>Соберите проект и опубликуйте статику.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "allow-multiple",
          "title": "Несколько открытых секций",
          "description": "С `allowMultiple` секции раскрываются независимо друг от друга — удобно для сравнения содержимого.",
          "code": "<Accordion allowMultiple>\n  <Accordion.Item value=\"pro\" position=\"start\">\n    <Accordion.Trigger title=\"Преимущества\" subtitle=\"Можно открыть вместе с другими\" />\n    <Accordion.Content>Секции не закрывают друг друга.</Accordion.Content>\n  </Accordion.Item>\n  <Accordion.Item value=\"cons\" position=\"last\">\n    <Accordion.Trigger title=\"Ограничения\" subtitle=\"Независимое состояние\" />\n    <Accordion.Content>Каждая секция хранит своё состояние раскрытия.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "auto-close",
          "title": "Автозакрытие других секций",
          "description": "`autoClose` закрывает остальные секции при открытии новой и имеет приоритет над `allowMultiple`.",
          "code": "<Accordion autoClose>\n  <Accordion.Item value=\"one\" position=\"start\">\n    <Accordion.Trigger title=\"Первая секция\" subtitle=\"Откройте вторую\" />\n    <Accordion.Content>При открытии следующей секции эта закроется.</Accordion.Content>\n  </Accordion.Item>\n  <Accordion.Item value=\"two\" position=\"center\">\n    <Accordion.Trigger title=\"Вторая секция\" subtitle=\"Классическое поведение\" />\n    <Accordion.Content>Одновременно открыта только одна секция.</Accordion.Content>\n  </Accordion.Item>\n  <Accordion.Item value=\"three\" position=\"last\">\n    <Accordion.Trigger title=\"Третья секция\" subtitle=\"Как в FAQ\" />\n    <Accordion.Content>Подходит для FAQ и длинных списков.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "open-by-default",
          "title": "Раскрытая секция по умолчанию",
          "description": "`defaultOpen` раскрывает секцию со значением `default` — задайте элементу `value=\"default\"` или не указывайте `value`.",
          "code": "<Accordion defaultOpen>\n  <Accordion.Item value=\"default\" position=\"start\">\n    <Accordion.Trigger title=\"Открыто при монтировании\" subtitle=\"defaultOpen\" />\n    <Accordion.Content>Содержимое видно сразу после рендера.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "embedded",
          "title": "Встраивание без внешних скруглений",
          "description": "`firstItemBorderRadius` и `lastItemBorderRadius` в `false` убирают верхние и нижние скругления — аккордеон примыкает к краям внешней карточки.",
          "code": "<Accordion firstItemBorderRadius={false} lastItemBorderRadius={false}>\n  <Accordion.Item value=\"first\" position=\"start\">\n    <Accordion.Trigger title=\"Первая секция\" subtitle=\"Без верхнего скругления\" />\n    <Accordion.Content>Верхний край совпадает с краем контейнера.</Accordion.Content>\n  </Accordion.Item>\n  <Accordion.Item value=\"last\" position=\"last\">\n    <Accordion.Trigger title=\"Последняя секция\" subtitle=\"Без нижнего скругления\" />\n    <Accordion.Content>Нижний край совпадает с краем контейнера.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "alignment",
          "title": "Выравнивание",
          "columns": 3,
          "items": [
            {
              "id": "left",
              "title": "LEFT (по умолчанию)",
              "code": "<Accordion>\n  <Accordion.Item value=\"a\" position=\"start\">\n    <Accordion.Trigger title=\"Заголовок\" subtitle=\"Слева\" align=\"left\" />\n    <Accordion.Content align=\"left\">Текст по левому краю.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>",
              "description": ""
            },
            {
              "id": "center",
              "title": "CENTER",
              "code": "<Accordion>\n  <Accordion.Item value=\"a\" position=\"start\">\n    <Accordion.Trigger title=\"Заголовок\" subtitle=\"По центру\" align=\"center\" />\n    <Accordion.Content align=\"center\">Текст по центру.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>",
              "description": ""
            },
            {
              "id": "right",
              "title": "RIGHT",
              "code": "<Accordion>\n  <Accordion.Item value=\"a\" position=\"start\">\n    <Accordion.Trigger title=\"Заголовок\" subtitle=\"Справа\" align=\"right\" />\n    <Accordion.Content align=\"right\">Текст по правому краю.</Accordion.Content>\n  </Accordion.Item>\n</Accordion>",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "defaultOpen",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "allowMultiple",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "autoClose",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onChange",
            "type": "(isOpen: boolean) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "firstItemBorderRadius",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Если `false`, у первого элемента аккордеона убираются верхние скругления",
            "deprecated": false
          },
          {
            "name": "lastItemBorderRadius",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Если `false`, у последнего элемента аккордеона убираются нижние скругления",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "avatar",
      "name": "Avatar",
      "group": "Data Display",
      "status": "stable",
      "since": "0.3.4",
      "description": "Аватар пользователя: изображение, инициалы или произвольный `fallback`, бейдж с количеством сообщений, иконка состояния (`pin`, `sub`, `contact`, `like`, `close`) и подсказка с именем. Цвет фона для инициалов детерминированно вычисляется из `userName`, поэтому один и тот же пользователь всегда получает один и тот же оттенок.",
      "examples": [
        {
          "id": "initials",
          "title": "Инициалы из имени",
          "description": "Без `src` аватар показывает инициалы: две первые буквы одного слова или первые буквы двух первых слов. Цвет фона и его прозрачность зависят от `userName` и настройки темы `avatars.settings.backgroundAlpha`.",
          "code": "<Avatar userName=\"Иван Петров\" status=\"online\" messageCount={3} />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "sizes",
          "title": "Размеры",
          "description": "Пять размеров от `XS` до `XL`. Размер задаёт диаметр, кегль инициалов и размер бейджа — на `LG` и `XL` бейдж переходит на ступень больше.",
          "code": "<div style={{ display: \"flex\", gap: 12, alignItems: \"center\" }}>\n  <Avatar size=\"XS\" userName=\"Анна\" />\n  <Avatar size=\"SM\" userName=\"Борис\" />\n  <Avatar size=\"MD\" userName=\"Вера\" />\n  <Avatar size=\"LG\" userName=\"Глеб\" />\n  <Avatar size=\"XL\" userName=\"Дина\" />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "states",
          "title": "Состояния с иконкой",
          "description": "`state` подменяет угол аватара иконкой: `pin`, `sub`, `contact`, `like` и `unpin` показывают смысловую иконку, `close` — кнопку закрытия. Обработчик задаётся `onIconClick`, размер иконки берётся из размера аватара.",
          "code": "<div style={{ display: \"flex\", gap: 12, alignItems: \"center\" }}>\n  <Avatar userName=\"Анна\" state=\"pin\" status=\"online\" />\n  <Avatar userName=\"Борис\" state=\"sub\" status=\"danger\" />\n  <Avatar userName=\"Вера\" state=\"contact\" status=\"offline\" />\n  <Avatar userName=\"Глеб\" state=\"like\" status=\"online\" />\n  <Avatar userName=\"Дина\" state=\"unpin\" status=\"warning\" />\n  <Avatar userName=\"Егор\" state=\"close\" status=\"danger\" messageCount={2} />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "fallback",
          "title": "Запасной контент",
          "description": "Порядок выбора: `fallback` → инициалы из `userName` → первая буква `alt` → «U». В `fallback` можно передать любой узел, например иконку или эмодзи.",
          "code": "<div style={{ display: \"flex\", gap: 12, alignItems: \"center\" }}>\n  <Avatar alt=\"Мария\" />\n  <Avatar fallback=\"Я\" />\n  <Avatar fallback={<span style={{ fontSize: 20 }}>👤</span>} />\n  <Avatar />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "photo",
          "title": "Изображение",
          "description": "С `src` аватар показывает картинку, а `alt` берётся из `alt` или `userName`. Если изображение не загрузилось, `onError` переключает аватар на инициалы — отдельный обработчик не нужен.",
          "code": "<Avatar src=\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='96' height='96'><rect width='96' height='96' fill='%2379c4e8'/><circle cx='48' cy='34' r='15' fill='%23ffffff'/><ellipse cx='48' cy='86' rx='28' ry='24' fill='%23ffffff'/></svg>\" userName=\"Иван Петров\" size=\"LG\" status=\"online\" />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "message-badge",
          "title": "Бейдж с количеством сообщений",
          "description": "`messageCount` рисует бейдж в правом верхнем углу, цвет берётся из `status`. Бейдж форматирует число: 0–9 показываются как есть, всё больше 9 — как «9+» (так работает `formatBadgeDisplayContent` в `Badge`), поэтому точное количество на бейдже не читается. Бейдж вынесен за пределы контейнера с `overflow: hidden`, поэтому не обрезается.",
          "code": "<div style={{ display: \"flex\", gap: 16, alignItems: \"center\" }}>\n  <Avatar userName=\"Анна\" status=\"online\" messageCount={1} />\n  <Avatar userName=\"Борис\" status=\"danger\" messageCount={5} />\n  <Avatar userName=\"Вера\" status=\"warning\" messageCount={9} />\n  <Avatar userName=\"Глеб\" status=\"offline\" messageCount={12} />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "tooltip",
          "title": "Подсказка с именем",
          "description": "`showTooltip` оборачивает аватар в `Tooltip`. Текст выбирается по цепочке `tooltipText` → `userName` → `alt` → «Пользователь», поэтому имя подставляется автоматически.",
          "code": "<div style={{ display: \"flex\", gap: 16, alignItems: \"center\" }}>\n  <Avatar userName=\"Иван Петров\" showTooltip status=\"online\" messageCount={3} />\n  <Avatar userName=\"Иван Петров\" tooltipText=\"Администратор системы\" showTooltip status=\"danger\" />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "sizes",
          "title": "Размеры",
          "columns": 3,
          "items": [
            {
              "id": "xs",
              "title": "XS",
              "code": "<Avatar size=\"XS\" userName=\"Анна\" />",
              "description": ""
            },
            {
              "id": "sm",
              "title": "SM",
              "code": "<Avatar size=\"SM\" userName=\"Борис\" />",
              "description": ""
            },
            {
              "id": "md",
              "title": "MD (по умолчанию)",
              "code": "<Avatar size=\"MD\" userName=\"Вера\" />",
              "description": ""
            },
            {
              "id": "lg",
              "title": "LG",
              "code": "<Avatar size=\"LG\" userName=\"Глеб\" />",
              "description": ""
            },
            {
              "id": "xl",
              "title": "XL",
              "code": "<Avatar size=\"XL\" userName=\"Дина\" />",
              "description": ""
            }
          ]
        },
        {
          "id": "statuses",
          "title": "Статусы",
          "columns": 3,
          "items": [
            {
              "id": "online",
              "title": "ONLINE",
              "code": "<Avatar userName=\"Анна\" status=\"online\" messageCount={1} />",
              "description": ""
            },
            {
              "id": "offline",
              "title": "OFFLINE",
              "code": "<Avatar userName=\"Борис\" status=\"offline\" messageCount={4} />",
              "description": ""
            },
            {
              "id": "danger",
              "title": "DANGER",
              "code": "<Avatar userName=\"Вера\" status=\"danger\" messageCount={7} />",
              "description": ""
            },
            {
              "id": "warning",
              "title": "WARNING",
              "code": "<Avatar userName=\"Глеб\" status=\"warning\" messageCount={12} />",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "id",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "src",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "alt",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "fallback",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onClick",
            "type": "(id?: string) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "state",
            "type": "AvatarState",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "text",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "icon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "status",
            "type": "AvatarStatus",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "messageCount",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onIconClick",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "userName",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "showTooltip",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "tooltipText",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "cursor",
            "type": "\"default\" | \"pointer\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "avatargroup",
      "name": "AvatarGroup",
      "group": "Data Display",
      "status": "stable",
      "since": "0.3.4",
      "description": "Группа аватаров в одном из трёх вариантов раскладки: `stack` (наложение с перекрытием), `row` (в ряд с отступом) и `grid` (сетка 3×2). Аватары сверх `maxVisible` сворачиваются в счётчик «+N», по которому можно повесить обработчик. Все свойства `Avatar` задаются прямо в элементах массива `avatars`, а размер и подсказки группа задаёт общими пропами.",
      "examples": [
        {
          "id": "stack",
          "title": "Наложение (по умолчанию)",
          "description": "Вариант `stack` перекрывает аватары: каждый следующий сдвинут на отрицательный отступ и лежит выше предыдущего. Видны первые `maxVisible` (по умолчанию 3), остальные сворачиваются в счётчик «+4».",
          "code": "<AvatarGroup\n  maxVisible={3}\n  avatars={[\n    { userName: \"Анна Смирнова\", status: \"online\" },\n    { userName: \"Борис Петров\", status: \"online\" },\n    { userName: \"Вера Козлова\", status: \"offline\" },\n    { userName: \"Глеб Морозов\", status: \"warning\" },\n    { userName: \"Дина Волкова\", status: \"danger\" },\n    { userName: \"Егор Соколов\", status: \"online\" },\n    { userName: \"Жанна Лебедева\", status: \"offline\" },\n  ]}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "row",
          "title": "В ряд",
          "description": "Вариант `row` выстраивает аватары без перекрытия, отступ между ними задаёт `spacing` (по умолчанию 8 px). В отличие от `stack`, здесь нет наложения, поэтому видно бейджи и статусы всех аватаров.",
          "code": "<AvatarGroup\n  variant=\"row\"\n  spacing={12}\n  maxVisible={5}\n  avatars={[\n    { userName: \"Анна Смирнова\", status: \"online\" },\n    { userName: \"Борис Петров\", status: \"online\" },\n    { userName: \"Вера Козлова\", status: \"offline\" },\n    { userName: \"Глеб Морозов\", status: \"warning\" },\n    { userName: \"Дина Волкова\", status: \"danger\" },\n    { userName: \"Егор Соколов\", status: \"online\" },\n    { userName: \"Жанна Лебедева\", status: \"offline\" },\n  ]}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "grid",
          "title": "Сетка 3×2",
          "description": "Вариант `grid` раскладывает аватары по сетке 3 × 2 и игнорирует `maxVisible`: всегда видны 6 аватаров, остальные уходят в счётчик, который занимает следующую ячейку.",
          "code": "<AvatarGroup\n  variant=\"grid\"\n  avatars={[\n    { userName: \"Анна Смирнова\" },\n    { userName: \"Борис Петров\" },\n    { userName: \"Вера Козлова\" },\n    { userName: \"Глеб Морозов\" },\n    { userName: \"Дина Волкова\" },\n    { userName: \"Егор Соколов\" },\n    { userName: \"Жанна Лебедева\" },\n    { userName: \"Иван Кузнецов\" },\n  ]}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "visible-limit",
          "title": "Порог счётчика",
          "description": "Счётчик появляется только когда аватаров больше, чем `maxVisible`. Слева `maxVisible={1}` на трёх аватарах даёт «+2», справа все три помещаются и счётчика нет.",
          "code": "<div style={{ display: \"flex\", gap: 24, alignItems: \"center\" }}>\n  <AvatarGroup\n    maxVisible={1}\n    avatars={[\n      { userName: \"Анна Смирнова\" },\n      { userName: \"Борис Петров\" },\n      { userName: \"Вера Козлова\" },\n    ]}\n  />\n  <AvatarGroup\n    maxVisible={3}\n    avatars={[\n      { userName: \"Анна Смирнова\" },\n      { userName: \"Борис Петров\" },\n      { userName: \"Вера Козлова\" },\n    ]}\n  />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "sizes",
          "title": "Размеры",
          "description": "`size` задаёт диаметр всех аватаров группы и масштаб счётчика. Каждый аватар может переопределить размер своим `size` — тогда в одной группе окажутся разные диаметры.",
          "code": "<div style={{ display: \"flex\", gap: 24, alignItems: \"center\" }}>\n  <AvatarGroup size=\"SM\" maxVisible={3} avatars={[\n    { userName: \"Анна Смирнова\" },\n    { userName: \"Борис Петров\" },\n    { userName: \"Вера Козлова\" },\n    { userName: \"Глеб Морозов\" },\n  ]} />\n  <AvatarGroup size=\"MD\" maxVisible={3} avatars={[\n    { userName: \"Анна Смирнова\" },\n    { userName: \"Борис Петров\" },\n    { userName: \"Вера Козлова\" },\n    { userName: \"Глеб Морозов\" },\n  ]} />\n  <AvatarGroup size=\"LG\" maxVisible={3} avatars={[\n    { userName: \"Анна Смирнова\" },\n    { userName: \"Борис Петров\" },\n    { userName: \"Вера Козлова\" },\n    { userName: \"Глеб Морозов\" },\n  ]} />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "messages",
          "title": "Непрочитанные сообщения",
          "description": "Бейдж задаётся полем `messageCount` у аватара, цвет бейджа берётся из его `status`. Помните про форматирование: 0–9 показываются как есть, всё больше 9 — как «9+», поэтому 12 и 99 на бейдже неразличимы (подробности на странице `Avatar`).",
          "code": "<AvatarGroup\n  variant=\"row\"\n  spacing={16}\n  maxVisible={4}\n  avatars={[\n    { userName: \"Анна Смирнова\", status: \"online\", messageCount: 3 },\n    { userName: \"Борис Петров\", status: \"danger\", messageCount: 12 },\n    { userName: \"Вера Козлова\", status: \"warning\", messageCount: 99 },\n    { userName: \"Глеб Морозов\", status: \"offline\", messageCount: 1 },\n  ]}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "counter-click",
          "title": "Кликабельный счётчик",
          "description": "С `onCounterClick` счётчик становится кнопкой: получает `role=\"button\"`, попадает в порядок табуляции, активируется мышью, `Enter` и `Space`, а скринридер объявляет его как «Показать ещё N пользователей». Обработчик получает массив аватаров, которые не поместились.",
          "code": "<AvatarGroup\n  maxVisible={2}\n  avatars={[\n    { userName: \"Анна Смирнова\" },\n    { userName: \"Борис Петров\" },\n    { userName: \"Вера Козлова\" },\n    { userName: \"Глеб Морозов\" },\n  ]}\n  onCounterClick={(remaining) => console.log(\"Скрытые участники:\", remaining)}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "per-avatar",
          "title": "Настройки отдельного аватара",
          "description": "Пропсы группы действуют как значения по умолчанию: аватар может задать свой `size` или `showTooltip` и переопределить общее значение. Здесь средний аватар крупнее остальных и без подсказки.",
          "code": "<AvatarGroup\n  size=\"SM\"\n  maxVisible={3}\n  avatars={[\n    { userName: \"Анна Смирнова\" },\n    { userName: \"Борис Петров\", size: \"LG\", showTooltip: false },\n    { userName: \"Вера Козлова\" },\n  ]}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "variants",
          "title": "Раскладка",
          "columns": 3,
          "items": [
            {
              "id": "stack",
              "title": "stack",
              "code": "<AvatarGroup maxVisible={3} avatars={[{ userName: \"Анна Смирнова\" }, { userName: \"Борис Петров\" }, { userName: \"Вера Козлова\" }, { userName: \"Глеб Морозов\" }]} />",
              "description": ""
            },
            {
              "id": "row",
              "title": "row",
              "code": "<AvatarGroup variant=\"row\" spacing={12} maxVisible={3} avatars={[{ userName: \"Анна Смирнова\" }, { userName: \"Борис Петров\" }, { userName: \"Вера Козлова\" }, { userName: \"Глеб Морозов\" }]} />",
              "description": ""
            },
            {
              "id": "grid",
              "title": "grid",
              "code": "<AvatarGroup variant=\"grid\" avatars={[{ userName: \"Анна Смирнова\" }, { userName: \"Борис Петров\" }, { userName: \"Вера Козлова\" }, { userName: \"Глеб Морозов\" }]} />",
              "description": ""
            }
          ]
        },
        {
          "id": "sizes",
          "title": "Размер",
          "columns": 3,
          "items": [
            {
              "id": "sm",
              "title": "SM",
              "code": "<AvatarGroup size=\"SM\" maxVisible={3} avatars={[{ userName: \"Анна Смирнова\" }, { userName: \"Борис Петров\" }, { userName: \"Вера Козлова\" }, { userName: \"Глеб Морозов\" }]} />",
              "description": ""
            },
            {
              "id": "md",
              "title": "MD (по умолчанию)",
              "code": "<AvatarGroup size=\"MD\" maxVisible={3} avatars={[{ userName: \"Анна Смирнова\" }, { userName: \"Борис Петров\" }, { userName: \"Вера Козлова\" }, { userName: \"Глеб Морозов\" }]} />",
              "description": ""
            },
            {
              "id": "lg",
              "title": "LG",
              "code": "<AvatarGroup size=\"LG\" maxVisible={3} avatars={[{ userName: \"Анна Смирнова\" }, { userName: \"Борис Петров\" }, { userName: \"Вера Козлова\" }, { userName: \"Глеб Морозов\" }]} />",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "avatars",
            "type": "AvatarProps[]",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "variant",
            "type": "AvatarGroupVariant",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "maxVisible",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "spacing",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "showTooltip",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onCounterClick",
            "type": "(remainingAvatars: AvatarProps[]) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onAvatarSelect",
            "type": "(id: string) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "badge",
      "name": "Badge",
      "group": "Data Display",
      "status": "stable",
      "since": "0.3.4",
      "description": "Компактный индикатор: число, dot-режим, варианты палитры и размеры.",
      "examples": [
        {
          "id": "counter-default",
          "title": "Счётчик",
          "description": "Обычный бейдж с числом.",
          "code": "<Badge variant={BadgeVariant.DEFAULT}>3</Badge>",
          "layout": "inline",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "dot-mode",
          "title": "Dot-режим",
          "description": "Точка без текстового содержимого.",
          "code": "<Badge variant={BadgeVariant.DEFAULT_MAIN} isDot />",
          "layout": "inline",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "sizes",
          "title": "Размеры",
          "description": "Размеры от XS до LG для текстового бейджа.",
          "code": "<><Badge size={Size.XS}>XS</Badge><Badge size={Size.SM}>SM</Badge><Badge size={Size.MD}>MD</Badge><Badge size={Size.LG}>LG</Badge></>",
          "layout": "inline",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "variant-matrix",
          "title": "Варианты",
          "columns": 3,
          "items": [
            {
              "id": "default",
              "title": "Default",
              "code": "<Badge variant={BadgeVariant.DEFAULT}>3</Badge>",
              "description": ""
            },
            {
              "id": "outline",
              "title": "Outline",
              "code": "<Badge variant={BadgeVariant.OUTLINE}>3</Badge>",
              "description": ""
            },
            {
              "id": "warning",
              "title": "Warning",
              "code": "<Badge variant={BadgeVariant.WARNING}>3</Badge>",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "variant",
            "type": "BadgeVariant",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "isDot",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "rounded",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onClick",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "motionEnabled",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Включить анимации появления, пульса и смены размера (по умолчанию true)",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "carousel",
      "name": "Carousel",
      "group": "Data Display",
      "status": "stable",
      "since": "0.2.4",
      "description": "Карусель изображений и произвольного контента: слайды `Carousel.Slide` с изображением, подписью, оверлеями или своей вёрсткой. Поддерживает семь анимаций смены (slide, fade, scale, coverflow, flip, stack, parallax), стрелки, точки, миниатюры, полосу прогресса, автопрокрутку с паузой по наведению, свайп, полноэкранный просмотр, зацикливание и случайный порядок. Слайды можно задавать детьми или массивом `items`.",
      "examples": [
        {
          "id": "base",
          "title": "Базовая карусель",
          "description": "Стрелки и точки включены по умолчанию (`navigation=\"both\"`), `loop` зацикливает переходы. Область слайдов по умолчанию имеет соотношение `16 / 9`.",
          "code": "<Carousel aria-label=\"Галерея\" loop>\n  <Carousel.Slide slideLabel=\"Горы\">\n    <div\n      style={{\n        flex: 1,\n        display: \"flex\",\n        alignItems: \"center\",\n        justifyContent: \"center\",\n        color: \"#fff\",\n        fontSize: 22,\n        background: \"linear-gradient(135deg, #1e3a5f, #4a90d9)\",\n      }}\n    >\n      Горы\n    </div>\n    <Carousel.Caption>Горный пейзаж на рассвете</Carousel.Caption>\n  </Carousel.Slide>\n  <Carousel.Slide slideLabel=\"Лес\">\n    <div\n      style={{\n        flex: 1,\n        display: \"flex\",\n        alignItems: \"center\",\n        justifyContent: \"center\",\n        color: \"#fff\",\n        fontSize: 22,\n        background: \"linear-gradient(135deg, #1b4332, #40916c)\",\n      }}\n    >\n      Лес\n    </div>\n    <Carousel.Caption>Тропа в хвойном лесу</Carousel.Caption>\n  </Carousel.Slide>\n</Carousel>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "controls",
          "title": "Расположение контролов",
          "description": "`dotsPosition=\"outer\"` выносит точки под область слайдов, `navigation=\"arrows\"` оставляет только стрелки, `navigation=\"none\"` убирает видимые контролы, сохраняя клавиатуру и свайп.",
          "code": "<Carousel\n  aria-label=\"Галерея с внешними точками\"\n  navigation=\"both\"\n  dotsPosition=\"outer\"\n  loop\n>\n  <Carousel.Slide slideLabel=\"Первый\">\n    <div style={{ flex: 1, background: \"#1e3a5f\" }} />\n  </Carousel.Slide>\n  <Carousel.Slide slideLabel=\"Второй\">\n    <div style={{ flex: 1, background: \"#1b4332\" }} />\n  </Carousel.Slide>\n</Carousel>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "animations",
          "title": "Анимация смены",
          "description": "`animation` задаёт эффект перехода: горизонтальный сдвиг, затухание, масштаб, 3D coverflow, flip, stack или slide с parallax-слоями. `animationDuration` управляет длительностью, при `prefers-reduced-motion` переход отключается.",
          "code": "<Carousel aria-label=\"Карусель с затуханием\" animation=\"fade\" loop>\n  <Carousel.Slide slideLabel=\"Первый\">\n    <div style={{ flex: 1, background: \"#1e3a5f\" }}>Первый</div>\n  </Carousel.Slide>\n  <Carousel.Slide slideLabel=\"Второй\">\n    <div style={{ flex: 1, background: \"#1b4332\" }}>Второй</div>\n  </Carousel.Slide>\n</Carousel>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "autoplay",
          "title": "Автопрокрутка",
          "description": "`autoplay` и `autoplayInterval` включают автоматическую смену. `pauseOnHover` и `pauseOnFocus` останавливают её при наведении и фокусе, а `showAutoplayProgress` показывает линейный прогресс до следующего слайда и кнопку паузы.",
          "code": "<Carousel\n  aria-label=\"Автоматическая галерея\"\n  autoplay\n  autoplayInterval={3000}\n  pauseOnHover\n  pauseOnFocus\n  showAutoplayProgress\n  loop\n>\n  <Carousel.Slide slideLabel=\"Первый\">\n    <div style={{ flex: 1, background: \"#1e3a5f\" }}>Первый</div>\n  </Carousel.Slide>\n  <Carousel.Slide slideLabel=\"Второй\">\n    <div style={{ flex: 1, background: \"#1b4332\" }}>Второй</div>\n  </Carousel.Slide>\n</Carousel>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "progress",
          "title": "Полоса прогресса",
          "description": "`showProgressBar` рисует сегментированную полосу по числу слайдов; `progressBarPosition` выбирает положение поверх слайдов или под ними. Полоса декоративная, а текущий слайд объявляется через `aria-label` группы.",
          "code": "<Carousel\n  aria-label=\"Галерея с полосой прогресса\"\n  showProgressBar\n  progressBarPosition=\"outer\"\n  loop\n>\n  <Carousel.Slide slideLabel=\"Первый\">\n    <div style={{ flex: 1, background: \"#1e3a5f\" }}>Первый</div>\n  </Carousel.Slide>\n  <Carousel.Slide slideLabel=\"Второй\">\n    <div style={{ flex: 1, background: \"#1b4332\" }}>Второй</div>\n  </Carousel.Slide>\n</Carousel>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "captions",
          "title": "Подписи слайдов",
          "description": "`Carousel.Caption` показывает подпись под содержимым слайда. `showCaption={false}` скрывает все подписи, не удаляя их из разметки слайда — так подпись перестаёт занимать место, но остаётся в данных для колбэков.",
          "code": "<Carousel aria-label=\"Галерея без подписей\" showCaption={false} loop>\n  <Carousel.Slide slideLabel=\"Первый\">\n    <div style={{ flex: 1, background: \"#1e3a5f\" }} />\n    <Carousel.Caption>Скрытая подпись</Carousel.Caption>\n  </Carousel.Slide>\n  <Carousel.Slide slideLabel=\"Второй\">\n    <div style={{ flex: 1, background: \"#1b4332\" }} />\n    <Carousel.Caption>Скрытая подпись</Carousel.Caption>\n  </Carousel.Slide>\n</Carousel>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "vertical",
          "title": "Вертикальная карусель",
          "description": "`orientation=\"vertical\"` меняет направление прокрутки и стрелок на вертикальное. Без `aspectRatio` задайте `height`, иначе область схлопнется по содержимому. Клавиши `↑`/`↓` и `←`/`→` работают в обеих ориентациях.",
          "code": "<div style={{ maxWidth: 480 }}>\n  <Carousel aria-label=\"Вертикальная галерея\" orientation=\"vertical\" height={360}>\n    <Carousel.Slide slideLabel=\"Первый\">\n      <div style={{ flex: 1, background: \"#1e3a5f\" }}>Первый</div>\n    </Carousel.Slide>\n    <Carousel.Slide slideLabel=\"Второй\">\n      <div style={{ flex: 1, background: \"#1b4332\" }}>Второй</div>\n    </Carousel.Slide>\n  </Carousel>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "controlled",
          "title": "Управляемый активный слайд",
          "description": "`activeIndex` и `onActiveIndexChange` переводят карусель в управляемый режим: активный слайд задаётся снаружи. Альтернатива — `activeSlideId` / `defaultSlideId`, когда нужен стабильный идентификатор `<Carousel.Slide slideId>`, а не позиция.",
          "code": "<Carousel aria-label=\"Управляемая галерея\" activeIndex={1} loop>\n  <Carousel.Slide slideLabel=\"Первый\">\n    <div style={{ flex: 1, background: \"#1e3a5f\" }}>Первый</div>\n  </Carousel.Slide>\n  <Carousel.Slide slideLabel=\"Второй\">\n    <div style={{ flex: 1, background: \"#1b4332\" }}>Второй</div>\n  </Carousel.Slide>\n</Carousel>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "fullscreen",
          "title": "Полноэкранный просмотр",
          "description": "`fullscreen` добавляет кнопку разворота активного слайда. Оверлей с `role=\"dialog\"` закрывается по `Escape`, кнопке закрытия и клику по затемнению, навигация стрелками и `loop` внутри него сохраняются.",
          "code": "<Carousel aria-label=\"Галерея с полноэкранным просмотром\" fullscreen loop>\n  <Carousel.Slide slideLabel=\"Первый\">\n    <div style={{ flex: 1, background: \"#1e3a5f\" }}>Первый</div>\n  </Carousel.Slide>\n  <Carousel.Slide slideLabel=\"Второй\">\n    <div style={{ flex: 1, background: \"#1b4332\" }}>Второй</div>\n  </Carousel.Slide>\n</Carousel>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "random",
          "title": "Случайный порядок",
          "description": "`random` перемешивает слайды при монтировании и при смене набора, `randomSeed` делает перемешивание воспроизводимым. Перемешивается только порядок отображения — индексы в `onActiveIndexChange` идут по исходному массиву.",
          "code": "<Carousel aria-label=\"Карусель со случайным порядком\" random randomSeed={7} loop>\n  <Carousel.Slide slideLabel=\"Первый\">\n    <div style={{ flex: 1, background: \"#1e3a5f\" }}>Первый</div>\n  </Carousel.Slide>\n  <Carousel.Slide slideLabel=\"Второй\">\n    <div style={{ flex: 1, background: \"#1b4332\" }}>Второй</div>\n  </Carousel.Slide>\n  <Carousel.Slide slideLabel=\"Третий\">\n    <div style={{ flex: 1, background: \"#0077b6\" }}>Третий</div>\n  </Carousel.Slide>\n</Carousel>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "animation",
          "title": "Анимация",
          "columns": 2,
          "items": [
            {
              "id": "slide",
              "title": "Slide",
              "code": "<Carousel aria-label=\"Slide\" animation=\"slide\" />",
              "description": ""
            },
            {
              "id": "fade",
              "title": "Fade",
              "code": "<Carousel aria-label=\"Fade\" animation=\"fade\" />",
              "description": ""
            },
            {
              "id": "scale",
              "title": "Scale",
              "code": "<Carousel aria-label=\"Scale\" animation=\"scale\" />",
              "description": ""
            },
            {
              "id": "coverflow",
              "title": "Coverflow",
              "code": "<Carousel aria-label=\"Coverflow\" animation=\"coverflow\" />",
              "description": ""
            },
            {
              "id": "flip",
              "title": "Flip",
              "code": "<Carousel aria-label=\"Flip\" animation=\"flip\" />",
              "description": ""
            },
            {
              "id": "stack",
              "title": "Stack",
              "code": "<Carousel aria-label=\"Stack\" animation=\"stack\" />",
              "description": ""
            },
            {
              "id": "parallax",
              "title": "Parallax",
              "code": "<Carousel aria-label=\"Parallax\" animation=\"parallax\" />",
              "description": ""
            }
          ]
        },
        {
          "id": "navigation",
          "title": "Навигация",
          "columns": 2,
          "items": [
            {
              "id": "both",
              "title": "Стрелки и точки",
              "code": "<Carousel aria-label=\"Стрелки и точки\" navigation=\"both\" />",
              "description": ""
            },
            {
              "id": "arrows",
              "title": "Только стрелки",
              "code": "<Carousel aria-label=\"Только стрелки\" navigation=\"arrows\" />",
              "description": ""
            },
            {
              "id": "dots",
              "title": "Только точки",
              "code": "<Carousel aria-label=\"Только точки\" navigation=\"dots\" />",
              "description": ""
            },
            {
              "id": "none",
              "title": "Без контролов",
              "code": "<Carousel aria-label=\"Без контролов\" navigation=\"none\" />",
              "description": ""
            }
          ]
        },
        {
          "id": "dots-position",
          "title": "Положение точек",
          "columns": 2,
          "items": [
            {
              "id": "inner",
              "title": "Поверх слайда",
              "code": "<Carousel aria-label=\"Точки поверх\" dotsPosition=\"inner\" />",
              "description": ""
            },
            {
              "id": "outer",
              "title": "Под слайдом",
              "code": "<Carousel aria-label=\"Точки под слайдом\" dotsPosition=\"outer\" />",
              "description": ""
            }
          ]
        },
        {
          "id": "size",
          "title": "Размер контролов",
          "columns": 2,
          "items": [
            {
              "id": "sm",
              "title": "SM",
              "code": "<Carousel aria-label=\"SM\" size=\"SM\" />",
              "description": ""
            },
            {
              "id": "md",
              "title": "MD (по умолчанию)",
              "code": "<Carousel aria-label=\"MD\" size=\"MD\" />",
              "description": ""
            },
            {
              "id": "lg",
              "title": "LG",
              "code": "<Carousel aria-label=\"LG\" size=\"LG\" />",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "activeIndex",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "defaultActiveIndex",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onActiveIndexChange",
            "type": "(activeIndex: number) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onSlideChange",
            "type": "(event: CarouselSlideChangeEvent) => void",
            "required": false,
            "defaultValue": "",
            "description": "Колбэк смены активного слайда с id, индексом и соседними слайдами",
            "deprecated": false
          },
          {
            "name": "onSlideClick",
            "type": "(event: CarouselSlideClickEvent) => void",
            "required": false,
            "defaultValue": "",
            "description": "Колбэк клика по области слайда",
            "deprecated": false
          },
          {
            "name": "onThumbnailClick",
            "type": "(event: CarouselSlideClickEvent) => void",
            "required": false,
            "defaultValue": "",
            "description": "Колбэк клика по миниатюре (превью) слайда",
            "deprecated": false
          },
          {
            "name": "onTitleClick",
            "type": "(event: CarouselSlideClickEvent) => void",
            "required": false,
            "defaultValue": "",
            "description": "Колбэк клика по заголовку слайда (`Carousel.Caption`)",
            "deprecated": false
          },
          {
            "name": "random",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Случайный порядок отображения слайдов (перемешивание при монтировании и смене набора)",
            "deprecated": false
          },
          {
            "name": "loop",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "animation",
            "type": "CarouselAnimation",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "animationDuration",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "navigation",
            "type": "CarouselNavigation",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "dotsPosition",
            "type": "CarouselDotsPosition",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "thumbnails",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Полоса миниатюр под основной областью",
            "deprecated": false
          },
          {
            "name": "thumbnailHeight",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Высота миниатюры в px",
            "deprecated": false
          },
          {
            "name": "showCaption",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Показывать подписи слайдов (`Carousel.Caption`)",
            "deprecated": false
          },
          {
            "name": "fullscreen",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Включить полноэкранный просмотр активного слайда",
            "deprecated": false
          },
          {
            "name": "fullscreenOpenAriaLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Подпись кнопки открытия полноэкранного режима",
            "deprecated": false
          },
          {
            "name": "fullscreenCloseAriaLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Подпись кнопки закрытия полноэкранного режима",
            "deprecated": false
          },
          {
            "name": "onFullscreenChange",
            "type": "(isFullscreenOpen: boolean) => void",
            "required": false,
            "defaultValue": "",
            "description": "Колбэк смены состояния полноэкранного режима",
            "deprecated": false
          },
          {
            "name": "activeSlideId",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Управляемый slideId активного слайда",
            "deprecated": false
          },
          {
            "name": "defaultSlideId",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "slideId активного слайда по умолчанию (uncontrolled)",
            "deprecated": false
          },
          {
            "name": "onActiveSlideIdChange",
            "type": "(activeSlideId: string) => void",
            "required": false,
            "defaultValue": "",
            "description": "Колбэк смены activeSlideId",
            "deprecated": false
          },
          {
            "name": "visibleSlidesRange",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Радиус видимых слайдов вокруг активного (lazy render); undefined — все слайды",
            "deprecated": false
          },
          {
            "name": "preloadAdjacentSlides",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Предзагружать изображения соседних слайдов",
            "deprecated": false
          },
          {
            "name": "randomSeed",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Seed для детерминированного shuffle при random=true",
            "deprecated": false
          },
          {
            "name": "keyboardEnabled",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Включить навигацию с клавиатуры на основной карусели",
            "deprecated": false
          },
          {
            "name": "previousSlideAriaLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "aria-label кнопки «предыдущий слайд»",
            "deprecated": false
          },
          {
            "name": "nextSlideAriaLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "aria-label кнопки «следующий слайд»",
            "deprecated": false
          },
          {
            "name": "dotsListAriaLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "aria-label списка точек",
            "deprecated": false
          },
          {
            "name": "slideDotAriaLabel",
            "type": "(slideIndex: number, slideCount: number) => string",
            "required": false,
            "defaultValue": "",
            "description": "aria-label кнопки точки",
            "deprecated": false
          },
          {
            "name": "autoplayPauseAriaLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "aria-label кнопки паузы автопрокрутки",
            "deprecated": false
          },
          {
            "name": "autoplayPlayAriaLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "aria-label кнопки запуска автопрокрутки",
            "deprecated": false
          },
          {
            "name": "fullscreenOverlayAriaLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "aria-label полноэкранного оверлея",
            "deprecated": false
          },
          {
            "name": "fullscreenCounterAriaLabel",
            "type": "(activeIndex: number, slideCount: number) => string",
            "required": false,
            "defaultValue": "",
            "description": "Текст счётчика слайдов в fullscreen",
            "deprecated": false
          },
          {
            "name": "orientation",
            "type": "CarouselOrientation",
            "required": false,
            "defaultValue": "",
            "description": "Ориентация карусели: горизонтальная или вертикальная",
            "deprecated": false
          },
          {
            "name": "showProgressBar",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Показывать сегментированную полоску прогресса слайдов",
            "deprecated": false
          },
          {
            "name": "progressBarPosition",
            "type": "CarouselProgressBarPosition",
            "required": false,
            "defaultValue": "",
            "description": "Расположение полоски прогресса",
            "deprecated": false
          },
          {
            "name": "progressBarAriaLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "aria-label полоски прогресса для screen readers",
            "deprecated": false
          },
          {
            "name": "showAutoplayProgress",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Линейный прогресс до следующего слайда при autoplay",
            "deprecated": false
          },
          {
            "name": "showAutoplayCountdown",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Показывать обратный отсчёт в секундах рядом с прогрессом autoplay",
            "deprecated": false
          },
          {
            "name": "autoplayProgressAriaLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "aria-label линейного прогресса autoplay",
            "deprecated": false
          },
          {
            "name": "parallax",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Включить parallax-эффект слоёв слайда (фон медленнее, оверлеи быстрее)",
            "deprecated": false
          },
          {
            "name": "parallaxBackgroundRatio",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Коэффициент parallax фона по умолчанию (0…1, медленнее слайда)",
            "deprecated": false
          },
          {
            "name": "parallaxForegroundRatio",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Кoэффициент parallax переднего плана по умолчанию (>1, быстрее слайда)",
            "deprecated": false
          },
          {
            "name": "autoplay",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "autoplayInterval",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "pauseOnHover",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "pauseOnFocus",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "swipeEnabled",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "aspectRatio",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "height",
            "type": "string | number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "aria-label",
            "type": "string",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "items",
            "type": "CarouselItemDefinition[]",
            "required": false,
            "defaultValue": "",
            "description": "Слайды из данных: при непустом массиве рендерятся как **Carousel.Slide** с теми же полями;\n**children** для списка слайдов не используется.",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "chip",
      "name": "Chip",
      "group": "Data Display",
      "status": "stable",
      "since": "0.2.6",
      "description": "Компактная капсула для тега, фильтра или выбранного значения: текст, иконки по краям, `badge` со числом и кнопка удаления через `onClose`. Внутри `Chips` чип становится вариантом выбора: `selectionMode` задаёт одиночный или множественный режим, а стрелки клавиатуры переключают фокус между чипами.",
      "examples": [
        {
          "id": "base",
          "title": "Базовый чип",
          "description": "Минимальный `Chip` — это капсула с текстом. Без `onClick`, `onClose` и группы чип неинтерактивен и рендерится как `span`.",
          "code": "<Chip>Текст чипа</Chip>",
          "layout": "inline",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "appearance",
          "title": "Заливка и выбранное состояние",
          "description": "`appearance` выбирает между мягкой заливкой `filled` и обводкой `outline`. `selected` включает акцентный цвет и применяется вне группы или как переопределение.",
          "code": "<div style={{ display: \"flex\", gap: 8, flexWrap: \"wrap\" }}>\n  <Chip appearance=\"filled\">filled</Chip>\n  <Chip appearance=\"outline\">outline</Chip>\n  <Chip selected>selected</Chip>\n  <Chip selected appearance=\"outline\">selected outline</Chip>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "icons-badge",
          "title": "Иконки и счётчик",
          "description": "`leftIcon` и `rightIcon` вставляют иконку перед текстом и после него, `badge` показывает число через `Badge` (значение `0` не выводится). Слоты иконок помечены `aria-hidden`, поэтому смысл должен нести текст.",
          "code": "<div style={{ display: \"flex\", gap: 8, flexWrap: \"wrap\" }}>\n  <Chip leftIcon={<Icon name=\"IconExCopy\" size=\"xs\" />}>Копировать</Chip>\n  <Chip badge={5}>С бейджем</Chip>\n  <Chip leftIcon={<Icon name=\"IconExCopy\" size=\"xs\" />} badge={3} selected>\n    Всё сразу\n  </Chip>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "closable",
          "title": "Удаление",
          "description": "`onClose` добавляет кнопку-крестик с подписью «Удалить «текст»». Клик по ней не всплывает как выбор чипа. Если передан `rightIcon`, он скрывается — кнопка удаления занимает правый край.",
          "code": "<div style={{ display: \"flex\", gap: 8, flexWrap: \"wrap\" }}>\n  <Chip onClose={() => {}}>Токен 1</Chip>\n  <Chip onClose={() => {}} selected>Токен 2</Chip>\n  <Chip disabled onClose={() => {}}>Недоступен</Chip>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "truncated",
          "title": "Обрезка и подсказка",
          "description": "Текст всегда обрезается по `maxWidth`. С `tooltipWhenTruncated` при фактической обрезке появляется `Tooltip`; подпись берётся из `tooltipContent` или из строкового `children`.",
          "code": "<Chip maxWidth={140} tooltipWhenTruncated onClose={() => {}}>\n  Длинная подпись чипа для обрезки\n</Chip>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "single",
          "title": "Группа с одиночным выбором",
          "description": "`selectionMode=\"single\"` превращает `Chips` в `radiogroup`: выбран ровно один чип, повторный клик не снимает выбор. Без `value` группа неконтролируемая — `defaultValue` задаёт стартовое значение, а переключение работает само.",
          "code": "<Chips selectionMode=\"single\" defaultValue=\"filter\">\n  <Chip value=\"filter\">Фильтр</Chip>\n  <Chip value=\"sort\">Сортировка</Chip>\n  <Chip value=\"view\">Вид</Chip>\n</Chips>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "multiple",
          "title": "Множественный выбор",
          "description": "`selectionMode=\"multiple\"` даёт набор переключателей: `value` — массив выбранных идентификаторов, повторный клик снимает выбор. Дефолты `size`, `appearance` и `color` задаются на группе и наследуются чипами.",
          "code": "<Chips selectionMode=\"multiple\" defaultValue={[\"react\"]} appearance=\"outline\" color=\"success\">\n  <Chip value=\"react\">React</Chip>\n  <Chip value=\"vue\">Vue</Chip>\n  <Chip value=\"svelte\">Svelte</Chip>\n</Chips>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "layout-only",
          "title": "Группа без выбора",
          "description": "`selectionMode=\"none\"` оставляет только раскладку: чипы не выбираются, но сохраняют собственные `onClose`, `onClick` и `badge` — удобно для списка тегов или активных фильтров.",
          "code": "<Chips selectionMode=\"none\" style={{ display: \"flex\", gap: 8, flexWrap: \"wrap\" }}>\n  <Chip onClose={() => {}}>Токен 1</Chip>\n  <Chip onClose={() => {}}>Токен 2</Chip>\n  <Chip badge={2}>Токен 3</Chip>\n</Chips>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "appearance",
          "title": "Вид заливки",
          "columns": 3,
          "items": [
            {
              "id": "filled",
              "title": "filled (по умолчанию)",
              "code": "<Chip appearance=\"filled\">filled</Chip>",
              "description": ""
            },
            {
              "id": "outline",
              "title": "outline",
              "code": "<Chip appearance=\"outline\">outline</Chip>",
              "description": ""
            }
          ]
        },
        {
          "id": "sizes",
          "title": "Размер",
          "columns": 3,
          "items": [
            {
              "id": "sm",
              "title": "SM (по умолчанию)",
              "code": "<Chip size=\"SM\">SM</Chip>",
              "description": ""
            },
            {
              "id": "md",
              "title": "MD",
              "code": "<Chip size=\"MD\">MD</Chip>",
              "description": ""
            }
          ]
        },
        {
          "id": "colors",
          "title": "Акцент выбранного",
          "columns": 3,
          "items": [
            {
              "id": "primary",
              "title": "primary",
              "code": "<Chip selected color=\"primary\">primary</Chip>",
              "description": ""
            },
            {
              "id": "success",
              "title": "success",
              "code": "<Chip selected color=\"success\">success</Chip>",
              "description": ""
            },
            {
              "id": "error",
              "title": "error",
              "code": "<Chip selected color=\"error\">error</Chip>",
              "description": ""
            },
            {
              "id": "custom",
              "title": "произвольный CSS-цвет",
              "code": "<Chip selected color=\"#9c27b0\">custom</Chip>",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "appearance",
            "type": "ChipAppearance",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "selected",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "leftIcon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "rightIcon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "badge",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onClose",
            "type": "(event: MouseEvent<HTMLButtonElement, MouseEvent>) => void",
            "required": false,
            "defaultValue": "",
            "description": "Удаление чипа. Клик по крестику не всплывает как выбор.",
            "deprecated": false
          },
          {
            "name": "onClick",
            "type": "MouseEventHandler<HTMLElement>",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "value",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Идентификатор значения в группе `Chips`",
            "deprecated": false
          },
          {
            "name": "tooltipWhenTruncated",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "tooltipContent",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "maxWidth",
            "type": "string | number",
            "required": false,
            "defaultValue": "",
            "description": "Максимальная ширина чипа (часто вместе с `tooltipWhenTruncated`)",
            "deprecated": false
          },
          {
            "name": "as",
            "type": "\"span\" | \"button\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "color",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Акцент выбранного чипа: пресет темы или CSS-цвет. Default: `primary`.\nВ группе перекрывает дефолт `Chips.color`.",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "datagrid",
      "name": "DataGrid",
      "group": "Data Display",
      "status": "beta",
      "since": "0.3.4",
      "description": "Таблица с сортировкой, пагинацией, выбором строк и расширяемой конфигурацией колонок.",
      "examples": [
        {
          "id": "basic-grid",
          "title": "Базовая таблица",
          "description": "Минимальный grid с колонками и строками.",
          "code": "<DataGrid\n  tableId=\"employees-grid\"\n  columns={[\n    { field: 'name', headerName: 'Имя', sortable: true },\n    { field: 'role', headerName: 'Роль', sortable: true },\n    { field: 'status', headerName: 'Статус' },\n  ]}\n  rows={[\n    { id: 'u-1', name: 'Анна Иванова', role: 'Designer', status: 'Active' },\n    { id: 'u-2', name: 'Иван Петров', role: 'Frontend', status: 'Pending' },\n    { id: 'u-3', name: 'Мария Смирнова', role: 'QA', status: 'Active' },\n  ]}\n  totalRows={3}\n  size={Size.MD}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "with-row-selection",
          "title": "Выбор строк",
          "description": "Показывает колонку выбора и множественный выбор.",
          "code": "<DataGrid\n  tableId=\"employees-grid-selection\"\n  columns={[\n    { field: 'name', headerName: 'Имя', sortable: true },\n    { field: 'role', headerName: 'Роль', sortable: true },\n    { field: 'status', headerName: 'Статус' },\n  ]}\n  rows={[\n    { id: 'u-1', name: 'Анна Иванова', role: 'Designer', status: 'Active' },\n    { id: 'u-2', name: 'Иван Петров', role: 'Frontend', status: 'Pending' },\n    { id: 'u-3', name: 'Мария Смирнова', role: 'QA', status: 'Active' },\n  ]}\n  totalRows={3}\n  displayRowSelectionColumn\n  multiselect\n  size={Size.MD}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "tableId",
            "type": "string",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "columns",
            "type": "readonly DataGridColumn<Row, ColumnColorKey>[]",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "rows",
            "type": "readonly Row[]",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "totalRows",
            "type": "number",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "getRowId",
            "type": "(row: Row) => string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "displayRowSelectionColumn",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "multiselect",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "selectedIds",
            "type": "ReadonlySet<string> | readonly string[]",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "disabledIds",
            "type": "ReadonlySet<string> | readonly string[]",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onRowSelectionChange",
            "type": "(nextIds: string[], reason: \"row\" | \"header\" | \"clear\") => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onRowClick",
            "type": "(row: Row, event: MouseEvent<HTMLTableRowElement, MouseEvent>) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onRowDoubleClick",
            "type": "(row: Row, event: MouseEvent<HTMLTableRowElement, MouseEvent>) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "paginationModel",
            "type": "DataGridPaginationModel",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onPaginationChange",
            "type": "(model: DataGridPaginationModel) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "paginationVariant",
            "type": "\"default\" | \"compact\"",
            "required": false,
            "defaultValue": "",
            "description": "Режим отображения номеров страниц в подвале (`TablePagination`)",
            "deprecated": false
          },
          {
            "name": "paginationToolbarAlign",
            "type": "TablePaginationToolbarAlign",
            "required": false,
            "defaultValue": "",
            "description": "Выравнивание футера пагинации (селект размера страницы + номера страниц)",
            "deprecated": false
          },
          {
            "name": "paginationToolbarReverse",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Обратный порядок элементов в строке футера пагинации",
            "deprecated": false
          },
          {
            "name": "showRowsPerPageSelect",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Показать селект «строк на странице» в подвале (см. `TablePagination`)",
            "deprecated": false
          },
          {
            "name": "showPageJump",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Поле «перейти к странице» слева от плашки страниц",
            "deprecated": false
          },
          {
            "name": "labelPageJump",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Подпись перед полем номера страницы",
            "deprecated": false
          },
          {
            "name": "rowsPerPageSelectVariant",
            "type": "\"default\" | \"compact\"",
            "required": false,
            "defaultValue": "",
            "description": "Сокращённый вид селектора размера страницы",
            "deprecated": false
          },
          {
            "name": "paginationMode",
            "type": "DataGridPaginationMode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "rowsPerPageOptions",
            "type": "number[]",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "sortModel",
            "type": "DataGridSortModel",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onSortChange",
            "type": "(model: DataGridSortModel) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "multiColumnSort",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Сортировка по нескольким колонкам: модель — массив `DataGridSortCriterion` по приоритету (см. `sortModel`)",
            "deprecated": false
          },
          {
            "name": "stickyHeader",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Липкая шапка при вертикальном скролле.\nБез `scrollAreaMaxHeight` — `position: sticky` у заголовков. С `scrollAreaMaxHeight` — split-layout:\n`headerToolbar` и заголовки колонок вне скролла строк; горизонтально прокручиваются только колонки (синхронизация `scrollLeft` с телом).",
            "deprecated": false
          },
          {
            "name": "scrollAreaMaxHeight",
            "type": "string | number",
            "required": false,
            "defaultValue": "",
            "description": "Макс. высота прокручиваемой области **строк** (`tbody`); число трактуется как пиксели.\nПробрасывается в `TableContainerScroll`. Вместе со `stickyHeader` включает split-layout;\nпагинация остаётся под таблицей, вне вертикального скролла.",
            "deprecated": false
          },
          {
            "name": "horizontalScroll",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Горизонтальный скролл при широкой сетке (`table-layout: fixed` при ресайзе колонок).\n`false` — колонки по ширине карточки. В split-layout горизонтальная полоса только у тела.",
            "deprecated": false
          },
          {
            "name": "tableHeaderVariant",
            "type": "DataGridTableHeaderVariant",
            "required": false,
            "defaultValue": "",
            "description": "Тон фона шапки (`thead`) и панели `headerToolbar`: `default` — `theme.tables.header.background`;\n`card` — `theme.tables.shell.background` (визуально как белая карточка).",
            "deprecated": false
          },
          {
            "name": "tableHeaderBackground",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Произвольный цвет фона шапки и панели иконок (`headerToolbar`), например `#f5f5f5` или `color-mix(...)`.\nНепустая строка перекрывает `tableHeaderVariant`.",
            "deprecated": false
          },
          {
            "name": "striped",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Зебра в `tbody`; по умолчанию в `DataGrid` включена (`true`). Для фона строк как у карточки — `false`.",
            "deprecated": false
          },
          {
            "name": "columnDividers",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Тонкие вертикальные разделители между колонками; по умолчанию `true` (прокидывается в `Table`)",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "Масштаб строк, шрифтов и контролов выбора",
            "deprecated": false
          },
          {
            "name": "headerMaxLines",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Максимум строк текста в заголовке каждой колонки данных (сортировка — через `TableSortLabel.maxLines`)",
            "deprecated": false
          },
          {
            "name": "dataStatus",
            "type": "DataGridDataStatus",
            "required": false,
            "defaultValue": "",
            "description": "Статус данных таблицы: `loading`, `ready`, `error`.\nУстаревший `isLoading={true}` эквивалентен `dataStatus=\"loading\"`.",
            "deprecated": false
          },
          {
            "name": "loadingDisplay",
            "type": "DataGridLoadingDisplay",
            "required": false,
            "defaultValue": "",
            "description": "Вариант отображения загрузки: `overlay` (спиннер поверх таблицы) или `skeleton` (строки-заглушки в `tbody`).\nПри `skeleton` и непустых `rows` автоматически используется `overlay`.",
            "deprecated": false
          },
          {
            "name": "skeletonRowCount",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Число строк-скелетонов при `loadingDisplay=\"skeleton\"`; иначе — `paginationModel.pageSize` или 8.",
            "deprecated": false
          },
          {
            "name": "isLoading",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Устаревший флаг: то же, что `dataStatus=\"loading\"`. Предпочтительно `dataStatus`.",
            "deprecated": false
          },
          {
            "name": "error",
            "type": "unknown",
            "required": false,
            "defaultValue": "",
            "description": "Ошибка загрузки (текст для блока ошибки и `renderErrorState`)",
            "deprecated": false
          },
          {
            "name": "errorStateTitle",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Заголовок встроенного блока ошибки",
            "deprecated": false
          },
          {
            "name": "errorStateDescription",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Пояснение блока ошибки; по умолчанию — сообщение из `error`",
            "deprecated": false
          },
          {
            "name": "onRetry",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "Повтор запроса: кнопка в блоке ошибки; если не задан, но есть `refetch`, используется он",
            "deprecated": false
          },
          {
            "name": "errorStateRetryLabel",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Подпись кнопки повтора в блоке ошибки",
            "deprecated": false
          },
          {
            "name": "renderErrorState",
            "type": "(error: unknown, retry?: () => void) => ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Кастомный блок ошибки вместо встроенного (`error`, `onRetry` / `refetch`)",
            "deprecated": false
          },
          {
            "name": "renderLoadingOverlay",
            "type": "() => ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Кастомный оверлей при `loadingDisplay=\"overlay\"`",
            "deprecated": false
          },
          {
            "name": "statusMessage",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Информационное сообщение над строками (при `dataStatus=\"ready\"`).\nДля полного контроля — `renderStatusMessage`.",
            "deprecated": false
          },
          {
            "name": "statusMessageVariant",
            "type": "DataGridStatusMessageVariant",
            "required": false,
            "defaultValue": "",
            "description": "Тон полосы `statusMessage`: `info`, `warning`, `success`",
            "deprecated": false
          },
          {
            "name": "renderStatusMessage",
            "type": "() => ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Свой рендер полосы сообщения над данными",
            "deprecated": false
          },
          {
            "name": "rowBackgroundColorByStatus",
            "type": "(row: Row) => string",
            "required": false,
            "defaultValue": "",
            "description": "Цвет фона строки; например по статусу из `row` (возвращает CSS-цвет)",
            "deprecated": false
          },
          {
            "name": "rowColorMap",
            "type": "Readonly<Partial<Record<RowColorKey, TableColorResolver>>>",
            "required": false,
            "defaultValue": "",
            "description": "Карта ключ → цвет фона строки. В `rows` передаётся ключ (`rowColor` по умолчанию),\nзначение резолвится через эту карту и палитру UI-kit.",
            "deprecated": false
          },
          {
            "name": "rowColorField",
            "type": "string | keyof Row",
            "required": false,
            "defaultValue": "",
            "description": "Имя поля строки с ключом цвета (по умолчанию `rowColor`).\nИспользуется после `rowBackgroundColorByStatus`, если тот не вернул цвет.",
            "deprecated": false
          },
          {
            "name": "columnColorMap",
            "type": "Readonly<Partial<Record<ColumnColorKey, TableColorResolver>>>",
            "required": false,
            "defaultValue": "",
            "description": "Карта ключ → цвет фона колонки. В `columns[].columnColor` передаётся ключ,\nзначение резолвится через эту карту и палитру UI-kit.",
            "deprecated": false
          },
          {
            "name": "expandedRowIds",
            "type": "ReadonlySet<string> | readonly string[]",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "getRowExpandable",
            "type": "(row: Row) => boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "getExpandedRowDataStatus",
            "type": "(row: Row) => DataGridExpandedRowDataStatus",
            "required": false,
            "defaultValue": "",
            "description": "Статус данных под раскрывающейся строкой. Если не задан, подстрока считается в состоянии `ready`,\nлибо загрузкой управляет только `getExpandedRowLoading`.",
            "deprecated": false
          },
          {
            "name": "getExpandedRowLoading",
            "type": "(row: Row) => boolean",
            "required": false,
            "defaultValue": "",
            "description": "Загрузка только области раскрытия (не перекрывает всю таблицу, в отличие от `isLoading`).\nИгнорируется, если передан `getExpandedRowDataStatus`.",
            "deprecated": false
          },
          {
            "name": "onExpandedRowOpen",
            "type": "(row: Row) => void",
            "required": false,
            "defaultValue": "",
            "description": "Вызывается при развороте строки (удобно запустить ленивую подгрузку по `row.id`)",
            "deprecated": false
          },
          {
            "name": "onExpandedRowChange",
            "type": "(params: DataGridExpandedRowChangeParams) => void",
            "required": false,
            "defaultValue": "",
            "description": "Клик по кнопке раскрытия строки: уведомление родителя о новом состоянии.\nВ `params` передаются `rowId`, флаг `expanded` для этой строки и полный массив `expandedIds` после операции.\nПри контролируемом `expandedRowIds` обновляйте состояние родителя из этого колбэка; при неконтролируемом (`expandedRowIds` не передан)\nвнутренний набор раскрытых строк обновит сам `DataGrid` после вызова колбэка.\nСтарое имя `onRowCollapseChange` удалено — используйте только этот колбэк.",
            "deprecated": false
          },
          {
            "name": "renderExpandedRow",
            "type": "(row: Row, context: DataGridExpandedRowRenderContext) => ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "renderRowWrapper",
            "type": "(params: DataGridRenderRowWrapperParams<Row>) => ReactElement<unknown, string | JSXElementConstructor<any>>",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "renderCell",
            "type": "(params: DataGridRenderCellParams<Row>) => ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "enableColumnDrag",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onColumnDragStart",
            "type": "(params: DataGridColumnDragStartParams) => void",
            "required": false,
            "defaultValue": "",
            "description": "Старт перетаскивания заголовка (индекс и поле колонки)",
            "deprecated": false
          },
          {
            "name": "onColumnDragEnd",
            "type": "(fromIndex: number, toIndex: number) => void",
            "required": false,
            "defaultValue": "",
            "description": "Успешный drop: индексы в текущем порядке `columns` до перестройки массива родителем",
            "deprecated": false
          },
          {
            "name": "onColumnOrderChange",
            "type": "(params: DataGridColumnOrderChangeParams) => void",
            "required": false,
            "defaultValue": "",
            "description": "То же перемещение, что и `onColumnDragEnd`, плюс `field` переносимой колонки",
            "deprecated": false
          },
          {
            "name": "onColumnDragCancel",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "Drag колонки завершён без смены позиции (drop на ту же колонку или отпускание вне цели)",
            "deprecated": false
          },
          {
            "name": "enableColumnResize",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Ручка на правом краю заголовка колонки; ширину храните в `columns[].width`, обновляя по `onColumnResize`.\nВключает у `<table>` раскладку `table-layout: fixed`, чтобы при перетаскивании не пересчитывались ширины остальных колонок; для предсказуемости задавайте `width` данным колонкам.",
            "deprecated": false
          },
          {
            "name": "onColumnResizeStart",
            "type": "(params: DataGridColumnResizeProgressParams) => void",
            "required": false,
            "defaultValue": "",
            "description": "Начало жеста: исходная ширина в px",
            "deprecated": false
          },
          {
            "name": "onColumnResizeChange",
            "type": "(params: DataGridColumnResizeProgressParams) => void",
            "required": false,
            "defaultValue": "",
            "description": "Перетаскивание ручки: предпросмотр ширины в px",
            "deprecated": false
          },
          {
            "name": "onColumnResize",
            "type": "(params: DataGridColumnResizeParams) => void",
            "required": false,
            "defaultValue": "",
            "description": "Вызывается после отпускания ручки; передайте обновлённые `columns` с новым `width` (число px)",
            "deprecated": false
          },
          {
            "name": "onColumnResizeEnd",
            "type": "(params: DataGridColumnResizeEndParams) => void",
            "required": false,
            "defaultValue": "",
            "description": "Конец жеста: `committed` — отпускание без отмены (`pointerup`); `onColumnResize` вызывается только при `committed && onColumnResize`",
            "deprecated": false
          },
          {
            "name": "columnResizeMaxWidthPx",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Верхняя граница ширины при ресайзе (по умолчанию 2000px)",
            "deprecated": false
          },
          {
            "name": "enableRowDrag",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onRowDragStart",
            "type": "(params: DataGridRowDragStartParams) => void",
            "required": false,
            "defaultValue": "",
            "description": "Старт перетаскивания строки за ручку (индекс на текущей странице и id строки)",
            "deprecated": false
          },
          {
            "name": "onRowDragEnd",
            "type": "(orderedIds: string[]) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onRowDragCancel",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "Drop на ту же строку или отпускание вне цели без смены порядка",
            "deprecated": false
          },
          {
            "name": "onColumnFilterClick",
            "type": "(params: DataGridColumnFilterClickParams) => void",
            "required": false,
            "defaultValue": "",
            "description": "Клик по кнопке фильтра у колонки с `filterable: true`",
            "deprecated": false
          },
          {
            "name": "headerToolbar",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Слот «подшапки»: строка в `thead` **выше** строки с названиями колонок; одна ячейка на всю ширину (`colSpan`).\nПередавайте ряд `IconButton`, группы действий и т.п. (настройки, экспорт, история изменений, документация).\nВ split-layout (`scrollAreaMaxHeight`) панель фиксирована по ширине карточки и не участвует в горизонтальном скролле колонок.",
            "deprecated": false
          },
          {
            "name": "headerToolbarAlign",
            "type": "\"center\" | \"start\" | \"end\" | \"space-between\"",
            "required": false,
            "defaultValue": "",
            "description": "Выравнивание содержимого `headerToolbar` по горизонтали (`justify-content` у flex-контейнера).",
            "deprecated": false
          },
          {
            "name": "headerToolbarAriaLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Краткая подпись для доступности (`aria-label` у контейнера с `role=\"toolbar\"`).\nЕсли не задана, используется нейтральная подпись по умолчанию в компоненте.",
            "deprecated": false
          },
          {
            "name": "refetch",
            "type": "() => void | Promise<void>",
            "required": false,
            "defaultValue": "",
            "description": "Обновление данных: при передаче в `headerToolbar` показывается кнопка с иконкой обновления.",
            "deprecated": false
          },
          {
            "name": "isRefetching",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Состояние загрузки для кнопки `refetch` (`loading` у **IconButton**)",
            "deprecated": false
          },
          {
            "name": "onResetFilters",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "Сброс всех фильтров: при передаче в `headerToolbar` показывается кнопка-фильтр.\nПодсветка «фильтры применены» — через `hasActiveFilters`.\nПеред вызовом колбэка показывается модалка подтверждения (**Modal**).",
            "deprecated": false
          },
          {
            "name": "hasActiveFilters",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Есть ли применённые фильтры (заливка кнопки сброса, как `filterApplied` у колонки)",
            "deprecated": false
          },
          {
            "name": "resetFiltersConfirmTexts",
            "type": "{ title?: string; description?: string; confirmLabel?: string; cancelLabel?: string; }",
            "required": false,
            "defaultValue": "",
            "description": "Тексты модалки подтверждения сброса фильтров (`title`, `description`, `confirmLabel`, `cancelLabel`).\nЕсли не заданы — используются значения по умолчанию на русском языке.",
            "deprecated": false
          },
          {
            "name": "excelExport",
            "type": "DataGridExcelExportConfig<Row>",
            "required": false,
            "defaultValue": "",
            "description": "Выгрузка в Excel (`.xls`, SpreadsheetML без внешних библиотек).\nПри передаче `dataFetcher` в `headerToolbar` показывается кнопка; по клику — модалка диапазона страниц.",
            "deprecated": false
          },
          {
            "name": "emptyStateTitle",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Заголовок пустого состояния (`rows` пустой или не передан); по умолчанию «Ничего не найдено»",
            "deprecated": false
          },
          {
            "name": "emptyStateDescription",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Пояснение пустого состояния; по умолчанию «По заданным критериям ничего не найдено»",
            "deprecated": false
          },
          {
            "name": "renderEmptyState",
            "type": "() => ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Полностью свой блок пустого состояния вместо встроенного",
            "deprecated": false
          },
          {
            "name": "hideFooter",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "elevated",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "shellVariant",
            "type": "TableShellVariant",
            "required": false,
            "defaultValue": "",
            "description": "`embedded` — без бордера и фона оболочки (вложение в **Card** с `padding`; у грида `elevated={false}`).",
            "deprecated": false
          },
          {
            "name": "shellInset",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Внутренние отступы оболочки на белом фоне (см. `TableContainer.shellInset`).\nПрокидывается в `TableContainer`.",
            "deprecated": false
          },
          {
            "name": "shellInsetPadding",
            "type": "string | number",
            "required": false,
            "defaultValue": "",
            "description": "Внутренний отступ вокруг блока с сеткой (число — px)",
            "deprecated": false
          },
          {
            "name": "surfaceBackgrounds",
            "type": "TableSurfaceBackgroundsInput",
            "required": false,
            "defaultValue": "",
            "description": "Прозрачные фоны по частям таблицы или `'transparent'` для всех поверхностей.\nУдобно, когда таблица должна принять фон родительского контейнера.",
            "deprecated": false
          },
          {
            "name": "tableAriaLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "style",
            "type": "CSSProperties",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "progress",
      "name": "Progress",
      "group": "Data Display",
      "status": "stable",
      "since": "0.3.4",
      "description": "Индикатор выполнения: линейный, круговой, с информационным блоком, степпер, буфер и сегменты. Семь вариантов через `variant`, четыре статуса (`await`, `loading`, `success`, `error`) с автоподбором цвета из темы, неопределённый режим `indeterminate`, галочка при завершении, оценка времени и скорость, пауза и повтор при ошибке.",
      "examples": [
        {
          "id": "linear",
          "title": "Линейный прогресс",
          "description": "Базовый вариант: `value` из `max` (по умолчанию 100), подпись через `label`, проценты справа — `showValueLabel`.",
          "code": "<Progress value={64} label=\"Загрузка файла\" showValueLabel />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "circle",
          "title": "Круговой прогресс",
          "description": "`variant=\"circle\"` рисует кольцо: диаметр берётся из `size`, значение — в центре. При 100% и `showCheckmarkOnComplete` вместо числа появляется галочка.",
          "code": "<Progress variant=\"circle\" value={72} label=\"Спринт 12\" size={Size.MD} showCheckmarkOnComplete />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "circle-info",
          "title": "Круг с информационным блоком",
          "description": "`variant=\"circle-info\"` добавляет справа карточку: `info.title`, `info.value` и `info.description`. Если `info.value` не задан, подставляется форматированное значение прогресса.",
          "code": "<Progress\n  variant=\"circle-info\"\n  value={84}\n  size={Size.MD}\n  info={{ title: \"OKR: Выручка\", description: \"8 из 10 инициатив завершено\" }}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "statuses",
          "title": "Статусы",
          "description": "`status` задаёт цвет из темы: `await` — серый, `loading` — акцентный с пульсацией и спиннером, `success` — зелёный, `error` — красный. `applyStatusColorsToText` распространяет цвет на подпись и проценты. Статус `success` подставляется автоматически при 100%.",
          "code": "<div style={{ display: \"flex\", flexDirection: \"column\", gap: 16 }}>\n  <Progress value={20} label=\"Ожидание\" status=\"await\" />\n  <Progress value={60} label=\"Загрузка\" status=\"loading\" />\n  <Progress value={100} label=\"Готово\" status=\"success\" />\n  <Progress value={45} label=\"Ошибка\" status=\"error\" applyStatusColorsToText />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "stepper",
          "title": "Степпер",
          "description": "`variant=\"stepper\"` делит полосу на число шагов из `steps` и заполняет её по `activeStep`. `showAllSteps` показывает весь список с отметками, `stepperOrientation=\"vertical\"` разворачивает его, `onStepClick` делает шаги кликабельными.",
          "code": "<Progress\n  variant=\"stepper\"\n  activeStep={1}\n  size={Size.MD}\n  steps={[\n    { id: \"cart\", label: \"Корзина\", description: \"Товары и промокод\" },\n    { id: \"payment\", label: \"Оплата\", description: \"Карта или счёт\" },\n    { id: \"done\", label: \"Готово\", description: \"Подтверждение заказа\" },\n  ]}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "buffer",
          "title": "Буфер и сегменты",
          "description": "`variant=\"buffer\"` рисует второй, приглушённый слой по `bufferValue` — как у видео. `variant=\"segmented\"` собирает полосу из кусков `segments` с собственным цветом и подписью у каждого.",
          "code": "<div style={{ display: \"flex\", flexDirection: \"column\", gap: 24 }}>\n  <Progress variant=\"buffer\" value={60} bufferValue={80} label=\"Загрузка видео\" size={Size.MD} />\n  <Progress\n    variant=\"segmented\"\n    label=\"Прогресс по категориям\"\n    segments={[\n      { value: 30, color: \"#2e9e5b\", label: \"Завершено\" },\n      { value: 80, color: \"#e0a52b\", label: \"В процессе\" },\n      { value: 100, color: \"#d5dbe6\", label: \"Ожидание\" },\n    ]}\n  />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "sizes",
          "title": "Размеры",
          "columns": 2,
          "items": [
            {
              "id": "xs",
              "title": "XS",
              "code": "<Progress value={50} label=\"XS\" size={Size.XS} />",
              "description": ""
            },
            {
              "id": "sm",
              "title": "SM",
              "code": "<Progress value={50} label=\"SM\" size={Size.SM} />",
              "description": ""
            },
            {
              "id": "md",
              "title": "MD",
              "code": "<Progress value={50} label=\"MD\" size={Size.MD} />",
              "description": ""
            },
            {
              "id": "lg",
              "title": "LG",
              "code": "<Progress value={50} label=\"LG\" size={Size.LG} />",
              "description": ""
            }
          ]
        },
        {
          "id": "colors",
          "title": "Цвет и заливка",
          "columns": 2,
          "items": [
            {
              "id": "custom",
              "title": "CUSTOM",
              "code": "<Progress value={55} label=\"Кастомные цвета\" trackColor=\"#dfe7f5\" progressColor=\"#6c4cf1\" />",
              "description": ""
            },
            {
              "id": "gradient",
              "title": "GRADIENT",
              "code": "<Progress value={75} label=\"Градиент\" showGradient status=\"loading\" />",
              "description": ""
            },
            {
              "id": "indeterminate",
              "title": "INDETERMINATE",
              "code": "<Progress label=\"Подключение...\" indeterminate />",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "value",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Текущее значение прогресса (0-100). Для варианта stepper рассчитывается автоматически на основе activeStep",
            "deprecated": false
          },
          {
            "name": "max",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Максимальное значение прогресса (по умолчанию 100)",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "Размер компонента (XS, SM, MD, LG, XL). Влияет на высоту линейного варианта и диаметр кругового",
            "deprecated": false
          },
          {
            "name": "variant",
            "type": "ProgressVariant",
            "required": false,
            "defaultValue": "",
            "description": "Вариант отображения: linear - линейный, circle - круговой, circle-info - круговой с информацией, stepper - степпер линейный, stepper-circle - степпер круговой",
            "deprecated": false
          },
          {
            "name": "thickness",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Толщина заливки/штриха (для кругового варианта)",
            "deprecated": false
          },
          {
            "name": "circleSize",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Диаметр кругового прогресса",
            "deprecated": false
          },
          {
            "name": "trackColor",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Пользовательский цвет фона трека",
            "deprecated": false
          },
          {
            "name": "progressColor",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Пользовательский цвет прогресса",
            "deprecated": false
          },
          {
            "name": "showValueLabel",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Показать подпись со значением процента",
            "deprecated": false
          },
          {
            "name": "label",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Кастомная подпись/лейбл",
            "deprecated": false
          },
          {
            "name": "info",
            "type": "ProgressInfoBlock",
            "required": false,
            "defaultValue": "",
            "description": "Блок дополнительной информации (используется в circle-info)",
            "deprecated": false
          },
          {
            "name": "formatValue",
            "type": "(value: number, max: number) => ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Кастомное форматирование отображаемого значения",
            "deprecated": false
          },
          {
            "name": "showCheckmarkOnComplete",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Показывать галочку при завершении загрузки (100%) в круговом варианте",
            "deprecated": false
          },
          {
            "name": "status",
            "type": "\"await\" | \"loading\" | \"success\" | \"error\"",
            "required": false,
            "defaultValue": "",
            "description": "Состояние прогресса: await - ожидание, loading - загрузка, success - успешно завершено, error - ошибка",
            "deprecated": false
          },
          {
            "name": "applyStatusColorsToText",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Применять цвета статуса к тексту (тайтл и проценты). Если false, текст использует стандартные цвета из темы",
            "deprecated": false
          },
          {
            "name": "onStatusChange",
            "type": "(status: \"await\" | \"loading\" | \"success\" | \"error\") => void",
            "required": false,
            "defaultValue": "",
            "description": "Колбек, вызываемый при изменении статуса",
            "deprecated": false
          },
          {
            "name": "steps",
            "type": "ProgressStep[]",
            "required": false,
            "defaultValue": "",
            "description": "Массив шагов для варианта stepper",
            "deprecated": false
          },
          {
            "name": "activeStep",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Индекс активного шага (начинается с 0)",
            "deprecated": false
          },
          {
            "name": "showNextStepInfo",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Показывать информацию о следующем шаге",
            "deprecated": false
          },
          {
            "name": "onComplete",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "Колбек, вызываемый при достижении 100% прогресса",
            "deprecated": false
          },
          {
            "name": "indeterminate",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Включить неопределенный режим прогресса (бесконечная анимация без конкретного значения)",
            "deprecated": false
          },
          {
            "name": "animated",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Включить анимации для изменения значения и цвета",
            "deprecated": false
          },
          {
            "name": "animationDuration",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Длительность анимации в миллисекундах",
            "deprecated": false
          },
          {
            "name": "customStatusIcon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Кастомная иконка для статуса (вместо стандартной галочки при завершении)",
            "deprecated": false
          },
          {
            "name": "showStatusIcon",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Показывать иконку статуса",
            "deprecated": false
          },
          {
            "name": "statusLabels",
            "type": "{ await?: string; loading?: string; success?: string; error?: string; }",
            "required": false,
            "defaultValue": "",
            "description": "Кастомные тексты статусов",
            "deprecated": false
          },
          {
            "name": "estimatedTime",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Оставшееся время до завершения (в секундах)",
            "deprecated": false
          },
          {
            "name": "speed",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Скорость прогресса (например, \"2.5 MB/s\")",
            "deprecated": false
          },
          {
            "name": "trackClassName",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Класс для стилизации трека",
            "deprecated": false
          },
          {
            "name": "fillClassName",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Класс для стилизации заливки",
            "deprecated": false
          },
          {
            "name": "style",
            "type": "CSSProperties",
            "required": false,
            "defaultValue": "",
            "description": "Inline стили для корневого элемента",
            "deprecated": false
          },
          {
            "name": "onStepClick",
            "type": "(stepIndex: number, step: ProgressStep) => void",
            "required": false,
            "defaultValue": "",
            "description": "Колбек, вызываемый при клике на шаг в степпере",
            "deprecated": false
          },
          {
            "name": "showGradient",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Показывать градиент для прогресс-бара",
            "deprecated": false
          },
          {
            "name": "showPercentage",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Показывать процент отдельно от значения (для более гибкого управления)",
            "deprecated": false
          },
          {
            "name": "bufferValue",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Значение буфера для варианта buffer (0-100)",
            "deprecated": false
          },
          {
            "name": "onRetry",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "Колбек для повтора при ошибке",
            "deprecated": false
          },
          {
            "name": "onPause",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "Колбек для паузы/возобновления",
            "deprecated": false
          },
          {
            "name": "paused",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Состояние паузы",
            "deprecated": false
          },
          {
            "name": "segments",
            "type": "{ value: number; color: string; label?: ReactNode; }[]",
            "required": false,
            "defaultValue": "",
            "description": "Сегменты для варианта segmented. Массив объектов с value (0-100) и color",
            "deprecated": false
          },
          {
            "name": "showAllSteps",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Показывать все шаги одновременно в степпере (не только текущий и следующий)",
            "deprecated": false
          },
          {
            "name": "stepperOrientation",
            "type": "\"horizontal\" | \"vertical\"",
            "required": false,
            "defaultValue": "",
            "description": "Ориентация степпера: 'horizontal' (по умолчанию) или 'vertical'",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "rating",
      "name": "Rating",
      "group": "Data Display",
      "status": "stable",
      "since": "0.3.4",
      "description": "Оценка по шкале в четырёх визуальных вариантах: `icons` (звёзды с частичной заливкой), `bar` (полоса), `faces` (лица настроения) и `dots` (точки). Работает контролируемо через `value` и неконтролируемо через `defaultValue`, поддерживает дробный шаг `precision`, произвольный верх шкалы `max`, режимы `readOnly` и `disabled`, а также сброс значения повторным кликом при `clearable`.",
      "examples": [
        {
          "id": "base",
          "title": "Базовый рейтинг",
          "description": "По умолчанию это `icons` с пятью звёздами и шагом 1. Без `value` компонент неконтролируемый: `defaultValue` задаёт стартовую оценку, а клик и стрелки клавиатуры меняют её самостоятельно.",
          "code": "<Rating defaultValue={3} />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "variants",
          "title": "Четыре визуальных варианта",
          "description": "`variant` переключает представление: `icons` — звёзды с частичной заливкой, `bar` — полоса, `faces` — лица настроения, `dots` — сегменты. Логика значения, клавиатура и `onChange` у всех вариантов общие.",
          "code": "<div style={{ display: \"flex\", flexDirection: \"column\", gap: 16 }}>\n  <Rating variant={RatingVariant.BAR} defaultValue={3} />\n  <Rating variant={RatingVariant.FACES} defaultValue={3} />\n  <Rating variant={RatingVariant.DOTS} defaultValue={3} />\n  <Rating variant={RatingVariant.ICONS} defaultValue={3} />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "precision",
          "title": "Дробный шаг",
          "description": "`precision={0.5}` делит каждую звезду на две зоны и разрешает оценки вида 2.5. Значение округляется к ближайшему шагу, а `showValueLabel` выводит число рядом со шкалой.",
          "code": "<Rating precision={0.5} defaultValue={2.5} showValueLabel />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "max",
          "title": "Своя шкала",
          "description": "`max` задаёт верх шкалы: здесь десять звёзд и оценка 7 из 10. Для варианта `faces` набор из пяти лиц равномерно пересобирается под нужное количество.",
          "code": "<Rating max={10} defaultValue={7} showValueLabel />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "colors",
          "title": "Цветовые шкалы",
          "description": "`colorScale` управляет заливкой. `default` — обычный акцентный цвет темы, `traffic` — интерполяция по шкале «плохо → хорошо», массив цветов задаёт собственные опорные точки. У варианта `bar` шкала `traffic` включена по умолчанию.",
          "code": "<div style={{ display: \"flex\", flexDirection: \"column\", gap: 16 }}>\n  <Rating variant=\"bar\" colorScale=\"default\" defaultValue={3} />\n  <Rating variant=\"bar\" colorScale=\"traffic\" defaultValue={3} />\n  <Rating variant=\"dots\" colorScale={[\"#d92d20\", \"#f79009\", \"#12b76a\"]} defaultValue={4} />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "readonly-disabled",
          "title": "Только чтение и блокировка",
          "description": "`readOnly` убирает взаимодействие, но оставляет семантику значения: корень получает `role=\"img\"` и подпись «Оценка N из M». `disabled` дополнительно гасит цвета, но роли и подписи не оставляет — для отображения готовой оценки используйте `readOnly`.",
          "code": "<div style={{ display: \"flex\", gap: 32, alignItems: \"center\" }}>\n  <Rating value={4} readOnly />\n  <Rating defaultValue={4} disabled />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "faces-range",
          "title": "Диапазон у лиц",
          "description": "У варианта `faces` включён `highlightSelectedOnly`: подсвечивается только точно выбранное лицо. С `highlightSelectedOnly={false}` подсвечивается весь диапазон до выбранной оценки, а остальные лица приглушаются.",
          "code": "<Rating variant=\"faces\" defaultValue={5} highlightSelectedOnly={false} />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "clearable",
          "title": "Сброс значения",
          "description": "С `clearable` повторный клик (или `Enter` на выбранной радиокнопке) по текущей оценке сбрасывает её в `null`. В подписи значения появляется «—», а `onChange` получает `null`.",
          "code": "<Rating defaultValue={4} clearable showValueLabel />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "variants",
          "title": "Вариант",
          "columns": 3,
          "items": [
            {
              "id": "icons",
              "title": "icons (по умолчанию)",
              "code": "<Rating variant=\"icons\" defaultValue={3} />",
              "description": ""
            },
            {
              "id": "bar",
              "title": "bar",
              "code": "<Rating variant=\"bar\" defaultValue={3} />",
              "description": ""
            },
            {
              "id": "faces",
              "title": "faces",
              "code": "<Rating variant=\"faces\" defaultValue={3} />",
              "description": ""
            },
            {
              "id": "dots",
              "title": "dots",
              "code": "<Rating variant=\"dots\" defaultValue={3} />",
              "description": ""
            }
          ]
        },
        {
          "id": "sizes",
          "title": "Размер",
          "columns": 3,
          "items": [
            {
              "id": "sm",
              "title": "SM",
              "code": "<Rating size=\"SM\" defaultValue={3} />",
              "description": ""
            },
            {
              "id": "md",
              "title": "MD (по умолчанию)",
              "code": "<Rating size=\"MD\" defaultValue={3} />",
              "description": ""
            },
            {
              "id": "lg",
              "title": "LG",
              "code": "<Rating size=\"LG\" defaultValue={3} />",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "variant",
            "type": "RatingVariant | \"icons\" | \"bar\" | \"faces\" | \"dots\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "value",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "defaultValue",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onChange",
            "type": "(value: number) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onHoverChange",
            "type": "(value: number) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "max",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "precision",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "readOnly",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "name",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "getLabelText",
            "type": "(value: number) => string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "showValueLabel",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "clearable",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "icon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "emptyIcon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "highlightSelectedOnly",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "colorScale",
            "type": "RatingColorScale | \"default\" | \"traffic\" | string[]",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "aria-label",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "table",
      "name": "Table",
      "group": "Data Display",
      "status": "stable",
      "since": "0.3.4",
      "description": "Примитив таблицы: `Table` и секции `TableHead`, `TableBody`, `TableFooter` в оболочке `TableContainer`. Плотность, зебра, липкая шапка и цвета строк задаются пропами.",
      "examples": [
        {
          "id": "basic-table",
          "title": "Базовая таблица",
          "description": "`TableContainer` с тенью, горизонтальный скролл через `TableContainerScroll`, шапка и две строки.",
          "code": "<TableContainer elevated>\n  <TableContainerScroll>\n    <Table size=\"md\" aria-label=\"Сотрудники\">\n      <TableHead>\n        <TableRow>\n          <TableCell>Имя</TableCell>\n          <TableCell>Роль</TableCell>\n        </TableRow>\n      </TableHead>\n      <TableBody>\n        <TableRow>\n          <TableCell>Анна Иванова</TableCell>\n          <TableCell>Designer</TableCell>\n        </TableRow>\n        <TableRow>\n          <TableCell>Иван Петров</TableCell>\n          <TableCell>Frontend</TableCell>\n        </TableRow>\n      </TableBody>\n    </Table>\n  </TableContainerScroll>\n</TableContainer>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "striped-compact",
          "title": "Зебра и плотность",
          "description": "`striped` включает чередование фона строк, `size=\"sm\"` уменьшает вертикальные отступы ячеек.",
          "code": "<TableContainer elevated>\n  <TableContainerScroll>\n    <Table size=\"sm\" striped aria-label=\"Плотная таблица\">\n      <TableHead>\n        <TableRow>\n          <TableCell>Имя</TableCell>\n          <TableCell>Роль</TableCell>\n        </TableRow>\n      </TableHead>\n      <TableBody>\n        <TableRow>\n          <TableCell>Анна Иванова</TableCell>\n          <TableCell>Designer</TableCell>\n        </TableRow>\n        <TableRow>\n          <TableCell>Иван Петров</TableCell>\n          <TableCell>Frontend</TableCell>\n        </TableRow>\n        <TableRow>\n          <TableCell>Мария Смирнова</TableCell>\n          <TableCell>QA</TableCell>\n        </TableRow>\n      </TableBody>\n    </Table>\n  </TableContainerScroll>\n</TableContainer>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "sortable-head",
          "title": "Сортировка в шапке",
          "description": "`TableSortLabel` с `active` и `direction` показывает текущую сортировку; `activeColumn` у ячейки усиливает нижнюю границу колонки.",
          "code": "<TableContainer elevated>\n  <TableContainerScroll>\n    <Table aria-label=\"Сортировка по имени\">\n      <TableHead>\n        <TableRow>\n          <TableCell activeColumn>\n            <TableSortLabel active direction=\"asc\">\n              Имя\n            </TableSortLabel>\n          </TableCell>\n          <TableCell>Роль</TableCell>\n        </TableRow>\n      </TableHead>\n      <TableBody>\n        <TableRow>\n          <TableCell>Анна Иванова</TableCell>\n          <TableCell>Designer</TableCell>\n        </TableRow>\n        <TableRow>\n          <TableCell>Иван Петров</TableCell>\n          <TableCell>Frontend</TableCell>\n        </TableRow>\n      </TableBody>\n    </Table>\n  </TableContainerScroll>\n</TableContainer>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "stickyHeader",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "TableSize",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "striped",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "columnDividers",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Вертикальные разделители между колонками; по умолчанию включены",
            "deprecated": false
          },
          {
            "name": "surfaceBackgrounds",
            "type": "TableSurfaceBackgroundsInput",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "rowColorMap",
            "type": "Readonly<Partial<Record<RowColorKey, TableColorResolver>>>",
            "required": false,
            "defaultValue": "",
            "description": "Карта цветов фона строк; ключ передаётся в `TableRow rowColorKey`",
            "deprecated": false
          },
          {
            "name": "columnColorMap",
            "type": "Readonly<Partial<Record<ColumnColorKey, TableColorResolver>>>",
            "required": false,
            "defaultValue": "",
            "description": "Карта цветов фона колонок; ключ передаётся в `TableCell columnColorKey`",
            "deprecated": false
          },
          {
            "name": "style",
            "type": "CSSProperties",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "tag",
      "name": "Tag",
      "group": "Data Display",
      "status": "stable",
      "since": "0.1.3",
      "description": "Компактная «пилюля» с текстом и иконками: палитра темы, заливка `filled` или обводка `outline`, режим `statusDisplay=\"marker\"` с цветным кружком статуса, кастомные цвета поверхности, обрезка длинного текста и плейсхолдер загрузки. Через `onClick` тег становится кликабельным, а `as=\"button\"` переводит его в нативную кнопку.",
      "examples": [
        {
          "id": "base",
          "title": "Базовый тег",
          "description": "Без `onClick` и группы тег неинтерактивен и рендерится как `span`: только текст и нейтральная палитра.",
          "code": "<Tag>Черновик</Tag>",
          "layout": "inline",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "appearance",
          "title": "Заливка и обводка",
          "description": "`appearance` выбирает мягкую заливку `filled` или прозрачный фон с контрастной обводкой `outline`. Палитра задаётся отдельно через `colorVariant`.",
          "code": "<div style={{ display: \"flex\", gap: 8, flexWrap: \"wrap\" }}>\n  <Tag appearance=\"filled\">filled</Tag>\n  <Tag appearance=\"outline\">outline</Tag>\n  <Tag colorVariant=\"primary\" appearance=\"filled\">primary</Tag>\n  <Tag colorVariant=\"primary\" appearance=\"outline\">primary outline</Tag>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "palette",
          "title": "Палитра темы",
          "description": "Семантические цвета (`neutral`, `primary`, `danger`, `success`, `warning`, `info`) и расширенные акценты (`secondary`, `purple`, `teal`, `cyan`, `pink`). Цвета берутся из темы, поэтому автоматически меняются вместе с ней.",
          "code": "<div style={{ display: \"flex\", gap: 8, flexWrap: \"wrap\" }}>\n  <Tag colorVariant=\"neutral\">neutral</Tag>\n  <Tag colorVariant=\"primary\">primary</Tag>\n  <Tag colorVariant=\"danger\">danger</Tag>\n  <Tag colorVariant=\"success\">success</Tag>\n  <Tag colorVariant=\"warning\">warning</Tag>\n  <Tag colorVariant=\"info\">info</Tag>\n  <Tag colorVariant=\"secondary\">secondary</Tag>\n  <Tag colorVariant=\"purple\">purple</Tag>\n  <Tag colorVariant=\"teal\">teal</Tag>\n  <Tag colorVariant=\"cyan\">cyan</Tag>\n  <Tag colorVariant=\"pink\">pink</Tag>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "sizes",
          "title": "Размеры",
          "description": "`size` меняет высоту, отступы и размер шрифта: от `XS` до `XL`, по умолчанию `SM`. Значение `XL` совпадает по метрикам с `LG`.",
          "code": "<div style={{ display: \"flex\", gap: 8, alignItems: \"center\", flexWrap: \"wrap\" }}>\n  <Tag size=\"XS\">XS</Tag>\n  <Tag size=\"SM\">SM</Tag>\n  <Tag size=\"MD\">MD</Tag>\n  <Tag size=\"LG\">LG</Tag>\n  <Tag size=\"XL\">XL</Tag>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "marker",
          "title": "Метка статуса",
          "description": "`statusDisplay=\"marker\"` оставляет фон нейтральным и выводит цветной кружок слева. Кружок декоративный (`aria-hidden`) — смысл статуса должен нести текст тега.",
          "code": "<div style={{ display: \"flex\", gap: 8, flexWrap: \"wrap\" }}>\n  <Tag statusDisplay=\"marker\" colorVariant=\"success\">Активен</Tag>\n  <Tag statusDisplay=\"marker\" colorVariant=\"warning\">На проверке</Tag>\n  <Tag statusDisplay=\"marker\" colorVariant=\"danger\">Ошибка</Tag>\n  <Tag statusDisplay=\"marker\" colorVariant=\"neutral\" appearance=\"outline\">Черновик</Tag>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "custom-colors",
          "title": "Кастомные цвета",
          "description": "`customColors.background` включает полностью свою поверхность: фон, рамку, цвет текста и фон при наведении. Если задан только `marker`, палитра остаётся из темы, а переопределяется лишь цвет кружка в режиме `statusDisplay=\"marker\"`.",
          "code": "<div style={{ display: \"flex\", gap: 8, flexWrap: \"wrap\" }}>\n  <Tag\n    customColors={{\n      background: \"#eef2ff\",\n      border: \"#6366f1\",\n      backgroundHover: \"#e0e7ff\",\n      color: \"#312e81\",\n    }}\n  >\n    Своя палитра\n  </Tag>\n  <Tag\n    statusDisplay=\"marker\"\n    colorVariant=\"neutral\"\n    customColors={{ marker: \"#f97316\" }}\n  >\n    Оранжевая метка\n  </Tag>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "icons",
          "title": "Иконки",
          "description": "`leftIcon` и `rightIcon` вставляют иконку до и после текста. Слоты помечены `aria-hidden`, поэтому смысл должен оставаться в тексте тега.",
          "code": "<div style={{ display: \"flex\", gap: 8, flexWrap: \"wrap\" }}>\n  <Tag leftIcon={<Icon name=\"IconExCopy\" size=\"xs\" />}>Копировать</Tag>\n  <Tag rightIcon={<Icon name=\"IconExCopy\" size=\"xs\" />} colorVariant=\"success\">\n    Готово\n  </Tag>\n  <Tag\n    leftIcon={<Icon name=\"IconExCopy\" size=\"xs\" />}\n    rightIcon={<Icon name=\"IconExCopy\" size=\"xs\" />}\n    appearance=\"outline\"\n  >\n    С двух сторон\n  </Tag>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "truncation",
          "title": "Обрезка и подсказка",
          "description": "`maxWidth` или `width` включают ellipsis. С `tooltipWhenTruncated` при фактической обрезке появляется `Tooltip`, а без него полный текст остаётся в атрибуте `title`.",
          "code": "<div style={{ display: \"flex\", gap: 8, flexWrap: \"wrap\" }}>\n  <Tag maxWidth={140} tooltipWhenTruncated>\n    Длинный текст тега с подсказкой\n  </Tag>\n  <Tag maxWidth={140}>Длинный текст тега с title</Tag>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "interactive",
          "title": "Кликабельный тег",
          "description": "`onClick` добавляет `role=\"button\"`, `tabIndex=0` и активацию по Enter/Space. `as=\"button\"` рендерит нативную кнопку с `type=\"button\"` — этот вариант предпочтительнее, когда тег действительно действие.",
          "code": "<div style={{ display: \"flex\", gap: 8, flexWrap: \"wrap\" }}>\n  <Tag onClick={() => {}}>Снять фильтр</Tag>\n  <Tag as=\"button\" colorVariant=\"primary\" onClick={() => {}}>\n    Кнопка-тег\n  </Tag>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "disabled",
          "title": "Неактивное состояние",
          "description": "`disabled` приглушает заливку, меняет курсор на `not-allowed`, снимает hover и уводит тег из tab-порядка. Клик по нему не вызывает обработчик.",
          "code": "<div style={{ display: \"flex\", gap: 8, flexWrap: \"wrap\" }}>\n  <Tag disabled>Недоступно</Tag>\n  <Tag disabled onClick={() => {}}>Было кликабельным</Tag>\n  <Tag disabled appearance=\"outline\" colorVariant=\"danger\">Ошибка</Tag>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "skeleton",
          "title": "Скелетон",
          "description": "`skeleton` заменяет содержимое шиммером и выставляет `aria-busy=\"true\"`. Ширина по умолчанию зависит от `size`, явная задаётся через `skeletonWidth`.",
          "code": "<div style={{ display: \"flex\", gap: 8, flexWrap: \"wrap\" }}>\n  <Tag skeleton />\n  <Tag skeleton size=\"MD\" />\n  <Tag skeleton size=\"LG\" skeletonWidth={160} />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "appearance",
          "title": "Внешний вид",
          "columns": 3,
          "items": [
            {
              "id": "filled",
              "title": "filled",
              "code": "<Tag appearance=\"filled\">filled</Tag>",
              "description": ""
            },
            {
              "id": "outline",
              "title": "outline",
              "code": "<Tag appearance=\"outline\">outline</Tag>",
              "description": ""
            }
          ]
        },
        {
          "id": "sizes",
          "title": "Размер",
          "columns": 3,
          "items": [
            {
              "id": "xs",
              "title": "XS",
              "code": "<Tag size=\"XS\">XS</Tag>",
              "description": ""
            },
            {
              "id": "sm",
              "title": "SM (по умолчанию)",
              "code": "<Tag size=\"SM\">SM</Tag>",
              "description": ""
            },
            {
              "id": "md",
              "title": "MD",
              "code": "<Tag size=\"MD\">MD</Tag>",
              "description": ""
            },
            {
              "id": "lg",
              "title": "LG",
              "code": "<Tag size=\"LG\">LG</Tag>",
              "description": ""
            },
            {
              "id": "xl",
              "title": "XL",
              "code": "<Tag size=\"XL\">XL</Tag>",
              "description": ""
            }
          ]
        },
        {
          "id": "palette",
          "title": "Палитра",
          "columns": 3,
          "items": [
            {
              "id": "neutral",
              "title": "neutral",
              "code": "<Tag colorVariant=\"neutral\">neutral</Tag>",
              "description": ""
            },
            {
              "id": "primary",
              "title": "primary",
              "code": "<Tag colorVariant=\"primary\">primary</Tag>",
              "description": ""
            },
            {
              "id": "danger",
              "title": "danger",
              "code": "<Tag colorVariant=\"danger\">danger</Tag>",
              "description": ""
            },
            {
              "id": "success",
              "title": "success",
              "code": "<Tag colorVariant=\"success\">success</Tag>",
              "description": ""
            },
            {
              "id": "warning",
              "title": "warning",
              "code": "<Tag colorVariant=\"warning\">warning</Tag>",
              "description": ""
            },
            {
              "id": "info",
              "title": "info",
              "code": "<Tag colorVariant=\"info\">info</Tag>",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "colorVariant",
            "type": "TagColorVariant",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "appearance",
            "type": "TagAppearance",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "statusDisplay",
            "type": "TagStatusDisplay",
            "required": false,
            "defaultValue": "",
            "description": "Статус через заливку всего тега или через цветной маркер слева",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "leftIcon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "rightIcon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onClick",
            "type": "MouseEventHandler<HTMLElement>",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "skeleton",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "skeletonWidth",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Ширина полоски скелетона в пикселях",
            "deprecated": false
          },
          {
            "name": "width",
            "type": "string | number",
            "required": false,
            "defaultValue": "",
            "description": "Фиксированная ширина тега",
            "deprecated": false
          },
          {
            "name": "maxWidth",
            "type": "string | number",
            "required": false,
            "defaultValue": "",
            "description": "Максимальная ширина (часто вместе с `tooltipWhenTruncated`)",
            "deprecated": false
          },
          {
            "name": "as",
            "type": "\"span\" | \"button\" | \"div\"",
            "required": false,
            "defaultValue": "",
            "description": "Корневой тег для доступности (`button` + `type=\"button\"` при клике)",
            "deprecated": false
          },
          {
            "name": "customColors",
            "type": "TagCustomColors",
            "required": false,
            "defaultValue": "",
            "description": "Кастомные цвета поверхности и/или маркера",
            "deprecated": false
          },
          {
            "name": "hideBorder",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Убрать видимую рамку (surface)",
            "deprecated": false
          },
          {
            "name": "tooltipWhenTruncated",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Тултип при переполнении текста",
            "deprecated": false
          },
          {
            "name": "tooltipContent",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Содержимое тултипа при обрезке (если не строковые children)",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "alert",
      "name": "Alert",
      "group": "Feedback",
      "status": "stable",
      "since": "0.3.4",
      "description": "Inline-уведомления с severity, action и управлением закрытием.",
      "examples": [
        {
          "id": "basic-success",
          "title": "Базовый success",
          "description": "Минимальная конфигурация уведомления.",
          "code": "<Alert severity=\"success\" title=\"Успешно\">Операция выполнена.</Alert>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode",
            "contrast"
          ],
          "showCode": true
        },
        {
          "id": "filled-error-close",
          "title": "Filled + close",
          "description": "Вариант filled с кнопкой закрытия.",
          "code": "<Alert severity=\"error\" variant=\"filled\" onClose={() => undefined}>Ошибка сохранения.</Alert>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "with-action",
          "title": "Со slot action",
          "description": "Кнопка действия в Alert для быстрых сценариев undo/retry.",
          "code": "<Alert severity=\"info\" action={<Button variant={ButtonVariant.GHOST} size={Size.SM}>Подробнее</Button>}>Найдено обновление.</Alert>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "severity-matrix",
          "title": "Severity",
          "columns": 2,
          "items": [
            {
              "id": "success",
              "title": "Success",
              "code": "<Alert severity=\"success\">Success</Alert>",
              "description": ""
            },
            {
              "id": "info",
              "title": "Info",
              "code": "<Alert severity=\"info\">Info</Alert>",
              "description": ""
            },
            {
              "id": "warning",
              "title": "Warning",
              "code": "<Alert severity=\"warning\">Warning</Alert>",
              "description": ""
            },
            {
              "id": "error",
              "title": "Error",
              "code": "<Alert severity=\"error\">Error</Alert>",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "severity",
            "type": "AlertSeverity",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "variant",
            "type": "AlertVariant",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "color",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "title",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "icon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "iconMapping",
            "type": "Partial<Record<AlertSeverity, ReactNode>>",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "action",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "actionPlacement",
            "type": "AlertActionPlacement",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onClose",
            "type": "(event: MouseEvent<HTMLButtonElement, MouseEvent>) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "closeAriaLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "role",
            "type": "AlertRole",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "fullWidth",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "hint",
      "name": "Hint",
      "group": "Feedback",
      "status": "stable",
      "since": "0.3.4",
      "description": "Расширенная подсказка: восемь позиций с автопереворотом, тональности `default`/`info`/`success`/`warning`/`error`, показ по наведению или клику, задержка, анимации, иконка, действия, футер и режим обучающего тура. Рендерится в портал `document.body`.",
      "examples": [
        {
          "id": "basic",
          "title": "Базовая подсказка",
          "description": "Оберните элемент и передайте `content`. По умолчанию подсказка появляется по наведению с задержкой 500 мс, а по фокусу — сразу.",
          "code": "<Hint content=\"Подсказка с подробностями\">\n  <Button variant={ButtonVariant.PRIMARY}>Наведите</Button>\n</Hint>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "triggers",
          "title": "Наведение и клик",
          "description": "`visibilityTrigger=\"click\"` переключает подсказку по клику и делает триггер фокусируемым (`tabIndex={0}`). В режиме `hover` триггер фокусируется только если внутри есть интерактивный элемент.",
          "code": "<div style={{ display: \"flex\", gap: 16 }}>\n  <Hint content=\"Появляется по наведению\" visibilityTrigger=\"hover\">\n    <Button variant={ButtonVariant.PRIMARY}>HOVER</Button>\n  </Hint>\n  <Hint content=\"Появляется по клику\" visibilityTrigger=\"click\">\n    <Button variant={ButtonVariant.SECONDARY}>CLICK</Button>\n  </Hint>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "variants",
          "title": "Тональности",
          "description": "`variant` меняет цветовую схему подсказки: нейтральная, информационная, успех, предупреждение и ошибка.",
          "code": "<div style={{ display: \"flex\", gap: 16, flexWrap: \"wrap\" }}>\n  <Hint content=\"Обычная подсказка\" variant={HintVariant.DEFAULT}>\n    <Button variant={ButtonVariant.OUTLINE}>DEFAULT</Button>\n  </Hint>\n  <Hint content=\"Информация\" variant={HintVariant.INFO}>\n    <Button variant={ButtonVariant.OUTLINE}>INFO</Button>\n  </Hint>\n  <Hint content=\"Успех\" variant={HintVariant.SUCCESS}>\n    <Button variant={ButtonVariant.OUTLINE}>SUCCESS</Button>\n  </Hint>\n  <Hint content=\"Предупреждение\" variant={HintVariant.WARNING}>\n    <Button variant={ButtonVariant.OUTLINE}>WARNING</Button>\n  </Hint>\n  <Hint content=\"Ошибка\" variant={HintVariant.ERROR}>\n    <Button variant={ButtonVariant.OUTLINE}>ERROR</Button>\n  </Hint>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "placements",
          "title": "Позиции",
          "description": "`placement` задаёт предпочтительное направление. При `positioningMode=\"autoFlip\"` (по умолчанию) у границы вьюпорта направление меняется на противоположное.",
          "code": "<div style={{ display: \"flex\", gap: 16, flexWrap: \"wrap\" }}>\n  <Hint content=\"Сверху\" placement=\"top\">\n    <Button variant={ButtonVariant.OUTLINE}>TOP</Button>\n  </Hint>\n  <Hint content=\"Снизу\" placement=\"bottom\">\n    <Button variant={ButtonVariant.OUTLINE}>BOTTOM</Button>\n  </Hint>\n  <Hint content=\"Слева\" placement=\"left\">\n    <Button variant={ButtonVariant.OUTLINE}>LEFT</Button>\n  </Hint>\n  <Hint content=\"Справа\" placement=\"right\">\n    <Button variant={ButtonVariant.OUTLINE}>RIGHT</Button>\n  </Hint>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "rich",
          "title": "Иконка, стрелка и футер",
          "description": "`icon`, `footer` и `showArrow` превращают подсказку в полноценную карточку. `maxWidth` ограничивает ширину, `size` масштабирует текст.",
          "code": "<Hint\n  content=\"Здесь хранятся черновики: их видно только вам.\"\n  icon={<Icon name=\"IconExInfoSquare\" size=\"md\" />}\n  footer={<span style={{ opacity: 0.7 }}>Подробнее в документации</span>}\n  showArrow\n  maxWidth={280}\n  size={Size.SM}\n>\n  <Button variant={ButtonVariant.LINE}>С иконкой</Button>\n</Hint>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "tour",
          "title": "Шаг обучающего тура",
          "description": "`tourStep` и `tourTotalSteps` добавляют счётчик, `showTourControls` — кнопки перехода. Триггер подсвечивается рамкой, поэтому шаг заметен без наведения.",
          "code": "<Hint\n  content=\"Первый шаг знакомства: здесь настраивается профиль.\"\n  tourStep={1}\n  tourTotalSteps={3}\n  showTourControls\n  visibilityTrigger=\"click\"\n  onTourNext={() => undefined}\n  onTourPrev={() => undefined}\n>\n  <Button variant={ButtonVariant.SECONDARY}>Тур</Button>\n</Hint>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "variant",
          "title": "Тональность",
          "columns": 3,
          "items": [
            {
              "id": "default",
              "title": "DEFAULT",
              "code": "<Hint content=\"Обычная подсказка\" variant={HintVariant.DEFAULT}>\n  <Button variant={ButtonVariant.OUTLINE}>DEFAULT</Button>\n</Hint>",
              "description": ""
            },
            {
              "id": "info",
              "title": "INFO",
              "code": "<Hint content=\"Информация\" variant={HintVariant.INFO}>\n  <Button variant={ButtonVariant.OUTLINE}>INFO</Button>\n</Hint>",
              "description": ""
            },
            {
              "id": "success",
              "title": "SUCCESS",
              "code": "<Hint content=\"Успех\" variant={HintVariant.SUCCESS}>\n  <Button variant={ButtonVariant.OUTLINE}>SUCCESS</Button>\n</Hint>",
              "description": ""
            },
            {
              "id": "warning",
              "title": "WARNING",
              "code": "<Hint content=\"Предупреждение\" variant={HintVariant.WARNING}>\n  <Button variant={ButtonVariant.OUTLINE}>WARNING</Button>\n</Hint>",
              "description": ""
            },
            {
              "id": "error",
              "title": "ERROR",
              "code": "<Hint content=\"Ошибка\" variant={HintVariant.ERROR}>\n  <Button variant={ButtonVariant.OUTLINE}>ERROR</Button>\n</Hint>",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "content",
            "type": "ReactNode",
            "required": true,
            "defaultValue": "",
            "description": "Содержимое подсказки",
            "deprecated": false
          },
          {
            "name": "placement",
            "type": "HintPosition",
            "required": false,
            "defaultValue": "",
            "description": "Позиция подсказки",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "Размер подсказки",
            "deprecated": false
          },
          {
            "name": "maxWidth",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Максимальная ширина подсказки",
            "deprecated": false
          },
          {
            "name": "delay",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Задержка перед показом подсказки (в мс)",
            "deprecated": false
          },
          {
            "name": "variant",
            "type": "HintVariant",
            "required": false,
            "defaultValue": "",
            "description": "Вариант подсказки",
            "deprecated": false
          },
          {
            "name": "visibilityTrigger",
            "type": "HintVisibilityTrigger",
            "required": false,
            "defaultValue": "",
            "description": "Триггер видимости подсказки",
            "deprecated": false
          },
          {
            "name": "onVisibilityChange",
            "type": "(visible: boolean) => void",
            "required": false,
            "defaultValue": "",
            "description": "Колбек на изменение видимости хинта",
            "deprecated": false
          },
          {
            "name": "onHintClick",
            "type": "(event: MouseEvent<HTMLDivElement, MouseEvent>) => void",
            "required": false,
            "defaultValue": "",
            "description": "Колбек на клик по hint",
            "deprecated": false
          },
          {
            "name": "anchorClassName",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "ClassName для внешнего контейнера (AnchorWrapper)",
            "deprecated": false
          },
          {
            "name": "anchorId",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Id для внешнего контейнера (AnchorWrapper)",
            "deprecated": false
          },
          {
            "name": "anchorCssMixin",
            "type": "HintCssMixin",
            "required": false,
            "defaultValue": "",
            "description": "Позволяет добавлять миксин созданный с помощью styled css для внешнего контейнера (AnchorWrapper)",
            "deprecated": false
          },
          {
            "name": "positioningMode",
            "type": "HintPositioningMode",
            "required": false,
            "defaultValue": "",
            "description": "Режим позиционирования подсказки",
            "deprecated": false
          },
          {
            "name": "isOpen",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Контролируемая видимость подсказки (контролируемый режим)",
            "deprecated": false
          },
          {
            "name": "defaultOpen",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Начальное состояние видимости подсказки (неконтролируемый режим)",
            "deprecated": false
          },
          {
            "name": "onOpenChange",
            "type": "(open: boolean) => void",
            "required": false,
            "defaultValue": "",
            "description": "Колбек изменения состояния видимости подсказки",
            "deprecated": false
          },
          {
            "name": "showArrow",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Показывать ли стрелку, указывающую на элемент",
            "deprecated": false
          },
          {
            "name": "closeOnScroll",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Закрывать ли hint при прокрутке страницы",
            "deprecated": false
          },
          {
            "name": "renderContent",
            "type": "() => ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Функция для рендеринга динамического контента",
            "deprecated": false
          },
          {
            "name": "contentClassName",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "CSS класс для контента hint",
            "deprecated": false
          },
          {
            "name": "allowHTML",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Разрешить рендеринг HTML контента (с предупреждением о безопасности)",
            "deprecated": false
          },
          {
            "name": "icon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Иконка в hint",
            "deprecated": false
          },
          {
            "name": "actions",
            "type": "HintAction[]",
            "required": false,
            "defaultValue": "",
            "description": "Кнопки действий внутри hint",
            "deprecated": false
          },
          {
            "name": "footer",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Кастомный футер hint",
            "deprecated": false
          },
          {
            "name": "animationPreset",
            "type": "HintAnimationPreset",
            "required": false,
            "defaultValue": "",
            "description": "Пресет анимации появления/исчезновения",
            "deprecated": false
          },
          {
            "name": "animationDuration",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Длительность анимации в миллисекундах",
            "deprecated": false
          },
          {
            "name": "zIndex",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Управление z-index для правильного наложения hint",
            "deprecated": false
          },
          {
            "name": "hintGroup",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Группировка hint для управления (при открытии hint из группы, закрываются другие hint из той же группы)",
            "deprecated": false
          },
          {
            "name": "loading",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Состояние загрузки контента",
            "deprecated": false
          },
          {
            "name": "renderLoading",
            "type": "() => ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Кастомный индикатор загрузки",
            "deprecated": false
          },
          {
            "name": "tourStep",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Номер шага в туре (для onboarding)",
            "deprecated": false
          },
          {
            "name": "tourTotalSteps",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Общее количество шагов в туре",
            "deprecated": false
          },
          {
            "name": "onTourNext",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "Колбек для перехода к следующему шагу тура",
            "deprecated": false
          },
          {
            "name": "onTourPrev",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "Колбек для перехода к предыдущему шагу тура",
            "deprecated": false
          },
          {
            "name": "showTourControls",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Показывать ли кнопки навигации тура",
            "deprecated": false
          },
          {
            "name": "boundaryElement",
            "type": "string | HTMLElement",
            "required": false,
            "defaultValue": "",
            "description": "Ограничивающий контейнер для позиционирования (селектор или элемент)",
            "deprecated": false
          },
          {
            "name": "boundaryOffset",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Отступ от границ boundary элемента",
            "deprecated": false
          },
          {
            "name": "virtualize",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Включить виртуализацию для большого контента",
            "deprecated": false
          },
          {
            "name": "mobile",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Режим для мобильных устройств",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "skeleton",
      "name": "Skeleton",
      "group": "Feedback",
      "status": "stable",
      "since": "0.3.4",
      "description": "Плейсхолдер загрузки: формы `rect` и `circle`, предустановки `text`, `avatar`, `button`, повтор через `count`, направление группы, скорость shimmer и inline-режим. Размеры задаются числом в пикселях или любым CSS-значением, скругление переопределяется через `borderRadius`. Для доступности выставляет `role=\"status\"` и `aria-busy`.",
      "examples": [
        {
          "id": "basic",
          "title": "Базовый плейсхолдер",
          "description": "`width` и `height` принимают число в пикселях или CSS-строку. Без размеров скелетон занимает `100%` ширины и `16px` высоты.",
          "code": "<Skeleton width={320} height={16} />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "variants",
          "title": "Предустановленные варианты",
          "description": "`variant=\"text\"` — строка текста, `avatar` — круг 48×48, `button` — плашка 120×40. Собственные размеры переопределяют предустановку. В песочнице варианты заданы строками, потому что `SkeletonVariant` не экспортируется из корня кита.",
          "code": "<div style={{ display: \"flex\", gap: 16, alignItems: \"center\" }}>\n  <Skeleton variant=\"text\" width={160} />\n  <Skeleton variant=\"avatar\" />\n  <Skeleton variant=\"button\" />\n  <Skeleton width={64} height={64} borderRadius={16} />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "count",
          "title": "Несколько строк",
          "description": "`count` повторяет элемент, `gap` задаёт отступ между копиями. Роль `status` в этом случае висит на группе, а не на каждой строке.",
          "code": "<Skeleton count={3} width={320} height={14} gap={8} />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "circle",
          "title": "Круглые плейсхолдеры",
          "description": "`shape=\"circle\"` задаёт скругление `999px` — для аватаров и иконок. Значение переопределяется пропом `borderRadius`.",
          "code": "<div style={{ display: \"flex\", gap: 16, alignItems: \"center\" }}>\n  <Skeleton shape=\"circle\" width={32} height={32} />\n  <Skeleton shape=\"circle\" width={48} height={48} />\n  <Skeleton shape=\"circle\" width={72} height={72} />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "card",
          "title": "Скелетон карточки",
          "description": "Из нескольких плейсхолдеров собирается структура карточки: аватар, заголовок и две строки описания. Так пользователь видит будущую компоновку, а не пустое место.",
          "code": "<div style={{ display: \"flex\", gap: 16, width: 360, padding: 16, border: \"1px solid #e5e7eb\", borderRadius: 12 }}>\n  <Skeleton shape=\"circle\" width={48} height={48} />\n  <div style={{ display: \"flex\", flexDirection: \"column\", gap: 8, flex: 1 }}>\n    <Skeleton width=\"60%\" height={14} />\n    <Skeleton count={2} height={14} gap={6} />\n  </div>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "inline",
          "title": "Inline-режим",
          "description": "`inline` переключает элемент на `display: inline-block` — чтобы плейсхолдер стоял в строке с текстом, а не разрывал абзац.",
          "code": "<div style={{ display: \"flex\", alignItems: \"center\", gap: 8 }}>\n  <span>Загрузка</span>\n  <Skeleton inline width={96} height={14} />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "animation",
          "title": "Анимация",
          "columns": 3,
          "items": [
            {
              "id": "animated-fast",
              "title": "ANIMATED 0.5S",
              "code": "<Skeleton animationSpeed={0.5} width={160} height={14} />",
              "description": ""
            },
            {
              "id": "animated-default",
              "title": "ANIMATED 1.5S",
              "code": "<Skeleton width={160} height={14} />",
              "description": ""
            },
            {
              "id": "animated-off",
              "title": "STATIC",
              "code": "<Skeleton animated={false} width={160} height={14} />",
              "description": ""
            }
          ]
        },
        {
          "id": "direction",
          "title": "Направление группы",
          "columns": 2,
          "items": [
            {
              "id": "direction-column",
              "title": "COLUMN",
              "code": "<Skeleton count={3} width={220} height={14} gap={8} />",
              "description": ""
            },
            {
              "id": "direction-row",
              "title": "ROW",
              "code": "<Skeleton count={3} width={56} height={14} gap={8} direction=\"row\" />",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "width",
            "type": "string | number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "height",
            "type": "string | number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "shape",
            "type": "\"rect\" | \"circle\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "animated",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "animationSpeed",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "count",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "inline",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "gap",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "direction",
            "type": "SkeletonGroupDirection | \"row\" | \"column\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "variant",
            "type": "SkeletonVariant | \"text\" | \"avatar\" | \"button\" | \"custom\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "borderRadius",
            "type": "string | number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "ariaLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "style",
            "type": "CSSProperties",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "snackbar",
      "name": "Snackbar",
      "group": "Feedback",
      "status": "stable",
      "since": "0.3.4",
      "description": "Компактная полоса у нижнего края экрана: сообщение, необязательное действие и закрытие. Показывается через `SnackbarProvider` и `showSnackbar(message, options)`, стек выравнивается по `bottom-center`, `bottom-left` или `bottom-right`. В отличие от `Toast` не имеет тональности — это нейтральное подтверждение выполненного действия.",
      "examples": [
        {
          "id": "basic",
          "title": "Сообщение",
          "description": "Минимальная полоса: только текст и крестик. `duration: 0` отключает автоскрытие — полоса висит до явного закрытия. В обычном сценарии провайдер сам вызывает `showSnackbar(\"…\")` и закрывает полосу через 4000 мс.",
          "code": "<Snackbar\n  snackbar={{ id: \"saved\", message: \"Изменения сохранены\", duration: 0 }}\n  onClose={() => undefined}\n  onActionClick={() => undefined}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "with-action",
          "title": "С кнопкой действия",
          "description": "`actionLabel` добавляет кнопку справа от сообщения; клик вызывает `onAction` из `SnackbarItem`, после чего провайдер закрывает полосу. Для таких сообщений задавайте `duration: 0`, иначе пользователь не успеет нажать.",
          "code": "<Snackbar\n  snackbar={{\n    id: \"undo\",\n    message: \"Изменения отменены\",\n    duration: 0,\n    actionLabel: \"Отменить\",\n    onAction: () => undefined,\n  }}\n  onClose={() => undefined}\n  onActionClick={() => undefined}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "stack",
          "title": "Стек сообщений",
          "description": "Провайдер выстраивает полосы друг под другом в порядке поступления. Одновременно может быть несколько записей — `clearSnackbars()` убирает все сразу.",
          "code": "<div style={{ display: \"flex\", flexDirection: \"column\", gap: 8, width: 460 }}>\n  <Snackbar\n    snackbar={{ id: \"upload\", message: \"Файл загружен\", duration: 0 }}\n    onClose={() => undefined}\n    onActionClick={() => undefined}\n  />\n  <Snackbar\n    snackbar={{ id: \"sync\", message: \"Синхронизация завершена\", duration: 0 }}\n    onClose={() => undefined}\n    onActionClick={() => undefined}\n  />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "long-message",
          "title": "Длинный текст",
          "description": "Сообщение переносится по словам, кнопка действия и крестик остаются прижатыми к правому краю. Держите текст коротким: полоса рассчитана на одну-две строки.",
          "code": "<Snackbar\n  snackbar={{\n    id: \"import\",\n    message: \"Импорт завершён: 128 записей обновлено, 4 пропущено из-за конфликта ключей\",\n    duration: 0,\n    actionLabel: \"Подробнее\",\n    onAction: () => undefined,\n  }}\n  onClose={() => undefined}\n  onActionClick={() => undefined}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "snackbar",
            "type": "SnackbarItem",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onClose",
            "type": "(id: string) => void",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onActionClick",
            "type": "(id: string) => void",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "spinner",
      "name": "Spinner",
      "group": "Feedback",
      "status": "stable",
      "since": "0.3.4",
      "description": "Индикатор загрузки с четырьмя вариантами: `circle`, `dots`, `bars` и `pulse`. Размеры `XS`–`XL`, цвет, скорость и толщина линии, подпись в четырёх позициях и центрирование в контейнере. Для доступности выставляет `role=\"status\"` и `aria-busy`.",
      "examples": [
        {
          "id": "basic",
          "title": "Базовая загрузка",
          "description": "`size` управляет диаметром, `label` добавляет подпись снизу. Подпись-строка автоматически попадает в `aria-label`.",
          "code": "<Spinner size={Size.MD} label=\"Загрузка...\" />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "variants",
          "title": "Визуальные варианты",
          "description": "`circle` — классическое кольцо, `dots` — три точки, `bars` — три полосы, `pulse` — пульсирующий круг. В песочнице варианты заданы строками, потому что `SpinnerVariant` не экспортируется из корня кита.",
          "code": "<div style={{ display: \"flex\", gap: 24, alignItems: \"center\" }}>\n  <Spinner size={Size.MD} />\n  <Spinner variant=\"dots\" size={Size.MD} />\n  <Spinner variant=\"bars\" size={Size.MD} />\n  <Spinner variant=\"pulse\" size={Size.MD} />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "sizes",
          "title": "Размеры",
          "description": "Пять размеров от `Size.XS` до `Size.XL`.",
          "code": "<div style={{ display: \"flex\", gap: 24, alignItems: \"center\" }}>\n  <Spinner size={Size.XS} />\n  <Spinner size={Size.SM} />\n  <Spinner size={Size.MD} />\n  <Spinner size={Size.LG} />\n  <Spinner size={Size.XL} />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "colors",
          "title": "Цвет",
          "description": "`color` принимает любой CSS-цвет. По умолчанию — `#68d5f8`; на тёмной теме задайте цвет вручную, если он недостаточно контрастен.",
          "code": "<div style={{ display: \"flex\", gap: 24, alignItems: \"center\" }}>\n  <Spinner color=\"#2f6fed\" size={Size.MD} />\n  <Spinner color=\"#e5484d\" size={Size.MD} />\n  <Spinner color=\"#2fa84f\" size={Size.MD} />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "label-positions",
          "title": "Положение подписи",
          "description": "`labelPosition` принимает `top`, `bottom` (по умолчанию), `left` и `right`. При `left`/`right` подпись выстраивается в строку со спиннером.",
          "code": "<div style={{ display: \"flex\", gap: 32, alignItems: \"center\" }}>\n  <Spinner label=\"Снизу\" labelPosition=\"bottom\" />\n  <Spinner label=\"Сверху\" labelPosition=\"top\" />\n  <Spinner label=\"Слева\" labelPosition=\"left\" />\n  <Spinner label=\"Справа\" labelPosition=\"right\" />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "centered",
          "title": "Центрирование в контейнере",
          "description": "`centered` растягивает обёртку на весь контейнер и центрирует спиннер — удобно для пустых состояний таблиц и карточек.",
          "code": "<div style={{ width: 240, height: 120, border: \"1px dashed #d7dde8\", borderRadius: 12 }}>\n  <Spinner size={Size.MD} label=\"Загрузка данных\" centered />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "speed",
          "title": "Скорость анимации",
          "columns": 3,
          "items": [
            {
              "id": "speed-fast",
              "title": "SPEED 0.5",
              "code": "<Spinner speed={0.5} size={Size.MD} />",
              "description": ""
            },
            {
              "id": "speed-default",
              "title": "SPEED 1",
              "code": "<Spinner speed={1} size={Size.MD} />",
              "description": ""
            },
            {
              "id": "speed-slow",
              "title": "SPEED 2",
              "code": "<Spinner speed={2} size={Size.MD} />",
              "description": ""
            }
          ]
        },
        {
          "id": "thickness",
          "title": "Толщина линии",
          "columns": 3,
          "items": [
            {
              "id": "thickness-thin",
              "title": "THICKNESS 1",
              "code": "<Spinner thickness={1} size={Size.MD} />",
              "description": ""
            },
            {
              "id": "thickness-default",
              "title": "THICKNESS 2",
              "code": "<Spinner thickness={2} size={Size.MD} />",
              "description": ""
            },
            {
              "id": "thickness-thick",
              "title": "THICKNESS 4",
              "code": "<Spinner thickness={4} size={Size.MD} />",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "color",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "variant",
            "type": "SpinnerVariant | \"circle\" | \"dots\" | \"bars\" | \"pulse\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "speed",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "thickness",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "label",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "labelPosition",
            "type": "\"top\" | \"bottom\" | \"left\" | \"right\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "centered",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "ariaLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "style",
            "type": "CSSProperties",
            "required": false,
            "defaultValue": "",
            "description": "Инлайн-стили корневого элемента спиннера",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "toast",
      "name": "Toast",
      "group": "Feedback",
      "status": "stable",
      "since": "0.3.4",
      "description": "Короткое неблокирующее уведомление о результате действия или изменении состояния. Тосты живут в `ToastProvider` и закрываются сами.",
      "examples": [
        {
          "id": "pill",
          "title": "Компактное уведомление",
          "description": "Короткое сообщение для подтверждения рядового действия.",
          "code": "<Toast\n  toast={{ id: 'saved', type: 'success', message: 'Изменения сохранены', duration: 5000, appearance: ToastAppearance.PILL }}\n  onClose={() => undefined}\n  onPauseTimer={() => undefined}\n  onResumeTimer={() => undefined}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "card-with-progress",
          "title": "Карточка с прогрессом",
          "description": "Заголовок и полоса прогресса уместны для длительного ожидания.",
          "code": "<Toast\n  toast={{ id: 'offline', type: 'warning', title: 'Соединение прервано', message: 'Повторим попытку автоматически.', duration: 8000, appearance: ToastAppearance.CARD, showProgressBar: true }}\n  onClose={() => undefined}\n  onPauseTimer={() => undefined}\n  onResumeTimer={() => undefined}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "through-provider",
          "title": "Вызов через провайдер",
          "description": "В приложении уведомления ставят в очередь через `useToast`: `ToastProvider` рендерит их в портале.",
          "code": "<ToastProvider>\n  <Toast\n    toast={{ id: 'queued', type: 'info', message: 'Отчёт готов к скачиванию', duration: 8000, appearance: ToastAppearance.PILL }}\n    onClose={() => undefined}\n    onPauseTimer={() => undefined}\n    onResumeTimer={() => undefined}\n  />\n</ToastProvider>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "appearance",
          "title": "Внешний вид",
          "columns": 2,
          "items": [
            {
              "id": "pill",
              "title": "PILL",
              "code": "<Toast toast={{ id: 'pill', type: 'success', message: 'Сохранено', appearance: ToastAppearance.PILL }} onClose={() => undefined} />",
              "description": ""
            },
            {
              "id": "card",
              "title": "CARD",
              "code": "<Toast toast={{ id: 'card', type: 'warning', title: 'Внимание', message: 'Проверьте данные', appearance: ToastAppearance.CARD }} onClose={() => undefined} />",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "toast",
            "type": "ToastItem",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onClose",
            "type": "(id: string) => void",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onPauseTimer",
            "type": "(id: string) => void",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onResumeTimer",
            "type": "(id: string) => void",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "timing",
            "type": "{ duration: number; remaining: number; }",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "tooltip",
      "name": "Tooltip",
      "group": "Feedback",
      "status": "stable",
      "since": "0.3.4",
      "description": "Всплывающая подсказка: появляется по наведению и фокусу, позиционируется с автопереворотом у границ вьюпорта, поддерживает задержку, размер и `disabled`. Рендерится в портал `document.body`, поэтому не наследует позиционирование родителя.",
      "examples": [
        {
          "id": "basic",
          "title": "Базовая подсказка",
          "description": "Оберните элемент и передайте `content`. Подсказка показывается по наведению и по фокусу — наведите курсор или нажмите `Tab`.",
          "code": "<Tooltip content=\"Подсказка к действию\">\n  <Button variant={ButtonVariant.PRIMARY}>Наведите</Button>\n</Tooltip>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "positions",
          "title": "Позиции",
          "description": "`position` задаёт предпочтительное направление. Если подсказка не помещается у границы вьюпорта, направление меняется на противоположное.",
          "code": "<div style={{ display: \"flex\", gap: 16 }}>\n  <Tooltip content=\"Сверху\" position=\"top\">\n    <Button variant={ButtonVariant.PRIMARY}>TOP</Button>\n  </Tooltip>\n  <Tooltip content=\"Снизу\" position=\"bottom\">\n    <Button variant={ButtonVariant.SECONDARY}>BOTTOM</Button>\n  </Tooltip>\n  <Tooltip content=\"Слева\" position=\"left\">\n    <Button variant={ButtonVariant.OUTLINE}>LEFT</Button>\n  </Tooltip>\n  <Tooltip content=\"Справа\" position=\"right\">\n    <Button variant={ButtonVariant.GHOST}>RIGHT</Button>\n  </Tooltip>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "sizes",
          "title": "Размеры",
          "description": "`size` меняет масштаб текста и внутренние отступы подсказки.",
          "code": "<div style={{ display: \"flex\", gap: 16 }}>\n  <Tooltip content=\"Маленькая подсказка\" size={Size.SM}>\n    <Button variant={ButtonVariant.OUTLINE}>SM</Button>\n  </Tooltip>\n  <Tooltip content=\"Средняя подсказка\" size={Size.MD}>\n    <Button variant={ButtonVariant.OUTLINE}>MD</Button>\n  </Tooltip>\n  <Tooltip content=\"Большая подсказка\" size={Size.LG}>\n    <Button variant={ButtonVariant.OUTLINE}>LG</Button>\n  </Tooltip>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "delay",
          "title": "Задержка",
          "description": "`delay` — миллисекунды от наведения или фокуса до показа. `0` показывает сразу; уход курсора и потеря фокуса скрывают подсказку без задержки.",
          "code": "<div style={{ display: \"flex\", gap: 16 }}>\n  <Tooltip content=\"Мгновенно\" delay={0}>\n    <Button variant={ButtonVariant.SECONDARY}>0 мс</Button>\n  </Tooltip>\n  <Tooltip content=\"Задержка 500 мс\" delay={500}>\n    <Button variant={ButtonVariant.SECONDARY}>500 мс</Button>\n  </Tooltip>\n  <Tooltip content=\"Задержка 1000 мс\" delay={1000}>\n    <Button variant={ButtonVariant.SECONDARY}>1000 мс</Button>\n  </Tooltip>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "rich-content",
          "title": "Разметка в контенте",
          "description": "`content` принимает любой `ReactNode`: абзацы, выделение, ссылки. Держите текст коротким — подсказка не предназначена для длинных инструкций.",
          "code": "<Tooltip\n  content={\n    <div>\n      <strong>Заголовок</strong>\n      <br />\n      <em>Уточнение курсивом</em>\n    </div>\n  }\n>\n  <Button variant={ButtonVariant.LINE}>Разметка</Button>\n</Tooltip>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "icon-trigger",
          "title": "Триггер-иконка",
          "description": "Частый сценарий — пояснить иконку без текста. Триггер получает `tabIndex`, поэтому подсказка доступна и с клавиатуры.",
          "code": "<div style={{ display: \"flex\", gap: 16 }}>\n  <Tooltip content=\"Справка\">\n    <Icon name=\"IconExInfoSquare\" size=\"md\" />\n  </Tooltip>\n  <Tooltip content=\"Настройки\">\n    <Icon name=\"IconExSettings\" size=\"md\" />\n  </Tooltip>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "position",
          "title": "Позиция",
          "columns": 2,
          "items": [
            {
              "id": "top",
              "title": "TOP",
              "code": "<Tooltip content=\"Сверху\" position=\"top\">\n  <Button variant={ButtonVariant.OUTLINE}>TOP</Button>\n</Tooltip>",
              "description": ""
            },
            {
              "id": "bottom",
              "title": "BOTTOM",
              "code": "<Tooltip content=\"Снизу\" position=\"bottom\">\n  <Button variant={ButtonVariant.OUTLINE}>BOTTOM</Button>\n</Tooltip>",
              "description": ""
            },
            {
              "id": "left",
              "title": "LEFT",
              "code": "<Tooltip content=\"Слева\" position=\"left\">\n  <Button variant={ButtonVariant.OUTLINE}>LEFT</Button>\n</Tooltip>",
              "description": ""
            },
            {
              "id": "right",
              "title": "RIGHT",
              "code": "<Tooltip content=\"Справа\" position=\"right\">\n  <Button variant={ButtonVariant.OUTLINE}>RIGHT</Button>\n</Tooltip>",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "content",
            "type": "ReactNode",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "position",
            "type": "TooltipPosition",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "delay",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "checkbox",
      "name": "Checkbox",
      "group": "Forms",
      "status": "stable",
      "since": "0.3.4",
      "description": "Флажок с поддержкой частичного выбора, размеров и состояний формы.",
      "examples": [
        {
          "id": "default",
          "title": "Одиночный выбор",
          "description": "Контролируемый чекбокс: значение приходит из `checked`, изменение — через `onChange`.",
          "code": "<Checkbox label=\"Принять условия\" checked onChange={() => undefined} />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "validation",
          "title": "Состояние формы",
          "description": "Заголовок поля, обязательность и сообщение ошибки.",
          "code": "<Checkbox fieldLabel=\"Согласие\" formRequired label=\"Принимаю условия\" error=\"Требуется согласие\" />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode",
            "contrast"
          ],
          "showCode": true
        },
        {
          "id": "group",
          "title": "Группа вариантов",
          "description": "Несколько независимых значений внутри CheckboxGroup.",
          "code": "<CheckboxGroup label=\"Каналы уведомлений\" helperText=\"Можно выбрать несколько\">\n  <Checkbox label=\"Email\" />\n  <Checkbox label=\"Push-уведомления\" />\n  <Checkbox label=\"SMS\" />\n</CheckboxGroup>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "sizes",
          "title": "Размеры",
          "columns": 3,
          "items": [
            {
              "id": "sm",
              "title": "SM",
              "code": "<Checkbox size={Size.SM} label=\"SM\" />",
              "description": ""
            },
            {
              "id": "md",
              "title": "MD",
              "code": "<Checkbox size={Size.MD} label=\"MD\" />",
              "description": ""
            },
            {
              "id": "lg",
              "title": "LG",
              "code": "<Checkbox size={Size.LG} label=\"LG\" />",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "id",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Идентификатор DOM для `input` (иначе задаётся автоматически)",
            "deprecated": false
          },
          {
            "name": "checked",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onChange",
            "type": "(event: ChangeEvent<HTMLInputElement, Element>) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "label",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "fieldLabel",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Подпись над элементом управления — аналог `label` из Input/TextArea",
            "deprecated": false
          },
          {
            "name": "additionalLabel",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Строка под `fieldLabel` — как `additionalLabel` у Input",
            "deprecated": false
          },
          {
            "name": "formRequired",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Звезда обязательности у `fieldLabel` и атрибут `required` на `input`",
            "deprecated": false
          },
          {
            "name": "fullWidth",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "error",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "success",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Успешное состояние — строка «Успешно» под полем, как у Input",
            "deprecated": false
          },
          {
            "name": "helperText",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Подсказка под элементом управления — как `helperText` у Input",
            "deprecated": false
          },
          {
            "name": "extraText",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Дополнительный текст ниже блока ошибок/подсказок — как `extraText` у Input",
            "deprecated": false
          },
          {
            "name": "indeterminate",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "color",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Цвет квадрата во «вкл» / indeterminate: пресет темы или CSS-цвет.\nDefault: `success`.",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "radiobutton",
      "name": "RadioButton",
      "group": "Forms",
      "status": "stable",
      "since": "0.3.4",
      "description": "Радиокнопка для выбора одного значения из группы.",
      "examples": [
        {
          "id": "default",
          "title": "Группа вариантов",
          "description": "Объединяйте варианты общим name и различайте их по value.",
          "code": "<RadioButton name=\"delivery\" value=\"courier\" label=\"Курьер\" checked />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "validation",
          "title": "Обязательный выбор с ошибкой",
          "description": "Текст ошибки и дополнительная подпись поля.",
          "code": "<RadioButton name=\"plan\" value=\"pro\" label=\"Pro\" fieldLabel=\"Тариф\" required error=\"Выберите тариф\" />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode",
            "contrast"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "sizes",
          "title": "Размеры",
          "columns": 3,
          "items": [
            {
              "id": "sm",
              "title": "SM",
              "code": "<RadioButton size={Size.SM} label=\"SM\" />",
              "description": ""
            },
            {
              "id": "md",
              "title": "MD",
              "code": "<RadioButton size={Size.MD} label=\"MD\" />",
              "description": ""
            },
            {
              "id": "lg",
              "title": "LG",
              "code": "<RadioButton size={Size.LG} label=\"LG\" />",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "id",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Идентификатор DOM для `input` (иначе задаётся автоматически)",
            "deprecated": false
          },
          {
            "name": "checked",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onChange",
            "type": "(event: ChangeEvent<HTMLInputElement, Element>) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onClick",
            "type": "(event: MouseEvent<HTMLLabelElement, MouseEvent>) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "label",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Подпись рядом с кружком опции",
            "deprecated": false
          },
          {
            "name": "fieldLabel",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Подпись над радиокнопкой — аналог верхнего `label` у Input/TextArea",
            "deprecated": false
          },
          {
            "name": "additionalLabel",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Строка под `fieldLabel`, как `additionalLabel` у Input",
            "deprecated": false
          },
          {
            "name": "formRequired",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Звезда у `fieldLabel` и усиление доступности через `required` на `input`",
            "deprecated": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "name",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "value",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "error",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "helperText",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "success",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Успешное состояние поля («Успешно» под контролом), порядок как у Input",
            "deprecated": false
          },
          {
            "name": "extraFooterText",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Текст под полем целиком — аналог `extraText` у Input (ниже ошибки/хелпа).\nНе путать с `extraText` у строки опции рядом с лейблом.",
            "deprecated": false
          },
          {
            "name": "tooltip",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "tooltipPosition",
            "type": "TooltipPosition",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "required",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "variant",
            "type": "RadioButtonVariant",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "extraText",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "readOnly",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "labelPosition",
            "type": "RadioButtonLabelPosition",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "leftIcon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "rightIcon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "fullWidth",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "status",
            "type": "\"success\" | \"error\" | \"warning\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "color",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Цвет круга во «вкл» (если нет `error` / `status`): пресет темы или CSS-цвет.\nDefault: `success`.",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "switch",
      "name": "Switch",
      "group": "Forms",
      "status": "stable",
      "since": "0.3.4",
      "description": "Переключатель двоичного состояния с подписями и состояниями формы.",
      "examples": [
        {
          "id": "default",
          "title": "Переключатель уведомлений",
          "description": "Неконтролируемое начальное состояние.",
          "code": "<Switch label=\"Email-уведомления\" defaultChecked name=\"email-notifications\" />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "error",
          "title": "С сообщением об ошибке",
          "description": "Ошибка отображается под контролом.",
          "code": "<Switch label=\"Согласие\" error=\"Подтвердите согласие\" name=\"terms\" />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode",
            "contrast"
          ],
          "showCode": true
        },
        {
          "id": "disabled",
          "title": "Отключённое состояние",
          "description": "",
          "code": "<Switch label=\"Недоступно\" disabled defaultChecked />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "sizes",
          "title": "Размеры",
          "columns": 3,
          "items": [
            {
              "id": "sm",
              "title": "SM",
              "code": "<Switch size={Size.SM} label=\"SM\" />",
              "description": ""
            },
            {
              "id": "md",
              "title": "MD",
              "code": "<Switch size={Size.MD} label=\"MD\" />",
              "description": ""
            },
            {
              "id": "lg",
              "title": "LG",
              "code": "<Switch size={Size.LG} label=\"LG\" />",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "checked",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "defaultChecked",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "label",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "labelPosition",
            "type": "\"left\" | \"right\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "error",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "fullWidth",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "color",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Цвет трека во «вкл»: пресет темы или CSS-цвет (`#hex`, `rgb()`, …).\nDefault: `success` (зелёный, как раньше).",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "dateinput",
      "name": "DateInput",
      "group": "Inputs",
      "status": "beta",
      "since": "0.3.4",
      "description": "Поле выбора даты/диапазона с форматами precision и календарным popover.",
      "examples": [
        {
          "id": "single-date",
          "title": "Одиночная дата",
          "description": "Базовый сценарий выбора одной даты.",
          "code": "<DateInput label=\"Дата\" value=\"2026-08-15\" onChange={() => undefined} />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "date-range",
          "title": "Диапазон дат",
          "description": "Range-режим с объектом start/end.",
          "code": "<DateInput range value={{ start: \"2026-08-10\", end: \"2026-08-15\" }} onChange={() => undefined} />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "month-precision",
          "title": "Точность month",
          "description": "Режим выбора месяца с форматом YYYY-MM.",
          "code": "<DateInput precision=\"month\" value=\"2026-08\" onChange={() => undefined} size={Size.MD} />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "value",
            "type": "string | DateTimeRange",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onChange",
            "type": "(value: string | DateTimeRange) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "Размер поля (в `DateInput` по умолчанию `Size.SM`)",
            "deprecated": false
          },
          {
            "name": "precision",
            "type": "DateInputPrecision",
            "required": false,
            "defaultValue": "",
            "description": "Точность выбора. По умолчанию `day` — полный календарь.\n`month` / `year` / `monthYear` / `week` убирают сетку дней и меняют строку `onChange`.",
            "deprecated": false
          },
          {
            "name": "weekOfMonthMode",
            "type": "WeekOfMonthMode",
            "required": false,
            "defaultValue": "",
            "description": "Нумерация недель при `precision=\"week\"`.\nПо умолчанию `calendar` — недели с понедельника; `chunks` — 1–7, 8–14, …",
            "deprecated": false
          },
          {
            "name": "range",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "minDate",
            "type": "Date",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "maxDate",
            "type": "Date",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "showIcon",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "icon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "renderTopPanel",
            "type": "() => ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "renderBottomPanel",
            "type": "() => ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "status",
            "type": "\"error\" | \"success\" | \"warning\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "disabledDates",
            "type": "Date[]",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "disabledDays",
            "type": "number[]",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "disabledMonths",
            "type": "number[]",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "disabledYears",
            "type": "number[]",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "segmented",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "format",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "showDateRollers",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Роллеры день/месяц/год над сеткой в попапе (макет Figma)",
            "deprecated": false
          },
          {
            "name": "calendarMonthYearLayout",
            "type": "CalendarMonthYearLayout",
            "required": false,
            "defaultValue": "",
            "description": "Два триггера «месяц» и «год» в шапке календаря вместо одного списка",
            "deprecated": false
          },
          {
            "name": "calendarFullWidth",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Растянуть выпадающий календарь на ширину поля ввода",
            "deprecated": false
          },
          {
            "name": "prefix",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Слот слева от поля даты в одной рамке (как `Input.prefix`).",
            "deprecated": false
          },
          {
            "name": "suffix",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Слот справа от поля даты в одной рамке (как `Input.suffix`).",
            "deprecated": false
          },
          {
            "name": "onPickerChange",
            "type": "(draft: string | DateTimeRange, context: DatePickerDraftContext) => void",
            "required": false,
            "defaultValue": "",
            "description": "Изменения в календаре до записи в `onChange` поля.\nДля диапазона — при каждом выборе дня; для одиночной даты — если включён отложенный коммит.",
            "deprecated": false
          },
          {
            "name": "modifyPickerValue",
            "type": "(draft: string | DateTimeRange, context: DatePickerDraftContext) => string | DateTimeRange",
            "required": false,
            "defaultValue": "",
            "description": "Модификатор черновика пикера (например, сдвинуть конец диапазона от начала).\nВерните новое значение или `undefined`, чтобы оставить черновик без изменений.",
            "deprecated": false
          },
          {
            "name": "deferPickerCommit",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Не применять выбор календаря к полю до «Применить» / «OK».\nПо умолчанию `true`, если задан `onPickerChange` или `modifyPickerValue`.",
            "deprecated": false
          },
          {
            "name": "labelVariant",
            "type": "InputLabelVariant",
            "required": false,
            "defaultValue": "",
            "description": "Режим `label`. По умолчанию `field` — те же токены и геометрия, что у `Input` / `Select`\n(без `padding-top: 10px` на корне).\n`floating` сохраняет прежний absolute-лейбл; резерв `padding-top: 10px` только при\nпереданном `label` / `additionalLabel`.",
            "deprecated": false
          },
          {
            "name": "readOnly",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "required",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "label",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "error",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "success",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "helperText",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "fullWidth",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "autoWidth",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Ширина по содержимому; игнорируется, если задан `fullWidth`",
            "deprecated": false
          },
          {
            "name": "displayClearIcon",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onClearIconClick",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "clearIconProps",
            "type": "Partial<{ name: \"PhosphorRecycle\" | \"PhosphorCaretDoubleLeft\" | \"PhosphorCaretLeft\" | \"PhosphorCaretRight\" | \"PhosphorCaretUp\" | \"PhosphorCaretDown\" | \"PhosphorArrowArcLeft\" | \"PhosphorArrowFatLineRight\" | ... 200 more ... | \"IconPlainerClock\"; size: IconSize; color: string; className: string; }>",
            "required": false,
            "defaultValue": "",
            "description": "Частичные пропсы `Icon` для иконки очистки при `displayClearIcon`.\nМерж поверх значений по умолчанию в конкретном поле (имя иконки, `size`, опционально `color`).",
            "deprecated": false
          },
          {
            "name": "textAlign",
            "type": "TextAlign",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "isLoading",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "skeleton",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "handleInput",
            "type": "(value: string, cursorPosition: number) => { value: string; cursorPosition: number; }",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "disableCopying",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "extraText",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "tooltip",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "tooltipType",
            "type": "\"tooltip\" | \"hint\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "tooltipPosition",
            "type": "\"left\" | \"right\" | \"top\" | \"bottom\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "displayCharacterCounter",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "ignoreMaskCharacters",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "characterCounterVisibilityThreshold",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "additionalLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "fileinput",
      "name": "FileInput",
      "group": "Inputs",
      "status": "stable",
      "since": "0.3.4",
      "description": "Поле выбора файлов с режимами поля, dropzone, карточки файла и кнопки-триггера.",
      "examples": [
        {
          "id": "field",
          "title": "Поле выбора файла",
          "description": "Ограничьте типы файлов через accept.",
          "code": "<FileInput label=\"Документ\" name=\"document\" accept=\"application/pdf\" />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "dropzone",
          "title": "Зона перетаскивания",
          "description": "Dropzone поддерживает выбор файла нажатием и перетаскиванием.",
          "code": "<FileInput fileLayout=\"dropzone\" label=\"Загрузка\" multiple />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "file-card",
          "title": "Карточка загруженного файла",
          "description": "Показывает имя файла и индикатор загрузки.",
          "code": "<FileInput fileLayout=\"file\" fileName=\"report.pdf\" uploadProgress={65} />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "error",
          "title": "Состояние ошибки",
          "description": "",
          "code": "<FileInput label=\"Фото\" error=\"Выберите файл\" />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode",
            "contrast"
          ],
          "showCode": true
        }
      ],
      "variants": [],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "variant",
            "type": "InputVariant",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "status",
            "type": "\"error\" | \"success\" | \"warning\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "buttonLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "fileName",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "fileLayout",
            "type": "FileInputLayout",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "dropzoneText",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Текст по центру зоны `dropzone`",
            "deprecated": false
          },
          {
            "name": "fileCardLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Подпись над именем файла в режиме `file`",
            "deprecated": false
          },
          {
            "name": "fileCardBadge",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Метка под иконкой документа в режиме `file`",
            "deprecated": false
          },
          {
            "name": "uploadProgress",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Прогресс загрузки 0–100 для кольцевого индикатора",
            "deprecated": false
          },
          {
            "name": "fileSizeLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Размер файла для отображения справа (режим `file`)",
            "deprecated": false
          },
          {
            "name": "onDragEnter",
            "type": "DragEventHandler<HTMLDivElement>",
            "required": false,
            "defaultValue": "",
            "description": "Drag-and-drop (режим `dropzone`)",
            "deprecated": false
          },
          {
            "name": "onDragLeave",
            "type": "DragEventHandler<HTMLDivElement>",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onDragOver",
            "type": "DragEventHandler<HTMLDivElement>",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onDrop",
            "type": "DragEventHandler<HTMLDivElement>",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "required",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "label",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "error",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "success",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "helperText",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "fullWidth",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "autoWidth",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Ширина по содержимому; игнорируется, если задан `fullWidth`",
            "deprecated": false
          },
          {
            "name": "displayClearIcon",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onClearIconClick",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "clearIconProps",
            "type": "Partial<{ name: \"PhosphorRecycle\" | \"PhosphorCaretDoubleLeft\" | \"PhosphorCaretLeft\" | \"PhosphorCaretRight\" | \"PhosphorCaretUp\" | \"PhosphorCaretDown\" | \"PhosphorArrowArcLeft\" | \"PhosphorArrowFatLineRight\" | ... 200 more ... | \"IconPlainerClock\"; size: IconSize; color: string; className: string; }>",
            "required": false,
            "defaultValue": "",
            "description": "Частичные пропсы `Icon` для иконки очистки при `displayClearIcon`.\nМерж поверх значений по умолчанию в конкретном поле (имя иконки, `size`, опционально `color`).",
            "deprecated": false
          },
          {
            "name": "isLoading",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "skeleton",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "extraText",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "tooltip",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "tooltipType",
            "type": "\"tooltip\" | \"hint\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "tooltipPosition",
            "type": "\"top\" | \"bottom\" | \"left\" | \"right\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "additionalLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "input",
      "name": "Input",
      "group": "Inputs",
      "status": "stable",
      "since": "0.3.4",
      "description": "Текстовое поле с лейблом, статусами, иконками и настройками поведения.",
      "examples": [
        {
          "id": "default",
          "title": "Базовое поле",
          "description": "Минимальный сценарий для ввода строки.",
          "code": "<Input label=\"Email\" placeholder=\"name@example.com\" fullWidth />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "error-state",
          "title": "Ошибка валидации",
          "description": "Показ статуса ошибки и текста подсказки.",
          "code": "<Input label=\"Email\" value=\"bad-mail\" error=\"Некорректный формат\" fullWidth readOnly />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode",
            "contrast"
          ],
          "showCode": true
        },
        {
          "id": "with-icons",
          "title": "С иконками",
          "description": "Префикс и суффикс через leftIcon/rightIcon.",
          "code": "<Input label=\"Поиск\" leftIcon={<Icon name=\"IconExSearch\" size={IconSize.MD} />} rightIcon={<Icon name=\"IconPlainerClose\" size={IconSize.MD} />} value=\"PlainerV\" readOnly />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "size-matrix",
          "title": "Размеры",
          "columns": 3,
          "items": [
            {
              "id": "sm",
              "title": "SM",
              "code": "<Input label=\"SM\" size={Size.SM} />",
              "description": ""
            },
            {
              "id": "md",
              "title": "MD",
              "code": "<Input label=\"MD\" size={Size.MD} />",
              "description": ""
            },
            {
              "id": "lg",
              "title": "LG",
              "code": "<Input label=\"LG\" size={Size.LG} />",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "variant",
            "type": "TextInputVariant",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "leftIcon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "rightIcon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "prefix",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Слот слева от `<input>` внутри общей рамки (составное поле).",
            "deprecated": false
          },
          {
            "name": "suffix",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Слот справа от `<input>` внутри общей рамки (составное поле).",
            "deprecated": false
          },
          {
            "name": "status",
            "type": "\"error\" | \"success\" | \"warning\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "label",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "error",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "success",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "helperText",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "required",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "fullWidth",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "autoWidth",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Ширина по содержимому; игнорируется, если задан `fullWidth`",
            "deprecated": false
          },
          {
            "name": "displayClearIcon",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onClearIconClick",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "clearIconProps",
            "type": "Partial<{ name: \"PhosphorRecycle\" | \"PhosphorCaretDoubleLeft\" | \"PhosphorCaretLeft\" | \"PhosphorCaretRight\" | \"PhosphorCaretUp\" | \"PhosphorCaretDown\" | \"PhosphorArrowArcLeft\" | \"PhosphorArrowFatLineRight\" | ... 200 more ... | \"IconPlainerClock\"; size: IconSize; color: string; className: string; }>",
            "required": false,
            "defaultValue": "",
            "description": "Частичные пропсы `Icon` для иконки очистки при `displayClearIcon`.\nМерж поверх значений по умолчанию в конкретном поле (имя иконки, `size`, опционально `color`).",
            "deprecated": false
          },
          {
            "name": "textAlign",
            "type": "TextAlign",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "readOnly",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "isLoading",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "skeleton",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "handleInput",
            "type": "(value: string, cursorPosition: number) => { value: string; cursorPosition: number; }",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "disableCopying",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "extraText",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "tooltip",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "tooltipType",
            "type": "\"tooltip\" | \"hint\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "tooltipPosition",
            "type": "\"left\" | \"right\" | \"top\" | \"bottom\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "displayCharacterCounter",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "ignoreMaskCharacters",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "characterCounterVisibilityThreshold",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "additionalLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "select",
      "name": "Select",
      "group": "Inputs",
      "status": "stable",
      "since": "0.3.4",
      "description": "Поле выбора в режимах select/searchSelect/native с поддержкой single/multiple.",
      "examples": [
        {
          "id": "single-default",
          "title": "Одиночный выбор",
          "description": "Базовый select с опциями и placeholder.",
          "code": "<Select label=\"Язык\" options={[{ value: \"ru\", label: \"Русский\" }, { value: \"en\", label: \"English\" }]} placeholder=\"Выберите язык\" />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "multiple",
          "title": "Множественный выбор",
          "description": "Multiple-режим с набором выбранных значений.",
          "code": "<Select label=\"Языки\" options={[{ value: \"ru\", label: \"Русский\" }, { value: \"en\", label: \"English\" }]} multiple defaultValue={[\"ru\", \"en\"]} />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "search-select",
          "title": "SearchSelect",
          "description": "Режим поиска в поле-триггере.",
          "code": "<Select mode=\"searchSelect\" label=\"Город\" options={[{ value: \"ru\", label: \"Русский\" }, { value: \"en\", label: \"English\" }]} placeholder=\"Начните ввод\" />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "size-matrix",
          "title": "Размеры",
          "columns": 2,
          "items": [
            {
              "id": "sm",
              "title": "SM",
              "code": "<Select size={Size.SM} options={[{ value: \"ru\", label: \"Русский\" }, { value: \"en\", label: \"English\" }]} placeholder=\"SM\" />",
              "description": ""
            },
            {
              "id": "md",
              "title": "MD",
              "code": "<Select size={Size.MD} options={[{ value: \"ru\", label: \"Русский\" }, { value: \"en\", label: \"English\" }]} placeholder=\"MD\" />",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "options",
            "type": "SelectOption[]",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "label",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "placeholder",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "value",
            "type": "string | string[]",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "defaultValue",
            "type": "string | string[]",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "error",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "success",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "status",
            "type": "\"error\" | \"success\" | \"warning\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "helperText",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "required",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "fullWidth",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "autoWidth",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Ширина по содержимому (`auto`), без фиксированных 335px.\nПри одновременном `fullWidth` побеждает `fullWidth`.",
            "deprecated": false
          },
          {
            "name": "embeddedInCompositeField",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Встроенный слот в составном `Input` (`prefix` / `suffix`): без label, helper и собственной рамки;\nрамка и статусы задаёт родительский Input.",
            "deprecated": false
          },
          {
            "name": "readOnly",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "skeleton",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "textAlign",
            "type": "\"left\" | \"center\" | \"right\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "isLoading",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "tooltip",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "tooltipType",
            "type": "\"tooltip\" | \"hint\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "tooltipPosition",
            "type": "\"left\" | \"right\" | \"top\" | \"bottom\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "additionalLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "extraText",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onFocus",
            "type": "FocusEventHandler<HTMLDivElement>",
            "required": false,
            "defaultValue": "",
            "description": "Фокус на оболочке комбобокса (`Dropdown`) или нативного поля (`InputWrapper` вокруг `select`): событие с `currentTarget` как у `HTMLDivElement`.",
            "deprecated": false
          },
          {
            "name": "onBlur",
            "type": "FocusEventHandler<HTMLDivElement>",
            "required": false,
            "defaultValue": "",
            "description": "Потеря фокуса на оболочке (аналогично `onFocus`)",
            "deprecated": false
          },
          {
            "name": "mode",
            "type": "\"native\" | \"select\" | \"searchSelect\"",
            "required": false,
            "defaultValue": "",
            "description": "`select` — панель `Dropdown`; `searchSelect` — поиск в триггере (single или `multiple`); `native` — системный `select`",
            "deprecated": false
          },
          {
            "name": "searchable",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "В `mode=\"select\"`: поле поиска в панели (по умолчанию `true`). В `searchSelect` не используется",
            "deprecated": false
          },
          {
            "name": "searchPlaceholder",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "В `mode=\"select\"`: плейсхолдер поиска в панели. В `searchSelect`: плейсхолдер у поля ввода в триггере",
            "deprecated": false
          },
          {
            "name": "searchValue",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Контролируемая строка поиска: в `searchSelect` — текст в поле при открытом меню; в `select` — строка в панели `Dropdown`",
            "deprecated": false
          },
          {
            "name": "defaultSearchValue",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onSearch",
            "type": "(query: string, searchFormat?: SearchFormat) => void",
            "required": false,
            "defaultValue": "",
            "description": "Ввод в строку поиска (`searchSelect` — в триггере; `select` — в панели при `searchable`); второй аргумент — текущий `searchFormat`",
            "deprecated": false
          },
          {
            "name": "onInputChange",
            "type": "ChangeEventHandler<HTMLInputElement, Element>",
            "required": false,
            "defaultValue": "",
            "description": "Событие `change` внутреннего `HTMLInputElement` поиска (триггер `searchSelect` или поле в панели `select`)",
            "deprecated": false
          },
          {
            "name": "searchFilter",
            "type": "(query: string, item: DropdownMenuItemProps) => boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "searchFormat",
            "type": "SearchFormat",
            "required": false,
            "defaultValue": "",
            "description": "Встроенный поиск в панели и в `searchSelect`: `wholly` — подстрока целиком; `word` — по отдельным словам",
            "deprecated": false
          },
          {
            "name": "clearInputValueAfterSelect",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Только `mode=\"searchSelect\"`: после выбора опции из списка сбрасывать текст в поле-триггере (через `setEffectiveSearchQuery('')` / `onSearch('', …)`).\nПри контролируемом `searchValue` родитель должен обновить строку до `''`.",
            "deprecated": false
          },
          {
            "name": "dropdownVariant",
            "type": "\"default\" | \"elevated\" | \"outlined\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "menuMaxHeight",
            "type": "string | number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "virtualScroll",
            "type": "DropdownVirtualScrollConfig",
            "required": false,
            "defaultValue": "",
            "description": "Виртуальный скролл списка в панели (`Dropdown`): фиксированная высота строки или `'auto'` по размерам пункта из темы для текущего `size`.",
            "deprecated": false
          },
          {
            "name": "dropdownInline",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Прокидывается в `Dropdown.inline`",
            "deprecated": false
          },
          {
            "name": "renderTopPanel",
            "type": "(props: DropdownTopPanelProps) => ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Панель над списком опций в выпадающем меню (как у `Dropdown.renderTopPanel`)",
            "deprecated": false
          },
          {
            "name": "renderBottomPanel",
            "type": "(props: DropdownTopPanelProps) => ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Панель под списком опций в выпадающем меню (как у `Dropdown.renderBottomPanel`; подвал «Выбрать все» при `multiple` добавляется ниже)",
            "deprecated": false
          },
          {
            "name": "showMultiSelectionCountBadge",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "При `multiple` в панельных режимах (`select`, `searchSelect`): бейдж с числом выбранных слева от шеврона.\nПо умолчанию `true`; передайте `false`, чтобы скрыть.",
            "deprecated": false
          },
          {
            "name": "showMultiSelectAll",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "При `multiple` в панели: кнопка «Выбрать все» внизу (только опции без `disabled`).\nПо умолчанию включена; передайте `false`, чтобы скрыть.",
            "deprecated": false
          },
          {
            "name": "showCheckbox",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "При `multiple` в панели: чекбоксы у пунктов выпадающего списка (как у `Dropdown.showCheckbox`).\nПо умолчанию `true`; передайте `false`, чтобы оставить мультивыбор по клику без чекбоксов.",
            "deprecated": false
          },
          {
            "name": "treeExpandable",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Вложенные `options` у опций: дерево в панели, каскадный мультивыбор и раскрытие веток (пропсы как у `Dropdown`).",
            "deprecated": false
          },
          {
            "name": "treeDefaultExpanded",
            "type": "string[] | \"expanded\" | \"collapsed\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "treeExpandedKeys",
            "type": "string[]",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onTreeExpandedKeysChange",
            "type": "(keys: string[]) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "moveSelectedOnTop",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Панельные режимы: выбранные опции показывать вверху списка (`reorder` по `value`).\nПо умолчанию при `multiple` — `true` (прежнее поведение); при одиночном выборе по умолчанию порядок как в `options`, пока явно не передать `true`.",
            "deprecated": false
          },
          {
            "name": "displayClearIcon",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Показывать кнопку сброса значения (крестик в триггере, как `displayClearIcon` у полей из `BaseInputProps`).\nНе показывается при `multiple`, если уже видна кнопка очистки всех чипов.",
            "deprecated": false
          },
          {
            "name": "onClearIconClick",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "Колбэк по клику на крестик очистки (после сброса `value` и строки поиска в `searchSelect`)",
            "deprecated": false
          },
          {
            "name": "isMenuOpen",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Контролируемое состояние открытия выпадающей панели (как `Dropdown.isMenuOpen`).\nЕсли не передано — используется внутреннее состояние.",
            "deprecated": false
          },
          {
            "name": "onMenuOpenChange",
            "type": "(isOpen: boolean) => void",
            "required": false,
            "defaultValue": "",
            "description": "Колбэк смены открытости панели (как `Dropdown.onMenuOpenChange`).\nПри контролируемом режиме (`isMenuOpen` задан) обязателен для реакции на клики и закрытие снаружи.",
            "deprecated": false
          },
          {
            "name": "onOpenMenu",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "Панель выбора открыта (`mode=\"select\"` | `searchSelect`)",
            "deprecated": false
          },
          {
            "name": "onCloseMenu",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "Панель выбора закрыта",
            "deprecated": false
          },
          {
            "name": "onScrollMenu",
            "type": "(info: DropdownMenuScrollInfo) => void",
            "required": false,
            "defaultValue": "",
            "description": "Прокрутка списка опций в панели",
            "deprecated": false
          },
          {
            "name": "onMenuLoadMore",
            "type": "(context: DropdownMenuLoadMoreContext) => void | Promise<void>",
            "required": false,
            "defaultValue": "",
            "description": "Ленивая догрузка опций при приближении к низу списка: якорь — последняя строка текущего плоского списка\n(`anchorFlatIndex`, `anchorValue`, опционально `anchorId` из `SelectOption.id`).\nПосле обновления `options` скролл компенсируется по дельте высоты (меню не закрывается).",
            "deprecated": false
          },
          {
            "name": "menuLoadMoreThresholdPx",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Порог в px до нижней границы прокрутки для вызова `onMenuLoadMore` (по умолчанию 80)",
            "deprecated": false
          },
          {
            "name": "menuHasMore",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Передайте `false`, когда догружать больше нечего",
            "deprecated": false
          },
          {
            "name": "menuIsLoadingMore",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Пока `true`, внутренний порог не вызывает повторный `onMenuLoadMore`",
            "deprecated": false
          },
          {
            "name": "openMenuIconProps",
            "type": "Partial<{ name: \"PhosphorRecycle\" | \"PhosphorCaretDoubleLeft\" | \"PhosphorCaretLeft\" | \"PhosphorCaretRight\" | \"PhosphorCaretUp\" | \"PhosphorCaretDown\" | \"PhosphorArrowArcLeft\" | \"PhosphorArrowFatLineRight\" | ... 200 more ... | \"IconPlainerClock\"; size: IconSize; color: string; className: string; }>",
            "required": false,
            "defaultValue": "",
            "description": "Пропсы иконки открытия меню: `select` / `searchSelect` — в `Dropdown.openMenuIconProps`; `native` — мерж к `Icon` у поля",
            "deprecated": false
          },
          {
            "name": "onValueChange",
            "type": "(value: string | string[]) => void",
            "required": false,
            "defaultValue": "",
            "description": "Колбэк при изменении выбранного значения (удобен в `mode=\"select\"`)",
            "deprecated": false
          },
          {
            "name": "onSelectedChange",
            "type": "(value: string | string[]) => void",
            "required": false,
            "defaultValue": "",
            "description": "Вызывается при смене выбора: одиночное значение или массив при `multiple`.\nСрабатывает во всех режимах (`select`, `searchSelect`, `native`) после фиксации нового значения.",
            "deprecated": false
          },
          {
            "name": "clearIconProps",
            "type": "Partial<{ name: \"PhosphorRecycle\" | \"PhosphorCaretDoubleLeft\" | \"PhosphorCaretLeft\" | \"PhosphorCaretRight\" | \"PhosphorCaretUp\" | \"PhosphorCaretDown\" | \"PhosphorArrowArcLeft\" | \"PhosphorArrowFatLineRight\" | ... 200 more ... | \"IconPlainerClock\"; size: IconSize; color: string; className: string; }>",
            "required": false,
            "defaultValue": "",
            "description": "Частичные пропсы `Icon` для иконки очистки при `displayClearIcon`.\nМерж поверх значений по умолчанию в конкретном поле (имя иконки, `size`, опционально `color`).",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "slider",
      "name": "Slider",
      "group": "Inputs",
      "status": "stable",
      "since": "0.3.4",
      "description": "Одиночный слайдер и выбор диапазона с настройкой шкалы и форматирования.",
      "examples": [
        {
          "id": "single",
          "title": "Одиночное значение",
          "description": "Укажите границы, шаг и формат подписей.",
          "code": "<Slider label=\"Громкость\" min={0} max={100} step={5} defaultValue={40} />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "range",
          "title": "Диапазон значений",
          "description": "RangeSlider позволяет выбрать нижнюю и верхнюю границы.",
          "code": "<RangeSlider min={0} max={100} defaultValue={[25, 75]} />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "disabled",
          "title": "Отключённое состояние",
          "description": "",
          "code": "<Slider min={0} max={100} value={40} disabled />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "sizes",
          "title": "Размер бегунка",
          "columns": 3,
          "items": [
            {
              "id": "sm",
              "title": "SM",
              "code": "<Slider size={Size.SM} defaultValue={50} />",
              "description": ""
            },
            {
              "id": "md",
              "title": "MD",
              "code": "<Slider size={Size.MD} defaultValue={50} />",
              "description": ""
            },
            {
              "id": "lg",
              "title": "LG",
              "code": "<Slider size={Size.LG} defaultValue={50} />",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "value",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "defaultValue",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onChange",
            "type": "(value: number) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "name",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "min",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "max",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "step",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "fullWidth",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "formatValue",
            "type": "(value: number) => string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "formatMinLabel",
            "type": "(min: number) => string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "formatMaxLabel",
            "type": "(max: number) => string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "showValueLabel",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "trackRailHeightPx",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Толщина серой «рельсы» (px); иначе по `size`",
            "deprecated": false
          },
          {
            "name": "trackActiveHeightPx",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Толщина синей активной полоски (px); иначе по `size`",
            "deprecated": false
          },
          {
            "name": "label",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Основной лейбл над треком",
            "deprecated": false
          },
          {
            "name": "additionalLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Дополнительная подпись под основным лейблом",
            "deprecated": false
          },
          {
            "name": "error",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Текст ошибки под слайдером",
            "deprecated": false
          },
          {
            "name": "success",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Успешное состояние",
            "deprecated": false
          },
          {
            "name": "helperText",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Вспомогательный текст",
            "deprecated": false
          },
          {
            "name": "extraText",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Дополнительный текст под блоком",
            "deprecated": false
          },
          {
            "name": "required",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Обязательное поле",
            "deprecated": false
          },
          {
            "name": "skeleton",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Скелетон вместо бегунков и интерактива",
            "deprecated": false
          },
          {
            "name": "status",
            "type": "\"error\" | \"success\" | \"warning\"",
            "required": false,
            "defaultValue": "",
            "description": "Акцент рамки и заливки трека / бегунков",
            "deprecated": false
          },
          {
            "name": "color",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Цвет активной полосы и бегунка (если нет `error` / `success` / `status`):\nпресет темы или CSS-цвет. Default: `info`.",
            "deprecated": false
          },
          {
            "name": "embeddedInInput",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Вложение в `SliderInput`: трек у нижней кромки поля, без оболочки `SliderFieldShell`.\nГеометрия бегунков как у `Slider` / `RangeSlider` (`sliderThumbLeftCalcCss`).",
            "deprecated": false
          },
          {
            "name": "showScaleRow",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Подписи min/max над треком; в `SliderInput` — снаружи рамки (`false`).",
            "deprecated": false
          },
          {
            "name": "onSliderFocus",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "Фокус на бегунке (для рамки `SliderInput`).",
            "deprecated": false
          },
          {
            "name": "onSliderBlur",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "Потеря фокуса бегунка.",
            "deprecated": false
          },
          {
            "name": "leftIcon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Иконка / контент слева от трека",
            "deprecated": false
          },
          {
            "name": "rightIcon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Иконка / контент справа от трека",
            "deprecated": false
          },
          {
            "name": "onLeftIconClick",
            "type": "(event: MouseEvent<HTMLButtonElement, MouseEvent>) => void",
            "required": false,
            "defaultValue": "",
            "description": "Клик по левому слоту. При наличии слот рендерится как `button`.",
            "deprecated": false
          },
          {
            "name": "onRightIconClick",
            "type": "(event: MouseEvent<HTMLButtonElement, MouseEvent>) => void",
            "required": false,
            "defaultValue": "",
            "description": "Клик по правому слоту. При наличии слот рендерится как `button`.",
            "deprecated": false
          },
          {
            "name": "sideIconsWhenDisabled",
            "type": "SliderSideIconsWhenDisabled",
            "required": false,
            "defaultValue": "",
            "description": "Поведение боковых иконок при `disabled`.\n`'disable'` — кнопки с `on*Click` неактивны; `'hide'` — слоты не рендерятся.",
            "deprecated": false
          },
          {
            "name": "leftIconAriaLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "`aria-label` левой кнопки (если задан `onLeftIconClick`)",
            "deprecated": false
          },
          {
            "name": "rightIconAriaLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "`aria-label` правой кнопки (если задан `onRightIconClick`)",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "textarea",
      "name": "TextArea",
      "group": "Inputs",
      "status": "stable",
      "since": "0.3.4",
      "description": "Многострочное поле ввода с валидацией, счётчиком и очисткой значения.",
      "examples": [
        {
          "id": "default",
          "title": "Базовое поле",
          "description": "Подпись, placeholder и число строк.",
          "code": "<TextArea label=\"Комментарий\" placeholder=\"Опишите задачу\" rows={4} />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "validation",
          "title": "Состояние ошибки",
          "description": "Сообщение ошибки имеет приоритет над helperText.",
          "code": "<TextArea label=\"Описание\" error=\"Заполните поле\" rows={4} />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode",
            "contrast"
          ],
          "showCode": true
        },
        {
          "id": "character-counter",
          "title": "Счётчик символов",
          "description": "Счётчик обновляется при вводе и ограничивается maxLength.",
          "code": "<TextArea label=\"Отзыв\" placeholder=\"Расскажите о впечатлениях\" maxLength={120} displayCharacterCounter rows={4} />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "label",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "error",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "success",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "helperText",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "required",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "fullWidth",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "autoWidth",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "textAlign",
            "type": "TextAlign",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "readOnly",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "skeleton",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "isLoading",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "disableCopying",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "displayClearIcon",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onClearIconClick",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "clearIconProps",
            "type": "Partial<{ name: \"PhosphorRecycle\" | \"PhosphorCaretDoubleLeft\" | \"PhosphorCaretLeft\" | \"PhosphorCaretRight\" | \"PhosphorCaretUp\" | \"PhosphorCaretDown\" | \"PhosphorArrowArcLeft\" | \"PhosphorArrowFatLineRight\" | ... 200 more ... | \"IconPlainerClock\"; size: IconSize; color: string; className: string; }>",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "extraText",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "tooltip",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "tooltipType",
            "type": "\"tooltip\" | \"hint\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "tooltipPosition",
            "type": "\"left\" | \"right\" | \"top\" | \"bottom\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "displayCharacterCounter",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "characterCounterVisibilityThreshold",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "additionalLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "status",
            "type": "\"error\" | \"success\" | \"warning\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "resize",
            "type": "\"none\" | \"both\" | \"horizontal\" | \"vertical\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "leftIcon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "rightIcon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "prefix",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "suffix",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "grid",
      "name": "Grid",
      "group": "Layout",
      "status": "stable",
      "since": "0.3.4",
      "description": "Двумерная сетка на CSS Grid: фиксированные или адаптивные колонки и строки через `GridBreakpoint`, отступы по осям, выравнивание, режимы `autoFit`/`autoFill` и ограничение ширины колонки. `GridItem` задаёт позицию и растяжение отдельной ячейки.",
      "examples": [
        {
          "id": "basic",
          "title": "Базовая сетка",
          "description": "`columns` задаёт число колонок, `gap` — общий отступ между ячейками. Дети раскладываются по сетке в порядке разметки.",
          "code": "<Grid columns={3} gap={16}>\n  <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>1</div>\n  <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>2</div>\n  <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>3</div>\n  <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>4</div>\n  <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>5</div>\n  <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>6</div>\n</Grid>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "responsive",
          "title": "Адаптивные колонки",
          "description": "Объект `GridBreakpoint` (`xs`/`sm`/`md`/`lg`/`xl`) задаёт значение для каждой точки останова. Так же работают `rows` и все три вида `gap`.",
          "code": "<Grid columns={{ xs: 1, sm: 2, md: 3, lg: 4 }} gap={{ xs: 8, sm: 12, md: 16, lg: 20 }}>\n  <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>1</div>\n  <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>2</div>\n  <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>3</div>\n  <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>4</div>\n</Grid>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "auto-fit",
          "title": "Auto-fit и Auto-fill",
          "description": "`autoFit` подгоняет число колонок под ширину контейнера, `autoFill` сохраняет пустые треки. `minColumnWidth` задаёт минимум для колонки, `maxColumnWidth` ограничивает её сверху.",
          "code": "<Grid autoFit minColumnWidth=\"160px\" gap={16}>\n  <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>Auto-fit 1</div>\n  <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>Auto-fit 2</div>\n  <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>Auto-fit 3</div>\n  <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>Auto-fit 4</div>\n</Grid>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "span",
          "title": "Растяжение ячеек",
          "description": "`GridItem` управляет позицией внутри сетки: `columnSpan` и `rowSpan` растягивают ячейку, `column` и `row` ставят её в конкретную линию, `justifySelf` и `alignSelf` выравнивают содержимое.",
          "code": "<Grid columns={3} rows={2} gap={16} height={320}>\n  <GridItem columnSpan={2}>\n    <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.28)\", textAlign: \"center\", height: \"100%\" }}>На 2 колонки</div>\n  </GridItem>\n  <GridItem rowSpan={2}>\n    <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\", height: \"100%\" }}>На 2 строки</div>\n  </GridItem>\n  <GridItem>\n    <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\", height: \"100%\" }}>Обычная</div>\n  </GridItem>\n  <GridItem>\n    <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\", height: \"100%\" }}>Обычная</div>\n  </GridItem>\n</Grid>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "alignment",
          "title": "Выравнивание",
          "description": "`justifyContent` распределяет колонки по горизонтали, `alignItems` — по вертикали. Чтобы выравнивание было заметно, сетке нужна высота.",
          "code": "<Grid columns={3} gap={16} height={240} justifyContent=\"space-between\" alignItems=\"center\">\n  <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>start</div>\n  <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>center</div>\n  <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>end</div>\n</Grid>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "nested",
          "title": "Вложенная сетка",
          "description": "`Grid` можно вкладывать: внутренняя сетка живёт в границах своей ячейки и не влияет на внешнюю. Это основной способ собирать составные макеты.",
          "code": "<Grid columns={2} gap={20}>\n  <div style={{ padding: 16, borderRadius: 8, background: \"rgba(104,213,248,0.12)\" }}>\n    <Grid columns={2} gap={8}>\n      <div style={{ padding: 12, borderRadius: 6, background: \"rgba(104,213,248,0.28)\", textAlign: \"center\" }}>1</div>\n      <div style={{ padding: 12, borderRadius: 6, background: \"rgba(104,213,248,0.28)\", textAlign: \"center\" }}>2</div>\n    </Grid>\n  </div>\n  <div style={{ padding: 16, borderRadius: 8, background: \"rgba(16,214,146,0.12)\" }}>\n    <Grid columns={1} gap={8}>\n      <div style={{ padding: 12, borderRadius: 6, background: \"rgba(16,214,146,0.28)\", textAlign: \"center\" }}>3</div>\n      <div style={{ padding: 12, borderRadius: 6, background: \"rgba(16,214,146,0.28)\", textAlign: \"center\" }}>4</div>\n    </Grid>\n  </div>\n</Grid>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "gap",
          "title": "Отступы",
          "columns": 3,
          "items": [
            {
              "id": "sm",
              "title": "SM",
              "code": "<Grid columns={2} gap=\"8px\">\n  <div style={{ padding: 12, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>1</div>\n  <div style={{ padding: 12, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>2</div>\n</Grid>",
              "description": ""
            },
            {
              "id": "md",
              "title": "MD",
              "code": "<Grid columns={2} gap=\"16px\">\n  <div style={{ padding: 12, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>1</div>\n  <div style={{ padding: 12, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>2</div>\n</Grid>",
              "description": ""
            },
            {
              "id": "lg",
              "title": "LG",
              "code": "<Grid columns={2} gap=\"32px\">\n  <div style={{ padding: 12, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>1</div>\n  <div style={{ padding: 12, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>2</div>\n</Grid>",
              "description": ""
            }
          ]
        },
        {
          "id": "mode",
          "title": "Режим",
          "columns": 2,
          "items": [
            {
              "id": "container",
              "title": "CONTAINER",
              "code": "<Grid mode={GridMode.CONTAINER} columns={2} gap={16}>\n  <div style={{ padding: 12, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>1</div>\n  <div style={{ padding: 12, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>2</div>\n</Grid>",
              "description": ""
            },
            {
              "id": "fullscreen",
              "title": "FULLSCREEN",
              "code": "<Grid mode={GridMode.FULLSCREEN} columns={2} gap={16}>\n  <div style={{ padding: 12, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>1</div>\n  <div style={{ padding: 12, borderRadius: 8, background: \"rgba(104,213,248,0.18)\", textAlign: \"center\" }}>2</div>\n</Grid>",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "mode",
            "type": "GridMode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "container",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "columns",
            "type": "string | number | GridBreakpoint",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "rows",
            "type": "string | number | GridBreakpoint",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "gap",
            "type": "string | number | GridBreakpoint",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "rowGap",
            "type": "string | number | GridBreakpoint",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "columnGap",
            "type": "string | number | GridBreakpoint",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "justifyContent",
            "type": "\"start\" | \"end\" | \"center\" | \"stretch\" | \"space-around\" | \"space-between\" | \"space-evenly\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "alignItems",
            "type": "\"start\" | \"end\" | \"center\" | \"stretch\" | \"baseline\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "width",
            "type": "string | number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "height",
            "type": "string | number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "minHeight",
            "type": "string | number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "maxHeight",
            "type": "string | number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "autoFit",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "autoFill",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "minColumnWidth",
            "type": "string | number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "maxColumnWidth",
            "type": "string | number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "style",
            "type": "CSSProperties",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "layout",
      "name": "Layout",
      "group": "Layout",
      "status": "stable",
      "since": "0.3.4",
      "description": "Каркас страницы из четырёх слотов: `Layout.Header`, `Layout.Sidebar`, `Layout.Content`, `Layout.Footer`. Корень сам переключается на строку, когда внутри есть сайдбар, умеет отдавать прокрутку контенту (`scrollMode=\"content\"`) и управляет сворачиванием колонки: триггер, ширина, `overlay`, порог по брейкпоинту.",
      "examples": [
        {
          "id": "shell",
          "title": "Шапка, контент, подвал",
          "description": "Минимальный каркас страницы: `Header` сверху, `Content` занимает остаток высоты, `Footer` снизу. `minHeight` задаёт минимальную высоту корня.",
          "code": "<Layout minHeight={360}>\n  <Layout.Header>Шапка</Layout.Header>\n  <Layout.Content>Контент</Layout.Content>\n  <Layout.Footer>Подвал</Layout.Footer>\n</Layout>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "sidebar",
          "title": "Боковая колонка",
          "description": "Как только внутри появляется `Layout.Sidebar`, корень переключается на горизонтальную раскладку — `hasSidebar` вручную выставлять не нужно. `width` принимает число в px или CSS-значение.",
          "code": "<Layout minHeight={320}>\n  <Layout.Sidebar width={200}>Меню</Layout.Sidebar>\n  <Layout.Content>Контент</Layout.Content>\n</Layout>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "sidebar-end",
          "title": "Колонка справа",
          "description": "`placement=\"end\"` переносит колонку в конец строки. Порядок меняется через CSS `order`, поэтому в DOM сайдбар остаётся первым.",
          "code": "<Layout minHeight={320}>\n  <Layout.Sidebar placement=\"end\" width={200}>Справа</Layout.Sidebar>\n  <Layout.Content>Контент</Layout.Content>\n</Layout>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "collapsible",
          "title": "Сворачиваемая панель",
          "description": "`collapsible` показывает встроенный триггер, `collapsedWidth` задаёт ширину в свёрнутом виде. Состояние неконтролируемое (`defaultCollapsed`), клик по триггеру работает сразу.",
          "code": "<Layout minHeight={320}>\n  <Layout.Sidebar collapsible width={240} collapsedWidth={56}>\n    Меню\n  </Layout.Sidebar>\n  <Layout.Content>Контент</Layout.Content>\n</Layout>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "overlay",
          "title": "Панель поверх контента",
          "description": "`overlay` выводит развёрнутую панель из потока: контент не сжимается, а в потоке остаётся распорка шириной `collapsedWidth`. Свёрнутая панель при этом снова занимает своё место.",
          "code": "<Layout minHeight={320}>\n  <Layout.Sidebar collapsible overlay width={220} collapsedWidth={56}>\n    Меню\n  </Layout.Sidebar>\n  <Layout.Content>Контент не сжимается</Layout.Content>\n</Layout>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "nested",
          "title": "Шапка и подвал вокруг колонок",
          "description": "Классический макет приложения: внешний `Layout` держит шапку и подвал, внутренний — сайдбар и контент. Внутренний корень сам становится строкой, потому что сайдбар — его прямой child.",
          "code": "<Layout minHeight={380}>\n  <Layout.Header>Шапка</Layout.Header>\n  <Layout>\n    <Layout.Sidebar width={180}>Меню</Layout.Sidebar>\n    <Layout.Content>Контент</Layout.Content>\n  </Layout>\n  <Layout.Footer>Подвал</Layout.Footer>\n</Layout>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "content-scroll",
          "title": "Скролл только у контента",
          "description": "`scrollMode=\"content\"` отдаёт прокрутку области `Content`: шапка и подвал остаются на месте. Корню нужна высота — в примере её задаёт внешний контейнер.",
          "code": "<div style={{ height: 280, overflow: \"hidden\" }}>\n  <Layout scrollMode=\"content\" minHeight=\"100%\">\n    <Layout.Header>Шапка вне скролла</Layout.Header>\n    <Layout.Content>\n      {Array.from({ length: 16 }, (_, index) => (\n        <div key={index} style={{ padding: 10, borderBottom: \"1px solid rgba(127,127,127,0.2)\" }}>\n          Строка {index + 1}\n        </div>\n      ))}\n    </Layout.Content>\n    <Layout.Footer>Подвал вне скролла</Layout.Footer>\n  </Layout>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "sticky-header",
          "title": "Липкая шапка",
          "description": "`sticky` фиксирует шапку у верхнего края прокручиваемой области. Работает только внутри контейнера со скроллом — в примере это внешний `div` с `overflow: auto`.",
          "code": "<div style={{ height: 280, overflow: \"auto\" }}>\n  <Layout>\n    <Layout.Header sticky>Липкая шапка</Layout.Header>\n    <Layout.Content>\n      {Array.from({ length: 16 }, (_, index) => (\n        <div key={index} style={{ padding: 10, borderBottom: \"1px solid rgba(127,127,127,0.2)\" }}>\n          Строка {index + 1}\n        </div>\n      ))}\n    </Layout.Content>\n  </Layout>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "sidebar-width",
          "title": "Ширина панели",
          "columns": 3,
          "items": [
            {
              "id": "narrow",
              "title": "180px",
              "code": "<Layout minHeight={240}>\n  <Layout.Sidebar width={180}>Меню</Layout.Sidebar>\n  <Layout.Content>Контент</Layout.Content>\n</Layout>",
              "description": ""
            },
            {
              "id": "medium",
              "title": "260px",
              "code": "<Layout minHeight={240}>\n  <Layout.Sidebar width={260}>Меню</Layout.Sidebar>\n  <Layout.Content>Контент</Layout.Content>\n</Layout>",
              "description": ""
            },
            {
              "id": "zero",
              "title": "collapsedWidth 0",
              "code": "<Layout minHeight={240}>\n  <Layout.Sidebar collapsible defaultCollapsed width={260} collapsedWidth={0}>\n    Меню\n  </Layout.Sidebar>\n  <Layout.Content>Контент</Layout.Content>\n</Layout>",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "hasSidebar",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "scrollMode",
            "type": "LayoutScrollMode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "minHeight",
            "type": "string | number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "breadcrumb",
      "name": "Breadcrumb",
      "group": "Navigation",
      "status": "stable",
      "since": "0.3.4",
      "description": "Хлебные крошки: `nav` + `ol`, шеврон между уровнями, капсула у текущей страницы и сегмент «…» для скрытых уровней. Пункт задаётся объектом `items`: ссылка (`href`), кнопка (`onClick`), текстовый пункт, иконка, `disabled` и `crumbStyle` (`pill` / `plain`).",
      "examples": [
        {
          "id": "basic",
          "title": "Базовая цепочка",
          "description": "Последний пункт без `href` и `onClick` считается текущей страницей: получает `aria-current=\"page\"` и капсулу с фоном.",
          "code": "<Breadcrumb\n  items={[\n    { label: \"Главная\", href: \"/\" },\n    { label: \"Каталог\", href: \"/catalog\" },\n    { label: \"Текущая страница\" },\n  ]}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "links-and-actions",
          "title": "Ссылки и кнопки",
          "description": "Пункт с `onClick` рендерится кнопкой, а не ссылкой — удобно для навигации внутри SPA без роутера. Ссылки получают `rel`, рассчитанный из `target`.",
          "code": "<Breadcrumb\n  items={[\n    { label: \"Раздел\", onClick: () => undefined },\n    { label: \"Подраздел\", onClick: () => undefined },\n    { label: \"Текущая страница\" },\n  ]}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "text-separator",
          "title": "Текстовый разделитель",
          "description": "По умолчанию между пунктами стоит иконка-шеврон; `separator` принимает строку или произвольный узел.",
          "code": "<Breadcrumb\n  separator=\"/\"\n  items={[\n    { label: \"Главная\", href: \"/\" },\n    { label: \"Каталог\", href: \"/catalog\" },\n    { label: \"Текущая страница\" },\n  ]}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "with-icons",
          "title": "Иконки в пунктах",
          "description": "Поле `icon` добавляет иконку перед подписью. У `disabled`-пункта иконка автоматически приглушается, а ссылка заменяется текстом с `aria-disabled=\"true\"`.",
          "code": "<Breadcrumb\n  items={[\n    { label: \"Главная\", href: \"/\", icon: <Icon name=\"IconExHome\" size=\"sm\" /> },\n    { label: \"Каталог\", href: \"/catalog\" },\n    { label: \"Текущая страница\" },\n  ]}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "ellipsis",
          "title": "Свёрнутые уровни",
          "description": "Пункт с `ellipsis: true` рендерит кнопку «…» с подписью `ellipsisAriaLabel`. Обработчик `onClick` обычно раскрывает пропущенные уровни.",
          "code": "<Breadcrumb\n  items={[\n    { label: \"Главная\", href: \"/\" },\n    { label: \"…\", ellipsis: true, onClick: () => undefined },\n    { label: \"Новости\", href: \"/news\" },\n    { label: \"Статья\" },\n  ]}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "plain-current",
          "title": "Текущая страница без капсулы",
          "description": "`crumbStyle: \"plain\"` снимает капсулу у текущего пункта, `crumbStyle: \"pill\"` — наоборот, добавляет её любому пункту.",
          "code": "<Breadcrumb\n  items={[\n    { label: \"Главная\", href: \"/\" },\n    { label: \"Текущая страница\", crumbStyle: \"plain\" },\n  ]}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "sizes",
          "title": "Размеры",
          "columns": 2,
          "items": [
            {
              "id": "sm",
              "title": "SM",
              "code": "<Breadcrumb size={Size.SM} items={[{ label: \"Главная\", href: \"/\" }, { label: \"Каталог\", href: \"/catalog\" }, { label: \"Текущая страница\" }]} />",
              "description": ""
            },
            {
              "id": "md",
              "title": "MD",
              "code": "<Breadcrumb size={Size.MD} items={[{ label: \"Главная\", href: \"/\" }, { label: \"Каталог\", href: \"/catalog\" }, { label: \"Текущая страница\" }]} />",
              "description": ""
            },
            {
              "id": "lg",
              "title": "LG",
              "code": "<Breadcrumb size={Size.LG} items={[{ label: \"Главная\", href: \"/\" }, { label: \"Каталог\", href: \"/catalog\" }, { label: \"Текущая страница\" }]} />",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "items",
            "type": "BreadcrumbItem[]",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "separator",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "ariaLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "dropdown",
      "name": "Dropdown",
      "group": "Navigation",
      "status": "stable",
      "since": "0.3.4",
      "description": "Выпадающее меню: кнопка-триггер и панель со списком. Пункты задаются массивом `items` — плоским или сгруппированным (`title` + `items`), с иконкой, описанием, `tone: \"danger\"` и `disabled`. Поддерживает одиночный и множественный выбор, поиск, ленивую загрузку, панели сверху и снизу, контролируемое открытие и режим `inline` без портала.",
      "examples": [
        {
          "id": "basic",
          "title": "Базовое меню",
          "description": "Список из `items` и встроенная кнопка-триггер через `buttonProps`. `tone: \"danger\"` подкрашивает деструктивный пункт. Меню откроется по клику на кнопку.",
          "code": "<Dropdown\n  inline\n  buttonProps={{ variant: ButtonVariant.OUTLINE, children: \"Действия\" }}\n  items={[\n    { label: \"Просмотр\", value: \"view\" },\n    { label: \"Редактировать\", value: \"edit\" },\n    { label: \"Удалить\", value: \"delete\", tone: \"danger\" },\n  ]}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "open-panel",
          "title": "Открытая панель",
          "description": "`defaultOpen` раскрывает меню при монтировании — так показывают содержимое без клика. В остальных примерах меню закрыто: откройте его кнопкой.",
          "code": "<Dropdown\n  inline\n  defaultOpen\n  buttonProps={{ variant: ButtonVariant.OUTLINE, children: \"Действия\" }}\n  items={[\n    { label: \"Просмотр\", value: \"view\" },\n    { label: \"Редактировать\", value: \"edit\" },\n    { label: \"Удалить\", value: \"delete\", tone: \"danger\" },\n  ]}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "selection",
          "title": "Выбранный пункт",
          "description": "Проп `value` сравнивается с `value` пункта и подсвечивает его. `onSelect` получает значение и нативное событие клика. Меню откроется по клику на кнопку.",
          "code": "<Dropdown\n  inline\n  value=\"edit\"\n  buttonProps={{ variant: ButtonVariant.SECONDARY, children: \"Режим\" }}\n  items={[\n    { label: \"Чтение\", value: \"read\" },\n    { label: \"Редактирование\", value: \"edit\" },\n    { label: \"Комментирование\", value: \"comment\" },\n  ]}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "multi-select",
          "title": "Множественный выбор",
          "description": "При `multiSelection` значение — массив, в пунктах появляются чекбоксы, меню не закрывается при выборе. `showCheckbox={false}` оставляет выбор по клику на строку. Меню откроется по клику на кнопку.",
          "code": "<Dropdown\n  inline\n  multiSelection\n  value={[\"email\", \"push\"]}\n  buttonProps={{ variant: ButtonVariant.PRIMARY, children: \"Каналы\" }}\n  items={[\n    { label: \"Email\", value: \"email\" },\n    { label: \"Push\", value: \"push\" },\n    { label: \"SMS\", value: \"sms\" },\n  ]}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "searchable",
          "title": "Поиск по пунктам",
          "description": "`searchable` добавляет поле ввода над списком. Фильтрация идёт по `label` и `description`, `searchFormat=\"word\"` ищет каждое слово запроса отдельно, `searchFilter` заменяет логику целиком. Меню откроется по клику на кнопку.",
          "code": "<Dropdown\n  inline\n  searchable\n  searchPlaceholder=\"Найти пункт\"\n  buttonProps={{ variant: ButtonVariant.OUTLINE, children: \"Разделы\" }}\n  items={[\n    { label: \"Профиль пользователя\", value: \"profile\", description: \"Имя, аватар, контакты\" },\n    { label: \"Команды\", value: \"teams\", description: \"Участники и роли\" },\n    { label: \"Биллинг\", value: \"billing\", description: \"Подписки и счета\" },\n  ]}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "groups",
          "title": "Группы и описание",
          "description": "В `items` можно передавать группы `{ title, description, items }`. У группы есть заголовок и подпись, `pinned: \"top\" | \"bottom\"` прижимает её к краю списка. Меню откроется по клику на кнопку.",
          "code": "<Dropdown\n  inline\n  buttonProps={{ variant: ButtonVariant.OUTLINE, children: \"Операции\" }}\n  items={[\n    { title: \"Действия\", items: [{ label: \"Создать\", value: \"create\" }] },\n    { title: \"Опасная зона\", description: \"Необратимые операции\", items: [{ label: \"Удалить\", value: \"delete\", tone: \"danger\" }] },\n  ]}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "rich-items",
          "title": "Иконки, описания и отключённые пункты",
          "description": "Пункт принимает `icon`, `description`, `rightSlot` и `disabled`. Здесь меню закрыто — откройте его кнопкой.",
          "code": "<Dropdown\n  inline\n  buttonProps={{ variant: ButtonVariant.SECONDARY, children: \"Настройки\" }}\n  items={[\n    { label: \"Настройки\", value: \"settings\", description: \"Профиль и внешний вид\" },\n    { label: \"Уведомления\", value: \"notifications\", description: \"Почта и пуш\" },\n    { label: \"Архив\", value: \"archive\", disabled: true },\n  ]}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "sizes",
          "title": "Размеры",
          "columns": 2,
          "items": [
            {
              "id": "sm",
              "title": "SM",
              "code": "<Dropdown inline size={Size.SM} buttonProps={{ variant: ButtonVariant.OUTLINE, children: \"SM\" }} items={[{ label: \"Первый пункт\", value: \"1\" }, { label: \"Второй пункт\", value: \"2\" }]} />",
              "description": ""
            },
            {
              "id": "md",
              "title": "MD",
              "code": "<Dropdown inline size={Size.MD} buttonProps={{ variant: ButtonVariant.OUTLINE, children: \"MD\" }} items={[{ label: \"Первый пункт\", value: \"1\" }, { label: \"Второй пункт\", value: \"2\" }]} />",
              "description": ""
            },
            {
              "id": "lg",
              "title": "LG",
              "code": "<Dropdown inline size={Size.LG} buttonProps={{ variant: ButtonVariant.OUTLINE, children: \"LG\" }} items={[{ label: \"Первый пункт\", value: \"1\" }, { label: \"Второй пункт\", value: \"2\" }]} />",
              "description": ""
            }
          ]
        },
        {
          "id": "variants",
          "title": "Оформление панели",
          "columns": 2,
          "items": [
            {
              "id": "default",
              "title": "DEFAULT",
              "code": "<Dropdown inline variant=\"default\" buttonProps={{ variant: ButtonVariant.OUTLINE, children: \"Default\" }} items={[{ label: \"Просмотр\", value: \"view\" }, { label: \"Удалить\", value: \"delete\", tone: \"danger\" }]} />",
              "description": ""
            },
            {
              "id": "elevated",
              "title": "ELEVATED",
              "code": "<Dropdown inline variant=\"elevated\" buttonProps={{ variant: ButtonVariant.SECONDARY, children: \"Elevated\" }} items={[{ label: \"Просмотр\", value: \"view\" }, { label: \"Удалить\", value: \"delete\", tone: \"danger\" }]} />",
              "description": ""
            },
            {
              "id": "outlined",
              "title": "OUTLINED",
              "code": "<Dropdown inline variant=\"outlined\" buttonProps={{ variant: ButtonVariant.GHOST, children: \"Outlined\" }} items={[{ label: \"Просмотр\", value: \"view\" }, { label: \"Удалить\", value: \"delete\", tone: \"danger\" }]} />",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "trigger",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "buttonProps",
            "type": "Partial<ButtonProps>",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "items",
            "type": "(DropdownMenuItemProps | DropdownMenuGroup)[]",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "loading",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "skeleton",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "defaultOpen",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "value",
            "type": "DropdownMenuItemValue | DropdownMenuItemValue[]",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "isMenuOpen",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onMenuOpenChange",
            "type": "(isOpen: boolean) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onMenuOpened",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "Вызывается сразу после открытия меню (вместе с `onMenuOpenChange(true)`)",
            "deprecated": false
          },
          {
            "name": "onMenuClosed",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "Вызывается сразу после закрытия меню",
            "deprecated": false
          },
          {
            "name": "onMenuScroll",
            "type": "(info: DropdownMenuScrollInfo) => void",
            "required": false,
            "defaultValue": "",
            "description": "Прокрутка любого вложенного прокручиваемого блока меню (capture на контейнере панели)",
            "deprecated": false
          },
          {
            "name": "onMenuLoadMore",
            "type": "(context: DropdownMenuLoadMoreContext) => void | Promise<void>",
            "required": false,
            "defaultValue": "",
            "description": "Догрузка при приближении к низу списка; родитель дописывает `items`, скролл стабилизируется по дельте высоты.\nЗадайте `menuHasMore={false}`, когда данных больше нет.",
            "deprecated": false
          },
          {
            "name": "menuLoadMoreThresholdPx",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Порог в px от низа прокрутки для вызова `onMenuLoadMore` (по умолчанию 80)",
            "deprecated": false
          },
          {
            "name": "menuHasMore",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Есть ли ещё порции данных (пока `false`, порог не вызывает догрузку)",
            "deprecated": false
          },
          {
            "name": "menuIsLoadingMore",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Внешний флаг загрузки: пока `true`, повторные вызовы `onMenuLoadMore` не выполняются",
            "deprecated": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "targetElement",
            "type": "HTMLElement",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "variant",
            "type": "\"default\" | \"elevated\" | \"outlined\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "multiSelection",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "showCheckbox",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "При `multiSelection`: показывать чекбокс в пункте (по умолчанию `true`).\n`false` — мультивыбор по клику на строку без чекбоксов.",
            "deprecated": false
          },
          {
            "name": "disableSelectedOptionHighlight",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "virtualScroll",
            "type": "DropdownVirtualScrollConfig",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "disableAutoFocus",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onSelect",
            "type": "(value?: DropdownMenuItemValue, event?: MouseEvent<HTMLElement, MouseEvent>) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onActivateItem",
            "type": "(value?: DropdownMenuItemValue) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "renderTopPanel",
            "type": "(props: DropdownTopPanelProps) => ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "renderBottomPanel",
            "type": "(props: DropdownTopPanelProps) => ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onClickOutside",
            "type": "(event: Event) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onFocus",
            "type": "FocusEventHandler<HTMLDivElement>",
            "required": false,
            "defaultValue": "",
            "description": "Фокус внутри корня выпадашки (триггер или портал с меню; `currentTarget` — элемент с обработчиком)",
            "deprecated": false
          },
          {
            "name": "onBlur",
            "type": "FocusEventHandler<HTMLDivElement>",
            "required": false,
            "defaultValue": "",
            "description": "Потеря фокуса внутри корня / панели меню",
            "deprecated": false
          },
          {
            "name": "menuWidth",
            "type": "string | number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "menuMaxHeight",
            "type": "string | number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "alignSelf",
            "type": "DropdownAlignSelf",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "dropContainerStyle",
            "type": "CSSProperties",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "dropContainerCssMixin",
            "type": "DropdownCssMixin",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "positioningMode",
            "type": "DropdownPositioningMode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "portalContainer",
            "type": "HTMLElement",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "triggerWrapClickToggle",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Если `false`, клик по обёртке триггера не открывает/закрывает меню (только снаружи через `isMenuOpen` / свой UI).\nДля комбобокса с полем ввода в триггере (`Select` `searchSelect`), чтобы не конфликтовать с кликом по `input`.",
            "deprecated": false
          },
          {
            "name": "searchable",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "searchPlaceholder",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "searchValue",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "defaultSearchValue",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onSearch",
            "type": "(query: string, searchFormat?: SearchFormat) => void",
            "required": false,
            "defaultValue": "",
            "description": "Строка поиска и активный `searchFormat` (второй аргумент, если задан проп `searchFormat`)",
            "deprecated": false
          },
          {
            "name": "onSearchInputChange",
            "type": "ChangeEventHandler<HTMLInputElement, Element>",
            "required": false,
            "defaultValue": "",
            "description": "Нативное событие `change` у поля поиска в шапке панели (после обновления строки поиска внутри `Dropdown`)",
            "deprecated": false
          },
          {
            "name": "searchFilter",
            "type": "(query: string, item: DropdownMenuItemProps) => boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "searchFormat",
            "type": "SearchFormat",
            "required": false,
            "defaultValue": "",
            "description": "Встроенный поиск: `wholly` — подстрока целиком; `word` — по отдельным словам запроса",
            "deprecated": false
          },
          {
            "name": "enableKeyboardNavigation",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "loadItems",
            "type": "() => Promise<DropdownMenuItemProps[]>",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onLoadItemsError",
            "type": "(error: unknown) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "renderEmptyState",
            "type": "() => ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "emptyMessage",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "renderErrorState",
            "type": "(error?: unknown, retry?: () => void) => ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "inline",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "menuDensity",
            "type": "\"default\" | \"compact\"",
            "required": false,
            "defaultValue": "",
            "description": "Плотность меню: `compact` — меньше padding у контейнера и строк (например, месяц/год в календаре)",
            "deprecated": false
          },
          {
            "name": "fullWidth",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Растянуть корень (`DropdownContainer`) и обёртку триггера на ширину родителя.\nНужно для полей вроде `Select` с `fullWidth`: иначе `inline-block` даёт ширину по контенту.",
            "deprecated": false
          },
          {
            "name": "openMenuIconProps",
            "type": "Partial<{ name: \"PhosphorRecycle\" | \"PhosphorCaretDoubleLeft\" | \"PhosphorCaretLeft\" | \"PhosphorCaretRight\" | \"PhosphorCaretUp\" | \"PhosphorCaretDown\" | \"PhosphorArrowArcLeft\" | \"PhosphorArrowFatLineRight\" | ... 200 more ... | \"IconPlainerClock\"; size: IconSize; color: string; className: string; }>",
            "required": false,
            "defaultValue": "",
            "description": "Пропсы иконки раскрытия меню у дефолтной кнопки (`trigger` не задан): мерж с `IconPlainerChevronDown` и `getChevronIconSizeForField(size)`.\nПри кастомном `trigger` не применяется.",
            "deprecated": false
          },
          {
            "name": "defaultTriggerKind",
            "type": "DropdownDefaultTriggerKind",
            "required": false,
            "defaultValue": "",
            "description": "Встроенный триггер без кастомного `trigger`: кнопка (`button`) или тег (`tag`).\nТекст — `buttonProps.children`; при `tag` оформление — поле {@link tagTriggerProps}.",
            "deprecated": false
          },
          {
            "name": "tagTriggerProps",
            "type": "DropdownTagTriggerProps",
            "required": false,
            "defaultValue": "",
            "description": "Пропсы тега при `defaultTriggerKind=\"tag\"`",
            "deprecated": false
          },
          {
            "name": "labelFromSelection",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "При `defaultTriggerKind=\"tag\"`: подставить на триггер `label` выбранного пункта из `items` (одиночный выбор).",
            "deprecated": false
          },
          {
            "name": "tagTriggerShowChevron",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "При `defaultTriggerKind=\"tag\"`: показывать шеврон из {@link openMenuIconProps}, если в {@link tagTriggerProps} не задан `rightIcon`.",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode | ReactElement<DropdownMenuProps, string | JSXElementConstructor<any>>",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "treeExpandable",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Дерево пунктов (`nestedItems`): каскадный мультивыбор и раскрытие веток (как у групп-чекбоксов в меню).\nЕсли не задано, поведение как раньше; при наличии `nestedItems` в `items` достаточно передать `treeDefaultExpanded` / `treeExpandedKeys`.",
            "deprecated": false
          },
          {
            "name": "treeDefaultExpanded",
            "type": "\"expanded\" | \"collapsed\" | string[]",
            "required": false,
            "defaultValue": "",
            "description": "Начальное раскрытие веток с дочерними элементами: все развёрнуты (по умолчанию), все свёрнуты или явный список ключей веток",
            "deprecated": false
          },
          {
            "name": "treeExpandedKeys",
            "type": "string[]",
            "required": false,
            "defaultValue": "",
            "description": "Контролируемый набор ключей раскрытых веток",
            "deprecated": false
          },
          {
            "name": "onTreeExpandedKeysChange",
            "type": "(keys: string[]) => void",
            "required": false,
            "defaultValue": "",
            "description": "Смена набора раскрытых веток (контролируемый режим)",
            "deprecated": false
          },
          {
            "name": "lookupTreeMenuItemByValue",
            "type": "(itemValue: string) => DropdownMenuItemProps",
            "required": false,
            "defaultValue": "",
            "description": "Полный узел дерева по `value` (например, селект: полные `nestedItems` при отфильтрованном меню).\nНужен для чекбокса родителя и каскада; без него используются только `nestedItems` из пропсов пункта.",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "pagination",
      "name": "Pagination",
      "group": "Navigation",
      "status": "stable",
      "since": "0.3.4",
      "description": "Постраничная навигация: номера страниц с разрывами «…» и контурные стрелки по краям. Поддерживает контролируемый режим (`page` + `onPageChange`) и неконтролируемый (`defaultPage`), а также сокращённый вид `variant=\"compact\"`.",
      "examples": [
        {
          "id": "basic",
          "title": "Базовая пагинация",
          "description": "Неконтролируемый режим: компонент сам хранит текущую страницу, начальная задаётся через `defaultPage`.",
          "code": "<Pagination totalPages={10} defaultPage={1} />",
          "layout": "inline",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "many-pages",
          "title": "Много страниц",
          "description": "При большом `totalPages` лишние номера сворачиваются в «…»; `siblingCount` задаёт число соседей вокруг текущей страницы.",
          "code": "<Pagination totalPages={42} defaultPage={20} siblingCount={1} />",
          "layout": "inline",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "compact",
          "title": "Компактный вид",
          "description": "`variant=\"compact\"` оставляет только стрелки и номер текущей страницы между ними — для узких панелей и тулбаров.",
          "code": "<Pagination totalPages={24} defaultPage={5} variant=\"compact\" />",
          "layout": "inline",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "without-arrows",
          "title": "Без стрелок",
          "description": "`showPrevNext={false}` убирает кнопки перехода — остаются только номера страниц.",
          "code": "<Pagination totalPages={8} defaultPage={3} showPrevNext={false} />",
          "layout": "inline",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "disabled",
          "title": "Отключённая",
          "description": "`disabled` блокирует все кнопки; в контролируемом режиме страница приходит из `page`.",
          "code": "<Pagination totalPages={5} page={2} disabled />",
          "layout": "inline",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "sizes",
          "title": "Размеры",
          "columns": 2,
          "items": [
            {
              "id": "sm",
              "title": "SM",
              "code": "<Pagination totalPages={10} defaultPage={3} size={Size.SM} />",
              "description": ""
            },
            {
              "id": "md",
              "title": "MD",
              "code": "<Pagination totalPages={10} defaultPage={3} size={Size.MD} />",
              "description": ""
            },
            {
              "id": "lg",
              "title": "LG",
              "code": "<Pagination totalPages={10} defaultPage={3} size={Size.LG} />",
              "description": ""
            },
            {
              "id": "xl",
              "title": "XL",
              "code": "<Pagination totalPages={10} defaultPage={3} size={Size.XL} />",
              "description": ""
            }
          ]
        },
        {
          "id": "colors",
          "title": "Акцентный цвет",
          "columns": 2,
          "items": [
            {
              "id": "info",
              "title": "INFO (по умолчанию)",
              "code": "<Pagination totalPages={10} defaultPage={3} color=\"info\" />",
              "description": ""
            },
            {
              "id": "success",
              "title": "SUCCESS",
              "code": "<Pagination totalPages={10} defaultPage={3} color=\"success\" />",
              "description": ""
            },
            {
              "id": "custom",
              "title": "Произвольный CSS-цвет",
              "code": "<Pagination totalPages={10} defaultPage={3} color=\"#9c27b0\" />",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "totalPages",
            "type": "number",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "page",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "defaultPage",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onPageChange",
            "type": "(page: number) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "siblingCount",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "showPrevNext",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "variant",
            "type": "\"default\" | \"compact\"",
            "required": false,
            "defaultValue": "",
            "description": "Режим отображения списка страниц",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "ariaLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "color",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Акцент активной страницы и focus-ring: пресет темы или CSS-цвет.\nDefault: `info`.",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "sidemenu",
      "name": "Sidemenu",
      "group": "Navigation",
      "status": "stable",
      "since": "0.3.4",
      "description": "Боковая навигация с логотипом, вложенными пунктами, счётчиками и нижним слотом. По умолчанию панель фиксируется у края вьюпорта; edgeAttached делает её колонной на всю высоту, а раскрытие управляется через expandInteraction (none / click / hover / toggleButton).",
      "examples": [
        {
          "id": "expanded",
          "title": "Развёрнутая панель",
          "description": "Базовый вид с логотипом и активным пунктом. Ширина развёрнутой панели по умолчанию 310px, компактной — 100px.",
          "code": "<div style={{ position: \"relative\", width: 340, height: 460, transform: \"translateZ(0)\", overflow: \"hidden\" }}>\n  <Sidemenu\n    logo={{ title: \"Плайнер\" }}\n    items={[\n      { id: \"home\", label: \"Главная\", active: true, icon: <Icon name=\"IconExHome\" size=\"md\" /> },\n      { id: \"projects\", label: \"Проекты\", notificationCount: 4, icon: <Icon name=\"IconExSettings\" size=\"md\" /> },\n      { id: \"team\", label: \"Команда\", icon: <Icon name=\"IconExUsers\" size=\"md\" /> },\n    ]}\n  />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "collapsed",
          "title": "Свёрнутая панель",
          "description": "`variant=\"collapsed\"` оставляет только иконки, подписи появляются в подсказках. Счётчик уведомлений остаётся видимым.",
          "code": "<div style={{ position: \"relative\", width: 340, height: 460, transform: \"translateZ(0)\", overflow: \"hidden\" }}>\n  <Sidemenu\n    variant=\"collapsed\"\n    items={[\n      { id: \"home\", label: \"Главная\", active: true, icon: <Icon name=\"IconExHome\" size=\"md\" /> },\n      { id: \"projects\", label: \"Проекты\", notificationCount: 4, icon: <Icon name=\"IconExSettings\" size=\"md\" /> },\n    ]}\n  />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "nested",
          "title": "Вложенные пункты",
          "description": "Поле `items` у пункта задаёт вложенность любого уровня. В свёрнутом виде вложенность раскрывается flyout-панелью (`collapsedNestedFlyout`).",
          "code": "<div style={{ position: \"relative\", width: 340, height: 460, transform: \"translateZ(0)\", overflow: \"hidden\" }}>\n  <Sidemenu\n    logo={{ title: \"Плайнер\" }}\n    items={[\n      { id: \"home\", label: \"Главная\", icon: <Icon name=\"IconExHome\" size=\"md\" /> },\n      {\n        id: \"projects\",\n        label: \"Проекты\",\n        icon: <Icon name=\"IconExSettings\" size=\"md\" />,\n        items: [\n          { id: \"projects-active\", label: \"Активные\", active: true },\n          { id: \"projects-archive\", label: \"Архив\" },\n        ],\n      },\n      { id: \"team\", label: \"Команда\", icon: <Icon name=\"IconExUsers\" size=\"md\" /> },\n    ]}\n  />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "toggle-button",
          "title": "Раскрытие кнопкой в шапке",
          "description": "`expandInteraction=\"toggleButton\"` показывает встроенную кнопку: она получает `aria-expanded` и подпись «Свернуть / Развернуть боковую панель». Ширина анимируется между `expandCompactWidth` и `expandExpandedWidth`.",
          "code": "<div style={{ position: \"relative\", width: 340, height: 460, transform: \"translateZ(0)\", overflow: \"hidden\" }}>\n  <Sidemenu\n    variant=\"collapsed\"\n    expandInteraction=\"toggleButton\"\n    logo={{ title: \"Плайнер\" }}\n    items={[\n      { id: \"home\", label: \"Главная\", active: true, icon: <Icon name=\"IconExHome\" size=\"md\" /> },\n      { id: \"projects\", label: \"Проекты\", icon: <Icon name=\"IconExSettings\" size=\"md\" /> },\n    ]}\n  />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "items",
            "type": "SidemenuItem[]",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "logo",
            "type": "{ icon?: ReactNode; title?: string; }",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "logoSlot",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Левая часть шапки вместо связки **logo.icon** + **logo.title**: любой ReactNode (свой логотип, доп. контролы).\nЕсли задан, **logo.icon** и **logo.title** в шапке не выводятся.",
            "deprecated": false
          },
          {
            "name": "footer",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Нижняя область боковой панели под основным списком: можно передать другое меню, кнопки и т.п.\nОбёртка задаёт отступы и **не** участвует в переключении раскрытия по клику по оболочке (`data-prevent-navigation-expand-toggle`).",
            "deprecated": false
          },
          {
            "name": "slotStyles",
            "type": "SidemenuSlotStyles",
            "required": false,
            "defaultValue": "",
            "description": "Подстройка вёрстки зон панели: **height**, **minHeight**, **maxHeight**, **overflow**, **flex** и т.д.\nМержится поверх встроенных стилей (у среднего блока по умолчанию **flex: 1** и **minHeight: 0**).",
            "deprecated": false
          },
          {
            "name": "edgeAttached",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Панель как колонка у левого края экрана: без скруглений и тени «карточки», только вертикальная линия справа;\nвысота на весь вьюпорт (**min-height: 100vh**), без отступа от кромки. Для корневого лейаута: обёртка `display: flex; min-height: 100vh`.\nПолностью совместима с **expandInteraction**, **offScreenHoverReveal** и связанными колбэками показа/скрытия.",
            "deprecated": false
          },
          {
            "name": "horizontalPlacement",
            "type": "SidemenuHorizontalPlacement",
            "required": false,
            "defaultValue": "",
            "description": "Горизонталь: левый или правый край экрана (плавающая панель, **offScreenHoverReveal**, **edgeAttached** — граница с нужной стороны).",
            "deprecated": false
          },
          {
            "name": "verticalAlignment",
            "type": "SidemenuVerticalAlignment",
            "required": false,
            "defaultValue": "",
            "description": "Вертикаль: верх / центр / низ.\nБез **edgeAttached** — позиция всей панели; с **edgeAttached** — выравнивание блока пунктов меню внутри колонны (**header** / **footer** остаются у краёв панели).",
            "deprecated": false
          },
          {
            "name": "variant",
            "type": "SidemenuVariant",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "activeItemId",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Контролируемый выбранный пункт (id); если не задан — из флага `active` в `items`",
            "deprecated": false
          },
          {
            "name": "onItemClick",
            "type": "(item: SidemenuItem) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "collapsedNestedFlyout",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Проброс в {@link NavigationMenu }: flyout вложенности в compact.",
            "deprecated": false
          },
          {
            "name": "autoExpandNestedOnActive",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Проброс в {@link NavigationMenu }: авто-раскрытие аккордеона по activeId в развёрнутой колонке.\nНа collapsed flyout не влияет.",
            "deprecated": false
          },
          {
            "name": "expandInteraction",
            "type": "NavigationMenuExpandInteraction",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "expanded",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "defaultExpanded",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onExpand",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onCollapse",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onExpandedChange",
            "type": "(expanded: boolean) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "expandCompactWidth",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "expandExpandedWidth",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "offScreenHoverReveal",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "offScreenEdgeWidth",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "offScreenRevealed",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "defaultOffScreenRevealed",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onOffScreenRevealedChange",
            "type": "(revealed: boolean) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onOffScreenShow",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onOffScreenHide",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "offScreenZIndex",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "offScreenHideDelayMs",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Задержка перед скрытием панели после mouseleave (мс)",
            "deprecated": false
          },
          {
            "name": "expandToggleRender",
            "type": "(context: SidemenuExpandToggleRenderContext) => ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Рендер кнопки «развернуть / свернуть» панель (подписи + ширина); см. {@link SidemenuExpandToggleRenderContext}",
            "deprecated": false
          },
          {
            "name": "onExpandToggleClick",
            "type": "(event: MouseEvent<Element, MouseEvent>, nextExpanded: boolean) => void",
            "required": false,
            "defaultValue": "",
            "description": "Перед сменой состояния панели: клик по **встроенной** кнопке (`event` задан) или вызов **toggleExpanded** из **expandToggleRender** (`event === null`).\nДля встроенной кнопки: `event.preventDefault()` отменяет переключение.",
            "deprecated": false
          },
          {
            "name": "showExpandToggleButton",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Встроенная кнопка в шапке дополнительно к режиму **CLICK** / **HOVER** (дублирует переключение).\nРежим **TOGGLE_BUTTON** уже показывает такую кнопку по умолчанию.",
            "deprecated": false
          },
          {
            "name": "dynamicHeight",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Динамическая высота панели по содержимому с layout-анимацией и AnimatePresence для пунктов.\n**max-height**: `min(100vh - inset×2, 100% - inset×2)`; при переполнении — прокрутка body.",
            "deprecated": false
          },
          {
            "name": "dynamicHeightInsetPx",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "Отступ от краёв родителя / вьюпорта для расчёта max-height (px).",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "tabs",
      "name": "Tabs",
      "group": "Navigation",
      "status": "stable",
      "since": "0.3.4",
      "description": "Вкладки и сегменты: дочерние TabItem (или Tabs.Item) либо массив items. Поддерживает варианты pill, minimal, line и underline, горизонтальное и вертикальное расположение, прокрутку трека, иконки, счётчики и состояния loading / skeleton / disabled.",
      "examples": [
        {
          "id": "segments",
          "title": "Сегменты без панелей",
          "description": "Горизонтальный `pill`-трек по умолчанию. Активный сегмент задаётся через `defaultValue`, переключение работает без внешнего состояния.",
          "code": "<Tabs defaultValue=\"overview\" ariaLabel=\"Разделы\">\n  <TabItem value=\"overview\" label=\"Обзор\" />\n  <TabItem value=\"details\" label=\"Детали\" />\n  <TabItem value=\"settings\" label=\"Настройки\" />\n</Tabs>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "panels",
          "title": "Вкладки с панелями",
          "description": "Если у `TabItem` есть `children`, под треком появляется панель контента — показывается только у активной вкладки.",
          "code": "<Tabs defaultValue=\"profile\" ariaLabel=\"Настройки профиля\">\n  <TabItem value=\"profile\" label=\"Профиль\">\n    Панель профиля\n  </TabItem>\n  <TabItem value=\"security\" label=\"Безопасность\">\n    Панель безопасности\n  </TabItem>\n</Tabs>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "icons-and-badge",
          "title": "Иконки и счётчики",
          "description": "`iconStart` / `iconEnd` добавляют иконку на триггер, `badge` рендерит счётчик через `Badge`.",
          "code": "<Tabs defaultValue=\"inbox\" ariaLabel=\"Почта\">\n  <TabItem\n    value=\"inbox\"\n    label=\"Входящие\"\n    badge={3}\n    iconStart={<Icon name=\"IconExHome\" size=\"md\" />}\n  />\n  <TabItem\n    value=\"archive\"\n    label=\"Архив\"\n    badge={12}\n    iconStart={<Icon name=\"IconExUser\" size=\"md\" />}\n  />\n</Tabs>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "vertical",
          "title": "Вертикальные вкладки",
          "description": "`direction=\"vertical\"` ставит трек сбоку от панели; сторона управляется `tabsPosition` (`start` / `end`).",
          "code": "<Tabs direction=\"vertical\" defaultValue=\"overview\" ariaLabel=\"Разделы\">\n  <TabItem value=\"overview\" label=\"Обзор\">\n    Панель обзора\n  </TabItem>\n  <TabItem value=\"details\" label=\"Детали\">\n    Панель деталей\n  </TabItem>\n</Tabs>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "items",
          "title": "Вкладки из массива items",
          "description": "Один массив `items` на корне заменяет дочерние `TabItem` — удобно, когда вкладки приходят из данных.",
          "code": "<Tabs\n  defaultValue=\"reports\"\n  ariaLabel=\"Отчёты\"\n  items={[\n    { value: \"reports\", label: \"Отчёты\" },\n    { value: \"analytics\", label: \"Аналитика\" },\n    { value: \"archive\", label: \"Архив\", disabled: true },\n  ]}\n/>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "variants",
          "title": "Варианты оформления",
          "columns": 2,
          "items": [
            {
              "id": "pill",
              "title": "PILL (по умолчанию)",
              "code": "<Tabs variant={TabsVariant.PILL} defaultValue=\"a\" ariaLabel=\"pill\">\n  <TabItem value=\"a\" label=\"Вкладка A\" />\n  <TabItem value=\"b\" label=\"Вкладка B\" />\n</Tabs>",
              "description": ""
            },
            {
              "id": "minimal",
              "title": "MINIMAL",
              "code": "<Tabs variant={TabsVariant.MINIMAL} defaultValue=\"a\" ariaLabel=\"minimal\">\n  <TabItem value=\"a\" label=\"Вкладка A\" />\n  <TabItem value=\"b\" label=\"Вкладка B\" />\n</Tabs>",
              "description": ""
            },
            {
              "id": "line",
              "title": "LINE",
              "code": "<Tabs variant={TabsVariant.LINE} defaultValue=\"a\" ariaLabel=\"line\">\n  <TabItem value=\"a\" label=\"Вкладка A\" />\n  <TabItem value=\"b\" label=\"Вкладка B\" />\n</Tabs>",
              "description": ""
            },
            {
              "id": "underline",
              "title": "UNDERLINE",
              "code": "<Tabs variant={TabsVariant.UNDERLINE} defaultValue=\"a\" ariaLabel=\"underline\">\n  <TabItem value=\"a\" label=\"Вкладка A\" />\n  <TabItem value=\"b\" label=\"Вкладка B\" />\n</Tabs>",
              "description": ""
            }
          ]
        },
        {
          "id": "states",
          "title": "Состояния вкладок",
          "columns": 1,
          "items": [
            {
              "id": "states-mix",
              "title": "loading / skeleton / disabled",
              "code": "<Tabs defaultValue=\"ready\" ariaLabel=\"Состояния\">\n  <TabItem value=\"ready\" label=\"Готово\" />\n  <TabItem value=\"loading\" label=\"Загрузка\" loading />\n  <TabItem value=\"locked\" label=\"Недоступно\" disabled />\n</Tabs>",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "defaultActiveTab",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Неконтролируемый начальный id активной вкладки",
            "deprecated": false
          },
          {
            "name": "defaultValue",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Алиас для **defaultActiveTab**",
            "deprecated": false
          },
          {
            "name": "value",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Контролируемый id активной вкладки",
            "deprecated": false
          },
          {
            "name": "onChange",
            "type": "(activeTab: string) => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "direction",
            "type": "TabsDirection",
            "required": false,
            "defaultValue": "",
            "description": "Направление отображения табов",
            "deprecated": false
          },
          {
            "name": "tabsPosition",
            "type": "TabsVerticalPosition",
            "required": false,
            "defaultValue": "",
            "description": "Позиция табов в вертикальном режиме (слева или справа от контента)",
            "deprecated": false
          },
          {
            "name": "variant",
            "type": "TabsVariant",
            "required": false,
            "defaultValue": "",
            "description": "Вариант оформления. Если не задан: горизонтально — **pill**, вертикально — **minimal**.",
            "deprecated": false
          },
          {
            "name": "ariaLabel",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Доступное имя группы (**role=\"group\"**); для сегментов без панелей рекомендуется задать явно",
            "deprecated": false
          },
          {
            "name": "segmentTrackProps",
            "type": "Omit<HTMLAttributes<HTMLDivElement>, \"children\">",
            "required": false,
            "defaultValue": "",
            "description": "Атрибуты трека сегментов (внутренний **TabItemGroupList**): **className**, **style**, **data-*** и т.д.\nК **className** добавляется **ui-tabs-list**.",
            "deprecated": false
          },
          {
            "name": "filledSegmentTriggers",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Для **minimal**, **line**, **underline**: вид «классических» сегментов — заливка **primary** активного пункта,\nфон трека **backgroundSecondary**, полоска-индикатор толще (**2px** вместо **1px**).",
            "deprecated": false
          },
          {
            "name": "items",
            "type": "TabsItemDefinition[]",
            "required": false,
            "defaultValue": "",
            "description": "Вкладки из данных: при непустом массиве рендерятся как **Tabs.Item** с теми же полями; **children** у корня для списка вкладок не используется.",
            "deprecated": false
          },
          {
            "name": "scrollable",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Прокрутка трека, если сегменты не помещаются: горизонтально — **overflow-x**, вертикально — **overflow-y**\n(для вертикали задайте **max-height** через **segmentTrackProps.style** или ограничьте высоту родителя).",
            "deprecated": false
          },
          {
            "name": "color",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Акцент активной вкладки / индикатора / focus-ring: пресет темы или CSS-цвет.\nDefault: `primary`.",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "card",
      "name": "Card",
      "group": "Surfaces",
      "status": "stable",
      "since": "0.3.4",
      "description": "Контейнер для группировки контента: `elevated`, `outlined` и `filled`, размеры `XS`–`XL`, независимые `size` и `padding`, эффект наведения и кликабельность. `fullWidth` снимает ограничение по ширине. Карточка не задаёт структуру содержимого — заголовки и отступы внутри остаются на вашей стороне.",
      "examples": [
        {
          "id": "basic",
          "title": "Базовая карточка",
          "description": "`elevated` по умолчанию: мягкая тень и скругления, `size` и `padding` берутся из `Size.MD`. Содержимое любое — компонент задаёт только поверхность и отступы.",
          "code": "<Card>\n  <div style={{ fontSize: 16, fontWeight: 600 }}>Еженедельный отчёт</div>\n  <div style={{ marginTop: 8, color: \"#5b6779\" }}>\n    Готов за прошлую неделю: 12 задач закрыто, 3 в работе.\n  </div>\n</Card>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "variants",
          "title": "Три варианта поверхности",
          "description": "`elevated` — тень, `outlined` — обводка без тени, `filled` — заливка вторичным фоном. Внутри одной страницы держитесь одного варианта для одинаковых по смыслу блоков.",
          "code": "<div style={{ display: \"flex\", gap: 16, flexWrap: \"wrap\" }}>\n  <Card variant=\"elevated\" style={{ width: 200 }}>\n    <div style={{ fontWeight: 600 }}>Elevated</div>\n    <div style={{ marginTop: 6, color: \"#5b6779\" }}>Тень</div>\n  </Card>\n  <Card variant=\"outlined\" style={{ width: 200 }}>\n    <div style={{ fontWeight: 600 }}>Outlined</div>\n    <div style={{ marginTop: 6, color: \"#5b6779\" }}>Обводка</div>\n  </Card>\n  <Card variant=\"filled\" style={{ width: 200 }}>\n    <div style={{ fontWeight: 600 }}>Filled</div>\n    <div style={{ marginTop: 6, color: \"#5b6779\" }}>Заливка</div>\n  </Card>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "interactive",
          "title": "Наведение и клик",
          "description": "`hoverable` добавляет визуальную реакцию на курсор, `clickable` делает карточку интерактивной. При связке с `onClick` карточка получает `role=\"button\"`, `tabIndex` и обработку `Enter`/`Space` — иначе на неё нельзя было бы попасть с клавиатуры.",
          "code": "<Card hoverable clickable onClick={() => undefined} style={{ maxWidth: 320 }}>\n  <div style={{ fontWeight: 600 }}>Открыть проект</div>\n  <div style={{ marginTop: 6, color: \"#5b6779\" }}>Клик по карточке запускает действие.</div>\n</Card>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "composition",
          "title": "Составная карточка",
          "description": "Карточка хорошо работает как поверхность для других компонентов кита: шапка с `Badge`, разделитель и `Progress`. Внутренние отступы задаёт `padding`, поэтому собственные `margin` у детей обычно не нужны.",
          "code": "<Card style={{ maxWidth: 380 }}>\n  <div style={{ display: \"flex\", alignItems: \"center\", justifyContent: \"space-between\" }}>\n    <div style={{ fontWeight: 600 }}>Публикация</div>\n    <Badge>3</Badge>\n  </div>\n  <div style={{ marginTop: 8, color: \"#5b6779\" }}>Черновик готов к выкладке.</div>\n  <Divider />\n  <Progress value={55} label=\"Готовность\" showValueLabel />\n</Card>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "full-width",
          "title": "На всю ширину",
          "description": "По умолчанию карточка занимает ширину содержимого. `fullWidth` растягивает её на весь контейнер, `padding` управляет внутренними отступами независимо от `size`.",
          "code": "<Card fullWidth padding={Size.LG}>\n  <div style={{ fontWeight: 600 }}>На всю ширину</div>\n  <div style={{ marginTop: 8, color: \"#5b6779\" }}>\n    fullWidth снимает ограничение по ширине, padding={Size.LG} увеличивает отступы.\n  </div>\n</Card>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "variants",
          "title": "Поверхность",
          "columns": 3,
          "items": [
            {
              "id": "elevated",
              "title": "ELEVATED",
              "code": "<Card variant=\"elevated\">Тень</Card>",
              "description": ""
            },
            {
              "id": "outlined",
              "title": "OUTLINED",
              "code": "<Card variant=\"outlined\">Обводка</Card>",
              "description": ""
            },
            {
              "id": "filled",
              "title": "FILLED",
              "code": "<Card variant=\"filled\">Заливка</Card>",
              "description": ""
            }
          ]
        },
        {
          "id": "sizes",
          "title": "Размеры",
          "columns": 3,
          "items": [
            {
              "id": "sm",
              "title": "SM",
              "code": "<Card size={Size.SM}>SM</Card>",
              "description": ""
            },
            {
              "id": "md",
              "title": "MD",
              "code": "<Card size={Size.MD}>MD</Card>",
              "description": ""
            },
            {
              "id": "lg",
              "title": "LG",
              "code": "<Card size={Size.LG}>LG</Card>",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "variant",
            "type": "CardVariant",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "padding",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "hoverable",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "clickable",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "fullWidth",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "style",
            "type": "CSSProperties",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onClick",
            "type": "() => void",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "divider",
      "name": "Divider",
      "group": "Surfaces",
      "status": "stable",
      "since": "0.3.4",
      "description": "Тонкая линия-разделитель: горизонтальная (`width: 100%`) и вертикальная (`height: 100%`), толщина берётся из шкалы `Size`. Отступы компонент не задаёт — расстояние до соседних блоков остаётся на вашей стороне.",
      "examples": [
        {
          "id": "horizontal",
          "title": "Горизонтальный",
          "description": "Значение по умолчанию: линия на всю ширину контейнера, толщина `Size.MD`. Высота считается от `size`, поэтому разделитель не растягивается по содержимому.",
          "code": "<div style={{ maxWidth: 360 }}>\n  <div style={{ fontWeight: 600 }}>План релиза</div>\n  <Divider />\n  <div style={{ color: \"#5b6779\" }}>Черновик собран, ждём проверки.</div>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "vertical",
          "title": "Вертикальный",
          "description": "`orientation=\"vertical\"` даёт `height: 100%`, поэтому родитель обязан задавать высоту — flex-строка с `alignItems: \"stretch\"` или фиксированный `height`. Без этого линия схлопнется в ноль.",
          "code": "<div style={{ display: \"flex\", alignItems: \"stretch\", gap: 12, height: 40 }}>\n  <span>Черновик</span>\n  <Divider orientation=\"vertical\" />\n  <span>Ревью</span>\n  <Divider orientation=\"vertical\" />\n  <span>Публикация</span>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "sizes",
          "title": "Толщина",
          "description": "`size` меняет толщину линии, но не её длину: горизонтальный разделитель всегда занимает всю ширину родителя.",
          "code": "<div style={{ display: \"flex\", flexDirection: \"column\", gap: 16, maxWidth: 360 }}>\n  <Divider size={Size.SM} />\n  <Divider size={Size.MD} />\n  <Divider size={Size.LG} />\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "in-list",
          "title": "Список",
          "description": "Между строками списка. Отступы строк задаются вручную: разделитель добавляет только линию, чтобы не навязывать ритм.",
          "code": "<div style={{ maxWidth: 320 }}>\n  <div style={{ padding: \"10px 0\" }}>Черновики</div>\n  <Divider />\n  <div style={{ padding: \"10px 0\" }}>На проверке</div>\n  <Divider />\n  <div style={{ padding: \"10px 0\" }}>Опубликовано</div>\n</div>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        },
        {
          "id": "in-card",
          "title": "Внутри карточки",
          "description": "Частый сценарий — отделить итоговую строку в `Card`. Для декоративной линии внутри плотного блока задайте `aria-hidden=\"true\"`, чтобы не добавлять лишних объявлений скринридеру.",
          "code": "<Card style={{ maxWidth: 380 }}>\n  <div style={{ display: \"flex\", justifyContent: \"space-between\" }}>\n    <span style={{ fontWeight: 600 }}>Итого</span>\n    <span>12 400 ₽</span>\n  </div>\n  <Divider aria-hidden=\"true\" />\n  <div style={{ color: \"#5b6779\" }}>Скидка применена к трём позициям.</div>\n</Card>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "orientation",
          "title": "Ориентация",
          "columns": 2,
          "items": [
            {
              "id": "horizontal",
              "title": "HORIZONTAL",
              "code": "<div style={{ maxWidth: 220 }}>\n  <Divider />\n</div>",
              "description": ""
            },
            {
              "id": "vertical",
              "title": "VERTICAL",
              "code": "<div style={{ display: \"flex\", alignItems: \"stretch\", height: 48 }}>\n  <Divider orientation=\"vertical\" />\n</div>",
              "description": ""
            }
          ]
        },
        {
          "id": "sizes",
          "title": "Толщина",
          "columns": 3,
          "items": [
            {
              "id": "sm",
              "title": "SM",
              "code": "<Divider size={Size.SM} />",
              "description": ""
            },
            {
              "id": "md",
              "title": "MD",
              "code": "<Divider size={Size.MD} />",
              "description": ""
            },
            {
              "id": "lg",
              "title": "LG",
              "code": "<Divider size={Size.LG} />",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "orientation",
            "type": "DividerOrientation",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "Size",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "drawer",
      "name": "Drawer",
      "group": "Surfaces",
      "status": "stable",
      "since": "0.3.4",
      "description": "Выдвижная панель с оверлеем: размещение по сторонам, focus trap и управление закрытием.",
      "examples": [
        {
          "id": "right-opened",
          "title": "Открыт справа",
          "description": "Базовый drawer, закреплённый справа.",
          "code": "<Drawer isOpen onClose={() => undefined} placement=\"right\" title=\"Фильтры\">Контент панели</Drawer>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode",
            "motion"
          ],
          "showCode": true
        },
        {
          "id": "bottom-opened",
          "title": "Открыт снизу",
          "description": "Drawer внизу с ограничением по высоте.",
          "code": "<Drawer isOpen onClose={() => undefined} placement=\"bottom\" height=\"40vh\" title=\"История\">Контент</Drawer>",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode",
            "motion"
          ],
          "showCode": true
        }
      ],
      "variants": [
        {
          "id": "placement-matrix",
          "title": "Сторона появления",
          "columns": 2,
          "items": [
            {
              "id": "left",
              "title": "Left",
              "code": "<Drawer isOpen onClose={() => undefined} placement=\"left\" title=\"Left\" />",
              "description": ""
            },
            {
              "id": "right",
              "title": "Right",
              "code": "<Drawer isOpen onClose={() => undefined} placement=\"right\" title=\"Right\" />",
              "description": ""
            }
          ]
        }
      ],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "isOpen",
            "type": "boolean",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onClose",
            "type": "() => void",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "placement",
            "type": "DrawerPlacement",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "title",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "showCloseButton",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "width",
            "type": "string | number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "height",
            "type": "string | number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "container",
            "type": "Element",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "portalTargetId",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "portalZIndex",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "overlayClassName",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "overlayVariant",
            "type": "\"default\" | \"blur\" | \"dark\" | \"frosted\"",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "overlayStyle",
            "type": "CSSProperties",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "closeOnOverlayClick",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "closeOnEscape",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "closeOnEscapeKeyDown",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "closeOnOutsideClick",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "initialFocusRef",
            "type": "NullableRefObject",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "initialFocusSelector",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "headerSlot",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "unmountOnClose",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Размонтировать панель после закрытия",
            "deprecated": false
          },
          {
            "name": "lazy",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Лениво монтировать панель только после первого открытия",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    },
    {
      "slug": "modal",
      "name": "Modal",
      "group": "Surfaces",
      "status": "stable",
      "since": "0.3.4",
      "description": "Модальное окно с порталом, управлением фокусом, overlay и action-кнопками.",
      "examples": [
        {
          "id": "basic-opened",
          "title": "Открытое окно",
          "description": "Минимальный пример открытого модального окна.",
          "code": "<Modal isOpen onClose={() => undefined} title=\"Подтверждение\" description=\"Вы уверены?\" />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode",
            "motion"
          ],
          "showCode": true
        },
        {
          "id": "with-buttons",
          "title": "С кнопками действий",
          "description": "Кнопки задаются через массив buttons.",
          "code": "<Modal isOpen onClose={() => undefined} title=\"Удаление\" buttons={[{ label: \"Отмена\", variant: ButtonVariant.OUTLINE, onClick: () => undefined }, { label: \"Удалить\", variant: ButtonVariant.DANGER, onClick: () => undefined }]} />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode",
            "motion"
          ],
          "showCode": true
        },
        {
          "id": "status-variant",
          "title": "Статус danger",
          "description": "Вариант модалки с визуальным статусом danger.",
          "code": "<Modal isOpen onClose={() => undefined} title=\"Внимание\" modalVariant=\"danger\" />",
          "layout": "block",
          "themes": [
            "theme",
            "colorMode",
            "contrast"
          ],
          "showCode": true
        }
      ],
      "variants": [],
      "props": {
        "mode": "autogen",
        "include": [],
        "exclude": [],
        "items": [
          {
            "name": "isOpen",
            "type": "boolean",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "onClose",
            "type": "() => void",
            "required": true,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "title",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "description",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "content",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "buttons",
            "type": "ModalButtonProps[]",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "container",
            "type": "Element",
            "required": false,
            "defaultValue": "",
            "description": "Контейнер, в котором происходит размещение модального окна (по умолчанию document.body)",
            "deprecated": false
          },
          {
            "name": "mobile",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Переключение мобильной версии модального окна",
            "deprecated": false
          },
          {
            "name": "overlayClassName",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "Класс для подложки модального окна",
            "deprecated": false
          },
          {
            "name": "overlayVariant",
            "type": "\"default\" | \"blur\" | \"dark\" | \"frosted\"",
            "required": false,
            "defaultValue": "",
            "description": "Вариант подложки модального окна",
            "deprecated": false
          },
          {
            "name": "overlayStyle",
            "type": "CSSProperties",
            "required": false,
            "defaultValue": "",
            "description": "Inline-стили для подложки",
            "deprecated": false
          },
          {
            "name": "initialFocusRef",
            "type": "NullableRefObject",
            "required": false,
            "defaultValue": "",
            "description": "Элемент, который должен получить фокус при открытии модального окна",
            "deprecated": false
          },
          {
            "name": "animationPreset",
            "type": "\"default\" | \"fade\" | \"slideUp\"",
            "required": false,
            "defaultValue": "",
            "description": "Предустановленный пресет анимации",
            "deprecated": false
          },
          {
            "name": "animationConfig",
            "type": "{ overlay?: { initial?: MakeCustomValueType<TargetProperties>; animate?: MakeCustomValueType<TargetProperties>; exit?: MakeCustomValueType<...>; }; modal?: { ...; }; }",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "headerIcon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Иконка слева от заголовка",
            "deprecated": false
          },
          {
            "name": "contentIcon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Иконка в области контента",
            "deprecated": false
          },
          {
            "name": "buttonsIcon",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "Иконка в контейнере кнопок",
            "deprecated": false
          },
          {
            "name": "headerSlot",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "footerSlot",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "buttonsSlot",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "portalTargetId",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "portalZIndex",
            "type": "number",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "modalVariant",
            "type": "\"default\" | \"danger\" | \"success\" | \"info\"",
            "required": false,
            "defaultValue": "",
            "description": "Статус модалки: при `danger` / `success` / `info` слева в шапке — цветная иконка с размытой подсветкой.\nЗаголовок и фон шапки остаются нейтральными. Своя иконка — `headerIcon` (приоритет над встроенной).",
            "deprecated": false
          },
          {
            "name": "initialFocusSelector",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "size",
            "type": "ModalSize",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "closeOnOverlayClick",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "closeOnEscape",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "closeOnEscapeKeyDown",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "closeOnOutsideClick",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "overlayStyledCss",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "showCloseButton",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "unmountOnClose",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Размонтировать модальное окно после закрытия",
            "deprecated": false
          },
          {
            "name": "lazy",
            "type": "boolean",
            "required": false,
            "defaultValue": "",
            "description": "Лениво монтировать модальное окно только после первого открытия",
            "deprecated": false
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "defaultValue": "",
            "description": "",
            "deprecated": false
          }
        ]
      }
    }
  ]
} as const;
