import { Form } from './Form';
import { Input } from '../inputs/Input/Input';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'Form',
    group: 'Forms',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Контейнер формы с контекстом для полей: единый formId, отправка и группировка контролов.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовая форма',
      description: 'Поля внутри Form получают контекст формы.',
      code: '<Form formId="demo-form"><Input label="Email" name="email" placeholder="you@example.com" /></Form>',
      render: () => (
        <Form formId="demo-form">
          <Input label="Email" name="email" placeholder="you@example.com" />
        </Form>
      ),
      showCode: true,
      layout: 'block',
    },
  ],
  props: { mode: 'autogen' },
});
