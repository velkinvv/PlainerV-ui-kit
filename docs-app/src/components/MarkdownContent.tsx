import { useId } from 'react';
import type { ReactNode } from 'react';
import { DataGrid, Size } from '@velkinvv/plainerv';
import type { DataGridColumn } from '@velkinvv/plainerv';

/**
 * Небольшой markdown-рендерер для полных описаний компонентов из Storybook:
 * заголовки, абзацы, таблицы, списки, блоки кода и инлайн-разметка.
 */
const INLINE_PATTERN = /`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;

const renderInline = (text: string): ReactNode => {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  const pattern = new RegExp(INLINE_PATTERN.source, 'g');

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    if (match[1] !== undefined) {
      parts.push(<code key={`code-${key}`}>{match[1]}</code>);
    } else if (match[2] !== undefined) {
      parts.push(<strong key={`strong-${key}`}>{renderInline(match[2])}</strong>);
    } else if (match[3] !== undefined) {
      parts.push(
        <a key={`link-${key}`} href={match[4]} target="_blank" rel="noreferrer">
          {match[3]}
        </a>,
      );
    }

    key += 1;
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
};

const isBlockStart = (line: string) =>
  /^(#{1,6})\s+/.test(line) ||
  /^\s*```/.test(line) ||
  /^\s*\|/.test(line) ||
  /^\s*[-*+]\s+/.test(line) ||
  /^\s*\d+\.\s+/.test(line) ||
  /^\s*>\s?/.test(line) ||
  /^\s*(---|\*\*\*|___)\s*$/.test(line);

type MarkdownTableRow = {
  id: string;
  [field: string]: string;
};

const MarkdownTable = ({
  headerCells,
  bodyRows,
}: {
  headerCells: readonly string[];
  bodyRows: readonly (readonly string[])[];
}) => {
  const reactId = useId();
  const tableId = `docs-md-table-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const columnCount = Math.max(headerCells.length, ...bodyRows.map((row) => row.length));

  if (columnCount === 0) {
    return null;
  }

  const columns: DataGridColumn<MarkdownTableRow>[] = Array.from(
    { length: columnCount },
    (_, columnIndex) => {
      const field = `c${columnIndex}`;
      return {
        field,
        headerName: renderInline(headerCells[columnIndex] ?? ''),
        render: ({ row }) => renderInline(row[field] ?? ''),
      };
    },
  );

  const rows: MarkdownTableRow[] = bodyRows.map((cells, rowIndex) => {
    const row: MarkdownTableRow = { id: `row-${rowIndex}` };
    for (let columnIndex = 0; columnIndex < columnCount; columnIndex += 1) {
      row[`c${columnIndex}`] = cells[columnIndex] ?? '';
    }
    return row;
  });

  return (
    <div className="docs-markdown-table-wrap">
      <DataGrid<MarkdownTableRow>
        tableId={tableId}
        columns={columns}
        rows={rows}
        totalRows={rows.length}
        size={Size.SM}
        hideFooter
        elevated={false}
        shellVariant="card"
        horizontalScroll={false}
        tableAriaLabel="Таблица из описания компонента"
      />
    </div>
  );
};

export const MarkdownContent = ({ source }: { source: string }) => {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const blocks: ReactNode[] = [];
  let index = 0;
  let key = 0;

  const parseTableRow = (row: string) =>
    row
      .trim()
      .replace(/^\|/, '')
      .replace(/\|$/, '')
      .split('|')
      .map((cell) => cell.trim());

  while (index < lines.length) {
    const line = lines[index];

    if (!line.trim()) {
      index += 1;
      continue;
    }

    if (/^\s*```/.test(line)) {
      index += 1;
      const codeLines: string[] = [];
      while (index < lines.length && !/^\s*```/.test(lines[index])) {
        codeLines.push(lines[index]);
        index += 1;
      }
      if (index < lines.length) index += 1;
      blocks.push(
        <pre key={`code-${key}`} className="docs-markdown-pre">
          <code>{codeLines.join('\n')}</code>
        </pre>,
      );
      key += 1;
      continue;
    }

    const headingMatch = line.match(/^(#{1,6})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const HeadingTag = level <= 2 ? 'h3' : 'h4';
      blocks.push(
        <HeadingTag key={`heading-${key}`}>{renderInline(headingMatch[2])}</HeadingTag>,
      );
      key += 1;
      index += 1;
      continue;
    }

    if (/^\s*(---|\*\*\*|___)\s*$/.test(line)) {
      blocks.push(<hr key={`hr-${key}`} />);
      key += 1;
      index += 1;
      continue;
    }

    if (line.trim().startsWith('|')) {
      const tableLines: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith('|')) {
        tableLines.push(lines[index].trim());
        index += 1;
      }

      const headerCells = parseTableRow(tableLines[0] ?? '');
      let bodyLines = tableLines.slice(1);
      if (bodyLines.length > 0 && /^\|?[\s:|-]+\|?$/.test(bodyLines[0])) {
        bodyLines = bodyLines.slice(1);
      }

      blocks.push(
        <MarkdownTable
          key={`table-${key}`}
          headerCells={headerCells}
          bodyRows={bodyLines.map(parseTableRow)}
        />,
      );
      key += 1;
      continue;
    }

    if (/^\s*[-*+]\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\s*[-*+]\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\s*[-*+]\s+/, ''));
        index += 1;
      }
      blocks.push(
        <ul key={`ul-${key}`}>
          {items.map((item, itemIndex) => (
            <li key={`li-${itemIndex}`}>{renderInline(item)}</li>
          ))}
        </ul>,
      );
      key += 1;
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\s*\d+\.\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\s*\d+\.\s+/, ''));
        index += 1;
      }
      blocks.push(
        <ol key={`ol-${key}`}>
          {items.map((item, itemIndex) => (
            <li key={`li-${itemIndex}`}>{renderInline(item)}</li>
          ))}
        </ol>,
      );
      key += 1;
      continue;
    }

    if (/^\s*>\s?/.test(line)) {
      const quoteLines: string[] = [];
      while (index < lines.length && /^\s*>\s?/.test(lines[index])) {
        quoteLines.push(lines[index].replace(/^\s*>\s?/, ''));
        index += 1;
      }
      blocks.push(
        <blockquote key={`quote-${key}`}>
          <p>{renderInline(quoteLines.join(' '))}</p>
        </blockquote>,
      );
      key += 1;
      continue;
    }

    const paragraphLines = [line];
    index += 1;
    while (index < lines.length && lines[index].trim() && !isBlockStart(lines[index])) {
      paragraphLines.push(lines[index]);
      index += 1;
    }
    blocks.push(<p key={`p-${key}`}>{renderInline(paragraphLines.join(' '))}</p>);
    key += 1;
  }

  return <div className="docs-markdown">{blocks}</div>;
};
