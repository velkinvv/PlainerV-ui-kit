import {
  Component,
  createElement,
  useEffect,
  useMemo,
  useState,
  type ComponentType,
  type ErrorInfo,
  type ReactNode,
} from 'react';
import { Alert } from '@velkinvv/plainerv';
import { storybookStoryLoaders } from '../generated/storybook-registry';

export type StorybookExampleRef = {
  file: string;
  exportName: string;
};

type StorybookStoryArgs = Record<string, unknown>;

type StorybookContext = {
  id: string;
  title?: string;
  name: string;
  args: StorybookStoryArgs;
  parameters: Record<string, unknown>;
  globals: Record<string, unknown>;
  component?: ComponentType<StorybookStoryArgs>;
  argTypes?: Record<string, unknown>;
};

type StorybookDecorator = (
  story: ComponentType<Record<string, never>>,
  context: StorybookContext,
) => ReactNode;

type StorybookStoryObject = {
  name?: string;
  args?: StorybookStoryArgs;
  render?: (args: StorybookStoryArgs, context: StorybookContext) => ReactNode;
  parameters?: Record<string, unknown>;
  decorators?: StorybookDecorator[];
};

type StorybookMetaObject = {
  title?: string;
  component?: ComponentType<StorybookStoryArgs>;
  args?: StorybookStoryArgs;
  argTypes?: Record<string, unknown>;
  parameters?: Record<string, unknown>;
  decorators?: StorybookDecorator[];
};

type StorybookModule = {
  default?: StorybookMetaObject;
  [exportName: string]: unknown;
};

type StorybookPreviewProps = {
  story: StorybookExampleRef;
};

const resolveStoryLayout = (
  story: StorybookStoryObject,
  meta: StorybookMetaObject,
): string => {
  const storyLayout = story.parameters?.layout;
  if (typeof storyLayout === 'string') return storyLayout;
  const metaLayout = meta.parameters?.layout;
  if (typeof metaLayout === 'string') return metaLayout;
  return 'padded';
};

const buildStoryComponent = (
  module: StorybookModule,
  exportName: string,
): { Component: ComponentType; layout: string } => {
  const meta = module.default ?? {};
  const story = module[exportName] as StorybookStoryObject | undefined;

  if (!story || typeof story !== 'object') {
    throw new Error(
      `В истории ${meta.title ?? 'component'} не найден экспорт "${exportName}".`,
    );
  }

  const args: StorybookStoryArgs = {
    ...(meta.args ?? {}),
    ...(story.args ?? {}),
  };
  const parameters = {
    ...(meta.parameters ?? {}),
    ...(story.parameters ?? {}),
  };
  const context: StorybookContext = {
    id: `${meta.title ?? 'story'}--${exportName.toLowerCase()}`,
    title: meta.title,
    name: story.name ?? exportName,
    args,
    parameters,
    globals: {},
    component: meta.component,
    argTypes: meta.argTypes,
  };

  const BaseStory: ComponentType = () => {
    if (typeof story.render === 'function') {
      return story.render(args, context) as ReactNode;
    }
    if (meta.component) {
      return createElement(meta.component, args);
    }
    return null;
  };

  const decorators = [...(meta.decorators ?? []), ...(story.decorators ?? [])];
  let Current: ComponentType = BaseStory;

  for (const decorator of [...decorators].reverse()) {
    const Inner: ComponentType = Current;
    const StorySlot: ComponentType<Record<string, never>> = () =>
      createElement(Inner) as ReactNode;
    const Decorated: ComponentType = () => decorator(StorySlot, context) as ReactNode;
    Current = Decorated;
  }

  return { Component: Current, layout: resolveStoryLayout(story, meta) };
};

class StorybookErrorBoundary extends Component<
  { children: ReactNode },
  { message: string | null }
> {
  state = { message: null as string | null };

  static getDerivedStateFromError(error: unknown) {
    return { message: error instanceof Error ? error.message : String(error) };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    void info;
    void error;
  }

  render() {
    if (this.state.message) {
      return (
        <Alert severity="warning" variant="outlined">
          Не удалось показать пример из Storybook: {this.state.message}
        </Alert>
      );
    }

    return this.props.children;
  }
}

const StorybookStoryPreview = ({ story }: StorybookPreviewProps) => {
  const [module, setModule] = useState<StorybookModule | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setModule(null);
    setError(null);

    const loader = storybookStoryLoaders[story.file];
    if (!loader) {
      setError(`Файл истории не найден: ${story.file}`);
      return;
    }

    loader()
      .then((loaded) => {
        if (!cancelled) setModule(loaded as StorybookModule);
      })
      .catch((loadError: unknown) => {
        if (!cancelled) {
          setError(loadError instanceof Error ? loadError.message : String(loadError));
        }
      });

    return () => {
      cancelled = true;
    };
  }, [story.file]);

  const built = useMemo(() => {
    if (!module) return null;
    try {
      return buildStoryComponent(module, story.exportName);
    } catch (buildError) {
      return {
        error: buildError instanceof Error ? buildError.message : String(buildError),
      };
    }
  }, [module, story.exportName]);

  if (error) {
    return (
      <Alert severity="warning" variant="outlined">
        Не удалось загрузить историю Storybook: {error}
      </Alert>
    );
  }

  if (!built) {
    return (
      <Alert severity="info" variant="outlined">
        Пример из Storybook загружается...
      </Alert>
    );
  }

  if ('error' in built) {
    return (
      <Alert severity="warning" variant="outlined">
        Не удалось показать пример из Storybook: {built.error}
      </Alert>
    );
  }

  const { Component, layout } = built;

  return (
    <div className={`docs-storybook-preview docs-storybook-layout-${layout}`}>
      <StorybookErrorBoundary>
        <Component />
      </StorybookErrorBoundary>
    </div>
  );
};

export default StorybookStoryPreview;
