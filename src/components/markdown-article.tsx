import type { MarkdownComponents } from '@tanstack/markdown/react';
import { Markdown } from '@tanstack/markdown/react';
import { quotesAndBrackets } from './portfolio/quotes-and-brackets.ts';

const components = {
  h1(i) {
    console.info('h1 props', i);
    return <strong>{i.children}</strong>;
  },
} satisfies MarkdownComponents;

const extensions = [quotesAndBrackets];

export function MarkdownArticle({ source }: { source: string }) {
  return (
    <article>
      <Markdown components={components} extensions={extensions}>
        {source}
      </Markdown>
    </article>
  );
}
