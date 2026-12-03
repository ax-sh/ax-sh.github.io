import type { MarkdownComponents } from '@tanstack/markdown/react';
import { Markdown } from '@tanstack/markdown/react';

const components = {
  h1(i) {
    console.info('h1 props', i);
    return <strong>{i.children}</strong>;
  },
} satisfies MarkdownComponents;

export function MarkdownArticle({ source }: { source: string }) {
  return (
    <article>
      <Markdown components={components}>{source}</Markdown>
    </article>
  );
}
