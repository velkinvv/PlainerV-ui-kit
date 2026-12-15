import React, { forwardRef } from 'react';
import { clsx } from 'clsx';
import { AvatarGroupVariant, type AvatarGroupProps } from '../../../types/ui';
import { Size } from '../../../types/sizes';
import { Avatar } from '../Avatar/Avatar';
import { AvatarWrapper, AvatarGroupContainer, AvatarCounter } from './AvatarGroup.style';
import { ValueMotionPresence } from '../ValueMotion';

/** Склонение слова «пользователь» по числу для подписи счётчика */
const pluralizeUsers = (count: number): string => {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) {
    return 'пользователь';
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return 'пользователя';
  }
  return 'пользователей';
};

/**
 * Компонент группы аватаров
 * Поддерживает три варианта отображения: stack (наложение), row (в ряд) и grid (в сетке)
 *
 * @param avatars - Массив пропсов для аватаров
 * @param variant - Вариант отображения (stack, row или grid)
 * @param maxVisible - Максимальное количество видимых аватаров
 * @param size - Размер аватаров
 * @param spacing - Отступ между аватарами (для row варианта)
 * @param showTooltip - Показывать ли тултипы для аватаров
 * @param onCounterClick - Обработчик клика по счетчику дополнительных аватаров
 * @param onAvatarSelect - Колбек на выбор аватара (по клику или нажатию клавиши)
 * @param className - Дополнительные CSS классы
 */
export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
  (
    {
      avatars,
      variant = AvatarGroupVariant.STACK,
      maxVisible = 3,
      size = Size.MD,
      spacing = 8,
      showTooltip = true,
      onCounterClick,
      onAvatarSelect,
      className,
      ...props
    },
    ref,
  ) => {
    // Вычисляем количество аватаров для отображения
    // Для grid варианта показываем максимум 6 аватаров (3x2)
    const maxForVariant = variant === AvatarGroupVariant.GRID ? 6 : maxVisible;
    const visibleAvatars = avatars.slice(0, maxForVariant);
    const remainingCount = avatars.length - maxForVariant;

    // Рендерим видимые аватары
    const renderAvatars = () => {
      return visibleAvatars.map((avatarProps, index) => {
        // Создаем обработчик, который вызывает и onAvatarSelect, и собственный onClick
        const handleAvatarClick = (clickedId?: string) => {
          // Если есть onAvatarSelect и у аватара есть id, вызываем его
          if (onAvatarSelect && clickedId) {
            onAvatarSelect(clickedId);
          }
          // Если есть собственный onClick у аватара, вызываем его с id
          if (avatarProps.onClick) {
            avatarProps.onClick(clickedId);
          }
        };

        return (
          <AvatarWrapper key={avatarProps.id || index} className="ui-avatar-wrapper">
            <Avatar
              {...avatarProps}
              size={avatarProps.size || size}
              showTooltip={
                avatarProps.showTooltip !== undefined ? avatarProps.showTooltip : showTooltip
              }
              cursor={avatarProps.onClick || onAvatarSelect ? 'pointer' : 'default'}
              onClick={handleAvatarClick}
            />
          </AvatarWrapper>
        );
      });
    };

    // Рендерим счетчик дополнительных аватаров
    const renderCounter = () => {
      const remainingAvatars = avatars.slice(maxForVariant);

      const handleCounterClick = () => {
        if (onCounterClick) {
          onCounterClick(remainingAvatars);
        }
      };

      /** Кликабельный счётчик должен активироваться с клавиатуры */
      const handleCounterKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key !== 'Enter' && event.key !== ' ') {
          return;
        }
        event.preventDefault();
        handleCounterClick();
      };

      return (
        <ValueMotionPresence
          as={AvatarCounter}
          visible={remainingCount > 0}
          contentKey={`counter:${remainingCount}`}
          interactive={Boolean(onCounterClick)}
          $size={size}
          $variant={variant}
          className="ui-avatar-counter"
          title={
            remainingCount > 0
              ? `Ещё ${remainingCount} ${pluralizeUsers(remainingCount)}`
              : undefined
          }
          role={onCounterClick ? 'button' : undefined}
          tabIndex={onCounterClick ? 0 : undefined}
          aria-label={
            onCounterClick
              ? `Показать ещё ${remainingCount} ${pluralizeUsers(remainingCount)}`
              : undefined
          }
          onClick={onCounterClick ? handleCounterClick : undefined}
          onKeyDown={onCounterClick ? handleCounterKeyDown : undefined}
        >
          +{remainingCount}
        </ValueMotionPresence>
      );
    };

    return (
      <AvatarGroupContainer
        ref={ref}
        $variant={variant}
        $size={size}
        $spacing={spacing}
        className={clsx('ui-avatar-group', className)}
        data-testid="avatar-group"
        {...props}
      >
        {renderAvatars()}
        {renderCounter()}
      </AvatarGroupContainer>
    );
  },
);

AvatarGroup.displayName = 'AvatarGroup';
