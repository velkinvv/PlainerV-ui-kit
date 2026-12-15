import type { CSSProperties } from 'react';

import { Sidemenu } from './Sidemenu';
import { Icon } from '../Icon/Icon';
import {
  NavigationMenuExpandInteraction,
  SidemenuVariant,
  type SidemenuItem,
} from '../../../types/ui';
import { IconSize } from '../../../types/sizes';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

/**
 * По умолчанию панель рендерится в fixed-оболочке у края вьюпорта.
 * `transform` на контейнере делает его containing block для `position: fixed`,
 * поэтому превью остаётся внутри рамки, а не накрывает страницу документации.
 */
const previewFrameStyle: CSSProperties = {
  position: 'relative',
  width: 340,
  height: 460,
  transform: 'translateZ(0)',
  overflow: 'hidden',
};

const demoItems: SidemenuItem[] = [
  {
    id: 'home',
    label: 'Главная',
    icon: <Icon name="IconExHome" size={IconSize.MD} />,
    active: true,
  },
  {
    id: 'projects',
    label: 'Проекты',
    icon: <Icon name="IconExSettings" size={IconSize.MD} />,
    notificationCount: 4,
  },
  { id: 'team', label: 'Команда', icon: <Icon name="IconExUsers" size={IconSize.MD} /> },
];

const nestedItems: SidemenuItem[] = [
  { id: 'home', label: 'Главная', icon: <Icon name="IconExHome" size={IconSize.MD} /> },
  {
    id: 'projects',
    label: 'Проекты',
    icon: <Icon name="IconExSettings" size={IconSize.MD} />,
    items: [
      { id: 'projects-active', label: 'Активные', active: true },
      { id: 'projects-archive', label: 'Архив' },
    ],
  },
  { id: 'team', label: 'Команда', icon: <Icon name="IconExUsers" size={IconSize.MD} /> },
];

export default defineComponentDocs({
  meta: {
    name: 'Sidemenu',
    group: 'Navigation',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Боковая навигация с логотипом, вложенными пунктами, счётчиками и нижним слотом. По умолчанию панель фиксируется у края вьюпорта; edgeAttached делает её колонной на всю высоту, а раскрытие управляется через expandInteraction (none / click / hover / toggleButton).',
  },
  examples: [
    {
      id: 'expanded',
      title: 'Развёрнутая панель',
      description:
        'Базовый вид с логотипом и активным пунктом. Ширина развёрнутой панели по умолчанию 310px, компактной — 100px.',
      code: '<div style={{ position: "relative", width: 340, height: 460, transform: "translateZ(0)", overflow: "hidden" }}>\n  <Sidemenu\n    logo={{ title: "Плайнер" }}\n    items={[\n      { id: "home", label: "Главная", active: true, icon: <Icon name="IconExHome" size="md" /> },\n      { id: "projects", label: "Проекты", notificationCount: 4, icon: <Icon name="IconExSettings" size="md" /> },\n      { id: "team", label: "Команда", icon: <Icon name="IconExUsers" size="md" /> },\n    ]}\n  />\n</div>',
      render: () => (
        <div style={previewFrameStyle}>
          <Sidemenu logo={{ title: 'Плайнер' }} items={demoItems} />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'collapsed',
      title: 'Свёрнутая панель',
      description:
        '`variant="collapsed"` оставляет только иконки, подписи появляются в подсказках. Счётчик уведомлений остаётся видимым.',
      code: '<div style={{ position: "relative", width: 340, height: 460, transform: "translateZ(0)", overflow: "hidden" }}>\n  <Sidemenu\n    variant="collapsed"\n    items={[\n      { id: "home", label: "Главная", active: true, icon: <Icon name="IconExHome" size="md" /> },\n      { id: "projects", label: "Проекты", notificationCount: 4, icon: <Icon name="IconExSettings" size="md" /> },\n    ]}\n  />\n</div>',
      render: () => (
        <div style={previewFrameStyle}>
          <Sidemenu variant={SidemenuVariant.COLLAPSED} items={demoItems} />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'nested',
      title: 'Вложенные пункты',
      description:
        'Поле `items` у пункта задаёт вложенность любого уровня. В свёрнутом виде вложенность раскрывается flyout-панелью (`collapsedNestedFlyout`).',
      code: '<div style={{ position: "relative", width: 340, height: 460, transform: "translateZ(0)", overflow: "hidden" }}>\n  <Sidemenu\n    logo={{ title: "Плайнер" }}\n    items={[\n      { id: "home", label: "Главная", icon: <Icon name="IconExHome" size="md" /> },\n      {\n        id: "projects",\n        label: "Проекты",\n        icon: <Icon name="IconExSettings" size="md" />,\n        items: [\n          { id: "projects-active", label: "Активные", active: true },\n          { id: "projects-archive", label: "Архив" },\n        ],\n      },\n      { id: "team", label: "Команда", icon: <Icon name="IconExUsers" size="md" /> },\n    ]}\n  />\n</div>',
      render: () => (
        <div style={previewFrameStyle}>
          <Sidemenu logo={{ title: 'Плайнер' }} items={nestedItems} />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'toggle-button',
      title: 'Раскрытие кнопкой в шапке',
      description:
        '`expandInteraction="toggleButton"` показывает встроенную кнопку: она получает `aria-expanded` и подпись «Свернуть / Развернуть боковую панель». Ширина анимируется между `expandCompactWidth` и `expandExpandedWidth`.',
      code: '<div style={{ position: "relative", width: 340, height: 460, transform: "translateZ(0)", overflow: "hidden" }}>\n  <Sidemenu\n    variant="collapsed"\n    expandInteraction="toggleButton"\n    logo={{ title: "Плайнер" }}\n    items={[\n      { id: "home", label: "Главная", active: true, icon: <Icon name="IconExHome" size="md" /> },\n      { id: "projects", label: "Проекты", icon: <Icon name="IconExSettings" size="md" /> },\n    ]}\n  />\n</div>',
      render: () => (
        <div style={previewFrameStyle}>
          <Sidemenu
            variant={SidemenuVariant.COLLAPSED}
            expandInteraction={NavigationMenuExpandInteraction.TOGGLE_BUTTON}
            logo={{ title: 'Плайнер' }}
            items={demoItems}
          />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  props: {
    mode: 'autogen',
  },
  a11y: {
    roles: ['button', 'navigation'],
    requiredAttributes: ['aria-label'],
    keyboard: ['Tab', 'Enter', 'Space'],
    notes: [
      'Встроенная кнопка раскрытия помечается `aria-expanded` и подписью «Свернуть / Развернуть боковую панель»; при своём `expandToggleRender` эти атрибуты нужно выставить самостоятельно.',
      'В режимах `click` и `hover` панель раскрывается без отдельного контрола — для клавиатурного доступа используйте `toggleButton` или `expandToggleRender`.',
      'Выбранный пункт синхронизируется пропом `activeItemId` либо флагом `active` в `items`; логику выбора при клике задаёт `onItemClick`.',
    ],
  },
  related: [
    { name: 'Tabs', href: '/components/tabs' },
    { name: 'Accordion', href: '/components/accordion' },
    { name: 'Dropdown', href: '/components/dropdown' },
  ],
});
