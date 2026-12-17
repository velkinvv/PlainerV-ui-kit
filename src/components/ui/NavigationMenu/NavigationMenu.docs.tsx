import { NavigationMenu } from './NavigationMenu';
import { NavigationMenuItem } from './NavigationMenuItem';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'NavigationMenu',
    group: 'Navigation',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Навигационное меню с вложенными пунктами, активным состоянием, компактным режимом и flyout-подменю.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовое меню',
      description: 'Пункты навигации с активным элементом.',
      code: '<NavigationMenu aria-label="Основная навигация" defaultActiveId="home"><NavigationMenuItem id="home" label="Главная" /><NavigationMenuItem id="inbox" label="Входящие" badge={3} /><NavigationMenuItem id="settings" label="Настройки" /></NavigationMenu>',
      render: () => (
        <NavigationMenu aria-label="Основная навигация" defaultActiveId="home">
          <NavigationMenuItem id="home" label="Главная" />
          <NavigationMenuItem id="inbox" label="Входящие" badge={3} />
          <NavigationMenuItem id="settings" label="Настройки" />
        </NavigationMenu>
      ),
      showCode: true,
      layout: 'block',
    },
    {
      id: 'compact',
      title: 'Компактный режим',
      description: 'Только иконки; подписи доступны через flyout и подсказки.',
      code: '<NavigationMenu aria-label="Компактная навигация" collapsed defaultActiveId="home"><NavigationMenuItem id="home" label="Главная" /><NavigationMenuItem id="inbox" label="Входящие" badge={12} /></NavigationMenu>',
      render: () => (
        <NavigationMenu aria-label="Компактная навигация" collapsed defaultActiveId="home">
          <NavigationMenuItem id="home" label="Главная" />
          <NavigationMenuItem id="inbox" label="Входящие" badge={12} />
        </NavigationMenu>
      ),
      showCode: true,
      layout: 'block',
    },
  ],
  props: { mode: 'autogen' },
});
