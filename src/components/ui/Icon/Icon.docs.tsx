import { Icon } from './Icon';
import { IconSize } from '../../../types/sizes';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Icon',
    group: 'Data Display',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Иконка из набора UI Kit по имени: размер IconSize, цвет и наследование currentColor.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовый',
      description: 'Иконка стандартного размера.',
      code: '<Icon name="IconPlainerUser" size={IconSize.MD} />',
      render: () => <Icon name="IconPlainerUser" size={IconSize.MD} />,
      showCode: true,
      layout: 'inline',
    },
    {
      id: 'color',
      title: 'Цвет',
      description: 'Цвет можно задать явно или унаследовать от текста.',
      code: '<Icon name="IconExHeart" size={IconSize.LG} color="#d92d20" />',
      render: () => <Icon name="IconExHeart" size={IconSize.LG} color="#d92d20" />,
      showCode: true,
      layout: 'inline',
    },
  ],
  props: { mode: 'autogen' },
});
