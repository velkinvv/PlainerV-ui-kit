import {
  lazy,
  Suspense,
  type ComponentType,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  Breadcrumb,
  type BreadcrumbItem,
  ButtonVariant,
  Card,
  List,
  Link as KitLink,
  LinkMode,
  NavigationMenu,
  NavigationMenuActiveAppearance,
  NavigationMenuItem,
  SegmentedControl,
  Size,
  ThemeMode,
  ThemeProvider,
  builtinThemeCatalog,
} from '@velkinvv/plainerv';
import styled from 'styled-components';
import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom';
import docsVersioning from '../docs-versioning.config.json';
import { ClientOnly } from './components/ClientOnly';
import { DocsSearch } from './components/DocsSearch';
import { VersionSwitcher } from './components/VersionSwitcher';
import { InlineMarkup } from './components/InlineMarkup';
import { MarkdownContent } from './components/MarkdownContent';
import { ExamplesShowcase } from './components/ExamplesShowcase';
import { MdxProviders } from './components/MdxComponents';
import { ComponentStatusBadge } from './components/ComponentStatusBadge';
import { VariantGrid } from './components/VariantGrid';
import { PropsTable } from './components/PropsTable';
import { VersionPropsTable } from './components/VersionPropsTable';
import { ThemeSettingsPopover } from './components/ThemeSettingsPopover';
import { ThemeRadiusProvider } from './components/ThemeRadiusProvider';
import { DEFAULT_RADIUS_PRESET, type RadiusPreset } from './lib/themeRadius';
import { isLiveVersion } from './versioning';
import { contentManifest } from './generated/content-manifest';
import { docsManifest } from './generated/docs-manifest';

const Playground = lazy(() =>
  import('./components/Playground').then(({ Playground: PlaygroundComponent }) => ({
    default: PlaygroundComponent,
  })),
);

type DocsRouteParams = {
  locale?: string;
  platform?: string;
  version?: string;
  slug?: string;
};

const DocsShell = styled.div`
  width: 100%;
  max-width: none;
  margin: 0 auto;
  padding: clamp(12px, 2vw, 28px) clamp(12px, 2.5vw, 40px);
  box-sizing: border-box;
`;

const DocsToolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;

  @media (max-width: 640px) {
    flex-wrap: wrap;
  }
