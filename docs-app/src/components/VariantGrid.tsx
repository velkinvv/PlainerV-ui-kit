import { ComponentPreview } from './ComponentPreview';

type VariantItem = {
  readonly id: string;
  readonly title: string;
  readonly code?: string;
  readonly description?: string;
};

type VariantGroup = {
  readonly id: string;
  readonly title: string;
  readonly columns?: number;
  readonly items: readonly VariantItem[];
};

type VariantGridProps = {
  group: VariantGroup;
};

export const VariantGrid = ({ group }: VariantGridProps) => {
  const columns = Math.max(1, Math.min(group.columns ?? 3, 4));

  return (
    <section className="docs-variants-section">
      <h2>{group.title}</h2>
      <div
        className="docs-variants-grid"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {group.items.map((item) => (
          <ComponentPreview
            key={item.id}
            exampleId={item.id}
            title={item.title}
            description={item.description}
            code={item.code}
          />
        ))}
      </div>
    </section>
  );
};
