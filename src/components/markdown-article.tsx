import type { MarkdownComponents } from '@tanstack/markdown/react';
import { Markdown } from '@tanstack/markdown/react';
import PortfolioMd from './portfolio.md?raw';

const components = {
  h1(i) {
    console.info('h1 props', i);
    return <strong>{i.children}</strong>;
  },
} satisfies MarkdownComponents;

export function Article({ source }: { source: string }) {
  return (
    <article>
      <Markdown components={components}>{source}</Markdown>
    </article>
  );
}

export function MarkdownArticleContainer() {
  const html = PortfolioMd;
  return <Article source={html} />;
}
