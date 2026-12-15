import { FileInput } from './FileInput';
import { defineComponentDocs } from '../../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'FileInput',
    group: 'Inputs',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description: 'Поле выбора файлов с режимами поля, dropzone, карточки файла и кнопки-триггера.',
  },
  examples: [
    {
      id: 'field',
      title: 'Поле выбора файла',
      description: 'Ограничьте типы файлов через accept.',
      code: '<FileInput label="Документ" name="document" accept="application/pdf" />',
      render: () => (
        <FileInput
          label="Документ"
          name="document"
          accept="application/pdf"
          helperText="Только PDF"
          fullWidth
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'dropzone',
      title: 'Зона перетаскивания',
      description: 'Dropzone поддерживает выбор файла нажатием и перетаскиванием.',
      code: '<FileInput fileLayout="dropzone" label="Загрузка" multiple />',
      render: () => (
        <FileInput
          fileLayout="dropzone"
          label="Загрузка"
          name="attachments"
          multiple
          accept="image/*"
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'file-card',
      title: 'Карточка загруженного файла',
      description: 'Показывает имя файла и индикатор загрузки.',
      code: '<FileInput fileLayout="file" fileName="report.pdf" uploadProgress={65} />',
      render: () => (
        <FileInput
          fileLayout="file"
          label="Вложение"
          name="attachment"
          fileName="report.pdf"
          uploadProgress={65}
          fileSizeLabel="1.2 MB"
        />
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'error',
      title: 'Состояние ошибки',
      code: '<FileInput label="Фото" error="Выберите файл" />',
      render: () => <FileInput label="Фото" name="photo" error="Выберите файл" />,
      showCode: true,
      themes: ['theme', 'colorMode', 'contrast'],
      layout: 'block',
    },
  ],
  props: { mode: 'autogen' },
  a11y: {
    roles: ['button'],
    requiredAttributes: ['label или aria-label'],
    notes: ['Для множественного выбора используйте multiple.'],
  },
  related: [{ name: 'Input', href: '/components/input' }],
});
