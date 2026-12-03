import type { PropsWithChildren } from 'react';
import preview from '../../../.storybook/preview.tsx';
import { MarkdownArticle } from '../markdown-article.tsx';
import PortfolioMd from './portfolio.md?raw';
// import { Alert } from './Alert';

function Alert({ children }: PropsWithChildren) {
  return <div>{children}</div>;
}

const meta = preview.meta({
  // component: MarkdownArticle,
});

export const PrimaryInAlert = meta.story({
  render(args) {
    return (
      <Alert>
        Alert text
        <MarkdownArticle source={PortfolioMd} />
      </Alert>
    );
  },
});
