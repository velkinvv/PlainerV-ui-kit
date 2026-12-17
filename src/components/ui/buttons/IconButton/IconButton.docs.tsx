import { Icon } from '../../Icon/Icon';
import { IconSize, Size } from '../../../../types/sizes';
import { ButtonVariant } from '../../../../types/ui';
import { defineComponentDocs } from '../../../../docs/defineComponentDocs';
import { IconButton } from './IconButton';

export default defineComponentDocs({
  meta: {
    name: 'IconButton',
    description:
      'Кнопка для действия, обозначенного одной иконкой. Используйте её в компактных панелях и рядом с контентом, где текстовая подпись не помещается.',
    since: '0.3.4',
    group: 'Buttons',
    platform: 'web',
    status: 'stable',
  },
  examples: [
    {
      id: 'default-action',
      title: 'Основное действие',
      description:
        'Укажите доступное имя через aria-label: сама иконка обычно не передаёт назначение кнопки скринридеру.',
      render: () => (
        <IconButton
          aria-label="Настройки"
          icon={<Icon name="IconExSettings" size={IconSize.MD} />}
        />
      ),
      code: '<IconButton aria-label="Настройки" icon={<Icon name="IconExSettings" size={IconSize.MD} />} />',
    },
    {
      id: 'sizes-and-disabled',
      title: 'Размеры и отключённое состояние',
      description:
        'Размер выбирайте по плотности интерфейса. Отключённая кнопка остаётся видимой, но не выполняет действие.',
      render: () => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <IconButton
            aria-label="Добавить"
            size={Size.SM}
            icon={<Icon name="IconExCheck" size={IconSize.SM} />}
          />
          <IconButton
            aria-label="Удалить"
            size={Size.MD}
            disabled
            icon={<Icon name="IconExTrash" size={IconSize.MD} />}
          />
        </div>
      ),
      code: '<>\n  <IconButton aria-label="Добавить" size={Size.SM} icon={<Icon name="IconExCheck" size={IconSize.SM} />} />\n  <IconButton aria-label="Удалить" size={Size.MD} disabled icon={<Icon name="IconExTrash" size={IconSize.MD} />} />\n</>',
    },
  ],
  variants: [
    {
      id: 'variants',
      title: 'Варианты',
      description: 'Вариант управляет визуальным акцентом кнопки.',
      columns: 2,
      items: [
        {
          id: 'primary',
          title: 'PRIMARY',
          code: '<IconButton aria-label="Избранное" variant={ButtonVariant.PRIMARY} icon={<Icon name="IconExHeart" size={IconSize.MD} />} />',
          render: () => (
            <IconButton
              aria-label="Избранное"
              variant={ButtonVariant.PRIMARY}
              icon={<Icon name="IconExHeart" size={IconSize.MD} />}
            />
          ),
        },
        {
          id: 'ghost',
          title: 'GHOST',
          code: '<IconButton aria-label="Избранное" variant={ButtonVariant.GHOST} icon={<Icon name="IconExHeart" size={IconSize.MD} />} />',
          render: () => (
            <IconButton
              aria-label="Избранное"
              variant={ButtonVariant.GHOST}
              icon={<Icon name="IconExHeart" size={IconSize.MD} />}
            />
          ),
        },
      ],
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    role: 'button',
    name: 'Для icon-only кнопок задавайте aria-label с кратким описанием действия.',
    keyboard: ['Tab: перейти к кнопке', 'Enter или Space: выполнить действие'],
  },
  related: [],
});