`;

const DocsLayout = styled.div`
  display: grid;
  grid-template-columns: clamp(220px, 18vw, 300px) minmax(0, 1fr);
  gap: clamp(16px, 1.6vw, 28px);
  align-items: start;

  @media (max-width: 980px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const SidebarRoot = styled.aside`
  position: sticky;
  top: 16px;
  display: grid;
  gap: 14px;
  min-width: 0;
  max-height: calc(100vh - 40px);
  overflow: auto;
  padding-right: 6px;

  @media (max-width: 980px) {
    position: static;
    max-height: none;
    max-width: 100%;
    overflow-x: auto;
    border: 1px solid rgba(127, 127, 127, 0.25);
    border-radius: 12px;
    padding: 12px;
  }
`;

const DocsMainStyled = styled.main`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  min-width: 0;
`;

/**
 * `pagefind.yml` индексирует только `root_selector: main`, поэтому фильтр локали
 * и исключение архивных версий обязаны стоять на самом `<main>`: атрибуты выше
 * (например, на `#root`) индексатор не видит.
 */
const DocsMain = ({ children, className }: { children: ReactNode; className?: string }) => {
  const params = useParams<DocsRouteParams>();
  const routeState = resolveRouteState(params);

  if (!isLiveVersion(routeState.platform, routeState.version)) {
    return (
      <DocsMainStyled className={className} data-pagefind-ignore="all">
        {children}
      </DocsMainStyled>
    );
  }

  return (
    <DocsMainStyled className={className} data-pagefind-filter={`locale:${routeState.locale}`}>
      {children}
    </DocsMainStyled>
  );
};

type DocsBreadcrumbEntry = {
  id: string;
  label: ReactNode;
  to?: string;
};

/**
 * Хлебные крошки на компоненте кита: `href` остаётся в разметке для краулеров
 * и открытия в новой вкладке, а обычный клик ведём клиентским роутером.
 */
const DocsBreadcrumbs = ({ items }: { items: DocsBreadcrumbEntry[] }) => {
  const navigate = useNavigate();
  const baseUrl = import.meta.env.BASE_URL.replace(/\/+$/, '');

  const breadcrumbItems: BreadcrumbItem[] = items.map((item) => {
    if (!item.to) {
      return { id: item.id, label: item.label };
    }

    const to = item.to;

    return {
      id: item.id,
      label: item.label,
      href: `${baseUrl}${to}`,
      onClick: (event) => {
        if (
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          event.button !== 0
        ) {
          return;
        }

        event.preventDefault();
        navigate(to);
      },
    };
  });

  return (
    <Breadcrumb
      className="docs-breadcrumbs"
      ariaLabel="Хлебные крошки"
      items={breadcrumbItems}
    />
  );
};

const defaultLocale =
  docsVersioning.locales.find((locale) => locale.default)?.id ??
  docsVersioning.locales[0]?.id ??
  'ru';
const defaultPlatform = docsVersioning.platforms[0]?.id ?? 'web';
const defaultVersion = docsVersioning.platforms[0]?.defaultVersionId ?? 'latest';
const supportedLocales = new Set(docsVersioning.locales.map((locale) => locale.id));
const supportedPlatforms = new Set(docsVersioning.platforms.map((platform) => platform.id));

const mdxModules = import.meta.glob('../content/docs/*/web/*/*.mdx') as Record<
  string,
  () => Promise<{ default: ComponentType }>
>;

const resolveMdxModuleLoader = (locale: string, version: string, slug: string) => {
  const modulePath = `../content/docs/${locale}/web/${version}/${slug}.mdx`;
  if (!Object.prototype.hasOwnProperty.call(mdxModules, modulePath)) {
    return null;
  }

  const loader = mdxModules[modulePath];
  return typeof loader === 'function' ? loader : null;
};

const resolveVersionIds = (platformId: string): string[] => {
  const platform = docsVersioning.platforms.find((item) => item.id === platformId);
  return platform ? platform.versions.map((version) => version.id) : [];
};

const resolveRouteState = (params: DocsRouteParams) => {
  const locale = params.locale ?? defaultLocale;
  const platform = params.platform ?? defaultPlatform;
  const version = params.version ?? defaultVersion;

  const versions = resolveVersionIds(platform);
  const isValid =
    supportedLocales.has(locale) && supportedPlatforms.has(platform) && versions.includes(version);

  return {
    locale,
    platform,
    version,
    versions,
    isValid,
  };
};

const selectGuides = (locale: string, platform: string, version: string) =>
  contentManifest.guides.filter(
    (guide) => guide.locale === locale && guide.platform === platform && guide.version === version,
  );

const GlobalLanguageSwitcher = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const segments = location.pathname.split('/').filter(Boolean);
  const currentLocale = supportedLocales.has(segments[0] ?? '') ? segments[0] : defaultLocale;

  const handleLocaleChange = (nextLocale: string) => {
    if (nextLocale === currentLocale) {
      return;
    }

    if (!supportedLocales.has(segments[0] ?? '')) {
      navigate(`/${nextLocale}/${defaultPlatform}/${defaultVersion}`);
      return;
    }

    const rest = segments.slice(1);
    const suffix = rest.length > 0 ? `/${rest.join('/')}` : `/${defaultPlatform}/${defaultVersion}`;
    navigate(`/${nextLocale}${suffix}`);
  };

  return (
    <div className="docs-switcher-group">
      <SegmentedControl
        size={Size.SM}
        ariaLabel="Язык документации"
        value={currentLocale}
        options={docsVersioning.locales.map((item) => ({
          value: item.id,
          label: item.label,
        }))}
        onChange={(nextValue) => handleLocaleChange(String(nextValue))}
      />
    </div>
  );
};

const GlobalVersionSwitcher = () => {
  const location = useLocation();
  const segments = location.pathname.split('/').filter(Boolean);
  const hasRoute = supportedLocales.has(segments[0] ?? '');
  const platform =
    hasRoute && supportedPlatforms.has(segments[1] ?? '') ? segments[1] : defaultPlatform;
  const versions = resolveVersionIds(platform);
  const version = hasRoute && versions.includes(segments[2] ?? '') ? segments[2] : defaultVersion;
  const routeSuffix = hasRoute && segments.length > 3 ? `/${segments.slice(3).join('/')}` : '';

  return (
    <VersionSwitcher
      locale={hasRoute ? segments[0] : defaultLocale}
      platform={platform}
      version={version}
      routeSuffix={routeSuffix}
      bare
    />
  );
};

