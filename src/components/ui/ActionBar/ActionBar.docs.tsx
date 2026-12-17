import { ActionBar } from './ActionBar';
import { Icon } from '../Icon/Icon';
import { IconSize } from '../../../types/sizes';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'ActionBar',
    group: 'Buttons',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Панель действий с иконками, разделителями и автоматическим overflow-меню для не поместившихся кнопок.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовая панель',
      description: 'Ряд действий с разделителем между группами.',
      code: '<ActionBar aria-label="Панель действий" items={[{ itemId: "search" }, { itemId: "edit", withDivider: true }]} renderActionBarItem={(itemId) => (<ActionBar.ItemWithTooltip aria-label={itemId} tooltipText={itemId} icon={<Icon name="IconPlainerSearch" size={IconSize.SM} />} onClick={() => undefined} />)} renderDropMenuItem={(itemId) => <span>{itemId}</span>} />',
      render: () => (
        <ActionBar
          aria-label="Панель действий"
          items={[{ itemId: 'search' }, { itemId: 'edit', withDivider: true }]}
          renderActionBarItem={(itemId) => (
            <ActionBar.ItemWithTooltip
              aria-label={itemId}
              tooltipText={itemId}
              icon={<Icon name="IconPlainerSearch" size={IconSize.SM} />}
              onClick={() => undefined}
            />
          )}
          renderDropMenuItem={(itemId) => <span>{itemId}</span>}
        />
      ),
      showCode: true,
      layout: 'inline',
    },
  ],
  props: { mode: 'autogen' },
});
