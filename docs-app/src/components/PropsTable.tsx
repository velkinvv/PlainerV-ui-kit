import { DataGrid, Size, Tag } from '@velkinvv/plainerv';
import type { DataGridColumn } from '@velkinvv/plainerv';
import { InlineMarkup } from './InlineMarkup';

type PropItem = {
  name: string;
  type: string;
  required?: boolean;
  defaultValue?: string;
  description?: string;
  deprecated?: boolean;
};

type PropsTableProps = {
  items: readonly PropItem[];
};

type PropRow = PropItem & { id: string };

const boolLabel = (value: boolean | undefined) => (value ? 'Да' : 'Нет');

const propsColumns: readonly DataGridColumn<PropRow>[] = [
  {
    field: 'name',
    headerName: 'Проп',
    width: 120,
    render: ({ row }) => (
      <span className="docs-props-name">
        <code>{row.name}</code>
        {row.deprecated ? (
          <Tag
            className="docs-props-deprecated"
            size={Size.XS}
            colorVariant="danger"
            appearance="outline"
          >
            deprecated
          </Tag>
        ) : null}
      </span>
    ),
  },
  {
    field: 'type',
    headerName: 'Тип',
    width: 150,
    render: ({ row }) => <code>{row.type || 'unknown'}</code>,
  },
  {
    field: 'required',
    headerName: 'Обяз.',
    width: 60,
    render: ({ row }) => boolLabel(row.required),
  },
  {
    field: 'defaultValue',
    headerName: 'По умолчанию',
    width: 180,
    render: ({ row }) => <code>{row.defaultValue || '—'}</code>,
  },
  {
    field: 'description',
    headerName: 'Описание',
    render: ({ row }) => <InlineMarkup text={row.description || '—'} />,
  },
];

export const PropsTable = ({ items }: PropsTableProps) => {
  if (items.length === 0) {
    return <p className="docs-props-empty">Для этого компонента пока нет данных по пропсам.</p>;
  }

  const rows: PropRow[] = items.map((item, index) => ({
    ...item,
    id: `${index}:${item.name}`,
  }));

  return (
    <div className="docs-props-wrap">
      <DataGrid<PropRow>
        tableId="docs-props-grid"
        columns={propsColumns}
        rows={rows}
        totalRows={rows.length}
        size={Size.SM}
        hideFooter
        elevated={false}
        shellVariant="card"
        horizontalScroll={false}
        tableAriaLabel="Пропсы компонента"
      />
    </div>
  );
};