const DocsSidebar = ({
  locale,
  platform,
  version,
  activeSlug,
  activeGuideSlug,
}: {
  locale: string;
  platform: string;
  version: string;
  activeSlug?: string;
  activeGuideSlug?: string;
}) => {
  const navigate = useNavigate();
  const guides = selectGuides(locale, platform, version);
  const baseUrl = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const basePath = `${baseUrl}/${locale}/${platform}/${version}`;
  const activeId = activeGuideSlug ? `guide:${activeGuideSlug}` : (activeSlug ?? null);

  // Клик по любой ссылке меню (на любом уровне вложенности) ведём роутером:
  // href остаётся в разметке для краулеров и «открыть в новой вкладке».
  const handleSidebarClick = (event: ReactMouseEvent<HTMLElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const anchor = (event.target as HTMLElement).closest('a');

    if (!(anchor instanceof HTMLAnchorElement)) {
      return;
    }

    const href = anchor.getAttribute('href');

    if (!href?.startsWith('/')) {
      return;
    }

    event.preventDefault();
    navigate(href.startsWith(baseUrl) ? href.slice(baseUrl.length) || '/' : href);
  };

  return (
    <SidebarRoot onClick={handleSidebarClick}>
      <NavigationMenu
        activeId={activeId}
        aria-label="Навигация по документации"
        activeAppearance={NavigationMenuActiveAppearance.HIGHLIGHTED}
      >
        {guides.length > 0 ? (
          <NavigationMenuItem
            id="docs-guides"
            label="Руководства"
            badge={guides.length}
            items={guides.map((guide) => ({
              id: `guide:${guide.slug}`,
              label: guide.title,
              href: `${basePath}/guides/${guide.slug}`,
            }))}
          />
        ) : null}

        {docsManifest.groups.map((group) => {
          const items = group.items
            .map((slug) => docsManifest.components.find((component) => component.slug === slug))
            .filter((component): component is (typeof docsManifest.components)[number] =>
              Boolean(component),
            )
            .map((component) => ({
              id: component.slug,
              label: component.name,
              href: `${basePath}/components/${component.slug}`,
            }));

          if (items.length === 0) {
            return null;
          }

          return (
            <NavigationMenuItem
              key={group.id}
              id={group.id}
              label={group.title}
              badge={items.length}
              items={items}
            />
          );
        })}
      </NavigationMenu>
    </SidebarRoot>
  );
};

