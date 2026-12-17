import { SegmentedControl, Select, Size, Switch } from '@velkinvv/plainerv';
import type { InteractiveControl, InteractiveValues } from '../lib/interactive';

type InteractiveControlsProps = {
  controls: readonly InteractiveControl[];
  values: InteractiveValues;
  onChange: (prop: string, value: string | boolean) => void;
};

export const InteractiveControls = ({
  controls,
  values,
  onChange,
}: InteractiveControlsProps) => (
  <div
    className="docs-interactive-controls"
    role="group"
    aria-label="Параметры интерактивного примера"
  >
    {controls.map((control) => {
      if (control.kind === 'enum') {
        const value = String(values[control.prop] ?? control.initial);
        const options = control.options.map((option) => ({
          label: option.label,
          value: option.value,
        }));

        return (
          <div className="docs-interactive-control" key={control.prop}>
            <span className="docs-interactive-control-label">{control.label}</span>
            {options.length <= 4 ? (
              <SegmentedControl
                size={Size.SM}
                ariaLabel={control.label}
                value={value}
                options={options}
                onChange={(nextValue) => {
                  if (typeof nextValue === 'string') {
                    onChange(control.prop, nextValue);
                  }
                }}
              />
            ) : (
              <Select
                size={Size.SM}
                autoWidth
                aria-label={control.label}
                options={options}
                value={value}
                onValueChange={(nextValue) => {
                  if (typeof nextValue === 'string') {
                    onChange(control.prop, nextValue);
                  }
                }}
              />
            )}
          </div>
        );
      }

      return (
        <div className="docs-interactive-control" key={control.prop}>
          <Switch
            size={Size.SM}
            label={control.label}
            labelPosition="left"
            checked={Boolean(values[control.prop])}
            onChange={(event) => onChange(control.prop, event.target.checked)}
          />
        </div>
      );
    })}
  </div>
);
