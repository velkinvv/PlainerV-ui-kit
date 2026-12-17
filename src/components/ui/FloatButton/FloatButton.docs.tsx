import React, { useEffect, useRef, useState } from 'react';
import { FloatButton } from './FloatButton';
import { Icon } from '../Icon/Icon';
import { IconSize } from '../../../types/sizes';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

/**
 * Локальная сцена для примеров: без неё плавающая кнопка уходит порталом в
 * `document.body` и позиционируется относительно viewport, а не карточки.
 */
const FloatButtonStage: React.FC<{
  children: (getContainer: () => HTMLElement | null) => React.ReactNode;
}> = ({ children }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setIsReady(true);
  }, []);

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%', minHeight: 180 }}>
      {isReady ? children(() => containerRef.current) : null}
    </div>
  );
};

export default defineComponentDocs({
  meta: {
    name: 'FloatButton',
    group: 'Buttons',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Плавающая кнопка действия: форма, вариант, подпись, бейдж, подсказка, кнопка «наверх» и групповой веер.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовый',
      description: 'Круглая плавающая кнопка с иконкой внутри локального контейнера.',
      code: `(() => {
  let container = null;
  return (
    <div
      ref={(node) => {
        container = node;
      }}
      style={{ position: 'relative', width: '100%', minHeight: 180 }}
    >
      <FloatButton
        icon={<Icon name="IconPlainerPlus" size={IconSize.SM} />}
        aria-label="Добавить"
        insetPx={16}
        getContainer={() => container}
      />
    </div>
  );
})()`,
      render: () => (
        <FloatButtonStage>
          {(getContainer) => (
            <FloatButton
              icon={<Icon name="IconPlainerPlus" size={IconSize.SM} />}
              aria-label="Добавить"
              insetPx={16}
              getContainer={getContainer}
            />
          )}
        </FloatButtonStage>
      ),
      showCode: true,
      layout: 'block',
    },
    {
      id: 'with-label',
      title: 'С подписью и бейджем',
      description: 'Подпись рядом с иконкой и числовой бейдж внутри локального контейнера.',
      code: `(() => {
  let container = null;
  return (
    <div
      ref={(node) => {
        container = node;
      }}
      style={{ position: 'relative', width: '100%', minHeight: 180 }}
    >
      <FloatButton
        icon={<Icon name="IconPlainerPlus" size={IconSize.SM} />}
        label="Создать"
        badge={3}
        getContainer={() => container}
      />
    </div>
  );
})()`,
      render: () => (
        <FloatButtonStage>
          {(getContainer) => (
            <FloatButton
              icon={<Icon name="IconPlainerPlus" size={IconSize.SM} />}
              label="Создать"
              badge={3}
              getContainer={getContainer}
            />
          )}
        </FloatButtonStage>
      ),
      showCode: true,
      layout: 'block',
    },
  ],
  props: { mode: 'autogen' },
});
