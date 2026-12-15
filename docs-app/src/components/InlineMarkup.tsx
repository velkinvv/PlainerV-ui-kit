import { Fragment } from 'react';

const TOKEN_PATTERN = /(\*\*[^*]+\*\*|`[^`]+`)/g;

interface InlineMarkupProps {
  text?: string | null;
}

/**
 * Мини-разметка для описаний из DSL: `код` и **акцент**.
 * Полноценный markdown в документации не используется, а описания приходят
 * строками, поэтому разметку разбираем здесь, а не в каждом шаблоне.
 */
export const InlineMarkup = ({ text }: InlineMarkupProps) => {
  if (!text) {
    return null;
  }

  const parts = text.split(TOKEN_PATTERN).filter((part) => part.length > 0);

  return (
    <>
      {parts.map((part, index) => {
        if (part.length > 4 && part.startsWith('**') && part.endsWith('**')) {
          return <strong key={index}>{part.slice(2, -2)}</strong>;
        }

        if (part.length > 2 && part.startsWith('`') && part.endsWith('`')) {
          return <code key={index}>{part.slice(1, -1)}</code>;
        }

        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
};
