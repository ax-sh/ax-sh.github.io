import type { PropsWithChildren } from 'react';
import preview from '../../../.storybook/preview.tsx';
import { MarkdownArticle } from '../md/markdown-article.tsx';
import PortfolioMd from './portfolio.md?raw';

function Alert({ children }: PropsWithChildren) {
  return <div>{children}</div>;
}

const meta = preview.meta({
  title: 'Portfolio',
  // component: MarkdownArticle,
});

export const Default = meta.story({
  render() {
    return (
      <Alert>
        <p className="text-rose-500">Alert text</p>
        <MarkdownArticle source={PortfolioMd} />
      </Alert>
    );
  },
});
