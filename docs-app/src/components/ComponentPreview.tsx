import { useState } from 'react';
import { Card, CardVariant, SegmentedControl, Size } from '@velkinvv/plainerv';
import { ExampleContent } from './ExampleContent';
import { InlineMarkup } from './InlineMarkup';

type ComponentPreviewProps = {
  exampleId?: string;
  title: string;
  description?: string;
  code?: string;
  showCode?: boolean;
  deferredHeight?: number;
};

export const ComponentPreview = ({
  exampleId,
  title,
  description,
  code,
  showCode = true,
  deferredHeight,
}: ComponentPreviewProps) => {
  const [mode, setMode] = useState<'preview' | 'code'>('preview');
  const canShowCode = Boolean(code) && showCode;

  return (
    <div className="docs-example-card-shell">
      <Card
        fullWidth
        variant={CardVariant.OUTLINED}
        className="docs-example-card docs-variant-card"
        data-example-id={exampleId}
      >
        <div className="docs-example-card-head">
          <div className="docs-example-card-caption">
            <h3 className="docs-example-card-title">{title}</h3>
            {description ? (
              <p className="docs-example-card-description">
                <InlineMarkup text={description} />
              </p>
            ) : null}
          </div>

          {canShowCode ? (
            <SegmentedControl
              className="docs-preview-toggle"
              size={Size.SM}
              ariaLabel={`${title} view mode`}
              value={mode}
              options={[
                { value: 'preview', label: 'Результат' },
                { value: 'code', label: 'Код' },
              ]}
              onChange={(nextValue) => setMode(nextValue as 'preview' | 'code')}
            />
          ) : null}
        </div>

        <div key={mode} className="docs-example-panel">
          <ExampleContent
            exampleId={exampleId ?? title}
            title={title}
            code={code}
            showCode={showCode}
            mode={mode}
            deferredHeight={deferredHeight}
          />
        </div>
      </Card>
    </div>
  );
};
