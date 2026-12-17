import React, { forwardRef, useMemo, useState } from 'react';
import { clsx } from 'clsx';
import { ButtonVariant, type ButtonGroupProps } from '@/types/ui';
import { Size } from '@/types/sizes';
import { ButtonGroupRoot } from './ButtonGroup.style';

/**
 * Группа кнопок: общий `role="group"`, горизонталь или вертикаль, опционально склеенные границы (`attached`) по макету Figma.
 * @param props - Пропсы `ButtonGroupProps`.
 * @param ref - Ref на корневой `div`.
 */
export const ButtonGroup = forwardRef<HTMLDivElement, ButtonGroupProps>(
  (
    {
      children,
      orientation = 'horizontal',
      attached = false,
      size = Size.MD,
      attachedShape = 'segment',
      fullWidth = false,
      selectable = false,
      activeIndex,
      defaultActiveIndex = 0,
      onActiveIndexChange,
      activeButtonVariant = ButtonVariant.PRIMARY,
      inactiveButtonVariant = ButtonVariant.OUTLINE,
      role = 'group',
      ariaLabel,
      className,
    },
    ref,
  ) => {
    const [localActiveButtonIndex, setLocalActiveButtonIndex] = useState(defaultActiveIndex);
    const resolvedActiveButtonIndex =
      typeof activeIndex === 'number' ? activeIndex : localActiveButtonIndex;

    const preparedChildren = useMemo(() => {
      return React.Children.map(children, (childNode, childIndex) => {
        if (!React.isValidElement(childNode)) {
          return childNode;
        }

        type ButtonGroupChildProps = {
          onClick?: (event: React.MouseEvent<HTMLElement>) => void;
          variant?: ButtonVariant;
          size?: Size;
          'data-active'?: string;
          'aria-pressed'?: boolean;
        };

        const buttonChild = childNode as React.ReactElement<ButtonGroupChildProps>;
        const childProps = buttonChild.props ?? {};
        const nextProps: Partial<ButtonGroupChildProps> = {};

        if (childProps.size === undefined) {
          nextProps.size = size;
        }

        if (selectable) {
          const isActiveButton = childIndex === resolvedActiveButtonIndex;
          const variantForChild = isActiveButton ? activeButtonVariant : inactiveButtonVariant;
          nextProps.variant = variantForChild;
          nextProps['data-active'] = isActiveButton ? 'true' : 'false';
          nextProps['aria-pressed'] = isActiveButton;
          nextProps.onClick = (event: React.MouseEvent<HTMLElement>) => {
            childProps.onClick?.(event);
            if (typeof activeIndex !== 'number') {
              setLocalActiveButtonIndex(childIndex);
            }
            onActiveIndexChange?.(childIndex);
          };
        }

        if (Object.keys(nextProps).length === 0) {
          return childNode;
        }

        return React.cloneElement(buttonChild, nextProps);
      });
    }, [
      selectable,
      children,
      resolvedActiveButtonIndex,
      activeButtonVariant,
      inactiveButtonVariant,
      activeIndex,
      onActiveIndexChange,
      size,
    ]);

    return (
      <ButtonGroupRoot
        ref={ref}
        className={clsx('ui-button-group', className)}
        role={role}
        aria-label={ariaLabel}
        $orientation={orientation}
        $attached={attached}
        $size={size}
        $attachedShape={attachedShape}
        $fullWidth={fullWidth}
      >
        {preparedChildren}
      </ButtonGroupRoot>
    );
  },
);

ButtonGroup.displayName = 'ButtonGroup';
