import { useState } from 'react';
import { TextArea } from './TextArea';
import { defineComponentDocs } from '../../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'TextArea',
    group: 'Inputs',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description: 'Многострочное поле ввода с валидацией, счётчиком и очисткой значения.',
  },
  examples: [
    {
      id: 'default',
      title: 'Базовое поле',
      description: 'Подпись, placeholder и число строк.',
      code: '<TextArea label="Комментарий" placeholder="Опишите задачу" rows={4} />',
      render: () => (
        <TextArea label="Комментарий" placeholder="Опишите задачу" rows={4} fullWidth />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'validation',
      title: 'Состояние ошибки',
      description: 'Сообщение ошибки имеет приоритет над helperText.',
      code: '<TextArea label="Описание" error="Заполните поле" rows={4} />',
      render: () => (
        <TextArea
          label="Описание"
          error="Заполните поле"
          helperText="Подсказка скрывается при ошибке"
          rows={4}
          fullWidth
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode', 'contrast'],
      layout: 'block',
    },
    {
      id: 'character-counter',
      title: 'Счётчик символов',
      description: 'Счётчик обновляется при вводе и ограничивается maxLength.',
      code: '<TextArea label="Отзыв" placeholder="Расскажите о впечатлениях" maxLength={120} displayCharacterCounter rows={4} />',
      render: () => {
        const [value, setValue] = useState('Короткий отзыв');
        return (
          <TextArea
            label="Отзыв"
            maxLength={120}
            displayCharacterCounter
            value={value}
            onChange={(event) => setValue(event.target.value)}
            rows={4}
            fullWidth
          />
        );
      },
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    roles: ['textbox'],
    requiredAttributes: ['label или aria-label'],
    notes: ['Для ограничения длины используйте maxLength.'],
  },
  related: [{ name: 'Input', href: '/components/input' }],
});
