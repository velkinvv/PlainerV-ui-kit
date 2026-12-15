import { defineComponentDocs } from '../../../docs/defineComponentDocs';
import { ToastAppearance, type ToastItem } from '../../../types/ui';
import { Toast } from './Toast';
import { ToastProvider, useToast } from './ToastProvider';

const successToast: ToastItem = {
  id: 'toast-success',
  type: 'success',
  message: 'Изменения сохранены.',
  duration: 5000,
  appearance: ToastAppearance.PILL,
};

const warningToast: ToastItem = {
  id: 'toast-warning',
  type: 'warning',
  title: 'Соединение прервано',
  message: 'Повторим попытку автоматически.',
  duration: 8000,
  appearance: ToastAppearance.CARD,
  showProgressBar: true,
};

function ToastActionsExample() {
  const { showToast } = useToast();

  return (
    <button
      type="button"
      onClick={() =>
        showToast('Отчёт готов к скачиванию.', 'success', 'Экспорт завершён', 8000, {
          actionLabel: 'Скачать',
          onAction: () => undefined,
          appearance: ToastAppearance.PILL,
        })
      }
    >
      Показать уведомление с действием
    </button>
  );
}

export default defineComponentDocs({
  meta: {
    name: 'Toast',
    group: 'Feedback',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Короткое неблокирующее уведомление о результате действия или изменении состояния. Тосты живут в `ToastProvider` и закрываются сами.',
  },
  examples: [
    {
      id: 'pill',
      title: 'Компактное уведомление',
      description: 'Короткое сообщение для подтверждения рядового действия.',
      code: `<Toast
  toast={{ id: 'saved', type: 'success', message: 'Изменения сохранены', duration: 5000, appearance: ToastAppearance.PILL }}
  onClose={() => undefined}
  onPauseTimer={() => undefined}
  onResumeTimer={() => undefined}
/>`,
      render: () => (
        <Toast
          toast={successToast}
          onClose={() => undefined}
          onPauseTimer={() => undefined}
          onResumeTimer={() => undefined}
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'card-with-progress',
      title: 'Карточка с прогрессом',
      description: 'Заголовок и полоса прогресса уместны для длительного ожидания.',
      code: `<Toast
  toast={{ id: 'offline', type: 'warning', title: 'Соединение прервано', message: 'Повторим попытку автоматически.', duration: 8000, appearance: ToastAppearance.CARD, showProgressBar: true }}
  onClose={() => undefined}
  onPauseTimer={() => undefined}
  onResumeTimer={() => undefined}
/>`,
      render: () => (
        <Toast
          toast={warningToast}
          onClose={() => undefined}
          onPauseTimer={() => undefined}
          onResumeTimer={() => undefined}
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'through-provider',
      title: 'Вызов через провайдер',
      description:
        'В приложении уведомления ставят в очередь через `useToast`: `ToastProvider` рендерит их в портале.',
      code: `<ToastProvider>
  <Toast
    toast={{ id: 'queued', type: 'info', message: 'Отчёт готов к скачиванию', duration: 8000, appearance: ToastAppearance.PILL }}
    onClose={() => undefined}
    onPauseTimer={() => undefined}
    onResumeTimer={() => undefined}
  />
</ToastProvider>`,
      render: () => (
        <ToastProvider>
          <ToastActionsExample />
        </ToastProvider>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  variants: [
    {
      id: 'appearance',
      title: 'Внешний вид',
      columns: 2,
      items: [
        {
          id: 'pill',
          title: 'PILL',
          code: `<Toast toast={{ id: 'pill', type: 'success', message: 'Сохранено', appearance: ToastAppearance.PILL }} onClose={() => undefined} />`,
          render: () => (
            <Toast
              toast={{ ...successToast, id: 'variant-pill' }}
              onClose={() => undefined}
              onPauseTimer={() => undefined}
              onResumeTimer={() => undefined}
            />
          ),
        },
        {
          id: 'card',
          title: 'CARD',
          code: `<Toast toast={{ id: 'card', type: 'warning', title: 'Внимание', message: 'Проверьте данные', appearance: ToastAppearance.CARD }} onClose={() => undefined} />`,
          render: () => (
            <Toast
              toast={{ ...warningToast, id: 'variant-card' }}
              onClose={() => undefined}
              onPauseTimer={() => undefined}
              onResumeTimer={() => undefined}
            />
          ),
        },
      ],
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    roles: ['status'],
    requiredAttributes: ['вежливые live-объявления (aria-live="polite")'],
    notes: [
      'Сообщение должно быть понятным без опоры только на цвет.',
      'Не используйте тост как единственный способ сообщить о критической ошибке или запросить решение пользователя.',
      'Действие в тосте делайте необязательным и явно подписанным, времени на прочтение должно хватать.',
    ],
  },
  related: [
    { name: 'Alert', href: '/components/alert' },
    { name: 'Button', href: '/components/button' },
  ],
});