const ComponentListPage = () => {
  const params = useParams<DocsRouteParams>();
  const routeState = resolveRouteState(params);

  if (!routeState.isValid) {
    return <Navigate to={`/${defaultLocale}/${defaultPlatform}/${defaultVersion}`} replace />;
  }

  const guides = selectGuides(routeState.locale, routeState.platform, routeState.version);
  const components = docsManifest.components;

  return (
    <DocsLayout>
      <DocsSidebar
        locale={routeState.locale}
        platform={routeState.platform}
        version={routeState.version}
      />

      <DocsMain>
        <section className="docs-hero">
          <span className="docs-hero-glow" aria-hidden="true" />

          <span className="docs-hero-eyebrow">UI Kit · Documentation</span>
          <h1 className="docs-hero-title">PlainerV Docs</h1>
          <p className="docs-hero-lead">
            Компоненты, живые примеры и токены темы. Открытая версия{' '}
            <strong>{routeState.version}</strong> · {routeState.locale.toUpperCase()}
          </p>

          <div className="docs-hero-links">
            <KitLink
              mode={LinkMode.BUTTON}
              href="https://github.com/velkinvv/PlainerV-ui-kit"
              target="_blank"
              rel="noreferrer"
              variant={ButtonVariant.SECONDARY}
              size={Size.SM}
            >
              Репозиторий GitHub
            </KitLink>
            <KitLink
              mode={LinkMode.BUTTON}
              href="https://www.npmjs.com/package/@velkinvv/plainerv"
              target="_blank"
              rel="noreferrer"
              variant={ButtonVariant.SECONDARY}
              size={Size.SM}
            >
              Пакет в npm
            </KitLink>
          </div>

          <dl className="docs-hero-stats">
            <div className="docs-hero-stat">
              <dt>Компоненты</dt>
              <dd>{components.length}</dd>
            </div>
            <div className="docs-hero-stat">
              <dt>Группы</dt>
              <dd>{docsManifest.groups.length}</dd>
            </div>
            <div className="docs-hero-stat">
              <dt>Руководства</dt>
              <dd>{guides.length}</dd>
            </div>
          </dl>
        </section>

        {guides.length > 0 ? (
          <section className="docs-section">
            <div className="docs-section-head">
              <h2>Руководства</h2>
              <span className="docs-section-count">{guides.length}</span>
            </div>

            <div className="docs-card-grid">
              {guides.map((guide, index) => (
                <Link
                  key={`guide-${guide.slug}`}
                  to={`/${routeState.locale}/${routeState.platform}/${routeState.version}/guides/${guide.slug}`}
                  className="docs-tile docs-tile--guide"
                  style={{ '--tile-index': index } as unknown as CSSProperties}
                >
                  <Card className="docs-tile-card" fullWidth hoverable clickable>
                    <span className="docs-tile-icon" aria-hidden="true">
                      §
                    </span>
                    <span className="docs-tile-body">
                      <span className="docs-tile-title">{guide.title}</span>
                      <span className="docs-tile-text">{guide.description || guide.slug}</span>
                    </span>
                    <span className="docs-tile-arrow" aria-hidden="true">
                      →
                    </span>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        <section className="docs-section">
          <div className="docs-section-head">
            <h2>Компоненты</h2>
            <span className="docs-section-count">{components.length}</span>
          </div>

          <div className="docs-groups">
            {docsManifest.groups.map((group) => {
              const groupComponents = group.items
                .map((slug) => components.find((component) => component.slug === slug))
                .filter((component): component is (typeof components)[number] =>
                  Boolean(component),
                );

              if (groupComponents.length === 0) {
                return null;
              }

              return (
                <section key={group.id} className="docs-group-block">
                  <h3 className="docs-group-title">{group.title}</h3>

                  <div className="docs-card-grid">
                    {groupComponents.map((component, index) => (
                      <Link
                        key={component.slug}
                        to={`/${routeState.locale}/${routeState.platform}/${routeState.version}/components/${component.slug}`}
                        className="docs-tile"
                        style={{ '--tile-index': index } as unknown as CSSProperties}
                      >
                        <Card className="docs-tile-card" fullWidth hoverable clickable>
                          <span className="docs-tile-body">
                            <span className="docs-tile-title">
                              {component.name}
                              <ComponentStatusBadge status={component.status} />
                            </span>
                            <span className="docs-tile-text">
                              <InlineMarkup text={component.description} />
                            </span>
                            <span className="docs-tile-meta">
                              {component.examples.length} примера · {component.props.items.length}{' '}
                              пропсов
                            </span>
                          </span>
                          <span className="docs-tile-arrow" aria-hidden="true">
                            →
                          </span>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </section>
      </DocsMain>
    </DocsLayout>
  );
};

const ComponentPage = () => {
  const params = useParams<DocsRouteParams>();
  const routeState = resolveRouteState(params);

  if (!routeState.isValid) {
    return <Navigate to={`/${defaultLocale}/${defaultPlatform}/${defaultVersion}`} replace />;
  }

  const component = docsManifest.components.find((item) => item.slug === params.slug);
  if (!component) {
    return (
      <Navigate to={`/${routeState.locale}/${routeState.platform}/${routeState.version}`} replace />
    );
  }

  const isArchived = !isLiveVersion(routeState.platform, routeState.version);

  return (
    <DocsLayout>
      <DocsSidebar
        locale={routeState.locale}
        platform={routeState.platform}
        version={routeState.version}
        activeSlug={component.slug}
      />

      <DocsMain>
        <DocsBreadcrumbs
          items={[
            {
              id: 'components',
              label: 'Компоненты',
              to: `/${routeState.locale}/${routeState.platform}/${routeState.version}`,
            },
            { id: 'group', label: component.group },
            { id: 'component', label: component.name },
          ]}
        />

        <header className="docs-component-hero">
          <span className="docs-component-hero-glow" aria-hidden="true" />
          <span className="docs-component-hero-eyebrow">UI Kit · {component.group}</span>
          <div className="docs-component-hero-title">
            <h1>{component.name}</h1>
            <ComponentStatusBadge status={component.status} />
          </div>
          <p className="docs-component-hero-lead">
            <InlineMarkup text={component.description} />
          </p>
          <dl className="docs-component-meta">
            <div className="docs-component-meta-item">
              <dt>Примеры</dt>
              <dd>{component.examples.length}</dd>
            </div>
            <div className="docs-component-meta-item">
              <dt>Пропсы</dt>
              <dd>{component.props?.items?.length ?? 0}</dd>
            </div>
          </dl>
        </header>

        {component.fullDescription ? (
          <section className="docs-section docs-component-description">
            <div className="docs-section-head">
              <h2>Описание</h2>
            </div>
            <div className="docs-props-card docs-markdown-card">
              <MarkdownContent source={component.fullDescription} />
            </div>
          </section>
        ) : null}

        {component.props ? (
          <section className="docs-section">
            <div className="docs-section-head">
              <h2>Пропсы</h2>
              <span className="docs-section-count">{component.props.items?.length ?? 0}</span>
            </div>
            <div className="docs-props-card">
              {isArchived ? (
                <VersionPropsTable
                  version={routeState.version}
                  componentSlug={component.slug}
                  fallbackItems={component.props.items ?? []}
                />
              ) : (
                <PropsTable items={component.props.items ?? []} />
              )}
            </div>
          </section>
        ) : null}

        <section className="docs-section">
          <div className="docs-section-head">
            <h2>Примеры</h2>
            <span className="docs-section-count">{component.examples.length}</span>
          </div>

          {isArchived ? (
            <div className="docs-archive-notice" role="note">
              Архивная версия {routeState.version}: примеры показаны статичными превью и кодом,
              Playground и переключатель тем доступны только в актуальной версии.
            </div>
          ) : null}

          <ExamplesShowcase
            key={component.slug}
            examples={component.examples}
            archived={isArchived}
            version={routeState.version}
            componentSlug={component.slug}
            deferredHeight={
              component.slug === 'datagrid' ? 420 : component.slug === 'dateinput' ? 240 : undefined
            }
          />
        </section>

        {isArchived ? null : (
          <section className="docs-section">
            <h2>Playground</h2>
            <ClientOnly
              fallback={
                <div className="docs-playground docs-playground-placeholder">
                  Интерактивный Playground загружается на клиенте.
                </div>
              }
            >
              <Suspense
                fallback={
                  <div className="docs-playground docs-playground-placeholder">
                    Загрузка интерактивного Playground.
                  </div>
                }
              >
                <Playground code={component.examples[0]?.code ?? ''} />
              </Suspense>
            </ClientOnly>
          </section>
        )}

        {isArchived
          ? null
          : component.variants?.map((variantGroup) => (
              <VariantGrid key={variantGroup.id} group={variantGroup} />
            ))}
      </DocsMain>
    </DocsLayout>
  );
};

const GuidePage = () => {
  const params = useParams<DocsRouteParams>();
  const routeState = resolveRouteState(params);
  const [toc, setToc] = useState<Array<{ id: string; text: string; level: number }>>([]);
  const [activeHeadingId, setActiveHeadingId] = useState<string>('');

  const guides = selectGuides(routeState.locale, routeState.platform, routeState.version);
  const guideSlug = params.slug ?? '';
  const guide = guides.find((item) => item.slug === guideSlug) ?? null;
  const guideIndex = guide ? guides.findIndex((item) => item.slug === guide.slug) : -1;
  const previousGuide = guideIndex > 0 ? guides[guideIndex - 1] : null;
  const nextGuide =
    guideIndex >= 0 && guideIndex < guides.length - 1 ? guides[guideIndex + 1] : null;

  // Контент грузим через `lazy`, а не в `useEffect`: пререндер идёт потоковым
  // рендером с `onAllReady`, и только Suspense-граница даёт ему дождаться
  // MDX-чанка. С эффектом руководства навсегда оставались пустым SPA-шаблоном.
  const GuideContent = useMemo(() => {
    if (!routeState.isValid || !guide) {
      return null;
    }

    const loader = resolveMdxModuleLoader(routeState.locale, routeState.version, guide.slug);
    if (!loader) {
      return null;
    }

    return lazy(async () => {
      const module = await loader();
      return { default: module.default ?? (() => null) };
    });
  }, [routeState.isValid, routeState.locale, routeState.version, guide]);

  useEffect(() => {
    if (!guide || !GuideContent) {
      setToc([]);
      setActiveHeadingId('');
      return;
    }

    const root = document.querySelector('.docs-guide-content');
    if (!root) {
      setToc([]);
      return;
    }

    const headingElements = Array.from(root.querySelectorAll('h1, h2, h3')) as HTMLElement[];
    const items = headingElements.map((heading, index) => {
      const fallbackId = `section-${index + 1}`;
      if (!heading.id) {
        heading.id = fallbackId;
      }

      return {
        id: heading.id,
        text: heading.textContent?.trim() || fallbackId,
        level: Number(heading.tagName.slice(1)),
      };
    });

    setToc(items);
    setActiveHeadingId(items[0]?.id ?? '');
  }, [GuideContent, routeState.locale, routeState.platform, routeState.version, guide?.slug]);

  useEffect(() => {
    if (toc.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry && visibleEntry.target instanceof HTMLElement) {
          setActiveHeadingId(visibleEntry.target.id);
        }
      },
      {
        rootMargin: '-20% 0px -65% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    toc.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [toc]);

  if (!routeState.isValid) {
    return <Navigate to={`/${defaultLocale}/${defaultPlatform}/${defaultVersion}`} replace />;
  }

  if (!guide || !GuideContent) {
    return (
      <Navigate to={`/${routeState.locale}/${routeState.platform}/${routeState.version}`} replace />
    );
  }

  return (
    <DocsLayout>
      <DocsSidebar
        locale={routeState.locale}
        platform={routeState.platform}
        version={routeState.version}
        activeGuideSlug={guide.slug}
      />

      <DocsMain className="docs-guide-page">
        <DocsBreadcrumbs
          items={[
            {
              id: 'guides',
              label: 'Материалы',
              to: `/${routeState.locale}/${routeState.platform}/${routeState.version}`,
            },
            { id: 'guides-group', label: 'Guides' },
            { id: 'guide', label: guide.title },
          ]}
        />

        <Link
          className="docs-back"
          to={`/${routeState.locale}/${routeState.platform}/${routeState.version}`}
        >
          ← Все материалы
        </Link>

        <article className="docs-guide-content">
          <Suspense fallback={<p>Загрузка руководства…</p>}>
            <GuideContent />
          </Suspense>
        </article>

        {toc.length > 0 ? (
          <section className="docs-guide-toc" aria-label="Оглавление">
            <h2>Оглавление</h2>
            <List>
              {toc.map((item) => (
                <List.Item key={item.id} className={`docs-guide-toc-level-${item.level}`}>
                  <KitLink
                    href={`#${item.id}`}
                    className={item.id === activeHeadingId ? 'docs-guide-toc-link-active' : ''}
                  >
                    {item.text}
                  </KitLink>
                </List.Item>
              ))}
            </List>
          </section>
        ) : null}

        {previousGuide || nextGuide ? (
          <section className="docs-guide-pager">
            {previousGuide ? (
              <Link
                to={`/${routeState.locale}/${routeState.platform}/${routeState.version}/guides/${previousGuide.slug}`}
              >
                ← {previousGuide.title}
              </Link>
            ) : (
              <span />
            )}

            {nextGuide ? (
              <Link
                to={`/${routeState.locale}/${routeState.platform}/${routeState.version}/guides/${nextGuide.slug}`}
              >
                {nextGuide.title} →
              </Link>
            ) : (
              <span />
            )}
          </section>
        ) : null}
      </DocsMain>
    </DocsLayout>
  );
};

export const DocsAppContent = ({
  radius,
  onRadiusChange,
}: {
  radius: RadiusPreset;
  onRadiusChange: (radius: RadiusPreset) => void;
}) => (
  <DocsShell>
    <DocsToolbar>
      <DocsSearch fallbackLocale={defaultLocale} />
      <div className="docs-toolbar-actions">
        <GlobalLanguageSwitcher />
        <GlobalVersionSwitcher />
        <ThemeSettingsPopover radius={radius} onRadiusChange={onRadiusChange} />
      </div>
    </DocsToolbar>
    <MdxProviders>
      <Routes>
        <Route
          path="/"
          element={
            <Navigate to={`/${defaultLocale}/${defaultPlatform}/${defaultVersion}`} replace />
          }
        />
        <Route path="/:locale/:platform/:version" element={<ComponentListPage />} />
        <Route path="/:locale/:platform/:version/components/:slug" element={<ComponentPage />} />
        <Route path="/:locale/:platform/:version/guides/:slug" element={<GuidePage />} />
      </Routes>
    </MdxProviders>
  </DocsShell>
);

export const App = () => {
  const [radius, setRadius] = useState<RadiusPreset>(DEFAULT_RADIUS_PRESET);

  // ThemeProvider не принимает готовую тему: он выбирает режим из каталога.
  // Светлая/тёмная схема, оформление и скругления переключаются из поповера настроек темы.
  return (
    <ThemeProvider themes={builtinThemeCatalog} initialThemeMode={ThemeMode.light}>
      <ThemeRadiusProvider radius={radius}>
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/+$/, '')}>
          <DocsAppContent radius={radius} onRadiusChange={setRadius} />
        </BrowserRouter>
      </ThemeRadiusProvider>
    </ThemeProvider>
  );
};
