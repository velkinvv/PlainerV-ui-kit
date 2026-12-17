import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Alert } from '@velkinvv/plainerv';
import { getSnapshotDirectory } from '../versioning';
import { CodeBlock } from './CodeBlock';
import type { StorybookExampleRef } from './StorybookStoryPreview';

const InteractivePreview = lazy(() => import('./InteractivePreview'));
const StorybookStoryPreview = lazy(() => import('./StorybookStoryPreview'));

const DeferredStorybookPreview = ({
  story,
  deferredHeight,
}: {
  story: StorybookExampleRef;
  deferredHeight?: number;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="docs-preview-canvas"
      data-preview-canvas="true"
      data-storybook-preview="true"
      style={{ minHeight: deferredHeight ? `${deferredHeight}px` : undefined }}
    >
      {isVisible ? (
        <Suspense
          fallback={
            <Alert severity="info" variant="outlined">
              Пример из Storybook загружается...
            </Alert>
          }
        >
          <StorybookStoryPreview story={story} />
        </Suspense>
      ) : (
        <Alert severity="info" variant="outlined">
          Пример из Storybook загрузится при прокрутке.
        </Alert>
      )}
    </div>
  );
};

const DeferredInteractivePreview = ({
  code,
  deferredHeight,
}: {
  code: string;
  deferredHeight?: number;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="docs-preview-canvas"
      data-preview-canvas="true"
      style={{ minHeight: deferredHeight ? `${deferredHeight}px` : undefined }}
    >
      {isVisible ? (
        <Suspense
          fallback={
            <Alert severity="info" variant="outlined">
              Интерактивный предпросмотр загружается...
            </Alert>
          }
        >
          <InteractivePreview code={code} />
        </Suspense>
      ) : (
        <Alert severity="info" variant="outlined">
          Интерактивный предпросмотр загрузится при прокрутке.
        </Alert>
      )}
    </div>
  );
};

const ArchivedExampleSnapshot = ({
  version,
  componentSlug,
  exampleId,
  title,
  code,
}: {
  version: string;
  componentSlug: string;
  exampleId: string;
  title: string;
  code?: string;
}) => {
  const [isImageMissing, setIsImageMissing] = useState(false);
  const snapshotUrl = `${getSnapshotDirectory(version)}/${componentSlug}/${exampleId}.png`;

  if (isImageMissing) {
    return (
      <>
        <Alert severity="warning" variant="outlined">
          {code
            ? `Превью для версии ${version} не снято — ниже пример из актуальной версии кита.`
            : `Превью для версии ${version} не снято, код примера для неё недоступен.`}
        </Alert>
        {code ? <CodeBlock code={code} /> : null}
      </>
    );
  }

  return (
    <img
      className="docs-archived-preview"
      src={snapshotUrl}
      alt={`Превью примера «${title}», версия ${version}`}
      loading="lazy"
      onError={() => setIsImageMissing(true)}
    />
  );
};

export type ExampleContentProps = {
  exampleId: string;
  title: string;
  code?: string;
  showCode?: boolean;
  mode: 'preview' | 'code';
  archived?: boolean;
  version?: string;
  componentSlug?: string;
  deferredHeight?: number;
  storybook?: StorybookExampleRef;
};

export const ExampleContent = ({
  exampleId,
  title,
  code,
  showCode = true,
  mode,
  archived = false,
  version,
  componentSlug,
  deferredHeight,
  storybook,
}: ExampleContentProps) => {
  const canShowCode = Boolean(code) && showCode;

  if (mode === 'code' && canShowCode) {
    return <CodeBlock code={code ?? ''} />;
  }

  if (archived && version && componentSlug) {
    return (
      <ArchivedExampleSnapshot
        version={version}
        componentSlug={componentSlug}
        exampleId={exampleId}
        title={title}
        code={canShowCode ? code : undefined}
      />
    );
  }

  if (storybook) {
    return <DeferredStorybookPreview story={storybook} deferredHeight={deferredHeight} />;
  }

  if (canShowCode) {
    return <DeferredInteractivePreview code={code ?? ''} deferredHeight={deferredHeight} />;
  }

  return (
    <Alert severity="info" variant="outlined">
      Для этого примера код предпросмотра не задан.
    </Alert>
  );
};
