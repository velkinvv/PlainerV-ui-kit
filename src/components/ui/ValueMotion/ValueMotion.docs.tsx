import { motion } from 'framer-motion';
import { ValueMotion } from './ValueMotion';
import { BadgePresence } from '../Badge/Badge';
import { BadgeVariant } from '../../../types/ui';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'ValueMotion',
    group: 'Feedback',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Утилитарные обёртки для анимации появления, пульса при смене значения и layout-переходов счётчиков и индикаторов.',
  },
  examples: [
    {
      id: 'badge-presence',
      title: 'Появление и пульс бейджа',
      description: 'BadgePresence использует ValueMotionPresence для появления и исчезновения.',
      code: '<BadgePresence visible variant="danger">3</BadgePresence>',
      render: () => (
        <BadgePresence visible variant={BadgeVariant.DANGER}>
          3
        </BadgePresence>
      ),
      showCode: true,
      themes: ['motion'],
      layout: 'inline',
    },
    {
      id: 'value-pulse',
      title: 'Пульс значения',
      description: 'ValueMotion запускает пульс при изменении contentKey.',
      code: '<ValueMotion as={motion.span} contentKey="42">42</ValueMotion>',
      render: () => (
        <ValueMotion as={motion.span} contentKey="42">
          42
        </ValueMotion>
      ),
      showCode: true,
      themes: ['motion'],
      layout: 'inline',
    },
  ],
  props: {
    mode: 'manual',
    manual: [
      {
        name: 'contentKey',
        type: 'string',
        required: true,
        description: 'Ключ содержимого — при изменении запускается пульс значения.',
      },
      {
        name: 'as',
        type: 'React.ElementType',
        required: true,
        description: 'Стилизованный motion-компонент, в который рендерится обёртка.',
      },
      {
        name: 'motionEnabled',
        type: 'boolean',
        defaultValue: 'true',
        description: 'Включает анимации.',
      },
      {
        name: 'interactive',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Добавляет hover/tap-анимации интерактивного элемента.',
      },
      {
        name: 'layoutEnabled',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Анимирует layout при изменении размера элемента.',
      },
      {
        name: 'visible',
        type: 'boolean',
        defaultValue: 'true',
        description: 'Для ValueMotionPresence: монтировать элемент в DOM.',
      },
      {
        name: 'children',
        type: 'React.ReactNode',
        description: 'Содержимое анимируемого элемента.',
      },
    ],
  },
});
