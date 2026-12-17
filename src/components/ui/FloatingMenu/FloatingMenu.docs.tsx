import { FloatingMenu } from './FloatingMenu';
import {
  FloatingMenuGroupVariant,
  FloatingMenuOrientation,
  FloatingMenuPlacement,
} from '../../../types/ui';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'FloatingMenu',
    group: 'Navigation',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Плавающая панель инструментов у края экрана: группы кнопок, разделители, вложенные меню и перетаскивание.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовый',
      description: 'Горизонтальная панель с группой инструментов.',
      code: '<FloatingMenu aria-label="Инструменты редактора" placement="bottom-center"><FloatingMenu.Group><FloatingMenu.GroupItem icon={<span aria-hidden>#</span>} active aria-label="Выбор" tooltip="Выбор" /><FloatingMenu.GroupItem icon={<span aria-hidden>T</span>} aria-label="Текст" tooltip="Текст" /></FloatingMenu.Group></FloatingMenu>',
      render: () => (
        <FloatingMenu
          aria-label="Инструменты редактора"
          placement={FloatingMenuPlacement.BOTTOM_CENTER}
        >
          <FloatingMenu.Group>
            <FloatingMenu.GroupItem
              icon={<span aria-hidden>#</span>}
              active
              aria-label="Выбор"
              tooltip="Выбор"
            />
            <FloatingMenu.GroupItem
              icon={<span aria-hidden>T</span>}
              aria-label="Текст"
              tooltip="Текст"
            />
          </FloatingMenu.Group>
        </FloatingMenu>
      ),
      showCode: true,
      layout: 'block',
    },
    {
      id: 'vertical',
      title: 'Вертикальная панель',
      description: 'Вертикальная раскладка у левого края.',
      code: '<FloatingMenu aria-label="Вертикальная панель" orientation="vertical" placement="left-center"><FloatingMenu.Group><FloatingMenu.GroupItem icon={<span aria-hidden>#</span>} active aria-label="Выбор" /></FloatingMenu.Group><FloatingMenu.Divider /><FloatingMenu.Group variant="inset"><FloatingMenu.GroupItem icon={<span aria-hidden>T</span>} aria-label="Текст" /></FloatingMenu.Group></FloatingMenu>',
      render: () => (
        <FloatingMenu
          aria-label="Вертикальная панель"
          orientation={FloatingMenuOrientation.VERTICAL}
          placement={FloatingMenuPlacement.LEFT_CENTER}
        >
          <FloatingMenu.Group>
            <FloatingMenu.GroupItem icon={<span aria-hidden>#</span>} active aria-label="Выбор" />
          </FloatingMenu.Group>
          <FloatingMenu.Divider />
          <FloatingMenu.Group variant={FloatingMenuGroupVariant.INSET}>
            <FloatingMenu.GroupItem icon={<span aria-hidden>T</span>} aria-label="Текст" />
          </FloatingMenu.Group>
        </FloatingMenu>
      ),
      showCode: true,
      layout: 'block',
    },
  ],
  props: { mode: 'autogen' },
});
