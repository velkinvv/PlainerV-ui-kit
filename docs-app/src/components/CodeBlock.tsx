import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import { Editor } from 'react-live';
import { ButtonVariant, Icon, IconButton, IconSize, Size } from '@velkinvv/plainerv';

type CodeBlockProps = {
  code: string;
  editable?: boolean;
  onChange?: (code: string) => void;
};

const FONT_SIZE_STORAGE_KEY = 'docs-code-font-size';
const FONT_SIZE_EVENT = 'docs-code-font-size-change';
const DEFAULT_FONT_SIZE = 14;
const MIN_FONT_SIZE = 10;
const MAX_FONT_SIZE = 24;

const normalizeCode = (code: string) => code.replace(/\n+$/g, '');
const clampFontSize = (value: number) =>
  Math.min(MAX_FONT_SIZE, Math.max(MIN_FONT_SIZE, value));

const readStoredFontSize = () => {
  if (typeof window === 'undefined') return DEFAULT_FONT_SIZE;
  try {
    const stored = Number(window.localStorage.getItem(FONT_SIZE_STORAGE_KEY));
    return Number.isFinite(stored) && stored > 0 ? clampFontSize(stored) : DEFAULT_FONT_SIZE;
  } catch {
    return DEFAULT_FONT_SIZE;
  }
};

const useCodeFontSize = () => {
  const [fontSize, setFontSize] = useState(DEFAULT_FONT_SIZE);

  useEffect(() => {
    setFontSize(readStoredFontSize());

    const handleChange = (event: Event) => {
      const detail = (event as CustomEvent<number>).detail;
      if (typeof detail === 'number') setFontSize(clampFontSize(detail));
    };

    window.addEventListener(FONT_SIZE_EVENT, handleChange);
    return () => window.removeEventListener(FONT_SIZE_EVENT, handleChange);
  }, []);

  const changeFontSize = useCallback((nextFontSize: number) => {
    const next = clampFontSize(nextFontSize);
    setFontSize(next);
    try {
      window.localStorage.setItem(FONT_SIZE_STORAGE_KEY, String(next));
    } catch {
      // localStorage может быть недоступен — размер просто не запомнится.
    }
    window.dispatchEvent(new CustomEvent(FONT_SIZE_EVENT, { detail: next }));
  }, []);

  return [fontSize, changeFontSize] as const;
};

export const CodeBlock = ({ code, editable = true, onChange }: CodeBlockProps) => {
  const [copied, setCopied] = useState(false);
  const [value, setValue] = useState(() => normalizeCode(code));
  const [fontSize, changeFontSize] = useCodeFontSize();

  useEffect(() => {
    setValue(normalizeCode(code));
  }, [code]);

  const handleChange = (nextCode: string) => {
    setValue(nextCode);
    onChange?.(nextCode);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(normalizeCode(value));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="docs-code-block"
      style={{ '--docs-code-font-size': `${fontSize}px` } as CSSProperties}
    >
      <div className="docs-code-actions">
        <IconButton
          variant={ButtonVariant.GHOST}
          size={Size.SM}
          aria-label="Уменьшить шрифт кода"
          icon={<Icon name="IconExMinus" size={IconSize.SM} color="#e6edf3" />}
          showTooltip
          tooltipText="Уменьшить шрифт"
          disabled={fontSize <= MIN_FONT_SIZE}
          onClick={() => changeFontSize(fontSize - 1)}
        />
        <IconButton
          variant={ButtonVariant.GHOST}
          size={Size.SM}
          aria-label="Увеличить шрифт кода"
          icon={<Icon name="IconExPlus" size={IconSize.SM} color="#e6edf3" />}
          showTooltip
          tooltipText="Увеличить шрифт"
          disabled={fontSize >= MAX_FONT_SIZE}
          onClick={() => changeFontSize(fontSize + 1)}
        />
        <IconButton
          variant={ButtonVariant.GHOST}
          size={Size.SM}
          aria-label="Копировать код"
          data-copied={copied ? 'true' : undefined}
          icon={<Icon name="IconExCopy" size={IconSize.SM} color="#e6edf3" />}
          showTooltip
          tooltipText="Копировать"
          onClick={handleCopy}
        />
      </div>

      <Editor
        className="docs-code-editor"
        code={value}
        language="tsx"
        disabled={!editable}
        onChange={handleChange}
      />
    </div>
  );
};
