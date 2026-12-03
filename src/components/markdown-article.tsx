import { Markdown, type MarkdownComponents } from '@tanstack/markdown/react';
import PortfolioMd from './portfolio.md?raw';

const components = {
  h1(i) {
    console.log(i);
    return ``;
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
