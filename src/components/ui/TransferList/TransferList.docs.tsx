import { TransferList } from './TransferList';
import { defineComponentDocs } from '../../../docs/defineComponentDocs';

export default defineComponentDocs({
  meta: {
    name: 'TransferList',
    group: 'Inputs',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Две панели с переносом пунктов: доступные и выбранные, поиск, drag-and-drop и режимы basic / enhanced.',
  },
  examples: [
    {
      id: 'basic',
      title: 'Базовый',
      description: 'Перенос пунктов между панелями.',
      code: '<TransferList items={[{ value: "1", label: "Пункт 1" }, { value: "2", label: "Пункт 2" }, { value: "3", label: "Пункт 3" }]} defaultValue={["2"]} leftTitle="Доступные" rightTitle="Выбранные" />',
      render: () => (
        <TransferList
          items={[
            { value: '1', label: 'Пункт 1' },
            { value: '2', label: 'Пункт 2' },
            { value: '3', label: 'Пункт 3' },
          ]}
          defaultValue={['2']}
          leftTitle="Доступные"
          rightTitle="Выбранные"
        />
      ),
      showCode: true,
      layout: 'block',
    },
    {
      id: 'enhanced',
      title: 'Enhanced',
      description: 'Выбор всех пунктов и счётчик в шапке.',
      code: '<TransferList variant="enhanced" searchable items={[{ value: "1", label: "Пункт 1" }, { value: "2", label: "Пункт 2" }]} defaultValue={["1"]} />',
      render: () => (
        <TransferList
          variant="enhanced"
          searchable
          items={[
            { value: '1', label: 'Пункт 1' },
            { value: '2', label: 'Пункт 2' },
          ]}
          defaultValue={['1']}
        />
      ),
      showCode: true,
      layout: 'block',
    },
  ],
  props: { mode: 'autogen' },
});
