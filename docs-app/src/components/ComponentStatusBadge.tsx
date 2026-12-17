import { Size, Tag } from '@velkinvv/plainerv';

type ComponentStatusBadgeProps = {
  status: string;
};

type StatusColor = 'success' | 'info' | 'danger' | 'neutral';

const STATUS_LABELS: Record<string, string> = {
  stable: 'stable',
  beta: 'beta',
  deprecated: 'deprecated',
};

const STATUS_COLORS: Record<string, StatusColor> = {
  stable: 'success',
  beta: 'info',
  deprecated: 'danger',
};

/**
 * Статус компонента отдельной пилюлей `Tag`: версия уже показана
 * переключателем в шапке, поэтому в описании компонента она не дублируется.
 */
export const ComponentStatusBadge = ({ status }: ComponentStatusBadgeProps) => {
  const normalizedStatus = status.trim().toLowerCase();
  const label = STATUS_LABELS[normalizedStatus] ?? normalizedStatus;

  return (
    <span className="docs-status-tags">
      <Tag
        size={Size.SM}
        colorVariant={STATUS_COLORS[normalizedStatus] ?? 'neutral'}
        statusDisplay="marker"
        maxWidth="100%"
        tooltipWhenTruncated
      >
        {label}
      </Tag>
    </span>
  );
};
