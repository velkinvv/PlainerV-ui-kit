import { useMemo, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { Button, ButtonVariant, Card, CardVariant, Size } from '@velkinvv/plainerv';
import { CodeBlock } from './CodeBlock';
import { ExampleContent } from './ExampleContent';
import { InlineMarkup } from './InlineMarkup';
import { InteractiveControls } from './InteractiveControls';
import {
  applyInteractiveControls,
  getInitialInteractiveValues,
  type InteractiveExampleConfig,
  type InteractiveValues,
} from '../lib/interactive';

export type ShowcaseExample = {
  id: string;
  title: string;
  description?: string;
  code?: string;
  showCode?: boolean;
  interactive?: InteractiveExampleConfig;
  storybook?: { file: string; exportName: string };
};

type ExamplesShowcaseProps = {
  examples: readonly ShowcaseExample[];
  archived?: boolean;
  version?: string;
  componentSlug?: string;
  deferredHeight?: number;
};

export const ExamplesShowcase = ({
  examples,
  archived = false,
  version,
  componentSlug,
  deferredHeight,
}: ExamplesShowcaseProps) => {
  const [activeId, setActiveId] = useState(() => examples[0]?.id ?? '');
  const [isCodeOpen, setIsCodeOpen] = useState(false);
  const [controlValues, setControlValues] = useState<Record<string, InteractiveValues>>({});
  const [editedCodes, setEditedCodes] = useState<Record<string, string>>({});

  const activeIndex = useMemo(() => {
    const index = examples.findIndex((example) => example.id === activeId);
    return index >= 0 ? index : 0;
  }, [activeId, examples]);

  const activeExample = examples[activeIndex];

  if (!activeExample) {
    return null;
  }

  const interactive = archived ? undefined : activeExample.interactive;
  const interactiveValues = interactive
    ? controlValues[activeExample.id] ?? getInitialInteractiveValues(interactive.controls)
    : null;
  const generatedCode =
    interactive && interactiveValues
      ? applyInteractiveControls(
          interactive.baseCode,
          interactive.componentName,
          interactive.controls,
          interactiveValues,
        )
      : activeExample.code;
  const displayCode = editedCodes[activeExample.id] ?? generatedCode;

  const canShowCode = Boolean(displayCode) && activeExample.showCode !== false;

  const handleControlChange = (prop: string, value: string | boolean) => {
    if (!interactive) return;
    setControlValues((previous) => {
      const base =
        previous[activeExample.id] ?? getInitialInteractiveValues(interactive.controls);
      return {
        ...previous,
        [activeExample.id]: { ...base, [prop]: value },
      };
    });
    setEditedCodes((previous) => {
      if (!(activeExample.id in previous)) return previous;
      const next = { ...previous };
      delete next[activeExample.id];
      return next;
    });
  };

  const handleCodeChange = (code: string) => {
    setEditedCodes((previous) => ({ ...previous, [activeExample.id]: code }));
  };

  const handleSelect = (exampleId: string) => {
    if (exampleId === activeExample.id) {
      return;
    }

    setActiveId(exampleId);
    setIsCodeOpen(false);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const offset = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (offset === 0 || examples.length === 0) {
      return;
    }

    event.preventDefault();
    const nextIndex = (index + offset + examples.length) % examples.length;
    const nextExample = examples[nextIndex];
    if (!nextExample) {
      return;
    }

    handleSelect(nextExample.id);
    document.getElementById(`docs-example-tab-${nextExample.id}`)?.focus();
  };

  return (
    <div className="docs-showcase">
      <div className="docs-example-tabs" role="tablist" aria-label="Варианты примеров">
        {examples.map((example, index) => {
          const isActive = example.id === activeExample.id;

          return (
            <button
              key={example.id}
              type="button"
              role="tab"
              id={`docs-example-tab-${example.id}`}
              aria-selected={isActive}
              aria-controls={`docs-example-panel-${example.id}`}
              tabIndex={isActive ? 0 : -1}
              data-example-tab={example.id}
              className={`docs-example-tab${isActive ? ' is-active' : ''}`}
              style={{ '--tab-index': index } as CSSProperties}
              onClick={() => handleSelect(example.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              <span className="docs-example-tab-label">{example.title}</span>
            </button>
          );
        })}
      </div>

      <div className="docs-example-card-shell">
        <Card
          fullWidth
          variant={CardVariant.OUTLINED}
          className="docs-example-card"
          data-example-id={activeExample.id}
          data-example-archived={archived ? 'true' : undefined}
        >
          <div className="docs-example-card-head">
            <div className="docs-example-card-caption">
              <h3 className="docs-example-card-title">{activeExample.title}</h3>
              {activeExample.description ? (
                <p className="docs-example-card-description">
                  <InlineMarkup text={activeExample.description} />
                </p>
              ) : null}
            </div>
          </div>

          <div
            key={activeExample.id}
            id={`docs-example-panel-${activeExample.id}`}
            role="tabpanel"
            aria-labelledby={`docs-example-tab-${activeExample.id}`}
            className="docs-example-panel"
          >
            <ExampleContent
              exampleId={activeExample.id}
              title={activeExample.title}
              code={displayCode}
              showCode={activeExample.showCode}
              mode="preview"
              archived={archived}
              version={version}
              componentSlug={componentSlug}
              deferredHeight={deferredHeight}
              storybook={activeExample.storybook}
            />
          </div>

          {interactive && interactiveValues ? (
            <InteractiveControls
              controls={interactive.controls}
              values={interactiveValues}
              onChange={handleControlChange}
            />
          ) : null}

          {canShowCode ? (
            <div className="docs-example-code-section">
              <div className="docs-example-code-toggle">
                <Button
                  size={Size.SM}
                  variant={ButtonVariant.OUTLINE}
                  aria-expanded={isCodeOpen}
                  aria-controls={`docs-example-code-${activeExample.id}`}
                  onClick={() => setIsCodeOpen((open) => !open)}
                >
                  {isCodeOpen ? 'Скрыть код' : 'Показать код'}
                </Button>
              </div>

              {isCodeOpen ? (
                <div id={`docs-example-code-${activeExample.id}`} className="docs-example-code">
                  <CodeBlock code={displayCode ?? ''} onChange={handleCodeChange} />
                </div>
              ) : null}
            </div>
          ) : null}
        </Card>
      </div>
    </div>
  );
};
