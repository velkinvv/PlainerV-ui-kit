import { Table } from './Table';
import { TableBody } from './TableBody';
import { TableCell } from './TableCell';
import { TableContainer } from './TableContainer';
import { TableContainerScroll } from './TableContainerScroll';
import { TableHead } from './TableHead';
import { TableRow } from './TableRow';
import { TableSortLabel } from './TableSortLabel';
import { defineComponentDocs } from '../../../../docs/defineComponentDocs';

const employees = [
  { id: 'e-1', name: 'Анна Иванова', role: 'Designer' },
  { id: 'e-2', name: 'Иван Петров', role: 'Frontend' },
  { id: 'e-3', name: 'Мария Смирнова', role: 'QA' },
];

export default defineComponentDocs({
  meta: {
    name: 'Table',
    group: 'Data Display',
    platform: 'web',
    since: '0.3.4',
    status: 'stable',
    description:
      'Примитив таблицы: `Table` и секции `TableHead`, `TableBody`, `TableFooter` в оболочке `TableContainer`. Плотность, зебра, липкая шапка и цвета строк задаются пропами.',
  },
  examples: [
    {
      id: 'basic-table',
      title: 'Базовая таблица',
      description:
        '`TableContainer` с тенью, горизонтальный скролл через `TableContainerScroll`, шапка и две строки.',
      code: `<TableContainer elevated>
  <TableContainerScroll>
    <Table size="md" aria-label="Сотрудники">
      <TableHead>
        <TableRow>
          <TableCell>Имя</TableCell>
          <TableCell>Роль</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell>Анна Иванова</TableCell>
          <TableCell>Designer</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Иван Петров</TableCell>
          <TableCell>Frontend</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </TableContainerScroll>
</TableContainer>`,
      render: () => (
        <TableContainer elevated>
          <TableContainerScroll>
            <Table size="md" aria-label="Сотрудники">
              <TableHead>
                <TableRow>
                  <TableCell>Имя</TableCell>
                  <TableCell>Роль</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {employees.map((employee) => (
                  <TableRow key={employee.id}>
                    <TableCell>{employee.name}</TableCell>
                    <TableCell>{employee.role}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainerScroll>
        </TableContainer>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'striped-compact',
      title: 'Зебра и плотность',
      description:
        '`striped` включает чередование фона строк, `size="sm"` уменьшает вертикальные отступы ячеек.',
      code: `<TableContainer elevated>
  <TableContainerScroll>
    <Table size="sm" striped aria-label="Плотная таблица">
      <TableHead>
        <TableRow>
          <TableCell>Имя</TableCell>
          <TableCell>Роль</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell>Анна Иванова</TableCell>
          <TableCell>Designer</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Иван Петров</TableCell>
          <TableCell>Frontend</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Мария Смирнова</TableCell>
          <TableCell>QA</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </TableContainerScroll>
</TableContainer>`,
      render: () => (
        <TableContainer elevated>
          <TableContainerScroll>
            <Table size="sm" striped aria-label="Плотная таблица">
              <TableHead>
                <TableRow>
                  <TableCell>Имя</TableCell>
                  <TableCell>Роль</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {employees.map((employee) => (
                  <TableRow key={employee.id}>
                    <TableCell>{employee.name}</TableCell>
                    <TableCell>{employee.role}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainerScroll>
        </TableContainer>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
    {
      id: 'sortable-head',
      title: 'Сортировка в шапке',
      description:
        '`TableSortLabel` с `active` и `direction` показывает текущую сортировку; `activeColumn` у ячейки усиливает нижнюю границу колонки.',
      code: `<TableContainer elevated>
  <TableContainerScroll>
    <Table aria-label="Сортировка по имени">
      <TableHead>
        <TableRow>
          <TableCell activeColumn>
            <TableSortLabel active direction="asc">
              Имя
            </TableSortLabel>
          </TableCell>
          <TableCell>Роль</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell>Анна Иванова</TableCell>
          <TableCell>Designer</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Иван Петров</TableCell>
          <TableCell>Frontend</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </TableContainerScroll>
</TableContainer>`,
      render: () => (
        <TableContainer elevated>
          <TableContainerScroll>
            <Table aria-label="Сортировка по имени">
              <TableHead>
                <TableRow>
                  <TableCell activeColumn>
                    <TableSortLabel active direction="asc">
                      Имя
                    </TableSortLabel>
                  </TableCell>
                  <TableCell>Роль</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {employees.map((employee) => (
                  <TableRow key={employee.id}>
                    <TableCell>{employee.name}</TableCell>
                    <TableCell>{employee.role}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainerScroll>
        </TableContainer>
      ),
      showCode: true,
      themes: ['theme', 'colorMode'],
      layout: 'block',
    },
  ],
  props: {
    mode: 'autogen',
  },
  a11y: {
    roles: ['table', 'row', 'columnheader', 'cell'],
    keyboard: ['Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'],
  },
  related: [
    { name: 'DataGrid', href: '/components/datagrid' },
    { name: 'Pagination', href: '/components/pagination' },
  ],
});
