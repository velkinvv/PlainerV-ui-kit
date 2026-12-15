import { Snackbar } from './Snackbar';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

const noop = () => undefined;

export default defineComponentDocs({
  meta: {
    name: 'Snackbar',
    group: 'Feedback',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Компактная полоса у нижнего края экрана: сообщение, необязательное действие и закрытие. Показывается через `SnackbarProvider` и `showSnackbar(message, options)`, стек выравнивается по `bottom-center`, `bottom-left` или `bottom-right`. В отличие от `Toast` не имеет тональности — это нейтральное подтверждение выполненного действия.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Сообщение',
      description:
        'Минимальная полоса: только текст и крестик. `duration: 0` отключает автоскрытие — полоса висит до явного закрытия. В обычном сценарии провайдер сам вызывает `showSnackbar("…")` и закрывает полосу через 4000 мс.',
      code: '<Snackbar\n  snackbar={{ id: "saved", message: "Изменения сохранены", duration: 0 }}\n  onClose={() => undefined}\n  onActionClick={() => undefined}\n/>',
      render: () => (
        <Snackbar
          snackbar={{ id: 'saved', message: 'Изменения сохранены', duration: 0 }}
          onClose={noop}
          onActionClick={noop}
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'with-action',
      title: 'С кнопкой действия',
      description:
        '`actionLabel` добавляет кнопку справа от сообщения; клик вызывает `onAction` из `SnackbarItem`, после чего провайдер закрывает полосу. Для таких сообщений задавайте `duration: 0`, иначе пользователь не успеет нажать.',
      code: '<Snackbar\n  snackbar={{\n    id: "undo",\n    message: "Изменения отменены",\n    duration: 0,\n    actionLabel: "Отменить",\n    onAction: () => undefined,\n  }}\n  onClose={() => undefined}\n  onActionClick={() => undefined}\n/>',
      render: () => (
        <Snackbar
          snackbar={{
            id: 'undo',
            message: 'Изменения отменены',
            duration: 0,
            actionLabel: 'Отменить',
            onAction: noop,
          }}
          onClose={noop}
          onActionClick={noop}
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'stack',
      title: 'Стек сообщений',
      description:
        'Провайдер выстраивает полосы друг под другом в порядке поступления. Одновременно может быть несколько записей — `clearSnackbars()` убирает все сразу.',
      code: '<div style={{ display: "flex", flexDirection: "column", gap: 8, width: 460 }}>\n  <Snackbar\n    snackbar={{ id: "upload", message: "Файл загружен", duration: 0 }}\n    onClose={() => undefined}\n    onActionClick={() => undefined}\n  />\n  <Snackbar\n    snackbar={{ id: "sync", message: "Синхронизация завершена", duration: 0 }}\n    onClose={() => undefined}\n    onActionClick={() => undefined}\n  />\n</div>',
      render: () => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 460 }}>
          <Snackbar
            snackbar={{ id: 'upload', message: 'Файл загружен', duration: 0 }}
            onClose={noop}
            onActionClick={noop}
          />
          <Snackbar
            snackbar={{ id: 'sync', message: 'Синхронизация завершена', duration: 0 }}
            onClose={noop}
            onActionClick={noop}
          />
        </div>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'long-message',
      title: 'Длинный текст',
      description:
        'Сообщение переносится по словам, кнопка действия и крестик остаются прижатыми к правому краю. Держите текст коротким: полоса рассчитана на одну-две строки.',
      code: '<Snackbar\n  snackbar={{\n    id: "import",\n    message: "Импорт завершён: 128 записей обновлено, 4 пропущено из-за конфликта ключей",\n    duration: 0,\n    actionLabel: "Подробнее",\n    onAction: () => undefined,\n  }}\n  onClose={() => undefined}\n  onActionClick={() => undefined}\n/>',
      render: () => (
        <Snackbar
          snackbar={{
            id: 'import',
            message: 'Импорт завершён: 128 записей обновлено, 4 пропущено из-за конфликта ключей',
            duration: 0,
            actionLabel: 'Подробнее',
            onAction: noop,
          }}
          onClose={noop}
          onActionClick={noop}
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    roles: ['status', 'region'],
    requiredAttributes: ['aria-live', 'aria-label'],
    keyboard: ['Tab', 'Enter', 'Space'],
    notes: [
      'Полоса — `role="status"` с `aria-live="polite"`: сообщение озвучивается, не перебивая текущее действие пользователя.',
      'Стек обёрнут в `role="region"` с подписью «Сообщения внизу экрана», поэтому группа полос воспринимается как одна область.',
      'Кнопка действия и закрытие — нативные `button`; у крестика есть `aria-label="Закрыть уведомление"`.',
      '`duration` по умолчанию 4000 мс. Для сообщений с действием ставьте `duration: 0`: таймер не приостанавливается при наведении или фокусе, и кнопка может исчезнуть из-под курсора.',
      'Стек рендерится в портале `document.body`, поэтому после закрытия фокус не возвращается к исходной кнопке автоматически — верните его вручную, если это важно.',
      '`Snackbar` нейтрален по смыслу: у него нет тональности `success`/`error`. Для статусных сообщений используйте `Toast`, для блокирующих — `Alert`.',
      'Компонент `Snackbar` можно рендерить и напрямую (как в примерах), но очередь, таймеры и портал живут в `SnackbarProvider` — в приложении используйте провайдер.',
    ],
  },
  related: [
    { name: 'Toast', href: '/components/toast' },
    { name: 'Alert', href: '/components/alert' },
    { name: 'Button', href: '/components/button' },
  ],
});
